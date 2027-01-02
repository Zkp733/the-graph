    function renderNotebookList() {
      const currentNode = expandedPath.length ? expandedPath[expandedPath.length - 1] : treeRootId;
      if (currentNode !== lastRenderedNode) { openGroups.clear(); lastRenderedNode = currentNode; }
      if (treeMode) { renderUnfoldTree(); return; }
      const list = document.getElementById("notebook-list");
      if (!list) return;
      if (treeRootId === "guide_start") {
        const pages = notebookNotes.filter(n => n.nodeId === "guide_start").slice().sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
        list.innerHTML = `<div class="nb-crumb"><span data-back-regions style="color:#8ab;">Back</span> <span style="color:#556;">/</span> <span style="color:#fff;">How to use this</span></div>`
          + `<div class="nb-about"><strong>How to use this</strong><p>How the system works, and where to look. It is not a region and it is not on the graph.</p></div>`
          + pages.map(n => `<div class="nb-row" data-id="${n.id}"><span class="mark">✎</span><span>${n.title || n.label}</span></div>`).join("");
        const back = list.querySelector("[data-back-regions]");
        if (back) back.onclick = () => { treeRootId = null; openGroups.clear(); renderNotebookList(); };
        list.querySelectorAll("[data-id]").forEach(el => {
          el.onclick = () => {
            const note = notebookNotes.find(n => n.id === el.dataset.id);
            if (!note) return;
            window.__lastNoteId = note.id;
            document.getElementById("notebook-panel").classList.add("open");
            document.getElementById("ui").classList.add("notes-open");
            document.getElementById("note-editor-wrap").dataset.noteId = note.id;
            loadNotesFull().then(() => {
            const full = notebookNotes.find(n => n.id === note.id);
            if (full) fillEditor(full);
          });
            document.getElementById("note-editor-wrap").classList.add("open");
            document.getElementById("note-editor-wrap").style.display = "";
          };
        });
        return;
      }
      const root = treeRootId
        ? ix().byId.get(treeRootId)
        : null;
      // Default: six regions + unsorted
      if (!root) {
        const regions = fullData.nodes.filter(n => n.node_type === "region");
        const unsorted = fullData.nodes.filter(n =>
          n.node_type !== "region" && n.node_type !== "draft" && n.node_type !== "guide" && n.id !== "draft_center" && n.id !== "guide_start" && (!n.primary_parent || !ix().byId.get(n.primary_parent))
        );
        let html = `<div class="nb-row" data-guide="1"><span class="mark">?</span><span>How to use this</span></div>`;
        html += `<div class="nb-section" id="regions-header" style="display:none;"><span id="regions-about-toggle" style="cursor:pointer; color:#fff;">Regions</span> <button id="regions-toggle" title="Show or hide the list" style="background:transparent; color:#8a8a8a; padding:0 4px;">−</button></div>`;
        html += `<div class="nb-about collapsed" id="regions-about"><p>Six regions. Each one is a place to start, not a pile. A thing has one primary parent. What relates across regions is a link, not a second home. Physical World is where. A place, the sky, the planet. Living Systems is life. An organism, a body, the web around it. Matter & Energy is what things are and how they move. Information & Computation is how a signal is stored, moved, and worked on. Human Activity is what people do. Work, daily life, institutions, culture, the tools they build. Methods & Tools is how. The method and the instrument. Depth lives on the pages of a node, not in more nodes. A product hangs on the thing it is. Another name is a page, not a node.</p></div>`;
        html += `<div id="regions-list">`;
        html += regions.map(r => nodeRow(r)).join("");
        html += `</div>`;
        if (unsorted.length) {
          html += `<div class="nb-section" id="tosort-header" style="cursor:pointer;"><span id="tosort-toggle">▸</span> To Sort <span style="color:#888;">(${unsorted.length})</span></div>`;
          html += `<div id="tosort-list" style="display:none;">`;
          html += unsorted.map(n => nodeRow(n)).join("");
          html += `</div>`;
        }
      list.innerHTML = html;
        document.getElementById("note-editor-wrap").classList.remove("open");
        const regionsList = document.getElementById("regions-list");
        const regionsToggle = document.getElementById("regions-toggle");
        if (regionsToggle && regionsList) {
          regionsToggle.onclick = (e) => {
            e.stopPropagation();
            const open = regionsList.style.display !== "none";
            regionsList.style.display = open ? "none" : "block";
            e.target.textContent = open ? "+" : "−";
          };
        }
        const tosortToggle = document.getElementById("tosort-toggle");
        const tosortList = document.getElementById("tosort-list");
        if (tosortToggle && tosortList) {
          document.getElementById("tosort-header").onclick = (e) => {
            e.stopPropagation();
            const open = tosortList.style.display !== "none";
            tosortList.style.display = open ? "none" : "block";
            tosortToggle.textContent = open ? "▸" : "▾";
          };
        }
        document.getElementById("regions-about-toggle").onclick = (e) => {
          e.stopPropagation();
          /* about toggle removed */
        };
        list.querySelector("[data-guide]")?.addEventListener("click", () => {
          treeRootId = "guide_start";
          renderNotebookList();
        });
        list.querySelectorAll("[data-edit-icon]").forEach(el => {
          el.onclick = (e) => {
            e.stopPropagation();
            window.__iconTarget = el.dataset.editIcon;
            const picker = document.getElementById("icon-picker");
            picker.style.display = "block";
            picker.style.left = Math.min(e.clientX, window.innerWidth - 360) + "px";
            picker.style.top = Math.min(e.clientY + 36, window.innerHeight - 320) + "px";
          };
        });
        list.querySelectorAll("[data-node-id]").forEach(el => {
          el.onclick = () => {
            const id = el.dataset.nodeId;
            treeRootId = id;
            expandedPath = [];
            const node = ix().byId.get(id);
            if (node) {
              lastClickedNode = node;
              showNodeDetails(node);
              if (viewMode === "isolate") showIsolate(false);
              else if (viewMode === "mushroom") openBranch(node);
              else focusOn(node);
            }
            renderNotebookList();
            applyFilter();
            syncNotesPanel();
            setStatus(node ? `Focused: ${node.label}` : "");
          };
        });
        list.querySelectorAll("[data-id]").forEach(el => {
          el.onclick = () => {
            const note = notebookNotes.find(n => n.id === el.dataset.id);
            if (!note) return;
            window.__lastNoteId = note.id;
            document.getElementById("notebook-panel").classList.add("open");
            document.getElementById("ui").classList.add("notes-open");
            document.getElementById("note-editor-wrap").dataset.noteId = note.id;
            loadNotesFull().then(() => {
            const full = notebookNotes.find(n => n.id === note.id);
            if (full) fillEditor(full);
          });
            document.getElementById("note-editor-wrap").classList.add("open");
            document.getElementById("note-editor-wrap").style.display = "";
          };
        });
        list.querySelectorAll(".nb-add").forEach(btn => {
          btn.onclick = (e) => {
            e.stopPropagation();
            const node = ix().byId.get(btn.dataset.add);
            if (!node) return;
            lastClickedNode = node;
            treeRootId = node.id;
            expandedPath = [];
            delete document.getElementById("note-editor-wrap").dataset.noteId;
            fillEditor(null);
            setStatus(`New note on ${node.label}`);
          };
        });
        return;
      }
      // Inside a topic: breadcrumb + children + notes-to-sort under this parent
      const pathNodes = [root, ...expandedPath.map(id => ix().byId.get(id)).filter(Boolean)];
      const current = pathNodes[pathNodes.length - 1];
      const crumb = pathNodes.map((p, i) => {
        const active = i === pathNodes.length - 1;
        return `<span data-path-index="${i}" style="${active ? 'color:#fff; font-weight:600;' : 'color:#8ab;'}">${p.label}</span>`;
      }).join(` <span style="color:#556;">/</span> `);
      const children = getDirectChildren(current);
      const { attached, backlinks } = notesForNode(current);
      const childNames = children.map(c => c.label);
      const about = current.description || `The ${current.label} branch. It holds what falls under this topic.`;
      const pageCount = (n) => notebookNotes.filter(x => x.nodeId === n.id).length;
      const pages = attached.slice().sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
      function pageType(title) {
        const t = (title || "").toLowerCase();
        if (t.startsWith("job:")) return "Jobs";
        if (t.startsWith("product:") || t.includes("resistor") || t.includes("capacitor") || t.includes("diode") || t.includes("transistor") || t.includes("relay") || t.includes("fuse") || t.includes("connector")) return "Parts";
        if (t.includes("order") || t.includes("wiring") || t.includes("first") || t.includes("before") || t.includes("check") || t.includes("test") || t.includes("debug") || t.includes("bring") || t.includes("layout") || t.includes("solder")) return "Process";
        return "Reference";
      }
      const groups = { Jobs: [], Parts: [], Process: [], Reference: [] };
      pages.forEach(n => { if (!n.group) groups[pageType(n.title)].push(n); });
      let html = `<div class="nb-crumb" title="What governs what is open"><span data-back-regions style="color:#8ab;">Regions</span> <span style="color:#556;">/</span> ${crumb}</div></div>`;
      html += `<div class="nb-section" data-about-toggle="1" style="cursor:pointer;"><span class="group-arrow" style="display:inline-block; width:16px; text-align:center; margin-right:6px; font-size:14px; line-height:1;">▾</span> About · ${current.label}</div><div id="about-box" class="nb-about"><p>${about}</p></div>`;
      html += `<div class="nb-section" data-group-toggle="children" style="cursor:pointer;"><span class="group-arrow" style="display:inline-block; width:16px; text-align:center; margin-right:6px; font-size:14px; line-height:1;">▾</span> Children</div>`;
      html += `<div id="group-children">${children.length ? children.map(c => { const n = pageCount(c); return nodeRow(c).replace("</div>", `${n ? `<span class="nb-count" title="Pages">${n}</span>` : ""}</div>`); }).join("") : `<div class="nb-empty">No further items</div>`}</div></div>`;
      const order = ["Parts", "Reference", "Jobs", "Process"];
      let any = false;
      // Topic groups if present
      const topicGroups = {};
      pages.forEach(n => { if (n.group) { (topicGroups[n.group] = topicGroups[n.group] || []).push(n); } });
      if (Object.keys(topicGroups).length) {
        html += `<div class="nb-section" data-group-toggle="topics" style="cursor:pointer;"><span class="group-arrow" style="display:inline-block; width:16px; text-align:center; margin-right:6px; font-size:14px; line-height:1;">${openGroups.has("topics") ? "▾" : "▸"}</span> By topic <span class="nb-count">${Object.keys(topicGroups).length}</span></div>`;
        html += `<div id="group-topics" style="${openGroups.has("topics") ? "" : "display:none;"}">`;
        for (const [tg, items] of Object.entries(topicGroups).sort((a,b) => b[1].length - a[1].length)) {
          const tgid = "topic-" + tg;
          html += `<div class="nb-section" data-group-toggle="${tgid}" style="cursor:pointer; padding-left:12px;"><span class="group-arrow" style="display:inline-block; width:16px; text-align:center; margin-right:6px; font-size:14px; line-height:1;">${openGroups.has(tgid) ? "▾" : "▸"}</span> ${tg} <span class="nb-count">${items.length}</span></div>`;
          html += `<div id="group-${tgid}" style="${openGroups.has(tgid) ? "" : "display:none;"}">`;
          html += items.map(n => `<div class="nb-row" data-id="${n.id}" style="padding-left:24px;"><span class="mark">✎</span><span>${n.title || "Untitled"}</span></div>`).join("");
          html += `</div>`;
        }
        html += `</div>`;
        any = true;
      }
      for (const name of order) {
        const items = groups[name];
        if (!items.length) continue;
        any = true;
        const gid = name.toLowerCase();
        html += `<div class="nb-section" data-group-toggle="${gid}" style="cursor:pointer;"><span class="group-arrow" style="display:inline-block; width:16px; text-align:center; margin-right:6px; font-size:14px; line-height:1;">${openGroups.has(gid) ? "▾" : "▸"}</span> ${name} <span class="nb-count">${items.length}</span></div>`;
        html += `<div id="group-${gid}" style="${openGroups.has(gid) ? "" : "display:none;"}">`;
        html += items.map(n => {
          const st = n.props?.status || "";
          const mark = st === "disputed" ? "!" : st === "supported" ? "✓" : st === "rejected" ? "×" : "✎";
          const blocks = n.blocks || [];
          const hasSource = blocks.some(b => String(b).toLowerCase().includes("source:"));
          const unsourced = blocks.length > 0 && !hasSource ? `<span class="nb-count" style="color:#caa;" title="No source line">unsourced</span>` : "";
          return `<div class="nb-row" data-id="${n.id}"><span class="mark">${mark}</span><span>${n.title || "Untitled"}</span>${st ? `<span class="nb-count">${st}</span>` : ""}${unsourced}</div>`;
        }).join("");
        html += `</div>`;
      }
      if (!any) html += `<div class="nb-empty">No pages yet</div>`;



      if (current.node_type !== "region") html += `<button data-new-note="1" style="margin:8px 0; padding:4px 8px; background:#333; color:#fff; border-radius:4px; cursor:pointer;">+ New note</button>`;
      list.innerHTML = html;
      
      list.querySelectorAll("[data-new-note]").forEach(el => {
        el.onclick = (e) => {
          e.stopPropagation();
          const node = ix().byId.get(current.id);
          if (!node) return;
          const id = "note_local_" + Date.now();
          const note = { id, nodeId: node.id, title: "New note", label: "New note", blocks: [""], createdBy: "Hunter", updatedBy: "Hunter", order: 999, local: true };
          notebookNotes.push(note);
          saveNotes();
          loadNotesFull().then(() => {
            const full = notebookNotes.find(n => n.id === note.id);
            if (full) fillEditor(full);
          });
          document.getElementById("note-editor-wrap").classList.add("open");
          document.getElementById("note-editor-wrap").style.display = "";
          setStatus("New note added. It is local only.");
        };
      });
      list.querySelectorAll("[data-about-toggle]").forEach(el => {
        el.onclick = (e) => {
          e.stopPropagation();
          const box = document.getElementById("about-box");
          if (!box) return;
          const open = box.style.display !== "none";
          box.style.display = open ? "none" : "block";
          el.querySelector(".group-arrow").textContent = open ? "▸" : "▾";
        };
      });

      
      list.querySelectorAll("[data-sort]").forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const mode = btn.dataset.sort;
          const pages = notebookNotes.filter(n => n.nodeId === current.id);
          if (mode === "name") pages.sort((a, b) => (a.title || "").localeCompare(b.title || ""));
          else if (mode === "date") pages.sort((a, b) => (b.props?.date || "").localeCompare(a.props?.date || ""));
          else pages.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
          pages.forEach((n, i) => n.order = i);
          saveNotes();
          renderNotebookList();
        };
      });

      list.querySelectorAll("[data-group-toggle]").forEach(el => {
        el.onclick = (e) => {
          e.stopPropagation();
          const gid = el.dataset.groupToggle;
          const box = document.getElementById("group-" + gid);
          if (!box) return;
          const open = box.style.display !== "none";
          box.style.display = open ? "none" : "";
          const arrow = el.querySelector(".group-arrow");
          if (arrow) arrow.textContent = open ? "▸" : "▾";
          if (open) openGroups.delete(gid); else openGroups.add(gid);
        };
      });

      list.querySelectorAll("[data-id]").forEach(el => {
        el.onclick = () => {
          const note = notebookNotes.find(n => n.id === el.dataset.id);
          if (!note) return;
          window.__lastNoteId = note.id;
          document.getElementById("notebook-panel").classList.add("open");
          document.getElementById("ui").classList.add("notes-open");
          document.getElementById("note-editor-wrap").dataset.noteId = note.id;
          loadNotesFull().then(() => {
            const full = notebookNotes.find(n => n.id === note.id);
            if (full) fillEditor(full);
          });
          document.getElementById("note-editor-wrap").classList.add("open");
          document.getElementById("note-editor-wrap").style.display = "";
        };
      });
      list.querySelector(".nb-about strong")?.addEventListener("click", (e) => {
        e.stopPropagation();
        const about = list.querySelector(".nb-about");
        about.classList.toggle("collapsed");
      });
      const relToggle = list.querySelector("#related-toggle");
      const relTree = list.querySelector("#related-tree");
      if (relToggle && relTree) {
        relToggle.onclick = (e) => {
          e.stopPropagation();
          const open = relTree.style.display !== "none";
          relTree.style.display = open ? "none" : "block";
          relToggle.textContent = (open ? "▸" : "▾") + " Related";
        };
      }
      list.querySelectorAll("[data-related]").forEach(el => {
        el.onclick = (e) => {
          e.stopPropagation();
          const node = ix().byId.get(el.dataset.related);
          if (!node) return;
          lastClickedNode = node;
          treeRootId = node.node_type === "region" ? node.id : (node.primary_parent || node.id);
          expandedPath = [];
          showNodeDetails(node);
          if (viewMode === "mushroom") openBranch(node);
          else focusOn(node);
          renderNotebookList();
          applyFilter();
        };
      });
      list.querySelectorAll(".chain-chip").forEach(el => {
        el.onclick = (e) => {
          e.stopPropagation();
          const node = ix().byId.get(el.dataset.chain);
          if (!node) return;
          lastClickedNode = node;
          if (node.node_type === "region") { treeRootId = node.id; expandedPath = []; }
          else if (node.primary_parent) { treeRootId = node.primary_parent; expandedPath = []; }
          showNodeDetails(node);
          if (viewMode === "mushroom") openBranch(node);
          else focusOn(node);
          renderNotebookList();
          applyFilter();
          setStatus(`Opened ${node.label}`);
        };
      });
      list.querySelectorAll("[data-edit-icon]").forEach(el => {
        el.onclick = (e) => {
          e.stopPropagation();
          window.__iconTarget = el.dataset.editIcon;
          const picker = document.getElementById("icon-picker");
          picker.style.display = "block";
          picker.style.left = Math.min(e.clientX, window.innerWidth - 360) + "px";
          picker.style.top = Math.min(e.clientY + 36, window.innerHeight - 320) + "px";
        };
      });
      list.querySelectorAll("[data-back-regions]").forEach(el => {
        el.onclick = () => {
          treeRootId = null;
          expandedPath = [];
          focusMode = false;
          focusedNodeId = null;
          mushroomOpen = null;
          mushroomTip = null;
          document.getElementById("note-editor-wrap").classList.remove("open");
          renderNotebookList();
          showMushroom();
          applyFilter();
          setStatus("Focus cleared");
        };
      });
      list.querySelectorAll("[data-path-index]").forEach(el => {
        el.onclick = (e) => {
          e.stopPropagation();
          const idx = parseInt(el.dataset.pathIndex);
          const node = pathNodes[idx];
          if (idx === 0) expandedPath = [];
          else expandedPath = expandedPath.slice(0, idx);
          document.getElementById("note-editor-wrap").classList.remove("open");
          if (node) { if (viewMode === "mushroom") openBranch(node); else focusOn(node); }
          renderNotebookList();
        };
      });
      list.querySelectorAll("[data-node-id]").forEach(el => {
        el.onclick = (e) => {
          if (e.target.classList.contains("nb-add")) return;
          e.stopPropagation();
          const id = el.dataset.nodeId;
          const node = ix().byId.get(id);
          document.getElementById("note-editor-wrap").classList.remove("open");
          if (node) {
            lastClickedNode = node;
            showNodeDetails(node);
            if (viewMode === "isolate") showIsolate(false);
            else if (viewMode === "mushroom") openBranch(node);
            else focusOn(node);
          }
          expandedPath.push(id);
          renderNotebookList();
          applyFilter();
        };
      });
      document.getElementById("btn-add-here")?.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const wrap = document.getElementById("note-editor-wrap");
        if (wrap.classList.contains("open")) {
          wrap.classList.remove("open");
          setStatus("Note editor closed");
          return;
        }
        lastClickedNode = current;
        delete wrap.dataset.noteId;
        fillEditor(null);
        wrap.classList.add("open");
        setStatus(`New note on ${current.label}`);
      });
      document.getElementById("btn-details-here")?.addEventListener("click", (e) => {
        e.stopPropagation();
        const info = document.getElementById("info");
        info.classList.toggle("collapsed");
        if (!info.classList.contains("collapsed") && lastClickedNode) showNodeDetails(lastClickedNode);
      });
      document.querySelector(".level-toggle")?.addEventListener("click", (e) => {
        e.stopPropagation();
        const listEl = document.getElementById("children-list");
        if (!listEl) return;
        const open = listEl.style.display !== "none";
        listEl.style.display = open ? "none" : "block";
        e.target.textContent = open ? "+" : "−";
      });
      document.getElementById("btn-lock-order")?.addEventListener("click", (e) => {
        e.stopPropagation();
        const locked = storeGet("sk_order_locked") !== "0";
        storeSet("sk_order_locked", locked ? "0" : "1");
        setStatus(locked ? "Page order unlocked. You can drag." : "Page order locked.");
        renderNotebookList();
      });
      const orderBox = document.getElementById("note-order");
      if (orderBox && storeGet("sk_order_locked") === "0") {
        let dragId = null;
        orderBox.querySelectorAll(".note-drag").forEach(row => {
          row.addEventListener("dragstart", () => { dragId = row.dataset.id; });
          row.addEventListener("dragover", (e) => { e.preventDefault(); row.style.opacity = "0.5"; });
          row.addEventListener("dragleave", () => { row.style.opacity = "1"; });
          row.addEventListener("drop", (e) => {
            e.preventDefault();
            row.style.opacity = "1";
            if (!dragId || dragId === row.dataset.id) return;
            const ids = [...orderBox.querySelectorAll(".note-drag")].map(r => r.dataset.id);
            const from = ids.indexOf(dragId);
            const to = ids.indexOf(row.dataset.id);
            ids.splice(from, 1);
            ids.splice(to, 0, dragId);
            ids.forEach((id, i) => {
              const note = notebookNotes.find(n => n.id === id);
              if (note) note.order = i;
            });
            saveNotes();
            renderNotebookList();
          });
        });
      }
      list.querySelectorAll(".nb-add").forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const node = ix().byId.get(btn.dataset.add);
          if (!node) return;
          lastClickedNode = node;
          delete document.getElementById("note-editor-wrap").dataset.noteId;
          fillEditor(null);
          setStatus(`New note on ${node.label}`);
        };
      });
      list.querySelectorAll("[data-id]").forEach(el => {
        el.onclick = () => {
          const note = notebookNotes.find(n => n.id === el.dataset.id);
          if (!note) return;
          window.__lastNoteId = note.id;
          window.__lastSearchHit = null;
          document.getElementById("note-editor-wrap").dataset.noteId = note.id;
          loadNotesFull().then(() => {
            const full = notebookNotes.find(n => n.id === note.id);
            if (full) fillEditor(full);
          });
          brightenMentions(note.content);
          document.getElementById("note-editor-wrap").classList.add("open");
          document.getElementById("note-editor-wrap").style.display = "";
          renderNotebookList();
        };
      });
    }

    function getDirectChildren(node) {
      if (!node) return [];
      // Only primary-parent children so each layer is a true folder
      return (ix().kids.get(node.id) || []).slice();
    }

    function renderTopicTree(node, depth) {
      const indent = depth * 14;
      const isFocused = focusedNodeId === node.id || (!focusedNodeId && lastClickedNode && lastClickedNode.id === node.id);
      const cls = isFocused ? "tree-item focused" : "tree-item";
      const children = getChain(node, "down").filter(c => {
        return fullData.links.some(l => {
          const s = typeof l.source === "object" ? l.source.id : l.source;
          const t = typeof l.target === "object" ? l.target.id : l.target;
          return s === node.id && t === c.id;
        });
      });
      let html = `<div class="${cls}" style="margin-left:${indent}px; margin:2px 0; cursor:pointer;" data-node-id="${node.id}">
        <strong>${node.label}</strong>
      </div>`;
      children.forEach(child => {
        html += renderTopicTree(child, depth + 1);
      });
      notebookNotes.forEach(note => {
        if (note.content && note.content.includes(`[[${node.label}]]`)) {
          html += `<div style="margin-left:${indent + 14}px; font-size:12px; color:#caa;" data-id="${note.id}">✎ ${linkify(note.label)}</div></div>`;
        }
      });
      return html;
    }

    function linkify(text) {
      return text.replace(/\[\[([^\]]+)\]\]/g, (m, label) => {
        return `<a href="#" data-node="${label}" style="color:#8ab; text-decoration:underline;" onclick="event.preventDefault(); focusNodeByLabel('${label.replace(/'/g, "\\'")}')">${label}</a>`;
      });
    }

    function focusNodeByLabel(label) {
      const node = fullData.nodes.find(n => n.label && n.label.toLowerCase() === label.toLowerCase());
      if (node) {
        focusMode = true;
        focusedNodeId = node.id;
        applyFilter();
        showNodeDetails(node);
        setStatus(`Focused: ${node.label}`);
      } else {
        setStatus(`No node found for “${label}”`, true);
      }
    }

    document.getElementById("info-collapse")?.addEventListener("click", () => {
      const info = document.getElementById("info");
      info.classList.toggle("collapsed");
    });

    document.getElementById("collapse-btn").onclick = () => {
      const ui = document.getElementById("ui");
      const btn = document.getElementById("collapse-btn");
      const collapsed = ui.classList.toggle("collapsed");
      btn.textContent = collapsed ? "+" : "−";
      storeSet("sk_panel_closed", collapsed ? "1" : "0");
      if (collapsed) {
        ui.dataset.openWidth = ui.style.width;
        ui.dataset.openHeight = ui.style.height;
        ui.style.width = "";
        ui.style.height = "";
        ui.style.maxWidth = "";
      } else {
        if (ui.dataset.openWidth) ui.style.width = ui.dataset.openWidth;
        if (ui.dataset.openHeight) ui.style.height = ui.dataset.openHeight;
      }
      setTimeout(() => {}, 50);
    };
    (function setupPanelResize() {
      const ui = document.getElementById("ui");
      const right = document.getElementById("ui-resize-r");
      const bottom = document.getElementById("ui-resize-b");
      function clamp(n, min, max) { return Math.max(min, Math.min(max, n)); }
      function saveSize() {
        storeSet("sk_panel_size", JSON.stringify({
          width: ui.offsetWidth,
          height: ui.offsetHeight
        }));
      }
      try {
        const saved = JSON.parse(storeGet("sk_panel_size") || "null");
        if (saved?.width) { ui.style.width = saved.width + "px"; ui.style.maxWidth = saved.width + "px"; }
        else { ui.style.width = "248px"; ui.style.maxWidth = "248px"; }
        if (saved?.height) { ui.style.height = saved.height + "px"; ui.style.bottom = "auto"; }
      } catch (e) {}
      function placeGrip() {}
      placeGrip();
      window.addEventListener("resize", placeGrip);
      function drag(edge, move) {
        edge.addEventListener("pointerdown", (e) => {
          e.preventDefault();
          e.stopPropagation();
          edge.setPointerCapture(e.pointerId);
          const startX = e.clientX, startY = e.clientY;
          const rect = ui.getBoundingClientRect();
          function onMove(ev) {
            move(ev.clientX - startX, ev.clientY - startY, rect);
            placePolyJob();
          }
          function onUp() {
            edge.removeEventListener("pointermove", onMove);
            edge.removeEventListener("pointerup", onUp);
            saveSize();
            placeGrip();
          }
          edge.addEventListener("pointermove", onMove);
          edge.addEventListener("pointerup", onUp);
        });
      }
      drag(right, (dx, dy, rect) => {
        const width = clamp(rect.width + dx, 280, window.innerWidth - 24);
        ui.style.width = width + "px";
        ui.style.maxWidth = width + "px";
        placeGrip();
      });
      drag(bottom, (dx, dy, rect) => {
        const height = clamp(rect.height + dy, 220, window.innerHeight - 24);
        ui.style.height = height + "px";
        ui.style.bottom = "auto";
        placeGrip();
      });
      const split = document.getElementById("notes-split");
      const list = document.getElementById("notebook-list");
      try {
        const savedSplit = JSON.parse(storeGet("sk_notes_split") || "null");
        if (savedSplit?.list) list.style.height = savedSplit.list + "px";
        else list.style.height = "280px";
      } catch (e) { list.style.height = "280px"; }
      if (split) {
        split.addEventListener("pointerdown", (e) => {
          e.preventDefault();
          e.stopPropagation();
          split.setPointerCapture(e.pointerId);
          const startY = e.clientY;
          const startH = list.offsetHeight;
          function onMove(ev) {
            const ui = document.getElementById("ui");
            const limit = ui.getBoundingClientRect().bottom - list.getBoundingClientRect().top - 36;
            list.style.height = clamp(startH + (ev.clientY - startY), 80, Math.max(80, limit)) + "px";
          }
          function onUp() {
            split.removeEventListener("pointermove", onMove);
            split.removeEventListener("pointerup", onUp);
            storeSet("sk_notes_split", JSON.stringify({ list: list.offsetHeight }));
          }
          split.addEventListener("pointermove", onMove);
          split.addEventListener("pointerup", onUp);
        });
      }
      const searchSplit = document.getElementById("search-split");
      const searchNotes = document.getElementById("search-notes");
      if (searchSplit && searchNotes) {
        searchSplit.addEventListener("pointerdown", (e) => {
          e.preventDefault();
          e.stopPropagation();
          searchSplit.setPointerCapture(e.pointerId);
          const startY = e.clientY;
          const startH = searchNotes.offsetHeight;
          function onMove(ev) {
            const ui = document.getElementById("ui");
            const limit = ui.getBoundingClientRect().bottom - searchNotes.getBoundingClientRect().top - 36;
            searchNotes.style.height = clamp(startH + (ev.clientY - startY), 60, Math.max(60, limit)) + "px";
          }
          function onUp() {
            searchSplit.removeEventListener("pointermove", onMove);
            searchSplit.removeEventListener("pointerup", onUp);
          }
          searchSplit.addEventListener("pointermove", onMove);
          searchSplit.addEventListener("pointerup", onUp);
        });
      }
    })();

    (function setupPanelMove() {
      const handle = document.getElementById("ui-move");
      const ui = document.getElementById("ui");
      if (!handle) return;
      handle.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        e.stopPropagation();
        handle.setPointerCapture(e.pointerId);
        const startX = e.clientX, startY = e.clientY;
        const rect = ui.getBoundingClientRect();
        function onMove(ev) {
          const dx = ev.clientX - startX, dy = ev.clientY - startY;
          ui.style.left = Math.max(0, rect.left + dx) + "px";
          ui.style.top = Math.max(0, rect.top + dy) + "px";
          ui.style.bottom = "auto";
          ui.style.right = "auto";
          placePolyJob();
        }
        function onUp() {
          handle.removeEventListener("pointermove", onMove);
          handle.removeEventListener("pointerup", onUp);
        }
        handle.addEventListener("pointermove", onMove);
        handle.addEventListener("pointerup", onUp);
      });
    })();

    document.getElementById("btn-nodes").onclick = (e) => {
      e.stopPropagation();
      document.getElementById("nodes-group").classList.toggle("open");
    };
    document.addEventListener("click", (e) => {
      const picker = document.getElementById("icon-picker");
      if (picker && !picker.contains(e.target) && !e.target.closest("[data-edit-icon]") && e.target.id !== "note-icon-btn") {
        picker.style.display = "none";
      }
      if (!document.getElementById("nodes-group").contains(e.target)) {
        document.getElementById("nodes-group").classList.remove("open");
      }
    });

    ["chk-verified", "chk-personal", "chk-links", "chk-people", "chk-places", "chk-websites", "chk-quotes", "chk-material", "chk-money", "chk-social", "chk-technology", "chk-sports", "chk-language", "chk-food", "chk-entertainment", "chk-webpages", "chk-books", "chk-products", "chk-nsfw", "chk-dim", "chk-hide"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.onchange = () => { applyFilter(); };
    });

    document.getElementById("btn-delete-note").onclick = () => {
      const id = document.getElementById("note-editor-wrap").dataset.noteId;
      const idx = notebookNotes.findIndex(n => n.id === id);
      if (idx >= 0) {
        notebookNotes.splice(idx, 1);
        saveNotes();
        delete document.getElementById("note-editor-wrap").dataset.noteId;
        clearEditor();
        noteMentionIds = new Set();
        renderNotebookList();
        applyFilter();
        setStatus("Note deleted");
      }
    };
    document.getElementById("btn-export-notes").onclick = exportLocalNotes;
    document.getElementById("btn-export-icons").onclick = exportIcons;
    document.getElementById("btn-export-icons-picker").onclick = exportIcons;
    // Old single-button handlers removed; filters now use the Nodes dropdown checkboxes
    document.getElementById("btn-all").onclick = () => {
      pushHistory(takeSnapshot());
      document.getElementById("chk-verified").checked = true;
      document.getElementById("chk-personal").checked = true;
      document.getElementById("chk-links").checked = true;
      document.getElementById("chk-people").checked = true;
      document.getElementById("chk-places").checked = true;
      document.getElementById("chk-websites").checked = true;
      document.getElementById("chk-quotes").checked = true;
      document.getElementById("chk-material").checked = true;
      document.getElementById("chk-money").checked = true;
      document.getElementById("chk-social").checked = true;
      document.getElementById("chk-technology").checked = true;
      document.getElementById("chk-sports").checked = true;
      document.getElementById("chk-language").checked = true;
      document.getElementById("chk-food").checked = true;
      document.getElementById("chk-entertainment").checked = true;
      document.getElementById("chk-webpages").checked = true;
      document.getElementById("chk-books").checked = true;
      document.getElementById("chk-products", "chk-nsfw").checked = true;
      document.getElementById("chk-dim").checked = false;
      document.getElementById("chk-hide").checked = false;
      isolateMode = false;
      isolateRootId = null;
      polyMode = false;
      geoMode = false;
      if (window.__globe) window.__globe.visible = false;
      showSecondaryParents = false;
      document.getElementById("btn-poly").classList.remove("active");
      document.getElementById("btn-geo").classList.remove("active");
      searchTerm = "";
      const searchInputAll = document.getElementById("search-input");
      if (searchInputAll) searchInputAll.value = "";
      const searchClearAll = document.getElementById("btn-search-clear");
      if (searchClearAll) searchClearAll.style.display = "none";
      renderSearchNotes();
      focusMode = false;
      focusedNodeId = null;
      document.getElementById("notebook-panel").classList.remove("open");
      document.getElementById("note-editor-wrap").classList.remove("open");
      if (viewMode === "mushroom" && mushroomAll) {
        mushroomAll = false;
        mushroomOpen = new Set((fullData.nodes || []).filter(n => n.node_type === "region").map(n => n.id));
        setStatus("Mushroom — regions and children");
      } else {
        mushroomAll = true;
        mushroomOpen = new Set((fullData.nodes || []).map(n => n.id));
        setStatus("Mushroom — all open");
      }
      showMushroom();
      applyFilter();
      if (lastClickedNode) showNodeDetails(lastClickedNode);
      setStatus("");
    };

    const searchInput = document.getElementById("search-input");
    const searchClear = document.getElementById("btn-search-clear");
    let searchBefore = null;
    let searchTimer = null;
    function lightPath(node) {
      const path = new Set();
      let cur = node;
      const seen = new Set();
      while (cur && !seen.has(cur.id)) {
        seen.add(cur.id);
        path.add(cur.id);
        cur = ix().byId.get(cur.primary_parent);
      }
      return path;
    }
    function runSearch() {
      const row = document.getElementById("search-row");
      if (row && !row.classList.contains("open")) row.classList.add("open");
      searchTerm = searchInput.value;
      lastIntent = searchTerm.trim() ? "search" : "";
      searchClear.style.display = searchTerm ? "inline-block" : "none";
      loadNotesFull().then(() => renderSearchNotes());
      const term = searchTerm.trim().toLowerCase();
      if (term) {
        const hits = fullData.nodes.filter(n => (n.label || "").toLowerCase().includes(term));
        const pathIds = new Set();
        hits.forEach(h => lightPath(h).forEach(id => pathIds.add(id)));
        fullData.nodes.forEach(n => {
          n.__path = pathIds.has(n.id);
          n.__dimmed = !pathIds.has(n.id);
        });
        fullData.links.forEach(l => {
          const sid = typeof l.source === "object" ? l.source.id : l.source;
          const tid = typeof l.target === "object" ? l.target.id : l.target;
          l.__path = pathIds.has(sid) && pathIds.has(tid);
        });
      } else {
        fullData.links.forEach(l => delete l.__path);
        fullData.nodes.forEach(n => { delete n.__path; delete n.__dimmed; });
      }
      try { applyFilter(); } catch (e) { setStatus("Search list is up. Graph filter skipped."); }
    }
    searchInput.addEventListener("keydown", (e) => {
      if (e.key !== "Enter") return;
      e.preventDefault();
      e.stopPropagation();
    });
    searchInput.addEventListener("keyup", (e) => {
      if (e.key !== "Enter") return;
      e.preventDefault();
      e.stopPropagation();
      runSearch();
      setStatus(searchTerm ? `Search: ${searchTerm}` : "");
    });
    searchInput.addEventListener("input", () => {
      if (!searchBefore) searchBefore = takeSnapshot();
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        runSearch();
        if (searchBefore && searchBefore.search !== searchTerm) pushHistory(searchBefore);
        searchBefore = null;
      }, 300);
    });
    searchClear.onclick = () => {
      pushHistory(takeSnapshot());
      searchInput.value = "";
      searchTerm = "";
      searchClear.style.display = "none";
      renderSearchNotes();
      const linkForce = Graph.d3Force("link");
      if (linkForce) {
        Graph.d3Force("charge").strength(-30);
        setTimeout(() => Graph.d3Force("charge").strength(-120), 800);
      }
      applyFilter();
    };
    document.getElementById("btn-undo").onclick = () => {
      const prev = undoStack.pop();
      if (!prev) { setStatus("Nothing to undo"); return; }
      redoStack.push(takeSnapshot());
      applySnapshot(prev);
      setStatus("Undid last action");
    };
    document.getElementById("btn-redo").onclick = () => {
      const next = redoStack.pop();
      if (!next) { setStatus("Nothing to redo"); return; }
      undoStack.push(takeSnapshot());
      applySnapshot(next);
      setStatus("Redid last action");
    };

    function setActive(id) {
      document.querySelectorAll("#ui button").forEach(b => b.classList.remove("active"));
      if (id) document.getElementById(id).classList.add("active");
    }
