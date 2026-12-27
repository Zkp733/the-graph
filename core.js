
    try {
      document.getElementById("ui").classList.add("collapsed");
      document.getElementById("collapse-btn").textContent = "+";
      document.getElementById("view-dock").classList.add("collapsed");
      document.getElementById("view-dock-toggle").textContent = "+";
    } catch (e) {}
  </script>
  <div id="icon-picker" style="display:none; position:fixed; background:#1b1b1b; border:1px solid rgba(255,255,255,0.08); border-radius:10px; padding:12px; z-index:300; width:min(480px, calc(100vw - 24px)); max-height:70vh; overflow:auto;">
    <div style="display:flex; gap:8px; margin-bottom:6px;">
      <button type="button" data-tab="icons" style="background:transparent; color:#e8e8e8; padding:2px 6px;">Icons</button>
      <button type="button" data-tab="emoji" style="background:transparent; color:#8a8a8a; padding:2px 6px;">Emoji</button>
    </div>
    <input id="icon-search" placeholder="Search Phosphor" style="width:100%; margin-bottom:6px; background:#111; color:#e8e8e8; border:1px solid #333; border-radius:6px; padding:4px 6px;" />
    <div id="emoji-grid" style="display:grid; grid-template-columns:repeat(7,1fr); gap:8px; margin-bottom:12px; max-height:320px; overflow:auto;"></div>
    <div id="color-row" style="display:flex; gap:4px; flex-wrap:wrap;"></div>
    <button id="btn-export-icons-picker" type="button" style="margin-top:8px; background:#333; color:#aaa; padding:4px 8px; border-radius:4px; font-size:12px;">Export icons</button>
  </div>
  <div id="view-dock" class="collapsed">
    <button id="view-dock-toggle" title="Views and node controls">+</button>
    <div class="dock-label">View · Build 233</div>
    <div class="controls">
      <button id="btn-all" class="active" title="Mushroom view: the default outward layout">Mushroom</button>
      <button id="btn-isolate" title="Show only this region and its descendants">Isolate</button>
      <button id="btn-geo" title="Geographic view: places on a globe, seen from outside">Geo</button>
      <button id="btn-poly" title="Show links across regions, not only the primary parent">Poly</button>
      <button id="btn-timeline-view" title="Timeline as its own view">Timeline</button>
      <button id="btn-jobs" title="Job checklists for trades and processes">Jobs</button>
    </div>
    <div class="dock-label">Node controls</div>
    <button id="btn-toggle-chain" title="Show or hide node controls">More</button>
    <div id="more-settings" style="display:none; margin-top:8px; padding-top:8px; border-top:1px solid #333;">
      <label title="Collapse about text by default"><input type="checkbox" id="chk-about-collapsed"> About collapsed</label>
      <button id="btn-borders" title="Show or hide the region sectors." style="display:block; margin-top:6px;">Borders</button>
    </div>
    <div class="filter-group" id="nodes-group">
      <button id="btn-nodes" title="Filter by node layer">Nodes ▾</button>
      <div class="filter-dropdown">
        <label title="Show or hide verified-layer nodes"><input type="checkbox" id="chk-verified" checked> Verified</label>
        <label title="Show or hide personal-layer nodes (your notes and overlays)"><input type="checkbox" id="chk-personal" checked> Personal</label>
        <label title="Show or hide primary-parent links"><input type="checkbox" id="chk-links" checked> Primary links</label>
        <label title="Show or hide people" style="margin-top:6px; border-top:1px solid #444; padding-top:6px;"><input type="checkbox" id="chk-people" checked> People</label>
        <label title="Show or hide places"><input type="checkbox" id="chk-places" checked> Places</label>
        <label title="Show or hide websites"><input type="checkbox" id="chk-websites" checked> Websites</label>
        <label title="Show or hide quotes"><input type="checkbox" id="chk-quotes" checked> Quotes</label>
        <label title="Show or hide materials"><input type="checkbox" id="chk-material" checked> Material</label>
        <label title="Show or hide money and finance"><input type="checkbox" id="chk-money" checked> Money</label>
        <label title="Show or hide social media"><input type="checkbox" id="chk-social" checked> Social media</label>
        <label title="Show or hide technology"><input type="checkbox" id="chk-technology" checked> Technology</label>
        <label title="Show or hide sports"><input type="checkbox" id="chk-sports" checked> Sports</label>
        <label title="Show or hide language"><input type="checkbox" id="chk-language" checked> Language</label>
        <label title="Show or hide food"><input type="checkbox" id="chk-food" checked> Food</label>
        <label title="Show or hide entertainment"><input type="checkbox" id="chk-entertainment" checked> Entertainment</label>
        <label title="Show or hide web pages"><input type="checkbox" id="chk-webpages" checked> Web pages</label>
        <label title="Show or hide books and reading material"><input type="checkbox" id="chk-books" checked> Books</label>
        <label title="Show or hide products"><input type="checkbox" id="chk-products" checked> Products</label>
        <label title="Dim nodes that do not match the current filters" style="margin-top:6px; border-top:1px solid #444; padding-top:6px;"><input type="checkbox" id="chk-dim"> Dim filtered</label>
        <label title="Completely hide nodes that do not match the current filters"><input type="checkbox" id="chk-hide"> Hide filtered</label>
      </div>
    </div>
    <div class="controls" style="margin-top:8px;">
      <button id="btn-undo" title="Undo the last action">Undo</button>
      <button id="btn-redo" title="Redo the last undone action">Redo</button>
    </div>
    <div id="chain-controls"></div>
  </div>
  <div id="scene-overlay">
    <div id="scene-header">
      <span id="scene-title">Interactive</span>
      <button id="scene-close">×</button>
    </div>
    <canvas id="scene-canvas"></canvas>
  </div>
  <div id="graph" class="view-canvas active"></div>
  <div id="graph-geo" class="view-canvas"></div>
  <div id="graph-poly" class="view-canvas"></div>
  <div id="graph-timeline" class="view-canvas"></div>
  <div id="graph-isolate" class="view-canvas"></div>
  <div id="graph-test" class="view-canvas"></div>
  <div id="poly-job" style="display:none; position:fixed; top:16px; left:430px; width:360px; height:520px; overflow:auto; background:#1b1b1b; border:1px solid rgba(255,255,255,0.06); border-radius:12px; padding:16px; z-index:40; color:#e8e8e8; resize:both; min-width:280px; min-height:200px; box-shadow:0 8px 32px rgba(0,0,0,0.45);">
    <div style="display:flex; justify-content:space-between; align-items:center;">
      <strong id="poly-job-title">Notes</strong>
      <span>
        <button id="poly-pin" type="button" title="Pin this as the second topic" style="background:transparent; color:#aaa;">Pin</button>
        <button id="poly-job-close" type="button" style="background:transparent; color:#aaa;">×</button>
      </span>
    </div>
    <div id="poly-job-meta" style="color:#8a8a8a; font-size:12px; margin:6px 0 10px;"></div>
    <div id="poly-job-what" style="font-size:14px; line-height:1.5; margin-bottom:12px;"></div>
    <div id="poly-job-order" style="font-size:13px; line-height:1.5;"></div>
    <div id="poly-job-related" style="margin-top:12px; font-size:12px;"></div>
  </div>
  <div id="poly-job-2" style="display:none; position:fixed; top:16px; left:786px; width:340px; max-height:calc(100vh - 32px); overflow:auto; background:#16161c; border:1px solid rgba(255,255,255,0.08); border-radius:14px; padding:16px; z-index:40; color:#e8e8e8;">
    <div style="display:flex; justify-content:space-between; align-items:center;">
      <strong id="poly-job-2-title">Pinned</strong>
      <button id="poly-job-2-close" type="button" style="background:transparent; color:#aaa;">×</button>
    </div>
    <div id="poly-job-2-meta" style="color:#8a8a8a; font-size:12px; margin:6px 0 10px;"></div>
    <div id="poly-job-2-what" style="font-size:14px; line-height:1.5; margin-bottom:12px;"></div>
  </div>
    <button id="timeline-collapse" title="Collapse timeline">+</button>
    <div id="timeline-overlay-header">
      <span id="timeline-overlay-title">Timeline</span>
      <button id="timeline-overlay-close" style="background:transparent; border:none; color:#aaa; cursor:pointer;">×</button>
    </div>
    <select id="timeline-overlay-mode" style="width:100%; margin-bottom:4px; background:#1a1a28; color:#e8e8e8; border:1px solid #333; border-radius:4px; padding:3px; font-size:12px;">
      <option value="entered_at">Added to system</option>
      <option value="discovered">First discovered / proposed</option>
      <option value="developed">Further developed</option>
      <option value="manufactured">Manufactured / built</option>
      <option value="constructed">Construction / demolition</option>
      <option value="personal">Personal note / travel</option>
      <option value="discovery_event">Scientific discovery</option>
    </select>
    <div id="timeline-track"></div>
    <div id="timeline-overlay-detail" style="font-size:12px; color:#aac; min-height:1.2em;"></div>
  </div>
  <div id="gyro" class="collapsed">
    <button id="gyro-collapse" title="Collapse gyro">+</button>
    <div id="gyro-visual">
      <div id="gyro-axes-x"></div>
      <div id="gyro-axes-y"></div>
      <div id="gyro-axes-z"></div>
    </div>
    <div id="gyro-readout">Yaw —° / Pitch —°</div>
    <div style="text-align:center; font-size:10px; color:#88a; margin-bottom:6px;" id="gyro-status">active</div>
    <div class="gyro-row" id="gyro-regions"></div>
    <div class="gyro-row">
      <div class="drag-arrow" id="drag-yaw-left" title="Drag left/right for yaw">←</div>
      <div class="drag-arrow" id="drag-yaw-right" title="Drag left/right for yaw">→</div>
      <div class="drag-arrow" id="drag-pitch-up" title="Drag up/down for pitch">↑</div>
      <div class="drag-arrow" id="drag-pitch-down" title="Drag up/down for pitch">↓</div>
    </div>
    <div class="gyro-row">
      <button id="gyro-center" title="Move view to the origin">Center</button>
      <button id="gyro-reset">Reset view</button>
    </div>
  </div>

  <script>
    let fullData = { nodes: [], links: [] };
    // One-time lookup tables, so nothing has to scan every node or link
    let _ix = null;
    function ix() {
      const N = fullData.nodes, L = fullData.links;
      if (_ix && _ix.N === N && _ix.nl === N.length && _ix.L === L) return _ix;
      const byId = new Map(), kids = new Map(), out = new Map(), into = new Map();
      const add = (m, k, v) => { const a = m.get(k); if (a) a.push(v); else m.set(k, [v]); };
      const idOf = e => typeof e === "object" ? e.id : e;
      for (const n of N) { byId.set(n.id, n); if (n.primary_parent) add(kids, n.primary_parent, n); }
      for (const l of L) { const s = idOf(l.source), t = idOf(l.target); add(out, s, t); add(into, t, s); }
      return (_ix = { N, nl: N.length, L, byId, kids, out, into });
    }
    let currentFilter = "all";
    let showFilteredDimmed = true;
    let hideOutsideFocus = false;
    let showSecondaryParents = false; // toggle to reveal non-primary upward links
    let polyMode = false;
    let layoutMode = "force"; // "force" or "radial"
    let showUpChain = false;
    let showDownChain = false;
    let maxChainDepth = 4;
    let focusMode = false;
    let focusedNodeId = null;
    let lastClickedNode = null;
    let lastIntent = "";
    let searchTerm = "";
    const undoStack = [];
    const redoStack = [];
    let historyLock = false;
    function takeSnapshot() {
      const cam = Graph.camera();
      const controls = Graph.controls();
      return {
        search: searchTerm,
        isolate: isolateMode,
        isolateRoot: isolateRootId,
        poly: polyMode,
        focus: focusMode,
        focused: focusedNodeId,
        cam: cam ? { x: cam.position.x, y: cam.position.y, z: cam.position.z } : null,
        target: controls ? { x: controls.target.x, y: controls.target.y, z: controls.target.z } : null
      };
    }
    function snapshotsEqual(a, b) {
      if (!a || !b) return false;
      return a.search === b.search && a.isolate === b.isolate && a.poly === b.poly && a.focus === b.focus && a.isolateRoot === b.isolateRoot;
    }
    function pushHistory(before) {
      if (historyLock || !before) return;
      undoStack.push(before);
      if (undoStack.length > 40) undoStack.shift();
      redoStack.length = 0;
    }
    function applySnapshot(s) {
      if (!s) return;
      historyLock = true;
      searchTerm = s.search || "";
      const input = document.getElementById("search-input");
      if (input) input.value = searchTerm;
      const clear = document.getElementById("btn-search-clear");
      if (clear) clear.style.display = searchTerm ? "inline-block" : "none";
      isolateMode = !!s.isolate;
      isolateRootId = s.isolateRoot || null;
      polyMode = !!s.poly;
      showSecondaryParents = polyMode;
      document.getElementById("btn-poly")?.classList.toggle("active", polyMode);
      focusMode = !!s.focus;
      focusedNodeId = s.focused || null;
      if (polyMode) applyPolyLayout();
      else applyMushroomLayout();
      applyFilter();
      renderSearchNotes();
      if (s.cam) Graph.cameraPosition(s.cam, s.target || { x: 0, y: 0, z: 0 }, 400);
      historyLock = false;
    }
    let matchScores = new Map(); // for aura intensity during search

    const Graph = ForceGraph3D()(document.getElementById("graph"))
      .backgroundColor("#121212")
      .nodeRelSize(5)
      .nodeLabel(node => node.label || "")
      .nodeColor(node => {
        if (node.node_type === "globe") return "#1d4e89";
        if (node.node_type === "outline") return "#d7e6f2";
        if (node.node_type === "label") return "#9ec9ef";
        if (node.node_type === "border") return "#9eb0c4";
        if (node.node_type === "draft") return "#e6d38a";
        if (node.id === "marker_center") return "#ff44ff";
        if (node.__dimmed) return "#3a3a48";
        return node.node_type === "region" ? "#eef6ff" : "#f4fff8";
      })
      .nodeVal(node => {
        if (node.id === "marker_center") return 80;
        if (node.node_type === "globe") return 2744000;
        if (node.node_type === "border") return 8;
        return node.node_type === "region" ? 14 : 5;
      })
      .linkColor(link => link.__border ? "#8aa0b8" : (link.__dimmed ? "#777" : "#f0f0f0"))
      .linkWidth(link => link.__border ? 0.8 : (link.__dimmed ? 0.5 : 1.6))
      .linkWidth(link => link.__border ? 0.6 : (link.__path ? 6 : (link.__dimmed ? 0.4 : 1.2)))
      .enableNodeDrag(false)
      .onNodeDrag(node => {
        if (node.__unlocked) return;
        if (node.fx != null) { node.x = node.fx; node.y = node.fy; node.z = node.fz; }
      })
      .onNodeDragEnd(node => {
        if (!node.__unlocked) {
          if (node.fx != null) { node.x = node.fx; node.y = node.fy; node.z = node.fz; }
          return;
        }
        node.fx = node.x; node.fy = node.y; node.fz = node.z;
        node.__unlocked = false;
        if (typeof Graph.enableNodeDrag === "function") Graph.enableNodeDrag(false);
        setStatus("Pinned: " + node.label);
      })
      .onNodeHover(node => {
        let tip = document.getElementById("node-tip");
        if (!tip) {
          tip = document.createElement("div");
          tip.id = "node-tip";
          tip.style.cssText = "position:fixed; z-index:40; pointer-events:none; background:rgba(0,0,0,.75); color:#fff; padding:4px 8px; border-radius:4px; font:13px system-ui; display:none;";
          document.body.appendChild(tip);
          document.addEventListener("pointermove", (e) => { window.__mx = e.clientX; window.__my = e.clientY; });
        }
        if (!node) { tip.style.display = "none"; return; }
        tip.textContent = node.label || "";
        tip.style.display = "block";
        tip.style.left = (window.__mx || 0) + 12 + "px";
        tip.style.top = (window.__my || 0) + 12 + "px";
      })
      .onNodeClick(node => {
        if (node.__dimmed && node.node_type !== "region") return;
        lastClickedNode = node;
        treeRootId = node.id;
        expandedPath = [];
        showNodeDetails(node);
        setStatus(node.label);
        if (document.getElementById("notebook-panel").classList.contains("open")) {
          renderNotebookList();
        }
      });

    const graphs = { mushroom: Graph };
    function graphFor(mode) {
      if (graphs[mode]) return graphs[mode];
      const el = document.getElementById(mode === "mushroom" ? "graph" : "graph-" + mode);
      if (!el) return Graph;
      graphs[mode] = ForceGraph3D()(el).backgroundColor("#121212").nodeRelSize(5);
      return graphs[mode];
    }
    function showCanvas(mode) {
      document.querySelectorAll(".view-canvas").forEach(el => el.classList.remove("active"));
      const id = mode === "mushroom" ? "graph" : "graph-" + mode;
      const el = document.getElementById(id);
      if (el) el.classList.add("active");
      const g = mode === "mushroom" ? Graph : graphs[mode];
      if (g && el) {
        g.width(el.clientWidth || window.innerWidth);
        g.height(el.clientHeight || window.innerHeight);
      }
    }

    function setViewActive() {
      document.getElementById("btn-all")?.classList.remove("active");
      document.getElementById("btn-isolate")?.classList.remove("active");
      document.getElementById("btn-poly")?.classList.remove("active");
      document.getElementById("btn-geo")?.classList.remove("active");
      document.getElementById("btn-timeline-view")?.classList.remove("active");
      const map = { mushroom: "btn-all", isolate: "btn-isolate", poly: "btn-poly", geo: "btn-geo", timeline: "btn-timeline-view" };
      document.getElementById(map[viewMode] || "btn-all")?.classList.add("active");
      document.getElementById("btn-focus-top")?.classList.toggle("active", !!focusMode);
      if (viewMode === "mushroom") restoreGraphStyle();
    }

    function storeGet(key) {
      try { return localStorage.getItem(key); } catch (e) { return null; }
    }
    function storeSet(key, value) {
      try { localStorage.setItem(key, value); } catch (e) {}
    }
    function setStatus(msg, isError = false) {
      const el = document.getElementById("status");
      el.textContent = msg;
      el.className = isError ? "error" : "";
    }

    function ancestorChain(node) {
      const chain = [];
      let cur = node;
      const seen = new Set();
      while (cur && !seen.has(cur.id)) {
        seen.add(cur.id);
        chain.unshift(cur);
        cur = ix().byId.get(cur.primary_parent);
      }
      return chain;
    }
    function openTreeAt(node) {
      const chain = ancestorChain(node);
      if (!chain.length) return;
      treeRootId = chain[0].id;
      expandedPath = chain.slice(1).map(n => n.id);
    }
    function nodePath(node) {
      const labels = [];
      let cur = node;
      const seen = new Set();
      while (cur && !seen.has(cur.id)) {
        seen.add(cur.id);
        labels.unshift(cur.label);
        cur = ix().byId.get(cur.primary_parent);
      }
      return labels.join(" / ");
    }
    function renderSearchNotes() {
      const box = document.getElementById("search-notes");
      if (!box) return;
      const term = (searchTerm || "").trim().toLowerCase();
      if (!term) { box.classList.remove("has-hits"); box.style.display = ""; box.innerHTML = ""; document.getElementById("search-split").classList.remove("show"); return; }
      if (!notesReady || !window.__graphReady) {
        box.innerHTML = `<div style="color:#8b95a7; padding:4px 0;">Still loading. The hits will appear in a moment.</div>`;
        box.classList.add("has-hits");
        box.style.setProperty("display", "block", "important");
        return;
      }
      const words = term.split(/\s+/).filter(Boolean);
      const hasWords = (text) => words.every(w => text.includes(w));
      const notes = notebookNotes.filter(n => {
        if ((n.nodeId || "").startsWith("guide_")) return false;
        const text = [n.title, n.label, n.content, ...(n.blocks || [])].filter(Boolean).join(" ").toLowerCase();
        return hasWords(text);
      }).slice(0, 12);
      const nodes = fullData.nodes.filter(n => {
        const text = [n.label, n.description, n.overview, ...(n.tags || [])].filter(Boolean).join(" ").toLowerCase();
        return hasWords(text);
      }).slice(0, 12);
      if (!notes.length && !nodes.length) {
        box.innerHTML = `<div style="color:#e8e8ec; padding:6px 0;">No hits for “${term}”.</div>`;
        box.classList.add("has-hits");
        box.style.setProperty("display", "block", "important");
        setStatus(`Search: ${term} — no hits`);
        return;
      }
      let html = "";
      if (notes.length) {
        html += `<div style="color:#caa; margin-bottom:2px;">Pages</div>`;
        html += notes.map(n => {
          const host = ix().byId.get(n.nodeId);
          const path = host ? nodePath(host) : "Unplaced";
          return `<div class="tree-item${window.__lastSearchHit === n.id ? " hit-selected" : ""}" data-note-id="${n.id}" style="cursor:pointer; padding:3px 0;"><div>✎ ${n.label}</div><div style="color:#7d8ea8; font-size:11px;">${path}</div></div>`;
        }).join("");
      }
      if (nodes.length) {
        html += `<div style="color:#8ab; margin:4px 0 2px;">Nodes</div>`;
        html += nodes.map(n => `<div class="tree-item${window.__lastSearchHit === n.id ? " hit-selected" : ""}" data-node-id="${n.id}" style="cursor:pointer; padding:3px 0;"><div>${n.label}</div><div style="color:#7d8ea8; font-size:11px;">${nodePath(n)}</div></div>`).join("");
      }
      box.innerHTML = html;
      box.classList.add("has-hits");
      box.style.setProperty("display", "block", "important");
      document.getElementById("search-split").classList.add("show");
      setStatus(`Search: ${term} — ${notes.length + nodes.length} hits`);
      box.querySelectorAll("[data-node-id]").forEach(el => {
        el.onclick = () => {
          const node = ix().byId.get(el.dataset.nodeId);
          if (!node) return;
          lastClickedNode = node;
          window.__lastSearchHit = node.id;
          window.__lastNoteId = null;
          lastIntent = "search";
          openTreeAt(node);
          document.getElementById("notebook-panel").classList.add("open");
          document.getElementById("ui").classList.add("notes-open");
          showNodeDetails(node);
          renderNotebookList();
        };
      });
      box.querySelectorAll("[data-note-id]").forEach(el => {
        el.onclick = () => {
          const note = notebookNotes.find(n => n.id === el.dataset.noteId);
          if (!note) return;
          window.__lastSearchHit = note.id;
          window.__lastNoteId = note.id;
          const host = ix().byId.get(note.nodeId);
          document.getElementById("notebook-panel").classList.add("open");
          document.getElementById("ui").classList.add("notes-open");
          if (host) {
            lastClickedNode = host;
            openTreeAt(host);
            showNodeDetails(host);
          }
          lastIntent = "search";
          renderNotebookList();
          fillEditor(note);
          applyFilter();
          brightenMentions(note.content);
        };
      });
    }

    function computeMatchScores() {
      matchScores.clear();
      if (!searchTerm.trim()) return;
      const term = searchTerm.toLowerCase();
      const matches = fullData.nodes.filter(n =>
        (n.label && n.label.toLowerCase().includes(term)) ||
        (n.description && n.description.toLowerCase().includes(term))
      );
      matches.forEach(m => matchScores.set(m.id, (matchScores.get(m.id) || 0) + 3));

      // Walk upward and accumulate scores on ancestors
      function addToAncestors(id, amount, depth = 0) {
        if (depth > 6) return;
        (ix().into.get(id) || []).forEach(s => {
          matchScores.set(s, (matchScores.get(s) || 0) + amount);
          addToAncestors(s, amount * 0.7, depth + 1);
        });
      }
      matches.forEach(m => addToAncestors(m.id, 1));
    }

    function showNodeDetails(node) {
      const info = document.getElementById("info");
      const upward = getChain(node, "up");
      const downward = getChain(node, "down");
      if (node.showPersonal === undefined) node.showPersonal = true;
      info.innerHTML = `
        <strong>${node.label}</strong> (${node.node_type}, ${node.layer})<br>
        ${node.description || ""}<br>
        ${node.perspectives && node.perspectives.length ? `<span style="color:#9ab;">Angles: ${node.perspectives.join(" · ")}</span><br>` : ""}
        Status: ${node.verification_status || "—"} | Verified: ${node.last_verified || "—"} | Confidence: ${node.structural_confidence != null ? node.structural_confidence.toFixed(2) : "—"}<br>
        ${node.tags && node.tags.length ? `<span style="color:#8ab;">Tags: ${node.tags.join(", ")}</span><br>` : ""}
        ${(() => { const { attached, backlinks } = notesForNode(node); return `
          <div style="margin-top:6px; color:#caa;">Notes on this: ${attached.length ? attached.map(n => n.label).join(" · ") : "none"}</div>
          <div style="color:#8ab;">Backlinks: ${backlinks.length ? backlinks.map(n => n.label).join(" · ") : "none"}</div>
        `; })()}
      `;
      // Populate the bottom chain-controls area
      const chainBox = document.getElementById("chain-controls");
      if (chainBox) {
        chainBox.innerHTML = `
          <div style="margin:6px 0; font-size:12.5px;">
            Chain depth: 
            <button data-depth="2">2</button>
            <button data-depth="4">4</button>
            <button data-depth="8">8</button>
            <button data-depth="99">All</button>
          </div>
          <button id="toggle-up" title="Show or hide the upward chain of governing parents">Upward chain</button>
          <button id="toggle-down" title="Show or hide the downward chain of contained items">Downward chain</button>
          <button id="btn-scene" title="Open a simple interactive demo for this concept" style="display:${/energy|joule|heat|kinetic|force|mechanics|sun/i.test(node.label || "") ? "inline-block" : "none"};">Scene demo</button>
          <button id="toggle-personal-node" title="Toggle personal notes attached to this node">${node.showPersonal ? "Hide personal on this node" : "Show personal on this node"}</button>
          <button id="btn-lock-node" title="Unpin to move this node, then pin it again">${node.__unlocked ? "Pin" : "Unpin"}</button>
          <div id="chain-up" style="margin-top:8px; font-size:12.5px; display:${showUpChain ? 'block' : 'none'};"></div>
          <div id="chain-down" style="margin-top:8px; font-size:12.5px; display:${showDownChain ? 'block' : 'none'};"></div>
        `;
        chainBox.querySelectorAll("[data-depth]").forEach(btn => {
          if (parseInt(btn.dataset.depth) === maxChainDepth || (maxChainDepth >= 99 && btn.dataset.depth === "99")) btn.classList.add("active");
          btn.onclick = () => { maxChainDepth = parseInt(btn.dataset.depth); showNodeDetails(node); };
        });
        const lockBtn = chainBox.querySelector("#btn-lock-node");
        if (lockBtn) lockBtn.onclick = () => {
          if (!node.__unlocked) {
            node.__unlocked = true;
            if (typeof Graph.enableNodeDrag === "function") Graph.enableNodeDrag(true);
            setStatus("Unpinned — drag this node: " + node.label);
          } else {
            node.fx = node.x; node.fy = node.y; node.fz = node.z;
            node.__unlocked = false;
            if (typeof Graph.enableNodeDrag === "function") Graph.enableNodeDrag(false);
            setStatus("Pinned: " + node.label);
          }
          showNodeDetails(node);
        };
        const upDiv = chainBox.querySelector("#chain-up");
        const downDiv = chainBox.querySelector("#chain-down");
        if (upDiv) upDiv.innerHTML = upward.length ? `<em>Governing regions / parents:</em><br>` + upward.map(n => `• ${n.label}`).join("<br>") : "<em>No upward chain</em>";
        if (downDiv) downDiv.innerHTML = downward.length ? `<em>Contained / related:</em><br>` + downward.map(n => `• ${n.label}`).join("<br>") : "<em>No downward chain</em>";
        const tu = chainBox.querySelector("#toggle-up");
        const td = chainBox.querySelector("#toggle-down");
        if (tu) tu.onclick = () => { showUpChain = !showUpChain; if (upDiv) upDiv.style.display = showUpChain ? "block" : "none"; };
        if (td) td.onclick = () => { showDownChain = !showDownChain; if (downDiv) downDiv.style.display = showDownChain ? "block" : "none"; };
        const sceneBtn = chainBox.querySelector("#btn-scene");
        if (sceneBtn) sceneBtn.onclick = () => openSceneDemo(node.label);
        const pers = chainBox.querySelector("#toggle-personal-node");
        if (pers) pers.onclick = () => {
          node.showPersonal = !node.showPersonal;
          const original = ix().byId.get(node.id);
          if (original) original.showPersonal = node.showPersonal;
          applyFilter();
          showNodeDetails(node);
        };
      }
      // Highlight current depth
      info.querySelectorAll("[data-depth]").forEach(btn => {
        if (parseInt(btn.dataset.depth) === maxChainDepth || (maxChainDepth >= 99 && btn.dataset.depth === "99")) {
          btn.classList.add("active");
        }
        btn.onclick = () => {
          maxChainDepth = parseInt(btn.dataset.depth);
          showNodeDetails(node); // refresh
        };
      });
    }

    function descendants(node) {
      const out = [];
      const walk = (id) => {
        (ix().kids.get(id) || []).forEach(c => {
          out.push(c);
          walk(c.id);
        });
      };
      if (node) walk(node.id);
      return out;
    }
    function focusOn(node) {
      if (!node) return;
      lastClickedNode = node;
      focusMode = true;
      focusedNodeId = node.id;
      const down = descendants(node);
      const keep = new Set([node.id, ...down.map(n => n.id)]);
      const nodes = fullData.nodes.map(n => ({
        ...n,
        __dimmed: !keep.has(n.id),
        __focused: n.id === node.id
      }));
      Graph.nodeColor(n => n.__dimmed ? "#4a4a58" : (n.node_type === "region" ? "#eef6ff" : "#f4fff8"));
      Graph.nodeVal(n => n.__dimmed ? 2 : (n.node_type === "region" ? 14 : 5));
      Graph.graphData({
        nodes,
        links: primaryLinks(fullData.links).map(l => ({ ...l, __dimmed: !(keep.has(typeof l.source === "object" ? l.source.id : l.source) && keep.has(typeof l.target === "object" ? l.target.id : l.target)) }))
      });
      setViewActive();
      setStatus(`Focused: ${node.label} (${down.length} under it)`);
    }
    function getChain(node, direction) {
      const result = [];
      const visited = new Set();
      function walk(id, depth) {
        if (depth > maxChainDepth || visited.has(id)) return;
        visited.add(id);
        const up = direction === "up";
        ((up ? ix().into : ix().out).get(id) || []).forEach(other => {
          const hit = ix().byId.get(other);
          if (hit && (!up || hit.layer === "verified")) { result.push(hit); walk(other, depth + 1); }
        });
      }
      walk(node.id, 0);
      return result;
    }

    let mushroomOpen = null;
    function ensureMushroomOpen() {
      if (mushroomOpen) return;
      mushroomOpen = new Set((fullData.nodes || []).filter(n => n.node_type === "region").map(n => n.id));
    }
    function mushroomVisible(node) {
      if (!node) return false;
      if (mushroomAll) return true;
      if (node.node_type === "region") return true;
      if (node.node_type === "draft") return false;
      const parent = ix().byId.get(node.primary_parent);
      if (parent && parent.node_type === "region") return true;
      return mushroomChainOpen(node.id);
    }
    function mushroomChainOpen(id) {
      ensureMushroomOpen();
      let cur = ix().byId.get(id);
      const seen = new Set();
      while (cur && !seen.has(cur.id)) {
        seen.add(cur.id);
        if (cur.node_type === "region") return true;
        if (!cur.primary_parent || !mushroomOpen.has(cur.primary_parent)) return false;
        cur = ix().byId.get(cur.primary_parent);
      }
      return false;
    }
    function closeMushroomTree(id) {
      if (!mushroomOpen) return;
      mushroomOpen.delete(id);
      (fullData.nodes || []).forEach(n => { if (n.primary_parent === id) closeMushroomTree(n.id); });
    }
    let mushroomTip = null;
    let mushroomAll = false;
    function openAllMushroom() {
      ensureMushroomOpen();
      mushroomAll = true;
      mushroomTip = null;
      (fullData.nodes || []).forEach(n => mushroomOpen.add(n.id));
      applyFilter();
      setStatus("Mushroom — all open");
    }
    function openBranch(node) {
      if (!node) return;
      ensureMushroomOpen();
      mushroomAll = false;
      focusMode = false;
      focusedNodeId = null;
      if (mushroomTip === node.id) {
        closeMushroomTree(node.id);
        mushroomTip = node.primary_parent || null;
      } else {
        mushroomOpen = new Set((fullData.nodes || []).filter(n => n.node_type === "region").map(n => n.id));
        let cur = node;
        const seen = new Set();
        while (cur && !seen.has(cur.id)) {
          seen.add(cur.id);
          mushroomOpen.add(cur.id);
          cur = ix().byId.get(cur.primary_parent);
        }
        mushroomTip = node.id;
      }
      applyFilter();
      setStatus(mushroomOpen.has(node.id) ? node.label + " — open" : node.label + " — closed");
      syncNotesPanel();
    }
    function syncNotesPanel() {
      const panel = document.getElementById("poly-job");
      if (!panel || panel.style.display === "none") return;
      fillPolyJob(lastClickedNode);
    }
    function applyFilter() {
      if (viewMode === "geo" || viewMode === "isolate" || viewMode === "poly" || viewMode === "timeline") return;
      computeMatchScores();
      const allNodes = fullData.nodes.map(n => ({ ...n }));
      const allLinks = fullData.links.map(l => ({ ...l }));

      let visibleIds = new Set(allNodes.map(n => n.id));

      if (viewMode === "mushroom") {
        ensureMushroomOpen();
        visibleIds = new Set(allNodes.filter(n => mushroomVisible(n)).map(n => n.id));
        if (lastIntent === "search" && searchTerm.trim()) {
          const term = searchTerm.toLowerCase();
          const hit = new Set(
            allNodes.filter(n =>
              (n.label && n.label.toLowerCase().includes(term)) ||
              (n.description && n.description.toLowerCase().includes(term)) ||
              (matchScores.get(n.id) || 0) > 0
            ).map(n => n.id)
          );
          if (hit.size) visibleIds = hit;
        }
      } else if (viewMode === "geo") {
        visibleIds = new Set(allNodes.filter(n => n.node_type !== "region" && n.lat != null && n.lon != null).map(n => n.id));
      } else if (viewMode === "isolate" && isolateRootId) {
        const root = ix().byId.get(isolateRootId);
        const down = root ? getChain(root, "down").map(n => n.id) : [];
        visibleIds = new Set([isolateRootId, ...down]);
      } else if (searchTerm.trim()) {
        const term = searchTerm.toLowerCase();
        visibleIds = new Set(
          allNodes.filter(n =>
            (n.label && n.label.toLowerCase().includes(term)) ||
            (n.description && n.description.toLowerCase().includes(term)) ||
            (matchScores.get(n.id) || 0) > 0 ||
            n.node_type === "region"
          ).map(n => n.id)
        );
      } else if (document.getElementById("notebook-panel")?.classList.contains("open") && treeRootId) {
        const pathIds = [treeRootId, ...expandedPath];
        const currentId = pathIds[pathIds.length - 1];
        const current = ix().byId.get(currentId);
        const allDown = current ? getChain(current, "down").map(n => n.id) : [];
        visibleIds = new Set([...pathIds, ...allDown]);
        fullData.nodes.filter(n => n.node_type === "region").forEach(r => visibleIds.add(r.id));
      } else {
        const showVerified = document.getElementById("chk-verified") ? document.getElementById("chk-verified").checked : true;
        const showPersonal = document.getElementById("chk-personal") ? document.getElementById("chk-personal").checked : true;
        const dimFiltered = document.getElementById("chk-dim")?.checked === true;
        const hideFiltered = document.getElementById("chk-hide")?.checked === true;
        showFilteredDimmed = dimFiltered && !hideFiltered;
        visibleIds = new Set(allNodes.filter(n => {
          if (n.node_type === "region") return true;
          if (n.layer === "verified" && !showVerified) return false;
          if (n.layer === "personal" && !showPersonal) return false;
          const kinds = nodeKinds(n);
          const gated = [
            ["people", "chk-people"], ["places", "chk-places"], ["websites", "chk-websites"],
            ["quotes", "chk-quotes"], ["material", "chk-material"], ["money", "chk-money"],
            ["social", "chk-social"], ["technology", "chk-technology"], ["sports", "chk-sports"],
            ["language", "chk-language"], ["food", "chk-food"], ["entertainment", "chk-entertainment"],
            ["webpages", "chk-webpages"], ["books", "chk-books"], ["products", "chk-products"]
          ];
          for (const [kind, id] of gated) {
            const box = document.getElementById(id);
            if (kinds.has(kind) && box && !box.checked) return false;
          }
          return true;
        }).map(n => n.id));
        allNodes.forEach(n => {
          if (n.layer === "personal" && n.primary_parent) {
            const parent = ix().byId.get(n.primary_parent);
            if (parent && parent.showPersonal === false) visibleIds.delete(n.id);
          }
        });
      }
      if (focusMode && focusedNodeId && viewMode !== "geo") {
        const focused = ix().byId.get(focusedNodeId);
        if (focused) {
          const down = descendants(focused).map(n => n.id);
          visibleIds = new Set([focusedNodeId, ...down]);
        }
      }
      let nodes = allNodes.map(n => ({
        ...n,
        __dimmed: (lastIntent === "search" && searchTerm.trim()) || (focusMode && focusedNodeId && viewMode !== "geo") ? !visibleIds.has(n.id) : false,
        __focused: n.id === focusedNodeId
      }));
      let links = allLinks.map(l => {
        const s = typeof l.source === "object" ? l.source.id : l.source;
        const t = typeof l.target === "object" ? l.target.id : l.target;
        const targetNode = ix().byId.get(t);
        const isPrimary = targetNode && targetNode.primary_parent === s;
        const isSecondary = !isPrimary && l.relation_type === "contains";
        return {
          ...l,
          __dimmed: !(visibleIds.has(s) && visibleIds.has(t)),
          __secondary: isSecondary,
          __hiddenSecondary: isSecondary && !showSecondaryParents
        };
      }).filter(l => !l.__hiddenSecondary);

      if (polyMode) {
        const have = new Set(links.map(l => {
          const s = typeof l.source === "object" ? l.source.id : l.source;
          const t = typeof l.target === "object" ? l.target.id : l.target;
          return s + ">" + t;
        }));
        fullData.nodes.forEach(n => {
          (n.parents || []).forEach(pid => {
            if (!pid || pid === n.primary_parent) return;
            const key = pid + ">" + n.id;
            if (have.has(key)) return;
            if (!visibleIds.has(pid) || !visibleIds.has(n.id)) return;
            have.add(key);
            links.push({
              source: pid,
              target: n.id,
              relation_type: "poly",
              __secondary: true,
              __poly: true,
              __dimmed: false,
              __hiddenSecondary: false
            });
          });
        });
      }

      // Style secondary / poly links lighter when shown
      Graph.linkColor(l => l.__poly ? "#c9a227" : (l.__secondary ? "#5588aa" : (l.__dimmed ? "#555" : "#f0f0f0")))
           .linkWidth(l => l.__poly ? 0.8 : (l.__secondary ? 0.6 : (l.__dimmed ? 0.4 : 1.2)));

      if (viewMode === "mushroom" && !mushroomAll && !(lastIntent === "search" && (searchTerm || "").trim())) {
        ensureMushroomOpen();
        visibleIds = new Set([...visibleIds].filter(id => {
          const n = ix().byId.get(id);
          return n && (n.node_type === "region" || mushroomChainOpen(id));
        }));
        nodes = nodes.filter(n => visibleIds.has(n.id)).map(n => ({ ...n, __opened: mushroomOpen.has(n.id) }));
        links = links.filter(l => {
          const s = typeof l.source === "object" ? l.source.id : l.source;
          const t = typeof l.target === "object" ? l.target.id : l.target;
          return visibleIds.has(s) && visibleIds.has(t);
        }).map(l => {
          const s = typeof l.source === "object" ? l.source.id : l.source;
          const t = typeof l.target === "object" ? l.target.id : l.target;
          return { ...l, source: s, target: t, __path: mushroomOpen.has(s) && mushroomOpen.has(t) };
        });
        Graph.nodeColor(n => n.id === mushroomTip ? "#ff9f1a" : (n.__opened ? "#ffe566" : (n.node_type === "region" ? "#eef6ff" : "#f4fff8")));
        Graph.nodeVal(n => n.id === mushroomTip ? 48 : (n.__opened ? 32 : (n.node_type === "region" ? 14 : 5)));
        Graph.nodeLabel(n => n.label || "");
        Graph.linkColor(l => l.__path ? "#ffcc33" : "#f0f0f0");
        Graph.linkWidth(l => l.__path ? 4.2 : 1.2);
      }

      if (viewMode === "isolate") {
        nodes = nodes.filter(n => visibleIds.has(n.id));
        if (!nodes.length) nodes = allNodes.map(n => ({ ...n, __dimmed: false }));
        links = links.filter(l => {
          const s = typeof l.source === "object" ? l.source.id : l.source;
          const t = typeof l.target === "object" ? l.target.id : l.target;
          return visibleIds.has(s) && visibleIds.has(t);
        });
      }

      // Gentle position restore only — no temporary pins
      const prev = Graph.graphData();
      const posMap = new Map();
      if (!isolateMode && !geoMode) {
        (prev.nodes || []).forEach(n => {
          if (n.id && n.x !== undefined) posMap.set(n.id, { x: n.x, y: n.y, z: n.z });
        });
      }
      nodes.forEach(n => {
        if (n.fx != null && n.fy != null && n.fz != null) {
          n.x = n.fx; n.y = n.fy; n.z = n.fz;
          n.vx = 0; n.vy = 0; n.vz = 0;
          return;
        }
        const p = posMap.get(n.id);
        if (p) {
          n.x = p.x; n.y = p.y; n.z = p.z;
          n.vx = 0; n.vy = 0; n.vz = 0;
        }
      });
      const border = (viewMode === "mushroom" && showBorders) ? hemisphereAsNodes() : { nodes: [], links: [] };
      Graph.graphData({ nodes: [...nodes, ...border.nodes], links: [...links, ...border.links] });
    }

    // Reliable HTML orientation gyro (lower-right overlay)
    function startGyro() {
      const readout = document.getElementById("gyro-readout");
      const regionsEl = document.getElementById("gyro-regions");
      if (!readout || !regionsEl) {
        setStatus("Gyro elements missing", true);
        return;
      }
      const gyroStatus = document.getElementById("gyro-status");
      if (gyroStatus) gyroStatus.textContent = "active";

      const regionMap = [
        { id: "region_physical_world", label: "Physical" },
        { id: "region_living_systems", label: "Living" },
        { id: "region_matter_energy", label: "Matter" },
        { id: "region_info_comp", label: "Info" },
        { id: "region_human_activity", label: "Human" },
        { id: "region_methods_tools", label: "Methods" }
      ];
      regionsEl.innerHTML = regionMap.map(r =>
        `<button data-region="${r.id}">${r.label}</button>`
      ).join("");

      regionsEl.querySelectorAll("button").forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const node = ix().byId.get(btn.dataset.region);
          if (!node) return;
          lastClickedNode = node;
          treeRootId = node.id;
          expandedPath = [];
          document.getElementById("notebook-panel")?.classList.add("open");
          document.getElementById("ui")?.classList.add("notes-open");
          renderNotebookList();
          if (viewMode === "isolate") {
            showIsolate();
            return;
          }
          openBranch(node);
          centerOnRegion(btn.dataset.region);
        };
      });

      document.getElementById("gyro-collapse").onclick = () => {
      const gyro = document.getElementById("gyro");
      const btn = document.getElementById("gyro-collapse");
      gyro.classList.toggle("collapsed");
      btn.textContent = gyro.classList.contains("collapsed") ? "+" : "−";
    };
    document.getElementById("gyro-center").onclick = () => {
      const cam = Graph.camera();
      const controls = Graph.controls();
      if (cam) cam.up.set(0, 1, 0);
      // Look ahead of the camera so orbiting at the center feels like turning, not spinning in place
      if (controls) {
        controls.target.set(0, 0, 0);
        controls.minDistance = 20;
        controls.zoomSpeed = 1.4;
        controls.rotateSpeed = 0.9;
        controls.dampingFactor = 0.08;
        controls.update();
      }
      Graph.cameraPosition({ x: 0, y: 0, z: 60 }, { x: 0, y: 0, z: 0 }, 0);
    };
    document.getElementById("gyro-reset").onclick = () => {
      const cam = Graph.camera();
      const controls = Graph.controls();
      if (cam) {
        cam.up.set(0, 1, 0);
        cam.position.set(0, 400, 4800);
        cam.lookAt(0, 0, 0);
      }
      if (controls) {
        controls.target.set(0, 0, 0);
        controls.update();
      }
      Graph.cameraPosition({ x: 0, y: 400, z: 4800 }, { x: 0, y: 0, z: 0 }, 0);
    };
      // Drag-to-rotate arrows
      setupDragArrow("drag-yaw-left", "yaw", -1);
      setupDragArrow("drag-yaw-right", "yaw", 1);
      setupDragArrow("drag-pitch-up", "pitch", 1);
      setupDragArrow("drag-pitch-down", "pitch", -1);

      function update() {
        try {
          const cam = Graph.camera();
          if (cam && cam.quaternion) {
            const q = cam.quaternion;
            const yaw = Math.atan2(2 * (q.w * q.y + q.x * q.z), 1 - 2 * (q.y * q.y + q.z * q.z));
            const pitch = Math.asin(Math.max(-1, Math.min(1, 2 * (q.w * q.x - q.z * q.y))));
            const deg = r => (r * 180 / Math.PI).toFixed(0);
            readout.textContent = `Yaw ${deg(yaw)}° / Pitch ${deg(pitch)}°`;
          }
        } catch (e) {}
        requestAnimationFrame(update);
      }
      update();
    }

    function setupDragArrow(id, axis, direction) {
      const el = document.getElementById(id);
      if (!el) return;
      let dragging = false;
      let lastX = 0, lastY = 0;
      el.addEventListener("pointerdown", (e) => {
        dragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
        el.setPointerCapture(e.pointerId);
        e.preventDefault();
      });
      el.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        if (axis === "yaw" && Math.abs(dx) > 1) nudgeYaw(dx * 0.22 * direction);
        if (axis === "pitch" && Math.abs(dy) > 1) nudgePitch(-dy * 0.22 * direction);
      });
      const endDrag = () => { dragging = false; };
      el.addEventListener("pointerup", endDrag);
      el.addEventListener("pointercancel", endDrag);
      el.addEventListener("pointerleave", endDrag);
    }

    function centerOnRegion(regionId) {
      const node = ix().byId.get(regionId);
      if (!node) return;
      const tx = node.fx || node.x || 0;
      const ty = node.fy || node.y || 0;
      const tz = node.fz || node.z || 0;
      const len = Math.hypot(tx, ty, tz) || 1;
      const controls = Graph.controls();
      if (controls) {
        controls.enabled = true;
        controls.enableRotate = true;
        controls.enableZoom = true;
        controls.enablePan = true;
        controls.target.set(tx, ty, tz);
        controls.update();
      }
      // Inside the graph, looking out at the region, with room to orbit
      Graph.cameraPosition(
        { x: (tx / len) * 80, y: (ty / len) * 80, z: (tz / len) * 80 },
        { x: tx, y: ty, z: tz },
        700
      );
    }

    function nudgeYaw(deltaDeg) {
      const cam = Graph.camera();
      if (!cam) return;
      const rad = deltaDeg * Math.PI / 180;
      // Rotate camera position strictly around world Y, keep up = (0,1,0)
      const pos = cam.position.clone();
      const cos = Math.cos(rad), sin = Math.sin(rad);
      const nx = pos.x * cos - pos.z * sin;
      const nz = pos.x * sin + pos.z * cos;
      cam.up.set(0, 1, 0);
      Graph.cameraPosition({ x: nx, y: pos.y, z: nz }, { x: 0, y: 0, z: 0 }, 0);
    }

    function nudgePitch(deltaDeg) {
      const cam = Graph.camera();
      if (!cam) return;
      const rad = deltaDeg * Math.PI / 180;
      const pos = cam.position.clone();
      const dist = pos.length() || 600;
      // Current spherical coords with up locked
      const yaw = Math.atan2(pos.x, pos.z);
      const currentPitch = Math.asin(Math.max(-1, Math.min(1, pos.y / dist)));
      const newPitch = Math.max(-1.4, Math.min(1.4, currentPitch + rad));
      const horiz = Math.cos(newPitch) * dist;
      cam.up.set(0, 1, 0);
      Graph.cameraPosition(
        {
          x: Math.sin(yaw) * horiz,
          y: Math.sin(newPitch) * dist,
          z: Math.cos(yaw) * horiz
        },
        { x: 0, y: 0, z: 0 },
        0
      );
    }

    function setupDragArrow(id, axis, direction) {
      const el = document.getElementById(id);
      if (!el) return;
      let dragging = false;
      let lastX = 0, lastY = 0;
      el.addEventListener("pointerdown", (e) => {
        dragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
        el.setPointerCapture(e.pointerId);
        e.preventDefault();
      });
      el.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        // Lower sensitivity and only apply meaningful movement
        if (axis === "yaw" && Math.abs(dx) > 1) nudgeYaw(dx * 0.25 * direction);
        if (axis === "pitch" && Math.abs(dy) > 1) nudgePitch(-dy * 0.25 * direction);
      });
      const endDrag = () => { dragging = false; };
      el.addEventListener("pointerup", endDrag);
      el.addEventListener("pointercancel", endDrag);
      el.addEventListener("pointerleave", endDrag);
    }

    // Gyro Reset view is the single overview control
    // Mono XYZ frame: faint axis lines through the origin
    function pinMainRegions() {
      if (window.__xyzFrame) return;
      const THREE = window.THREE || Graph.constructor?.THREE;
      // 3d-force-graph exposes scene; draw simple axis helpers via node-less approach
      const scene = Graph.scene();
      if (!scene || typeof THREE === "undefined") return;
      const matX = new THREE.LineBasicMaterial({ color: 0x664444 });
      const matY = new THREE.LineBasicMaterial({ color: 0x446644 });
      const matZ = new THREE.LineBasicMaterial({ color: 0x444466 });
      const len = 1800;
      function line(mat, a, b) {
        const g = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(...a), new THREE.Vector3(...b)
        ]);
        scene.add(new THREE.Line(g, mat));
      }
      line(matX, [-len, 0, 0], [len, 0, 0]);
      line(matY, [0, -len, 0], [0, len, 0]);
      line(matZ, [0, 0, -len], [0, 0, len]);
      window.__xyzFrame = true;
    }

    // Stronger spherical pinning + gentler forces so children orbit the trunk
    function pinMainRegions() {
      const regionIds = [
        "region_physical_world",
        "region_living_systems",
        "region_matter_energy",
        "region_info_comp",
        "region_human_activity",
        "region_methods_tools"
      ];
      const radius = 2800;
      const positions = [
        [0, radius, 0],
        [0, -radius, 0],
        [0, 0, radius],
        [radius, 0, 0],
        [0, 0, -radius],
        [-radius, 0, 0]
      ];
      regionIds.forEach((id, i) => {
        const node = ix().byId.get(id);
        if (node && positions[i]) {
          const [x, y, z] = positions[i];
          node.fx = x; node.fy = y; node.fz = z;
          node.x = x; node.y = y; node.z = z;
          // Place direct children outward from the start
          const children = fullData.nodes.filter(n => n.primary_parent === id);
          children.forEach((c, j) => {
            const angle = (j / Math.max(children.length, 1)) * Math.PI * 2;
            c.x = x + Math.cos(angle) * 320;
            c.y = y + Math.sin(angle) * 220;
            c.z = z + Math.sin(angle * 1.1) * 240;
            // Also place their children further out
            const grandchildren = fullData.nodes.filter(n => n.primary_parent === c.id);
            grandchildren.forEach((g, k) => {
              const a2 = angle + (k - grandchildren.length/2) * 0.4;
              g.x = c.x + Math.cos(a2) * 120;
              g.y = c.y + Math.sin(a2) * 80;
              g.z = c.z + Math.sin(a2) * 90;
            });
          });
        }
      });
    }

    let showBorders = false;
    function hemisphereAsNodes() {
      const nodes = [];
      const links = [];
      const regions = fullData.nodes.filter(n => n.node_type === "region");
      function dirOf(n) {
        const x = n.fx ?? n.x ?? 0, y = n.fy ?? n.y ?? 0, z = n.fz ?? n.z ?? 0;
        const l = Math.hypot(x, y, z) || 1;
        return { x: x / l, y: y / l, z: z / l, len: l };
      }
      function furthest(region) {
        let max = dirOf(region).len;
        const walk = (n) => {
          const d = Math.hypot(n.fx ?? n.x ?? 0, n.fy ?? n.y ?? 0, n.fz ?? n.z ?? 0);
          if (d > max) max = d;
          getDirectChildren(n).forEach(walk);
        };
        walk(region);
        return max + 180;
      }
      const dirs = regions.map(dirOf);
      regions.forEach((region, ri) => {
        const dir = dirs[ri];
        let nearest = Math.PI;
        dirs.forEach((o, i) => {
          if (i === ri) return;
          const dot = dir.x * o.x + dir.y * o.y + dir.z * o.z;
          const a = Math.acos(Math.max(-1, Math.min(1, dot)));
          if (a < nearest) nearest = a;
        });
        const half = (nearest / 2) * 0.97;
        const reach = furthest(region);
        const up = Math.abs(dir.y) < 0.9 ? { x: 0, y: 1, z: 0 } : { x: 1, y: 0, z: 0 };
        const ux = dir.y * up.z - dir.z * up.y, uy = dir.z * up.x - dir.x * up.z, uz = dir.x * up.y - dir.y * up.x;
        const ul = Math.hypot(ux, uy, uz) || 1;
        const u = { x: ux / ul, y: uy / ul, z: uz / ul };
        const v = { x: dir.y * u.z - dir.z * u.y, y: dir.z * u.x - dir.x * u.z, z: dir.x * u.y - dir.y * u.x };
        const edge = (a) => {
          const c = Math.cos(half), s = Math.sin(half);
          return {
            x: dir.x * c + (u.x * Math.cos(a) + v.x * Math.sin(a)) * s,
            y: dir.y * c + (u.y * Math.cos(a) + v.y * Math.sin(a)) * s,
            z: dir.z * c + (u.z * Math.cos(a) + v.z * Math.sin(a)) * s
          };
        };
        const outer = [];
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          const e = edge(a);
          const id = `sec_${region.id}_${i}`;
          nodes.push({ id, label: "", node_type: "border", x: e.x * reach, y: e.y * reach, z: e.z * reach });
          outer.push(id);
          let prev = null;
          for (let s = 1; s <= 3; s++) {
            const rid = `sec_${region.id}_r${i}_${s}`;
            const t = s / 3;
            nodes.push({ id: rid, label: "", node_type: "border", x: e.x * reach * t, y: e.y * reach * t, z: e.z * reach * t });
            if (prev) links.push({ source: prev, target: rid });
            prev = rid;
          }
          links.push({ source: prev, target: id });
        }
        outer.forEach((id, i) => links.push({ source: id, target: outer[(i + 1) % outer.length] }));
      });
      nodes.forEach(n => { n.fx = n.x; n.fy = n.y; n.fz = n.z; });
      return { nodes, links };
    }

    // Forces off — nodes are pinned
    Graph.d3Force("charge").strength(0);
    Graph.d3Force("link").distance(link => link.relation_type === "personal_comment_on" ? 50 : 160).strength(0);
    let notebookNotes = [];
    let notesReady = false;
    let notesFull = {};
    let notesFullLoaded = false;
    function loadNotes() {
      try { notebookNotes = JSON.parse(storeGet("sk_notes") || "[]"); }
      catch (e) { notebookNotes = []; }
      fetch("notes-index.json", { cache: "no-cache" }).then(r => r.json()).then(data => {
        const fileNotes = (data.notes || []).map(n => ({ ...n, __main: true, __index: true }));
        const localNotes = notebookNotes.filter(n => !n.__main);
        const byId = new Map();
        fileNotes.forEach(n => { if (n.id) byId.set(n.id, n); });
        localNotes.forEach(n => { if (n.id && !byId.has(n.id)) byId.set(n.id, { ...n, __main: false }); });
        notebookNotes = [...byId.values()];
        notesReady = true;
        saveNotes();
        renderNotebookList();
        if (searchTerm) runSearch();
      }).catch(() => { notesReady = true; });
    }
    function loadNotesFull() {
      if (notesFullLoaded) return Promise.resolve();
      return fetch("notes-full.json", { cache: "no-cache" }).then(r => r.json()).then(data => {
        notesFull = data;
        notesFullLoaded = true;
        notebookNotes.forEach(n => {
          if (n.id && notesFull[n.id]) {
            Object.assign(n, notesFull[n.id]);
            delete n.__index;
          }
        });
      }).catch(() => {});
    }
    function saveNotes() {
      const local = notebookNotes.filter(n => !n.__main);
      storeSet("sk_notes", JSON.stringify(local));
    }
    function exportLocalNotes() {
      const local = notebookNotes.filter(n => !n.__main);
      const blob = new Blob([JSON.stringify({ notes: local }, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "suggestions.json";
      a.click();
      setStatus(`Exported ${local.length} suggestions`);
    }
    function exportIcons() {
      const icons = {};
      fullData.nodes.forEach(n => {
        const saved = nodeIcon(n.id);
        if (saved?.icon || n.icon) {
          icons[n.id] = { icon: saved?.icon || n.icon, color: saved?.color || n.color || "" };
        }
      });
      const blob = new Blob([JSON.stringify(icons, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "icons.json";
      a.click();
      setStatus(`Exported ${Object.keys(icons).length} icons`);
    }
    let viewMode = "mushroom";
    function clearPins() {
      fullData.nodes.forEach(n => { delete n.fx; delete n.fy; delete n.fz; });
    }
    function enterView(mode) {
      viewMode = mode;
      isolateMode = mode === "isolate";
      polyMode = mode === "poly";
      geoMode = mode === "geo";
      showSecondaryParents = polyMode;
      if (window.__globe) window.__globe.visible = mode === "geo";
      document.getElementById("timeline-overlay")?.classList.toggle("open", mode === "timeline");
      clearPins();
      if (mode === "mushroom") {
        if (window.__mushroomPos) {
          fullData.nodes.forEach(n => {
            const s = window.__mushroomPos.get(n.id);
            if (!s) return;
            n.x = s.x; n.y = s.y; n.z = s.z; n.fx = s.fx; n.fy = s.fy; n.fz = s.fz;
          });
        } else { pinMainRegions(); applyMushroomLayout(); }
        showCanvas("mushroom");
        setStatus(`Mushroom — ${fullData.nodes.length} nodes`);
      }
      else if (mode === "isolate") { showCanvas("isolate"); setViewActive(); return; }
      else if (mode === "poly") { showCanvas("poly"); setViewActive(); return; }
      else if (mode === "geo") { showCanvas("geo"); setViewActive(); return; }
      applyFilter();
      if (mode === "isolate" || mode === "poly" || mode === "geo") pinIsolatedPositions();
      setViewActive();
      setStatus(`${mode} — ${Graph.graphData().nodes.length} nodes on screen`);
    }
    function iconHtml(icon, color) {
      if (!icon) return "•";
      if (String(icon).startsWith("ph:")) {
        return `<i class="ph-fill ph-${icon.slice(3)}" style="color:${color || '#e8e8e8'}"></i><span style="font-size:0;">•</span>`;
      }
      return `<span style="color:${color || '#e8e8e8'}">${icon}</span>`;
    }
    function rowIcon(node) {
      if (!node) return "•";
      const saved = nodeIcon(node.id);
      if (saved?.icon) return iconHtml(saved.icon, saved.color);
      if (node.icon) return iconHtml(node.icon, node.color);
      if (node.node_type === "region") return "▣";
      return "•";
    }
    function nodeIcon(id) {
      try { return JSON.parse(storeGet("sk_icon_" + id) || "null"); } catch (e) { return null; }
    }
    function setNodeIcon(id, icon, color) {
      storeSet("sk_icon_" + id, JSON.stringify({ icon, color }));
      const node = ix().byId.get(id);
      if (node) { node.icon = icon; node.color = color; }
      rebuildLookup();
    }
    function rebuildLookup() {
      window.__lookup = fullData.nodes.map(n => {
        const parent = ix().byId.get(n.primary_parent);
        return {
          id: n.id,
          label: n.label || "",
          parent: parent ? parent.label : "",
          parent_id: n.primary_parent || "",
          type: n.node_type || "",
          overview: n.overview || n.description || "",
          tags: n.tags || [],
          icon: n.icon || "",
          color: n.color || ""
        };
      });
    }
    function backlinkCount(node) {
      return notesForNode(node).backlinks.length;
    }
    function nodeRow(node) {
      const selected = lastClickedNode && lastClickedNode.id === node.id ? " selected" : "";
      const count = backlinkCount(node);
      const hasNotes = notesForNode(node).attached.length > 0;
      const mark = hasNotes ? `<span class="nb-count" title="Has notes">✎</span>` : "";
      return `<div class="nb-row${selected}" data-node-id="${node.id}"><span class="nb-icon" data-edit-icon="${node.id}" title="Click the mark to change this icon" style="cursor:pointer; display:inline-flex; align-items:center; justify-content:center; min-width:20px; min-height:20px;">${rowIcon(node) || "•"}</span><span style="flex:1;">${node.label}</span>${mark}${count ? `<span class="nb-count">${count}</span>` : ""}<button class="nb-add" data-add="${node.id}" title="New note on this">+</button></div>`;
    }
    function addBlock(text = "") {
      const box = document.getElementById("note-blocks");
      const row = document.createElement("div");
      row.className = "note-block-row";
      const ta = document.createElement("textarea");
      ta.className = "note-block";
      ta.placeholder = "Type / for a block, or just write";
      ta.value = text;
      const fit = () => { ta.style.height = "auto"; ta.style.height = ta.scrollHeight + "px"; };
      ta.addEventListener("input", fit);
      requestAnimationFrame(fit);
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "block-remove";
      remove.textContent = "×";
      remove.title = "Remove block";
      remove.onclick = () => row.remove();
      row.appendChild(ta);
      row.appendChild(remove);
      box.appendChild(row);
      return ta;
    }
    function readBlocks() {
      return [...document.querySelectorAll("#note-blocks .note-block")].map(el => el.value.trim()).filter(Boolean);
    }
    function renderReading(note) {
      const view = document.getElementById("note-read");
      if (!view) return;
      const blocks = note?.blocks?.length ? note.blocks : (note?.content ? note.content.split(/\n\n+/) : []);
      const byLabel = {};
      (fullData.nodes || []).forEach(n => { if (n.label) byLabel[n.label.toLowerCase()] = n; });
      const esc = s => String(s).replace(/&/g, "&").replace(/</g, "<").replace(/>/g, ">");
      view.innerHTML = blocks.map(b => {
        const text = typeof b === "string" ? b : (b.text || "");
        const html = esc(text).replace(/\[\[([^\]]+)\]\]/g, (m, name) => {
          const node = byLabel[name.toLowerCase()];
          return node
            ? `<span class="mention" data-open="${node.id}" style="color:#8ab; cursor:pointer; border-bottom:1px dotted #8ab;">${esc(name)}</span>`
            : esc(name);
        });
        return `<p style="margin:0 0 10px;">${html}</p>`;
      }).join("");
      view.querySelectorAll(".mention").forEach(el => {
        el.onclick = () => {
          const node = ix().byId.get(el.dataset.open);
          if (!node) return;
          lastClickedNode = node;
          treeRootId = node.node_type === "region" ? node.id : (node.primary_parent || node.id);
          expandedPath = [];
          showNodeDetails(node);
          if (viewMode === "mushroom") openBranch(node);
          else focusOn(node);
          renderNotebookList();
          applyFilter();
          setStatus(`Opened ${node.label}`);
        };
      });
    }
    function showReading(on) {
      const view = document.getElementById("note-read");
      const box = document.getElementById("note-blocks");
      const add = document.getElementById("btn-add-block");
      const btn = document.getElementById("btn-read-toggle");
      if (!view) return;
      view.style.display = on ? "block" : "none";
      if (box) box.style.display = on ? "none" : "";
      if (add) add.style.display = on ? "none" : "";
      if (btn) btn.textContent = on ? "Edit" : "Read";
    }
    function fillEditor(note) {
      if (note && mushroomAll) {
        mushroomAll = false;
        mushroomOpen = new Set((fullData.nodes || []).filter(n => n.node_type === "region").map(n => n.id));
        mushroomTip = null;
        applyFilter();
      }
      document.getElementById("note-title").value = note?.title || note?.label || "";
      const icon = document.getElementById("note-icon");
      const color = document.getElementById("note-color");
      if (icon) icon.value = note?.icon || "";
      if (color) color.value = note?.color || "#6dbf6d";
      const badge = document.getElementById("note-icon-btn");
      if (badge) {
        badge.textContent = note?.icon || "●";
        badge.style.background = note?.color || "#333";
      }
      document.getElementById("note-type").value = note?.props?.type || "";
      document.getElementById("note-source").value = note?.props?.source || "";
      document.getElementById("note-location").value = note?.props?.location || "";
      document.getElementById("note-evidence").value = note?.props?.evidence || "";
      document.getElementById("note-status").value = note?.props?.status || (note ? "" : "unreviewed");
      document.getElementById("note-date").value = note?.props?.date || "";
      document.getElementById("note-confidence").value = note?.props?.confidence || "";
      const who = note?.updatedBy || note?.createdBy || "";
      document.getElementById("note-author").textContent = who ? `By ${who}` : "New page — will be marked as Hunter";
      const prev = document.getElementById("note-previous");
      if (prev) {
        const old = note?.previous || [];
        prev.innerHTML = old.length
          ? `<button type="button" id="btn-previous" style="background:transparent; color:#8a8a8a; padding:0;">Previous (${old.length})</button><div id="previous-body" style="display:none; color:#8b95a7; font-size:13px; margin-top:6px;"></div>`
          : "";
        document.getElementById("btn-previous")?.addEventListener("click", () => {
          const body = document.getElementById("previous-body");
          const open = body.style.display !== "none";
          body.style.display = open ? "none" : "block";
          if (!open) body.innerHTML = old.map(p => `<div style="margin:8px 0;"><div>${(p.at || "").slice(0, 10)} · ${p.by || ""}</div><div>${(p.content || "").slice(0, 400)}</div></div>`).join("");
        });
      }
      const box = document.getElementById("note-blocks");
      box.innerHTML = "";
      const blocks = note?.blocks?.length ? note.blocks : (note?.content ? note.content.split(/\n\n+/) : [""]);
      blocks.forEach(b => addBlock(typeof b === "string" ? b : b.text || ""));
      if (!box.children.length) addBlock("");
      renderReading(note);
      showReading(!!note);
      document.getElementById("note-editor-wrap").classList.add("open");
    }
    function clearEditor() {
      fillEditor(null);
      noteMentionIds = new Set();
    }
    function brightenMentions(text) {
      noteMentionIds = new Set();
      const labels = [...String(text || "").matchAll(/\[\[([^\]]+)\]\]/g)].map(m => m[1].toLowerCase());
      fullData.nodes.forEach(n => {
        if (n.label && labels.includes(n.label.toLowerCase())) noteMentionIds.add(n.id);
      });
      applyFilter();
    }
    function noteMentions(note, node) {
      if (!note || !node || !note.content) return false;
      return note.content.toLowerCase().includes(`[[${(node.label || "").toLowerCase()}]]`);
    }
    function notesForNode(node) {
      if (!node) return { attached: [], backlinks: [] };
      const attached = notebookNotes.filter(n => n.nodeId === node.id);
      const backlinks = notebookNotes.filter(n => n.nodeId !== node.id && noteMentions(n, node));
      return { attached, backlinks };
    }
    loadNotes();

    document.getElementById("search-toggle").onclick = () => {
      const row = document.getElementById("search-row");
      const opening = !row.classList.contains("open");
      row.classList.toggle("open");
      document.getElementById("ui").classList.toggle("search-open", row.classList.contains("open"));
      if (opening) {
        if (searchTerm) renderSearchNotes();
        document.getElementById("search-input")?.focus();
      } else {
        document.getElementById("search-notes").classList.remove("has-hits");
        document.getElementById("search-notes").style.display = "";
        document.getElementById("search-split").classList.remove("show");
      }
    };
    document.getElementById("btn-tree-view").onclick = () => {
      if (!window.__graphReady) { setStatus("Still loading the graph"); return; }
      const panel = document.getElementById("notebook-panel");
      treeMode = !treeMode;
      document.getElementById("btn-tree-view").style.background = treeMode ? "#2a3a5c" : "";
      if (treeMode) {
        panel.classList.add("open");
        document.getElementById("ui").classList.add("notes-open");
        renderUnfoldTree();
        setStatus("Tree");
      } else {
        renderNotebookList();
        setStatus("Regions");
      }
    };
    document.getElementById("btn-notebook").onclick = () => {
      if (!window.__graphReady) { setStatus("Still loading the graph"); return; }
      treeMode = false;
      document.getElementById("btn-tree-view").style.background = "";
      const panel = document.getElementById("notebook-panel");
      const wrap = document.getElementById("note-editor-wrap");
      const opening = !panel.classList.contains("open");
      panel.classList.toggle("open");
      document.getElementById("ui").classList.toggle("notes-open", panel.classList.contains("open"));
      if (opening) {
        if (window.__notesFirstOpen !== false) {
          window.__notesFirstOpen = false;
        }
        const note = window.__lastNoteId && notebookNotes.find(n => n.id === window.__lastNoteId);
        const stillHere = note && (!treeRootId || note.nodeId === treeRootId || note.nodeId === lastClickedNode?.id);
        if (stillHere) {
          wrap.dataset.noteId = note.id;
          fillEditor(note);
          wrap.classList.add("open");
        } else {
          wrap.classList.remove("open");
        }
        wrap.style.display = "";
        renderNotebookList();
        applyFilter();
      } else {
        if (wrap.classList.contains("open") || wrap.style.display === "block") {
          window.__lastNoteId = wrap.dataset.noteId || window.__lastNoteId || null;
        }
        wrap.classList.remove("open");
        wrap.style.display = "";
        applyFilter();
      }
    };
    document.getElementById("btn-tree-toggle").onclick = () => {
      const panel = document.getElementById("poly-job");
      const open = panel.style.display !== "none";
      if (open) {
        panel.style.display = "none";
        document.getElementById("poly-job-2").style.display = "none";
        document.getElementById("btn-tree-toggle").style.background = "";
        return;
      }
      placePolyJob();
      fillPolyJob(lastClickedNode);
      document.getElementById("btn-tree-toggle").style.background = "#2a3a5c";
    };
    function placePolyJob() {
      const ui = document.getElementById("ui");
      const panel = document.getElementById("poly-job");
      const r = ui.getBoundingClientRect();
      const left = Math.min(r.right + 12, window.innerWidth - 360);
      panel.style.left = left + "px";
      panel.style.top = r.top + "px";
      const second = document.getElementById("poly-job-2");
      if (second.style.display !== "none") {
        second.style.left = (left + 352) + "px";
        second.style.top = r.top + "px";
      }
    }
    document.getElementById("view-dock-toggle").onclick = () => {
      const dock = document.getElementById("view-dock");
      const btn = document.getElementById("view-dock-toggle");
      dock.classList.toggle("collapsed");
      btn.textContent = dock.classList.contains("collapsed") ? "+" : "−";
    };
    document.getElementById("timeline-collapse")?.addEventListener("click", () => {
      const overlay = document.getElementById("timeline-overlay");
      const btn = document.getElementById("timeline-collapse");
      overlay.classList.toggle("collapsed");
      btn.textContent = overlay.classList.contains("collapsed") ? "+" : "−";
    });
    document.getElementById("timeline-overlay-close").onclick = () => {
      document.getElementById("timeline-overlay").classList.remove("open");
    };
    document.getElementById("timeline-overlay-mode")?.addEventListener("change", renderTimelineOverlay);

    function renderTimelineOverlay() {
      const track = document.getElementById("timeline-track");
      const title = document.getElementById("timeline-overlay-title");
      const detail = document.getElementById("timeline-overlay-detail");
      const mode = document.getElementById("timeline-overlay-mode")?.value || "entered_at";
      if (!track) return;
      const root = treeRootId ? ix().byId.get(treeRootId) : lastClickedNode;
      title.textContent = root ? `${root.label} — journey` : "Timeline";
      // Collect events for the root and its direct children
      const scope = root ? [root, ...getDirectChildren(root)] : fullData.nodes;
      const events = [];
      scope.forEach(n => {
        let date = null;
        if (n.timeline_events) {
          const ev = n.timeline_events.find(e => e.type === mode);
          if (ev) date = ev.date;
        }
        if (!date && n[mode]) date = n[mode];
        if (date && /^\d{4}/.test(String(date))) {
          events.push({ node: n, year: parseInt(String(date).slice(0, 4)), label: n.label });
        }
      });
      if (!events.length) {
        track.innerHTML = "";
        detail.textContent = "No dated events in this mode for the current topic.";
        return;
      }
      events.sort((a, b) => a.year - b.year);
      const minY = events[0].year, maxY = events[events.length - 1].year;
      const span = Math.max(maxY - minY, 1);
      track.innerHTML = events.map(ev => {
        const pct = ((ev.year - minY) / span) * 100;
        return `<div class="tl-marker" style="left:${pct}%;" data-year="${ev.year}" data-label="${ev.label}" title="${ev.year}: ${ev.label}"><span>${ev.year}</span></div>`;
      }).join("");
      detail.textContent = `${events.length} events · ${minY}–${maxY}`;
      track.querySelectorAll(".tl-marker").forEach(m => {
        m.onclick = () => {
          detail.textContent = `${m.dataset.year}: ${m.dataset.label}`;
          const node = fullData.nodes.find(n => n.label === m.dataset.label);
          if (node) {
            lastClickedNode = node;
            showNodeDetails(node);
          }
        };
      });
    }

    function renderTimeline() {
      const list = document.getElementById("timeline-list");
      const mode = document.getElementById("timeline-mode")?.value || "entered_at";
      if (!list || !fullData.nodes) return;
      const items = [];
      fullData.nodes.forEach(n => {
        // Support both flat fields and a timeline_events array
        let date = null;
        if (n.timeline_events && Array.isArray(n.timeline_events)) {
          const ev = n.timeline_events.find(e => e.type === mode);
          if (ev) date = ev.date;
        }
        if (!date && n[mode]) date = n[mode];
        if (date) items.push({ ...n, date: String(date).slice(0, 10), mode });
      });
      items.sort((a, b) => a.date.localeCompare(b.date));
      const groups = {};
      items.forEach(n => {
        if (!groups[n.date]) groups[n.date] = [];
        groups[n.date].push(n);
      });
      const modeLabel = document.getElementById("timeline-mode")?.selectedOptions[0]?.text || mode;
      list.innerHTML = Object.keys(groups).length
        ? Object.keys(groups).map(date => {
            const nodes = groups[date].map(n =>
              `<div style="margin:2px 0 2px 12px; cursor:pointer; font-size:12.5px;" data-node-id="${n.id}">• ${n.label}</div>`
            ).join("");
            return `<div style="margin:6px 0;"><strong style="color:#8ab;">${date}</strong>${nodes}</div></div>`;
          }).join("")
        : `<em style='color:#666;'>No events for “${modeLabel}” yet</em>`;
      list.querySelectorAll("[data-node-id]").forEach(el => {
        el.onclick = () => {
          const node = ix().byId.get(el.dataset.nodeId);
          if (node) {
            lastClickedNode = node;
            showNodeDetails(node);
            setStatus(`Timeline: ${node.label}`);
          }
        };
      });
    }

    document.getElementById("timeline-mode")?.addEventListener("change", renderTimeline);
    document.getElementById("gyro-collapse").onclick = () => {
      const gyro = document.getElementById("gyro");
      const btn = document.getElementById("gyro-collapse");
      gyro.classList.toggle("collapsed");
      btn.textContent = gyro.classList.contains("collapsed") ? "+" : "−";
    };
    document.getElementById("btn-toggle-editor")?.addEventListener("click", (e) => {
      e.stopPropagation();
      const wrap = document.getElementById("note-editor-wrap");
      delete wrap.dataset.noteId;
      fillEditor(null);
      wrap.classList.add("open");
    });
    const phosphorIcons = ["acorn","atom","globe","book","user","flask","lightning","cube","star","map-pin","house","flag","sun","moon","gear","calendar","clock","link","image","music-note","code","heart","stack","leaf","tree","brain","buildings","city","mountains","waves","drop","fire","planet","rocket","microscope","dna","paw-print","fish","bird","flower","carrot","coffee","fork-knife","soccer-ball","basketball","barbell","camera","video-camera","newspaper","chat-circle","envelope","phone","car","airplane","train","boat","bicycle","bank","coins","chart-line","cpu","robot","lightbulb","compass","binoculars","pencil","notebook","graduation-cap","scales","gavel","church","factory","warehouse","package","tag","bookmark","quotes","megaphone","shield","key","lock","eye","hand","footprints","heartbeat","stethoscope","pill","virus","bug","cloud","snowflake","thermometer","wind","anchor","bridge","storefront","shopping-cart","gift","trophy","medal","target","crosshair","orbit","cat","dog","horse","cow","apple","avocado","bread","cake","beer-stein","wine","guitar","piano-keys","film-strip","television","game-controller","puzzle-piece","magnet","infinity","sigma","function","math-operations","ruler","paint-brush","palette","scissors","hammer","wrench","nut","screwdriver","hard-hat","crane","truck","bus","taxi","motorcycle","train-simple","sailboat","anchor-simple","lifebuoy","lighthouse","mountains-simple","island","park","tree-evergreen","flower-lotus","butterfly","bee","bug-beetle","dna","test-tube","eyedropper","first-aid","hospital","ambulance","baby","person","users","handshake","crown","diamond","gem","coin","currency-dollar","credit-card","receipt","barcode","qr-code","wifi","bluetooth","battery-full","plug","power","lightbulb-filament","sun-horizon","moon-stars","cloud-rain","cloud-snow","cloud-lightning","tornado","volcano","meteor","asterisk","sparkle","shooting-star","planet","rocket-launch","satellite","telescope","binoculars","map-trifold","compass-rose","navigation-arrow","path","road-horizon","traffic-cone","signpost","buildings","building-office","house-line","warehouse","factory","bank","storefront","shopping-bag","basket","gift","package","archive","folder","file-text","book-open","books","bookmark-simple","quotes","article","newspaper","megaphone","microphone","headphones","speaker-high","video-camera","camera","image","film-slate","palette","pen-nib","pencil-line","highlighter","eraser","notebook","clipboard-text","check-square","list-checks","calendar-blank","clock","alarm","hourglass","timer","bell","chat-circle-dots","envelope-simple","phone","device-mobile","desktop","laptop","keyboard","mouse","cpu","database","cloud","code","terminal","git-branch","link","share-network","globe-hemisphere-west","globe-hemisphere-east","flag","flag-banner","star","heart","smiley","thumbs-up","eye","lock","key","shield-check","warning","info","question","plus","minus","x","check"];
    const emojis = ["●","◆","▲","■","★","✎","⌂","⚑","☀","☾","◎","◇","▾","＋","○","✦"];
    const colors = ["#3d8bfd","#2ea043","#e5534b","#d4a017","#8b5cf6","#e8e8e8","#f0883e","#1f6feb","#db61a2","#39c5bb","#c9a227","#ff6b35","#22c55e","#ef4444","#f59e0b","#6366f1","#ec4899","#14b8a6","#84cc16","#f97316","#06b6d4","#a855f7","#64748b","#ffffff"];
    const grid = document.getElementById("emoji-grid");
    const colorRow = document.getElementById("color-row");
    if (grid) {
      function paintIcons(q = "") {
        const term = q.toLowerCase();
        grid.innerHTML = phosphorIcons.filter(n => !term || n.includes(term)).map(name => `<button type="button" data-icon="${name}" title="${name}" style="background:transparent; color:#e8e8e8; padding:6px; font-size:20px;"><i class="ph-fill ph-${name}"></i></button>`).join("");
        bindPicker();
      }
      paintIcons();
      document.getElementById("icon-search")?.addEventListener("input", (e) => paintIcons(e.target.value));
      colorRow.innerHTML = colors.map(c => `<button type="button" data-color="${c}" style="width:18px; height:18px; border-radius:50%; background:${c}; padding:0;"></button>`).join("");
      document.querySelectorAll("#icon-picker [data-tab]").forEach(tab => {
        tab.onclick = (e) => {
          e.stopPropagation();
          const icons = tab.dataset.tab === "icons";
          grid.innerHTML = icons
            ? phosphorIcons.map(name => `<button type="button" data-icon="${name}" title="${name}" style="background:transparent; color:#e8e8e8; padding:4px;"><i class="ph-fill ph-${name}"></i></button>`).join("")
            : emojis.map(em => `<button type="button" data-emoji="${em}" style="background:transparent; font-size:16px; padding:2px;">${em}</button>`).join("");
          bindPicker();
        };
      });
      function bindPicker() {
        grid.querySelectorAll("[data-icon], [data-emoji]").forEach(btn => {
          btn.onclick = (e) => {
            e.stopPropagation();
            const value = btn.dataset.icon ? `ph:${btn.dataset.icon}` : btn.dataset.emoji;
            document.getElementById("note-icon").value = value;
            document.getElementById("note-icon-btn").innerHTML = btn.dataset.icon ? `<i class="ph-fill ph-${btn.dataset.icon}"></i>` : value;
            if (window.__iconTarget) {
              setNodeIcon(window.__iconTarget, value, document.getElementById("note-color").value);
              renderNotebookList();
            }
          };
        });
      }
      bindPicker();
      document.getElementById("note-icon-btn").onclick = (e) => {
        e.stopPropagation();
        window.__iconTarget = null;
        const picker = document.getElementById("icon-picker");
        const btn = e.currentTarget.getBoundingClientRect();
        picker.style.display = "block";
        picker.style.left = Math.min(btn.left, window.innerWidth - 360) + "px";
        picker.style.top = Math.min(btn.bottom + 8, window.innerHeight - 320) + "px";
      };
      colorRow.querySelectorAll("[data-color]").forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          document.getElementById("note-color").value = btn.dataset.color;
          document.getElementById("note-icon-btn").style.background = btn.dataset.color;
          if (window.__iconTarget) {
            const current = nodeIcon(window.__iconTarget);
            setNodeIcon(window.__iconTarget, current?.icon || document.getElementById("note-icon").value, btn.dataset.color);
            renderNotebookList();
          }
        };
      });
    }
    document.getElementById("btn-props").onclick = () => {
      document.getElementById("note-props").classList.toggle("open");
    };
    document.getElementById("btn-toggle-chain").onclick = () => {
      const settings = document.getElementById("more-settings");
      settings.style.display = settings.style.display === "none" ? "block" : "none";
    };
    let isolateMode = false;
    let isolateRootId = null;
    let geoMode = false;

    function owningRegion(node) {
      let cur = node;
      const seen = new Set();
      while (cur && !seen.has(cur.id)) {
        seen.add(cur.id);
        if (cur.node_type === "region") return cur;
        cur = ix().byId.get(cur.primary_parent);
      }
      return null;
    }
    function fenceFor(region) {
      const regions = fullData.nodes.filter(n => n.node_type === "region");
      const dx = region.fx ?? region.x ?? 0, dy = region.fy ?? region.y ?? 0, dz = region.fz ?? region.z ?? 0;
      const len = Math.hypot(dx, dy, dz) || 1;
      const dir = { x: dx / len, y: dy / len, z: dz / len };
      let nearest = Math.PI;
      regions.forEach(o => {
        if (o.id === region.id) return;
        const ox = o.fx ?? o.x ?? 0, oy = o.fy ?? o.y ?? 0, oz = o.fz ?? o.z ?? 0;
        const ol = Math.hypot(ox, oy, oz) || 1;
        const dot = dir.x * ox / ol + dir.y * oy / ol + dir.z * oz / ol;
        const a = Math.acos(Math.max(-1, Math.min(1, dot)));
        if (a < nearest) nearest = a;
      });
      return { dir, half: (nearest / 2) * 0.99 };
    }
    function pullInsideFence(pos, region) {
      if (!region) return pos;
      const fence = fenceFor(region);
      const len = Math.hypot(pos.x, pos.y, pos.z) || 1;
      const dir = { x: pos.x / len, y: pos.y / len, z: pos.z / len };
      const dot = Math.max(-1, Math.min(1, dir.x * fence.dir.x + dir.y * fence.dir.y + dir.z * fence.dir.z));
      const ang = Math.acos(dot);
      if (ang <= fence.half || ang < 0.001) return pos;
      const t = fence.half / ang;
      const nx = fence.dir.x * (1 - t) + dir.x * t;
      const ny = fence.dir.y * (1 - t) + dir.y * t;
      const nz = fence.dir.z * (1 - t) + dir.z * t;
      const nl = Math.hypot(nx, ny, nz) || 1;
      return { x: nx / nl * len, y: ny / nl * len, z: nz / nl * len };
    }
    window.guardRail = function(node, pos) {
      return pullInsideFence(pos, owningRegion(node) || owningRegion({ primary_parent: node && node.id }));
    };

    function applyMushroomLayout() {
      const regions = fullData.nodes.filter(n => n.node_type === "region");
      const stem = 1040;
      const capR = 520;
      function norm(v) {
        const l = Math.hypot(v.x, v.y, v.z) || 1;
        return { x: v.x / l, y: v.y / l, z: v.z / l };
      }
      function cross(a, b) {
        return { x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x };
      }
      function basis(dir) {
        const up = Math.abs(dir.y) < 0.9 ? { x: 0, y: 1, z: 0 } : { x: 1, y: 0, z: 0 };
        const u = norm(cross(dir, up));
        const v = norm(cross(dir, u));
        return { u, v };
      }
      function subtreeDepth(node, seen = new Set()) {
        if (!node || seen.has(node.id)) return 0;
        seen.add(node.id);
        const kids = getDirectChildren(node);
        if (!kids.length) return 1;
        return 1 + Math.max(...kids.map(k => subtreeDepth(k, seen)));
      }
      function evenAngles(count) {
        if (count <= 0) return [];
        if (count === 1) return [0];
        const order = [0];
        const used = new Set([0]);
        const opp = Math.round(count / 2) % count;
        if (!used.has(opp)) { order.push(opp); used.add(opp); }
        while (order.length < count) {
          let best = -1, bestMin = -1;
          for (let i = 0; i < count; i++) {
            if (used.has(i)) continue;
            let minD = Infinity;
            for (const j of order) {
              const d = Math.min(Math.abs(i - j), count - Math.abs(i - j));
              if (d < minD) minD = d;
            }
            if (minD > bestMin) { bestMin = minD; best = i; }
          }
          order.push(best);
          used.add(best);
        }
        return order.map(i => (i / count) * Math.PI * 2);
      }
      const takenRays = new Set();
      function rayKey(dir) {
        return [dir.x, dir.y, dir.z].map(v => Math.round(v * 48)).join(",");
      }
      function freeRay(ideal) {
        // Prefer the mushroom's own direction; only step aside if that ray is taken
        let best = ideal, bestScore = -1;
        for (let k = 0; k < 16; k++) {
          const spin = (k === 0 ? 0 : (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 0.06);
          const c = Math.cos(spin), s = Math.sin(spin);
          const d = norm({
            x: ideal.x * c - ideal.z * s,
            y: ideal.y,
            z: ideal.x * s + ideal.z * c
          });
          const key = rayKey(d);
          if (!takenRays.has(key)) {
            takenRays.add(key);
            return d;
          }
          if (k === 0) bestScore = 0;
        }
        takenRays.add(rayKey(best));
        return best;
      }
      function placeChildren(parent, outward, depth, phase) {
        const kids = getDirectChildren(parent);
        if (!kids.length) return;
        const deep = new Map(kids.map(k => [k, subtreeDepth(k)]));
        kids.sort((a, b) => deep.get(b) - deep.get(a));
        const px = parent.fx ?? parent.x ?? 0, py = parent.fy ?? parent.y ?? 0, pz = parent.fz ?? parent.z ?? 0;
        const { u, v } = basis(outward);
        const gap = depth === 0 ? 800 : Math.max(500, 700 - depth * 60);
        const stemHere = depth === 0 ? 1400 : 1000 + depth * 400;
        const cols = Math.ceil(Math.sqrt(kids.length));
        const rows = Math.ceil(kids.length / cols);
        kids.forEach((n, i) => {
          const col = i % cols;
          const row = Math.floor(i / cols);
          const ox = (col - (cols - 1) / 2) * gap;
          const oy = (row - (rows - 1) / 2) * gap;
          const dist = Math.hypot(ox, oy);
          const maxDist = Math.hypot((cols - 1) / 2 * gap, (rows - 1) / 2 * gap) || 1;
          const pull = 0.7 + 0.3 * Math.sqrt(dist / maxDist);
          let pos = {
            x: px + outward.x * stemHere + u.x * ox * pull + v.x * oy * pull,
            y: py + outward.y * stemHere + u.y * ox * pull + v.y * oy * pull,
            z: pz + outward.z * stemHere + u.z * ox * pull + v.z * oy * pull
          };
          const region = owningRegion(parent.node_type === "region" ? parent : parent);
          pos = pullInsideFence(pos, region);
          n.x = pos.x; n.y = pos.y; n.z = pos.z;
          n.fx = n.x; n.fy = n.y; n.fz = n.z;
          const lx = n.x - px, ly = n.y - py, lz = n.z - pz;
          const ll = Math.hypot(lx, ly, lz) || 1;
          placeChildren(n, { x: lx / ll, y: ly / ll, z: lz / ll }, depth + 1, 0);
        });
      }
      regions.forEach(region => {
        const px = region.fx ?? region.x ?? 0, py = region.fy ?? region.y ?? 0, pz = region.fz ?? region.z ?? 0;
        placeChildren(region, norm({ x: px, y: py, z: pz }), 0, 0);
      });
      if (typeof Graph.d3AlphaTarget === "function") Graph.d3AlphaTarget(0);
    }

    function nodeKinds(n) {
      const tags = (n.tags || []).map(t => String(t).toLowerCase());
      const text = `${n.label || ""} ${n.description || ""}`.toLowerCase();
      const kinds = new Set();
      const has = (words) => tags.some(t => words.includes(t)) || words.some(w => text.includes(w));
      if (has(["person", "people", "human", "scientist", "author"])) kinds.add("people");
      if (has(["place", "places", "location", "geography", "city", "continent", "country"])) kinds.add("places");
      if (has(["website", "url", "site", "web", "webpage"]) || /https?:\/\//.test(text)) kinds.add("websites");
      if (has(["quote", "quotes"])) kinds.add("quotes");
      if (has(["material", "materials"])) kinds.add("material");
      if (has(["money", "finance", "currency", "economy", "bank", "dollar", "price"])) kinds.add("money");
      if (has(["social media", "twitter", "instagram", "facebook", "tiktok", "youtube"])) kinds.add("social");
      if (has(["technology", "software", "computer", "device", "electronics"])) kinds.add("technology");
      if (has(["sport", "sports", "athlete", "team", "league"])) kinds.add("sports");
      if (has(["language", "linguistic", "grammar", "dialect"])) kinds.add("language");
      if (has(["food", "cuisine", "restaurant", "cooking", "meal"])) kinds.add("food");
      if (has(["entertainment", "movie", "film", "music", "show", "game"])) kinds.add("entertainment");
      if (has(["webpage", "web page", "website", "url", "site"]) || /https?:\/\//.test(text)) kinds.add("webpages");
      if (has(["book", "books", "reading", "novel", "textbook", "paper"])) kinds.add("books");
      if (has(["product", "products", "item", "goods", "merchandise"])) kinds.add("products");
      return kinds;
    }
    function nodeKind(n) {
      return [...nodeKinds(n)][0] || "";
    }

    function layoutIsolated(region, childOf) {
      const kidsOf = childOf || (node => fullData.nodes.filter(n => n.primary_parent === node.id));
      // Keep the region where it is. It is the hub, not a cap.
      const hx = region.fx ?? region.x ?? 0;
      const hy = region.fy ?? region.y ?? 0;
      const hz = region.fz ?? region.z ?? 0;
      region.x = hx; region.y = hy; region.z = hz;
      region.fx = hx; region.fy = hy; region.fz = hz;
      const stem = 1100;
      const capR = 220;
      function norm(v) {
        const l = Math.hypot(v.x, v.y, v.z) || 1;
        return { x: v.x / l, y: v.y / l, z: v.z / l };
      }
      function basis(dir) {
        const up = Math.abs(dir.y) < 0.9 ? { x: 0, y: 1, z: 0 } : { x: 1, y: 0, z: 0 };
        const c = { x: dir.y * up.z - dir.z * up.y, y: dir.z * up.x - dir.x * up.z, z: dir.x * up.y - dir.y * up.x };
        const u = norm(c);
        const v = norm({ x: dir.y * u.z - dir.z * u.y, y: dir.z * u.x - dir.x * u.z, z: dir.x * u.y - dir.y * u.x });
        return { u, v };
      }
      function subtreeDepth(node, seen = new Set()) {
        if (!node || seen.has(node.id)) return 0;
        seen.add(node.id);
        const kids = kidsOf(node);
        if (!kids.length) return 1;
        return 1 + Math.max(...kids.map(k => subtreeDepth(k, seen)));
      }
      function evenAngles(count) {
        if (count <= 0) return [];
        if (count === 1) return [0];
        const order = [0];
        const used = new Set([0]);
        const opp = Math.round(count / 2) % count;
        if (!used.has(opp)) { order.push(opp); used.add(opp); }
        while (order.length < count) {
          let best = -1, bestMin = -1;
          for (let i = 0; i < count; i++) {
            if (used.has(i)) continue;
            let minD = Infinity;
            for (const j of order) {
              const d = Math.min(Math.abs(i - j), count - Math.abs(i - j));
              if (d < minD) minD = d;
            }
            if (minD > bestMin) { bestMin = minD; best = i; }
          }
          order.push(best);
          used.add(best);
        }
        return order.map(i => (i / count) * Math.PI * 2);
      }
      function spherePoint(i, n, radius) {
        const y = 1 - ((i + 0.5) / n) * 2;
        const ringR = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        return {
          x: Math.cos(theta) * ringR * radius,
          y: y * radius,
          z: Math.sin(theta) * ringR * radius
        };
      }
      function place(parent, outward, depth) {
        const kids = kidsOf(parent).slice().sort((a, b) => subtreeDepth(b) - subtreeDepth(a));
        if (!kids.length) return;
        const ox = parent.fx ?? parent.x ?? 0;
        const oy = parent.fy ?? parent.y ?? 0;
        const oz = parent.fz ?? parent.z ?? 0;
        if (depth === 0) {
          const pts = kids.map((_, i) => spherePoint(i, kids.length, stem));
          kids.forEach((n, i) => {
            const o = pts[i];
            n.x = ox + o.x; n.y = oy + o.y; n.z = oz + o.z;
            n.fx = n.x; n.fy = n.y; n.fz = n.z;
            place(n, norm(o), 1);
          });
          return;
        }
        const { u, v } = basis(outward);
        const angles = evenAngles(kids.length);
        const step = depth >= 2 ? stem + 280 : stem;
        const ring = depth === 1 ? capR * 1.4 : capR;
        kids.forEach((n, i) => {
          const a = angles[i];
          n.x = ox + outward.x * step + (u.x * Math.cos(a) + v.x * Math.sin(a)) * ring;
          n.y = oy + outward.y * step + (u.y * Math.cos(a) + v.y * Math.sin(a)) * ring;
          n.z = oz + outward.z * step + (u.z * Math.cos(a) + v.z * Math.sin(a)) * ring;
          n.fx = n.x; n.fy = n.y; n.fz = n.z;
          place(n, norm({ x: n.x - ox, y: n.y - oy, z: n.z - oz }), depth + 1);
        });
      }
      place(region, { x: 0, y: 1, z: 0 }, 0);
    }

    function pinIsolatedPositions() {
      const byId = new Map(fullData.nodes.map(n => [n.id, n]));
      const data = Graph.graphData();
      (data.nodes || []).forEach(n => {
        const src = byId.get(n.id);
        if (!src || src.fx == null) return;
        n.x = src.fx; n.y = src.fy; n.z = src.fz;
        n.fx = src.fx; n.fy = src.fy; n.fz = src.fz;
        n.vx = 0; n.vy = 0; n.vz = 0;
      });
      const link = Graph.d3Force("link");
      const charge = Graph.d3Force("charge");
      if (link) link.strength(0);
      if (charge) charge.strength(0);
      if (typeof Graph.d3AlphaTarget === "function") Graph.d3AlphaTarget(0);
      if (typeof Graph.d3ReheatSimulation === "function") Graph.d3ReheatSimulation(0);
    }

    const viewCameras = {
      mushroom: { x: 0, y: 400, z: 3200 },
      isolate: { x: 200, y: 700, z: 1100 },
      geo: { x: 0, y: 500, z: 1800 },
      poly: { x: 400, y: 200, z: 2800 },
      timeline: { x: 0, y: 200, z: 2400 }
    };
    function saveCamera() {
      const cam = Graph.camera();
      if (cam && viewCameras[viewMode]) viewCameras[viewMode] = { x: cam.position.x, y: cam.position.y, z: cam.position.z };
    }
    function restoreCamera(mode) {
      const c = viewCameras[mode] || viewCameras.mushroom;
      Graph.cameraPosition({ x: c.x, y: c.y, z: c.z }, { x: 0, y: 0, z: 0 }, 0);
    }
    function hemisphereBorders() {
      const nodes = [];
      const links = [];
      const regions = fullData.nodes.filter(n => n.node_type === "region");
      const R = 800;
      regions.forEach(region => {
        const px = region.fx ?? region.x ?? 0, py = region.fy ?? region.y ?? 0, pz = region.fz ?? region.z ?? 0;
        const len = Math.hypot(px, py, pz) || 1;
        const dx = px / len, dy = py / len, dz = pz / len;
        const up = Math.abs(dy) < 0.9 ? { x: 0, y: 1, z: 0 } : { x: 1, y: 0, z: 0 };
        const ux = dy * up.z - dz * up.y, uy = dz * up.x - dx * up.z, uz = dx * up.y - dy * up.x;
        const ul = Math.hypot(ux, uy, uz) || 1;
        const u = { x: ux / ul, y: uy / ul, z: uz / ul };
        const v = { x: dy * u.z - dz * u.y, y: dz * u.x - dx * u.z, z: dx * u.y - dy * u.x };
        const cx = dx * 1700, cy = dy * 1700, cz = dz * 1700;
        const ring = [];
        for (let i = 0; i < 36; i++) {
          const a = (i / 36) * Math.PI * 2;
          const id = `border_${region.id}_${i}`;
          nodes.push({
            id, label: "·", node_type: "border",
            x: cx + (u.x * Math.cos(a) + v.x * Math.sin(a)) * R,
            y: cy + (u.y * Math.cos(a) + v.y * Math.sin(a)) * R,
            z: cz + (u.z * Math.cos(a) + v.z * Math.sin(a)) * R
          });
          ring.push(id);
        }
        ring.forEach((id, i) => links.push({ source: id, target: ring[(i + 1) % ring.length], __border: true }));
        for (let m = 0; m < 6; m++) {
          const a = (m / 6) * Math.PI;
          let prev = null;
          for (let s = 0; s <= 8; s++) {
            const t = (s / 8) * (Math.PI / 2);
            const id = `border_${region.id}_m${m}_${s}`;
            const side = Math.sin(t);
            const out = -Math.cos(t);
            nodes.push({
              id, label: "·", node_type: "border",
              x: cx + (u.x * Math.cos(a) + v.x * Math.sin(a)) * R * side + dx * R * out,
              y: cy + (u.y * Math.cos(a) + v.y * Math.sin(a)) * R * side + dy * R * out,
              z: cz + (u.z * Math.cos(a) + v.z * Math.sin(a)) * R * side + dz * R * out
            });
            if (prev) links.push({ source: prev, target: id, __border: true });
            prev = id;
          }
        }
      });
      nodes.forEach(n => { n.fx = n.x; n.fy = n.y; n.fz = n.z; });
      return { nodes, links };
    }
    function paint(nodes, links) {
      const ids = new Set(nodes.map(n => n.id));
      const clean = (links || []).filter(l => {
        const s = typeof l.source === "object" ? l.source.id : l.source;
        const t = typeof l.target === "object" ? l.target.id : l.target;
        return ids.has(s) && ids.has(t);
      }).map(l => ({ ...l, source: typeof l.source === "object" ? l.source.id : l.source, target: typeof l.target === "object" ? l.target.id : l.target }));
      const border = (viewMode === "mushroom" && showBorders) ? hemisphereAsNodes() : { nodes: [], links: [] };
      Graph.graphData({ nodes: [...nodes.map(n => ({ ...n })), ...border.nodes], links: [...clean, ...border.links] });
    }
    // Bot or script entry. author is "Hunter" or a bot name.
    window.addNotePage = function(page) {
      const note = {
        id: page.id || ("note_" + Date.now()),
        title: page.title || "Untitled",
        label: page.title || "Untitled",
        content: (page.blocks || []).join("\n\n"),
        blocks: page.blocks || [],
        props: page.props || {},
        nodeId: page.nodeId || null,
        nodeLabel: page.nodeLabel || "",
        created: new Date().toISOString(),
        createdBy: page.author || "Grok",
        updated: new Date().toISOString(),
        updatedBy: page.author || "Grok"
      };
      notebookNotes.push(note);
      saveNotes();
      renderNotebookList();
      return note.id;
    };
    function primaryLinks(links) {
      const byId = new Map(fullData.nodes.map(n => [n.id, n]));
      return links.filter(l => {
        const s = typeof l.source === "object" ? l.source.id : l.source;
        const t = typeof l.target === "object" ? l.target.id : l.target;
        const node = byId.get(t);
        return node && node.primary_parent === s;
      });
    }
    function restoreGraphStyle() {
      Graph.nodeVal(n => n.node_type === "border" ? 2 : (n.node_type === "draft" ? 10 : (n.__dimmed ? 2 : (n.node_type === "region" ? 14 : 5))));
      Graph.nodeColor(n => n.node_type === "border" ? "#9eb0c4" : (n.node_type === "draft" ? "#ffe7a3" : (n.__dimmed ? "#5a5a68" : (n.node_type === "region" ? "#eef6ff" : "#f4fff8"))));
      Graph.linkColor(l => l.__poly ? "#f0d98a" : (l.__secondary ? "#b7d4ea" : (l.__dimmed ? "#777" : "#f0f0f0")));
      Graph.linkWidth(l => l.__poly ? 1 : (l.__secondary ? 0.8 : (l.__dimmed ? 0.5 : 1.6)));
      Graph.linkWidth(l => l.__poly ? 0.8 : (l.__secondary ? 0.6 : (l.__dimmed ? 0.4 : 1.2)));
    }
    function hideGraphObjects(hide) {
      const scene = Graph.scene && Graph.scene();
      if (!scene) return;
      scene.children.forEach(obj => {
        if (obj === window.__earth) return;
        obj.visible = !hide;
      });
    }
    function leaveGeo() {
      geoMode = false;
      if (window.__earth) window.__earth.visible = false;
      hideGraphObjects(false);
      if (typeof Graph.enableNodeDrag === "function") Graph.enableNodeDrag(false);
      const controls = Graph.controls();
      const saved = window.__geoControls;
      if (controls && saved) {
        controls.enableDamping = saved.enableDamping;
        controls.dampingFactor = saved.dampingFactor;
        controls.rotateSpeed = saved.rotateSpeed;
        controls.zoomSpeed = saved.zoomSpeed;
        controls.panSpeed = saved.panSpeed;
        controls.minDistance = saved.minDistance;
        controls.maxDistance = saved.maxDistance;
        controls.enableRotate = saved.enableRotate;
        controls.enableZoom = saved.enableZoom;
        controls.enablePan = saved.enablePan;
        if (saved.target) controls.target.set(saved.target.x, saved.target.y, saved.target.z);
        controls.update();
      }
    }
    const GEO_RADIUS = 700; // later: "scale the earth up, only the radius changes"
    const GEO_EXAGGERATION = 25;
    const GEO_GRID_STEP = 4;
    const HEIGHT_STEP = 2;
    function buildHeightGrid() {
      if (window.__heightGrid) return window.__heightGrid;
      const ranges = [
        [28, 87, 8800, 8], [40, -106, 4400, 10], [-20, -68, 6900, 8], [46, 10, 4800, 6],
        [35, 138, 3700, 6], [62, -150, 6100, 12], [-35, 148, 2200, 8], [30, 35, 2800, 6],
        [34, -118, 1800, 6], [45, -110, 2800, 8], [-4, 37, 5200, 6], [63, 8, 2200, 6]
      ];
      const coasts = (typeof COUNTRY_LINES !== "undefined" ? COUNTRY_LINES : []);
      const grid = [];
      for (let lat = -90; lat <= 90; lat += HEIGHT_STEP) {
        const row = [];
        for (let lon = -180; lon < 180; lon += HEIGHT_STEP) {
          let near = false;
          for (let r = 0; r < coasts.length && !near; r += 2) {
            const ring = coasts[r];
            for (let i = 0; i < ring.length; i += 4) {
              if (Math.hypot(lat - ring[i][1], lon - ring[i][0]) < 10) { near = true; break; }
            }
          }
          let meters = near ? 180 : -3800;
          ranges.forEach(([la, lo, h, rad]) => {
            const d = Math.hypot(lat - la, lon - lo);
            if (d < rad) meters = Math.max(meters, h * (1 - d / rad));
          });
          row.push(Math.round(meters));
        }
        grid.push(row);
      }
      window.__heightGrid = grid;
      return grid;
    }
    function geoMeters(lat, lon) {
      const grid = window.HEIGHT_GRID;
      if (!grid || !grid.length) return 0;
      const x = ((((Math.round(lon / 2) * 2) + 180) % 360) + 360) % 360 / 2;
      const y = (Math.max(-90, Math.min(90, Math.round(lat / 2) * 2)) + 90) / 2;
      const row = grid[Math.max(0, Math.min(grid.length - 1, Math.round(y)))];
      return row ? row[Math.max(0, Math.min(row.length - 1, Math.round(x)))] : 0;
    }
    function geoElevation(lat, lon) { return geoMeters(lat, lon); }
    function geoRadius(lat, lon) {
      return GEO_RADIUS + geoMeters(lat, lon) * GEO_EXAGGERATION / 6371;
    }
    function geoColor(meters, shade) {
      const s = shade == null ? 1 : shade;
      const hex = meters < -4000 ? "#071e38" : meters < -2000 ? "#0c3358" : meters < 0 ? "#1a5f8a" : meters < 400 ? "#2f7d45" : meters < 1500 ? "#6d8a3c" : meters < 3000 ? "#a08a62" : "#e4d7c3";
      const n = parseInt(hex.slice(1), 16);
      const r = Math.min(255, ((n >> 16) & 255) * s) | 0;
      const g = Math.min(255, ((n >> 8) & 255) * s) | 0;
      const b = Math.min(255, (n & 255) * s) | 0;
      return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    }
    function enterGeoCamera() {
      const controls = Graph.controls();
      if (!controls) return;
      if (!window.__geoControls) {
        window.__geoControls = {
          enableDamping: controls.enableDamping,
          dampingFactor: controls.dampingFactor,
          rotateSpeed: controls.rotateSpeed,
          zoomSpeed: controls.zoomSpeed,
          panSpeed: controls.panSpeed,
          minDistance: controls.minDistance,
          maxDistance: controls.maxDistance,
          enableRotate: controls.enableRotate,
          enableZoom: controls.enableZoom,
          enablePan: controls.enablePan,
          target: { x: controls.target.x, y: controls.target.y, z: controls.target.z }
        };
      }
      controls.target.set(0, 0, 0);
      controls.enableDamping = true;
      controls.dampingFactor = 0.12;
      controls.rotateSpeed = 0.55;
      controls.zoomSpeed = 0.7;
      controls.panSpeed = 0.45;
      controls.minDistance = 980;
      controls.maxDistance = 4200;
      controls.enableRotate = true;
      controls.enableZoom = true;
      controls.enablePan = true;
      controls.update();
    }
    function hideGeoChrome() {
      const legend = document.getElementById("geo-legend");
      if (legend) legend.style.display = "none";
      const names = document.getElementById("geo-names");
      if (names) { names.style.display = "none"; names.innerHTML = ""; }
    }