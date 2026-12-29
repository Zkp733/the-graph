    function showMushroom() {
      viewMode = "mushroom"; isolateMode = false; polyMode = false; geoMode = false;
      showCanvas("mushroom");
      Graph.width(window.innerWidth).height(window.innerHeight);
      hideGeoChrome();
      pinMainRegions();
      applyMushroomLayout();
      paint(fullData.nodes, primaryLinks(fullData.links));
      applyFilter();
      setViewActive();
      setStatus("Mushroom");
    }
    function showIsolate(moveCamera = true) {
      if (!lastClickedNode) { setStatus("Click a region first, then Isolate"); return; }
      let root = lastClickedNode;
      const region = getChain(lastClickedNode, "up").find(n => n.node_type === "region") || (lastClickedNode.node_type === "region" ? lastClickedNode : null);
      if (region) root = region;
      isolateRootId = root.id;
      viewMode = "isolate"; isolateMode = true; polyMode = false; geoMode = false;
      hideGeoChrome();
      showCanvas("isolate");
      const g = graphFor("isolate");
      const ids = new Set([root.id, ...getChain(root, "down").map(n => n.id)]);
      const copies = fullData.nodes.filter(n => ids.has(n.id)).map(n => ({ ...n }));
      const byId = new Map(copies.map(n => [n.id, n]));
      layoutIsolated(byId.get(root.id), node => copies.filter(n => n.primary_parent === node.id));
      const nodes = copies;
      const links = primaryLinks(fullData.links).filter(l => {
        const s = typeof l.source === "object" ? l.source.id : l.source;
        const t = typeof l.target === "object" ? l.target.id : l.target;
        return ids.has(s) && ids.has(t);
      }).map(l => {
        const s = typeof l.source === "object" ? l.source.id : l.source;
        const t = typeof l.target === "object" ? l.target.id : l.target;
        const path = lastClickedNode && (s === lastClickedNode.id || t === lastClickedNode.id);
        return { source: s, target: t, __path: path };
      });
      g.nodeColor(n => {
        if (n.node_type === "region") return "#b9dcff";
        if (n.__dimmed) return "#3a3a48";
        return "#b6ffd2";
      });
      g.nodeVal(n => n.node_type === "region" ? 14 : 5);
      g.nodeLabel(n => n.label || "");
      g.enableNodeDrag(false);
      g.linkColor(l => l.__path ? "#ffcc33" : "#d5d5d5");
      g.linkWidth(l => l.__path ? 4.2 : 1.2);
      nodes.forEach(n => {
        n.fx = n.x; n.fy = n.y; n.fz = n.z;
        const chain = lastClickedNode ? getChain(lastClickedNode, "down").map(x => x.id) : [];
        n.__dimmed = lastClickedNode && n.id !== lastClickedNode.id && !chain.includes(n.id) && n.node_type !== "region";
      });
      g.graphData({ nodes, links });
      const link = g.d3Force && g.d3Force("link");
      const charge = g.d3Force && g.d3Force("charge");
      if (link) link.strength(0);
      if (charge) charge.strength(0);
      if (moveCamera) {
        const down = nodes.filter(n => n.id !== root.id);
        let maxR = 500;
        down.forEach(n => { maxR = Math.max(maxR, Math.hypot((n.x || 0) - (root.x || 0), (n.y || 0) - (root.y || 0), (n.z || 0) - (root.z || 0))); });
        const dist = maxR * 2.6;
        g.cameraPosition({ x: (root.x || 0) + dist * 0.35, y: (root.y || 0) + dist * 0.45, z: (root.z || 0) + dist }, root, 0);
      }
      setViewActive();
      setStatus("Isolate — " + root.label);
    }
    function jobRelated(node) {
      if (!node) return [];
      const words = (node.label + " " + (node.description || "")).toLowerCase().split(/[^a-z0-9]+/).filter(w => w.length > 4);
      const stop = new Set(["power","energy","service","system","systems","using","safely","course","physics","current","matter"]);
      const keys = words.filter(w => !stop.has(w));
      const by = Object.fromEntries((fullData.nodes || []).map(n => [n.id, n]));
      const regionOf = n => {
        let cur = n, guard = 0;
        while (cur && cur.node_type !== "region" && guard++ < 12) cur = by[cur.primary_parent];
        return cur && cur.node_type === "region" ? cur.label : "";
      };
      const home = regionOf(node);
      return (fullData.nodes || []).filter(n => {
        if (n.id === node.id || n.node_type === "region" || n.node_type === "draft") return false;
        if (n.primary_parent === node.id || node.primary_parent === n.id) return false;
        if (regionOf(n) === home) return false;
        const text = (n.label + " " + (n.description || "")).toLowerCase();
        return keys.some(k => text.includes(k));
      }).slice(0, 8);
    }
    function fillPolyJob(node) {
      const panel = document.getElementById("poly-job");
      if (!panel) return;
      if (!node) { panel.style.display = "none"; return; }
      const by = Object.fromEntries((fullData.nodes || []).map(n => [n.id, n]));
      const parent = by[node.primary_parent];
      const kids = (fullData.nodes || []).filter(n => n.primary_parent === node.id);
      const page = (notebookNotes || []).find(n => n.nodeId === node.id && /order|what it is|spine/i.test(n.title || ""));
      const blocks = page?.blocks || [];
      document.getElementById("poly-job-title").textContent = node.label;
      document.getElementById("poly-job-meta").textContent = parent ? `Parent: ${parent.label}` : "No parent";
      document.getElementById("poly-job-what").textContent = node.description || "No description yet.";
      const pages = (notebookNotes || []).filter(n => n.nodeId === node.id).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
      document.getElementById("poly-job-order").innerHTML = pages.length
        ? `<div style="color:#8a8a8a; margin-bottom:4px;">Pages</div>` + pages.map(n => `<div class="poly-page" data-id="${n.id}" style="cursor:pointer; padding:4px 0; color:#e8e8e8;">${n.title || n.label}</div>`).join("")
        : `<p style="color:#8a8a8a;">No pages yet.</p>`;
      document.getElementById("poly-job-related").innerHTML = "";
      panel.querySelectorAll(".poly-page").forEach(el => {
        el.onclick = () => {
          const note = (notebookNotes || []).find(n => n.id === el.dataset.id);
          if (!note) return;
          const blocks = (note.blocks || []).map(b => typeof b === "string" ? b : (b.text || "")).filter(Boolean);
          document.getElementById("poly-job-what").innerHTML = `<div style="color:#9bb; font-size:12px; margin-bottom:6px;">${note.title || ""}</div>` + blocks.map(b => `<p style="margin:0 0 8px;">${b}</p>`).join("");
          setStatus(`Opened ${note.title || note.label}`);
        };
      });
      panel.style.display = "block";
      placePolyJob();
    }
    function pinPolyJob() {
      const node = lastClickedNode;
      if (!node) return;
      const second = document.getElementById("poly-job-2");
      const by = Object.fromEntries((fullData.nodes || []).map(n => [n.id, n]));
      const parent = by[node.primary_parent];
      document.getElementById("poly-job-2-title").textContent = node.label;
      document.getElementById("poly-job-2-meta").textContent = parent ? `Parent: ${parent.label}` : "";
      const pages = (notebookNotes || []).filter(n => n.nodeId === node.id).map(n => n.title || n.label).join(", ");
      document.getElementById("poly-job-2-what").textContent = (node.description || "") + (pages ? `\n\nPages: ${pages}` : "");
      second.style.display = "block";
      placePolyJob();
    }
    function showPoly() {
      viewMode = "poly"; polyMode = true; isolateMode = false; geoMode = false;
      hideGeoChrome();
      showCanvas("poly");
      setViewActive();
      fillPolyJob(lastClickedNode);
      setStatus("Poly — the job and what relates");
    }
    function showTimeline() {
      saveCamera();
      viewMode = "timeline";
      hideGeoChrome();
      document.getElementById("timeline-overlay")?.classList.add("open");
      document.getElementById("timeline-overlay")?.classList.remove("collapsed");
      restoreCamera("timeline");
      setViewActive();
      setStatus("Timeline");
    }
    document.getElementById("btn-isolate").onclick = () => showIsolate();
    document.getElementById("btn-poly").onclick = () => showPoly();
    document.getElementById("poly-job-close").onclick = () => {
      document.getElementById("poly-job").style.display = "none";
      document.getElementById("poly-job-2").style.display = "none";
    };
    document.getElementById("poly-pin").onclick = () => pinPolyJob();
    document.getElementById("poly-job-2-close").onclick = () => {
      document.getElementById("poly-job-2").style.display = "none";
    };
    document.getElementById("btn-timeline-view").onclick = () => showTimeline();
    document.getElementById("btn-jobs").onclick = () => {
      const jobs = (notebookNotes || []).filter(n => (n.title || "").startsWith("Job:"));
      const list = document.getElementById("notebook-list");
      if (!list) { setStatus("Open notes first"); return; }
      const groups = {
        Electrical: ["circuit", "panel", "breaker", "light", "wire", "electrical"],
        Plumbing: ["plumb", "pipe", "fixture", "drain"],
        Framing: ["frame", "wall", "door", "roof", "shingle"],
        Auto: ["tint", "wrap", "car", "auto"],
        Other: []
      };
      function groupOf(title) {
        const t = title.toLowerCase();
        for (const [name, keys] of Object.entries(groups)) {
          if (name === "Other") continue;
          if (keys.some(k => t.includes(k))) return name;
        }
        return "Other";
      }
      const byGroup = {};
      jobs.forEach(j => {
        const g = groupOf(j.title);
        (byGroup[g] = byGroup[g] || []).push(j);
      });
      let html = "<div style='padding:8px; color:#aaa;'>Jobs</div>";
      for (const name of Object.keys(groups)) {
        const items = byGroup[name] || [];
        if (!items.length) continue;
        const gid = "job-" + name.toLowerCase().replace(/\s+/g, "-");
        html += `<div class="nb-section" data-job-toggle="${gid}" style="cursor:pointer; padding:6px 8px;"><span class="group-arrow" style="display:inline-block; width:16px; text-align:center; margin-right:6px; font-size:14px; line-height:1;">${openGroups.has(gid) ? "▾" : "▸"}</span> ${name} <span class="nb-count">${items.length}</span></div>`;
        html += `<div id="${gid}" style="display:none;">`;
        html += items.map(j => `<div class="nb-item" style="padding:6px 8px 6px 16px; cursor:pointer;" data-id="${j.id}">${j.title}</div>`).join("");
        html += `</div>`;
      }
      list.innerHTML = html || "<div style='padding:8px;'>No job pages yet.</div>";
      list.querySelectorAll("[data-job-toggle]").forEach(el => {
        el.onclick = (e) => {
          e.stopPropagation();
          const gid = el.dataset.jobToggle;
          const box = document.getElementById(gid);
          if (!box) return;
          const open = box.style.display !== "none";
          box.style.display = open ? "none" : "block";
          el.querySelector(".group-arrow").textContent = open ? "▸" : "▾";
        };
      });
      
      let dragSrc = null;
      list.querySelectorAll(".nb-row[data-id]").forEach(row => {
        row.draggable = true;
        row.ondragstart = (e) => { dragSrc = row; e.dataTransfer.effectAllowed = "move"; };
        row.ondragover = (e) => { e.preventDefault(); };
        row.ondrop = (e) => {
          e.preventDefault();
          if (!dragSrc || dragSrc === row) return;
          const parent = row.parentNode;
          if (dragSrc.parentNode !== parent) return;
          parent.insertBefore(dragSrc, row);
          const ids = [...parent.querySelectorAll("[data-id]")].map(el => el.dataset.id);
          ids.forEach((id, i) => {
            const n = notebookNotes.find(x => x.id === id);
            if (n) n.order = i;
          });
          saveNotes();
        };
      });

      list.querySelectorAll("[data-id]").forEach(el => {
        el.onclick = () => {
          const note = jobs.find(n => n.id === el.dataset.id);
          if (note && typeof fillEditor === "function") {
            fillEditor(note);
            document.getElementById("notebook-panel")?.classList.add("open");
            document.getElementById("ui")?.classList.add("notes-open");
          }
        };
      });
    };
    document.getElementById("btn-all").onclick = () => {
      openAllMushroom();
      showMushroom();
    };
    document.getElementById("btn-borders").onclick = () => {
      showBorders = !showBorders;
      document.getElementById("btn-borders").classList.toggle("active", showBorders);
      if (viewMode === "mushroom") showMushroom();
    };
    let testOn = false;
    function showTest() {
      testOn = !testOn;
      document.getElementById("btn-test").classList.toggle("active", testOn);
      if (!testOn) { showMushroom(); return; }
      viewMode = "test";
      showCanvas("test");
      const g = graphFor("test");
      const nodes = [];
      const links = [];
      // Flat face from Build 120. Next stem stays closer to the parent's direction.
      function basis(dir) {
        const up = Math.abs(dir.y) < 0.9 ? { x: 0, y: 1, z: 0 } : { x: 1, y: 0, z: 0 };
        const cx = dir.y * up.z - dir.z * up.y, cy = dir.z * up.x - dir.x * up.z, cz = dir.x * up.y - dir.y * up.x;
        const cl = Math.hypot(cx, cy, cz) || 1;
        const u = { x: cx / cl, y: cy / cl, z: cz / cl };
        const v = { x: dir.y * u.z - dir.z * u.y, y: dir.z * u.x - dir.x * u.z, z: dir.x * u.y - dir.y * u.x };
        return { u, v };
      }
      function place(parent, dir, depth, count) {
        if (depth > 4 || !count) return;
        const gap = depth === 1 ? 1600 : Math.max(1000, 1400 - depth * 80);
        const stem = depth === 1 ? 2400 : 2000 + depth * 500;
        const { u, v } = basis(dir);
        const cols = Math.ceil(Math.sqrt(count));
        const rows = Math.ceil(count / cols);
        for (let k = 0; k < count; k++) {
          const col = k % cols;
          const row = Math.floor(k / cols);
          const ox = (col - (cols - 1) / 2) * gap;
          const oy = (row - (rows - 1) / 2) * gap;
          const dist = Math.hypot(ox, oy);
          const maxDist = Math.hypot((cols - 1) / 2 * gap, (rows - 1) / 2 * gap) || 1;
          const pull = 0.7 + 0.3 * Math.sqrt(dist / maxDist);
          const id = parent.id + "-" + k;
          const child = {
            id, label: "L" + depth + "-" + (k + 1), node_type: "test",
            x: parent.x + dir.x * stem + u.x * ox * pull + v.x * oy * pull,
            y: parent.y + dir.y * stem + u.y * ox * pull + v.y * oy * pull,
            z: parent.z + dir.z * stem + u.z * ox * pull + v.z * oy * pull
          };
          nodes.push(child);
          links.push({ source: parent.id, target: id });
          const lx = child.x - parent.x, ly = child.y - parent.y, lz = child.z - parent.z;
          const ll = Math.hypot(lx, ly, lz) || 1;
          const link = { x: lx / ll, y: ly / ll, z: lz / ll };
          const next = {
            x: link.x * 0.4 + dir.x * 0.6,
            y: link.y * 0.4 + dir.y * 0.6,
            z: link.z * 0.4 + dir.z * 0.6
          };
          const nl = Math.hypot(next.x, next.y, next.z) || 1;
          const nextCount = depth === 1
            ? (k % 4 === 0 ? 5 : k % 2 === 0 ? 3 : 0)
            : depth === 2
              ? (k % 2 === 0 ? 3 : 0)
              : depth === 3 ? 2 : 0;
          place(child, { x: next.x / nl, y: next.y / nl, z: next.z / nl }, depth + 1, nextCount);
        }
      }
      const dirs = [[0,1,0],[0,-1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]];
      const names = ["Matter", "Living", "Methods", "Human", "Info", "Physical"];
      const counts = [24, 20, 14, 18, 22, 16];
      dirs.forEach((d, i) => {
        const id = "tn" + i;
        const node = { id, label: names[i], node_type: "region", x: d[0] * 2800, y: d[1] * 2800, z: d[2] * 2800 };
        nodes.push(node);
        place(node, { x: d[0], y: d[1], z: d[2] }, 1, counts[i]);
      });
      g.nodeColor(n => n.node_type === "region" ? "#eef6ff" : "#f4fff8");
      g.nodeVal(n => n.node_type === "region" ? 14 : 5);
      g.nodeLabel(n => n.label || "");
      g.linkColor(() => "#f0f0f0");
      nodes.forEach(n => { n.fx = n.x; n.fy = n.y; n.fz = n.z; });
      g.graphData({ nodes, links });
      g.cameraPosition({ x: 0, y: 1600, z: 10000 }, { x: 0, y: 0, z: 0 }, 0);
      setViewActive();
      setStatus("Test — all layers wider, faces less squared.");
    }
    
    let heightGridLoaded = false;
    function loadHeightGrid() {
      if (heightGridLoaded) return Promise.resolve();
      return new Promise((resolve) => {
        const s = document.createElement('script');
        s.src = 'height_grid.js';
        s.onload = () => { heightGridLoaded = true; resolve(); };
        s.onerror = () => resolve();
        document.head.appendChild(s);
      });
    }
function showGeoFresh() {
      viewMode = "geo";
      geoMode = true;
      showCanvas("geo");
      const g = graphFor("geo");
      const nodes = [];
      const links = [];
      // Beads removed. The mesh is the earth. Coasts, names, and pins stay.
      function ring(id, points, radius, kind) {
        let prev = null, plon = null, plat = null;
        points.forEach((p, i) => {
          const nid = id + i;
          const v = latLonToVec(p[1], p[0], radius);
          nodes.push({ id: nid, label: "", node_type: "line", x: v.x, y: v.y, z: v.z, fx: v.x, fy: v.y, fz: v.z });
          if (prev) {
            const dlon = Math.abs(p[0] - plon);
            const d = Math.hypot(Math.min(dlon, 360 - dlon), p[1] - plat);
            if (d < 25 || kind === "ref" || kind === "grid") links.push({ source: prev, target: nid, kind });
          }
          prev = nid; plon = p[0]; plat = p[1];
        });
      }
      const equator = [], meridian = [];
      for (let lon = -180; lon <= 180; lon += 15) equator.push([lon, 0]);
      for (let lat = -80; lat <= 80; lat += 15) meridian.push([0, lat]);
      ring("eq", equator, GEO_RADIUS + 8, "ref");
      ring("pm", meridian, GEO_RADIUS + 8, "ref");
      [[23.5, "tc"], [-23.5, "tcap"], [66.5, "arc"], [-66.5, "ant"]].forEach(([lat, id]) => {
        const line = [];
        for (let lon = -180; lon <= 180; lon += 15) line.push([lon, lat]);
        ring(id, line, GEO_RADIUS + 6, "ref");
      });
      const major = [
        [[-17,15],[-16,12],[-17,8],[-13,5],[-8,4],[-5,5],[8,4],[10,2],[9,-1],[12,-5],[12,-8],[13,-12],[12,-16],[14,-22],[17,-28],[19,-34],[18,-34],[16,-29],[14,-22],[12,-17],[11,-8],[9,-1],[8,4],[4,6],[-4,5],[-8,4],[-13,5],[-16,12],[-17,15]],
        [[-35,-5],[-40,-3],[-48,-1],[-50,-2],[-52,2],[-60,5],[-62,8],[-70,12],[-77,8],[-79,8],[-81,8],[-77,4],[-80,-5],[-76,-15],[-74,-18],[-70,-18],[-68,-22],[-70,-28],[-72,-36],[-74,-42],[-72,-50],[-68,-54],[-65,-55],[-64,-42],[-62,-40],[-58,-38],[-56,-28],[-48,-26],[-42,-22],[-38,-16],[-35,-8],[-35,-5]],
        [[-10,36],[-9,38],[-8,42],[-5,44],[-2,48],[2,51],[5,52],[8,54],[10,54],[12,56],[16,58],[20,60],[24,60],[28,62],[30,60],[28,56],[24,52],[20,48],[18,42],[16,40],[14,38],[10,38],[6,36],[2,36],[-2,36],[-6,36],[-10,36]],
        [[26,40],[28,42],[36,42],[40,44],[44,42],[48,42],[52,40],[56,38],[60,36],[66,36],[70,34],[74,28],[78,24],[88,22],[92,22],[98,16],[104,12],[109,8],[104,2],[100,-2],[104,-4],[114,-4],[120,-4],[128,-2],[140,2],[142,8],[146,12],[150,8],[154,4],[142,-10],[130,-14],[126,-8],[120,6],[114,22],[108,22],[100,28],[90,28],[80,30],[72,34],[66,36],[60,36],[52,28],[48,30],[44,32],[36,32],[32,32],[28,36],[26,40]]
      ];
      major.forEach((line, i) => ring("maj" + i, line, GEO_RADIUS * 1.03, "coast"));
      const more = [
        [[113,-22],[114,-26],[115,-34],[118,-35],[122,-34],[129,-32],[132,-32],[136,-35],[138,-35],[140,-38],[145,-39],[150,-37],[153,-31],[153,-25],[150,-20],[146,-16],[142,-11],[136,-12],[132,-12],[128,-14],[126,-14],[122,-18],[114,-22],[113,-22]],
        [[-68,76],[-60,76],[-50,70],[-44,68],[-40,64],[-44,60],[-50,60],[-56,62],[-62,66],[-68,70],[-72,76],[-68,76]],
        [[-117,32],[-114,32],[-110,31],[-106,31],[-102,29],[-97,26],[-97,22],[-96,19],[-94,18],[-91,19],[-90,21],[-87,21],[-87,18],[-92,16],[-96,16],[-104,19],[-106,22],[-110,24],[-112,26],[-115,28],[-117,32]],
        [[68,24],[70,22],[72,21],[73,18],[77,8],[78,8],[80,10],[80,16],[85,20],[88,22],[92,22],[92,26],[88,26],[80,26],[74,32],[72,28],[70,24],[68,24]],
        [[-6,50],[-5,50],[0,51],[1,53],[-2,56],[-4,58],[-6,56],[-5,54],[-6,50]],
        [[130,32],[132,34],[136,35],[140,36],[142,42],[145,43],[144,40],[140,35],[136,34],[132,33],[130,32]],
        [[166,-46],[168,-46],[170,-44],[174,-42],[178,-38],[178,-36],[174,-34],[170,-36],[168,-42],[166,-46]],
        [[43,-12],[44,-16],[46,-24],[47,-25],[44,-25],[43,-22],[43,-16],[43,-12]],
        [[5,58],[6,62],[8,64],[12,66],[16,68],[20,70],[24,70],[28,70],[30,68],[26,64],[20,60],[14,58],[10,58],[5,58]],
        [[95,6],[98,4],[104,0],[108,-2],[114,-4],[120,-4],[122,0],[120,2],[114,2],[108,2],[104,2],[100,4],[96,6],[95,6]],
        [[-168,66],[-166,64],[-162,66],[-158,70],[-152,70],[-148,70],[-142,70],[-140,60],[-148,60],[-156,58],[-164,60],[-168,66]],
        [[120,8],[122,12],[124,14],[126,10],[124,8],[122,6],[120,8]],
        [[8,44],[10,44],[12,42],[14,42],[16,40],[18,40],[16,38],[12,38],[10,42],[8,44]],
        [[-9,37],[-9,42],[-8,44],[-2,44],[0,42],[-2,36],[-6,36],[-9,37]],
        [[-85,22],[-84,20],[-80,18],[-76,18],[-74,20],[-76,22],[-80,24],[-84,24],[-85,22]]
      ];
      more.forEach((line, i) => ring("more" + i, line, GEO_RADIUS * 1.03, "coast"));
      for (let lat = -60; lat <= 60; lat += 30) {
        if (lat === 0) continue;
        const line = [];
        for (let lon = -180; lon <= 180; lon += 20) line.push([lon, lat]);
        ring("lat" + lat, line, GEO_RADIUS + 4, "grid");
      }
      for (let lon = -150; lon < 180; lon += 30) {
        if (lon === 0) continue;
        const line = [];
        for (let lat = -80; lat <= 80; lat += 15) line.push([lon, lat]);
        ring("lon" + lon, line, GEO_RADIUS + 4, "grid");
      }
      (typeof COUNTRY_LINES !== "undefined" ? COUNTRY_LINES : []).forEach((ring, ri) => {
        let prev = null, plon = 0, plat = 0;
        ring.forEach(([lon, lat], i) => {
          const id = "c" + ri + "_" + i;
          const p = latLonToVec(lat, lon, GEO_RADIUS + 16);
          nodes.push({ id, label: "", node_type: "line", x: p.x, y: p.y, z: p.z, fx: p.x, fy: p.y, fz: p.z });
          if (prev) {
            const dlon = Math.abs(lon - plon);
            const d = Math.hypot(Math.min(dlon, 360 - dlon), lat - plat);
            if (d < 18) links.push({ source: prev, target: id, kind: "border" });
          }
          prev = id; plon = lon; plat = lat;
        });
      });
      const byId = new Map(nodes.map(n => [n.id, n]));
      const clean = links.filter(l => {
        const s = byId.get(l.source), t = byId.get(l.target);
        if (!s || !t) return false;
        const d = Math.hypot(s.x - t.x, s.y - t.y, s.z - t.z);
        return d < GEO_RADIUS * 0.4;
      });
      const places = [
        ["New York", 40.7, -74], ["London", 51.5, -0.1], ["Tokyo", 35.7, 139.7],
        ["Cairo", 30.0, 31.2], ["Sydney", -33.9, 151.2]
      ];
      places.forEach(([name, lat, lon]) => {
        const surface = latLonToVec(lat, lon, geoRadius(lat, lon));
        const outer = latLonToVec(lat, lon, GEO_RADIUS * 1.28);
        const anchor = "pin_anchor_" + name;
        nodes.push({ id: anchor, label: "", node_type: "line", x: surface.x, y: surface.y, z: surface.z, fx: surface.x, fy: surface.y, fz: surface.z });
        nodes.push({ id: "pin_" + name, label: name, node_type: "pin", x: outer.x, y: outer.y, z: outer.z, fx: outer.x, fy: outer.y, fz: outer.z });
        links.push({ source: anchor, target: "pin_" + name, kind: "pin" });
      });
      const names = [
        ["Pacific", 0, -160], ["Atlantic", 20, -40], ["Indian", -20, 80], ["Arctic", 75, 0], ["Southern", -62, 20],
        ["Canada", 56, -96], ["United States", 39, -98], ["Brazil", -10, -55], ["Russia", 60, 100],
        ["China", 35, 105], ["India", 22, 79], ["Australia", -25, 134], ["Africa", 2, 20], ["Europe", 50, 10],
        ["Mexico", 23, -102], ["Greenland", 72, -42], ["Japan", 36, 138], ["Antarctica", -78, 0],
        ["Mediterranean", 36, 18], ["Caribbean", 16, -75], ["New Zealand", -42, 172],
        ["Philippines", 12, 122], ["Italy", 42, 12], ["Spain", 40, -4]
      ];
      names.forEach(([name, lat, lon]) => {
        const p = latLonToVec(lat, lon, GEO_RADIUS + GEO_RADIUS * 0.06);
        nodes.push({ id: "name_" + name, label: name, node_type: "label", x: p.x, y: p.y, z: p.z, fx: p.x, fy: p.y, fz: p.z });
      });
      g.enableNodeDrag(false);
      g.nodeLabel(n => n.label || "");
      g.nodeVal(n => n.node_type === "pin" ? 6 : (n.node_type === "label" ? 4 : 0.4));
      g.nodeColor(n => n.node_type === "pin" ? "#ff5a5a" : (n.node_type === "label" ? "#ffd27a" : geoColor(n.elev, n.shade)));
      g.nodeVisibility(n => n.node_type === "globe" || !n.__far);
      g.linkVisibility(l => {
        const s = typeof l.source === "object" ? l.source : null;
        const t = typeof l.target === "object" ? l.target : null;
        return !(s && s.__far) && !(t && t.__far);
      });
      g.linkWidth(l => l.kind === "pin" ? 1.2 : (l.kind === "coast" ? 1.2 : 0));
      g.linkColor(l => l.kind === "pin" ? "#ff8a8a" : (l.kind === "coast" ? "#f7f1e4" : "rgba(0,0,0,0)"));
      function cullFar(g) {
        const cam = g.camera && g.camera();
        if (!cam) return;
        const cx = cam.position.x, cy = cam.position.y, cz = cam.position.z;
        (g.graphData().nodes || []).forEach(n => {
          if (n.node_type === "globe") { n.__far = false; return; }
          n.__far = ((n.x || 0) * cx + (n.y || 0) * cy + (n.z || 0) * cz) < GEO_RADIUS * 0.1;
        });
        g.nodeVisibility(n => n.node_type === "globe" || !n.__far);
        g.linkVisibility(l => {
          const s = typeof l.source === "object" ? l.source : null;
          const t = typeof l.target === "object" ? l.target : null;
          return !(s && s.__far) && !(t && t.__far);
        });
      }
      g.graphData({ nodes, links: clean });
      const charge = g.d3Force && g.d3Force("charge");
      const link = g.d3Force && g.d3Force("link");
      if (charge) charge.strength(0);
      if (link) link.strength(0);
      g.cameraPosition({ x: 0, y: GEO_RADIUS * 0.4, z: GEO_RADIUS * 3 }, { x: 0, y: 0, z: 0 }, 0);
      const controls = g.controls();
      if (controls) {
        controls.target.set(0, 0, 0);
        controls.enableDamping = true;
        controls.rotateSpeed = 0.55;
        controls.minDistance = GEO_RADIUS * 1.3;
        controls.maxDistance = GEO_RADIUS * 6;
        controls.update();
        if (!controls.__cull) {
          controls.__cull = () => cullFar(g);
          controls.addEventListener("change", controls.__cull);
        }
      }
      cullFar(g);
      let box = document.getElementById("geo-names");
      if (!box) {
        box = document.createElement("div");
        box.id = "geo-names";
        box.style.cssText = "position:fixed; inset:0; pointer-events:none; z-index:25;";
        document.body.appendChild(box);
      }
      const nameEls = new Map();
      function placeNames() {
        if (viewMode !== "geo") { box.style.display = "none"; return; }
        box.style.display = "block";
        const seen = new Set();
        (g.graphData().nodes || []).forEach(n => {
          if (n.node_type !== "label" && n.node_type !== "pin") return;
          if (n.__far || !g.graph2ScreenCoords) return;
          const s = g.graph2ScreenCoords(n.fx || n.x, n.fy || n.y, n.fz || n.z);
          if (!s) return;
          let el = nameEls.get(n.id);
          if (!el) {
            el = document.createElement("div");
            el.textContent = n.label;
            el.style.cssText = "position:absolute; transform:translate(-50%,-120%); font:13px system-ui; text-shadow:0 1px 2px #000; white-space:nowrap; pointer-events:none; color:" + (n.node_type === "pin" ? "#ff8a8a" : "#ffd27a") + ";";
            nameEls.set(n.id, el);
            box.appendChild(el);
          }
          el.style.left = Math.round(s.x) + "px";
          el.style.top = Math.round(s.y) + "px";
          el.style.display = s.x < 8 || s.y < 8 ? "none" : "block";
          seen.add(n.id);
        });
        nameEls.forEach((el, id) => { if (!seen.has(id)) el.style.display = "none"; });
      }
      placeNames();
      if (controls && !controls.__names) {
        controls.__names = placeNames;
        controls.addEventListener("change", placeNames);
      }
      setViewActive();
      let legend = document.getElementById("geo-legend");
      if (!legend) {
        legend = document.createElement("div");
        legend.id = "geo-legend";
        legend.style.cssText = "position:fixed; left:16px; bottom:16px; z-index:30; color:#ffd27a; font:13px system-ui; background:rgba(0,0,0,.55); padding:8px 10px; border-radius:8px; max-width:220px;";
        document.body.appendChild(legend);
      }
      legend.style.display = "block";
      legend.innerHTML = "<b>Build 54</b><br>Mountains poke out of the sphere";
      setStatus("Build 54 — height on the mesh");
      setTimeout(() => addOwnMesh(g, legend), 400);
    }
    function addOwnMesh(g, legend) {
      const scene = g.scene && g.scene();
      const say = (t) => { if (legend) legend.innerHTML = "<b>Build 54</b><br>" + t; };
      if (!scene || window.__geoMesh) { say("Mesh already present"); return; }
      let sample = null, count = 0;
      scene.traverse(o => {
        count++;
        if (!sample && o.geometry && o.geometry.attributes && o.geometry.attributes.position) sample = o;
      });
      if (!sample) { say("No drawable found in the scene (" + count + " objects). Earth stays beaded."); return; }
      try {
        const Mesh = sample.constructor;
        const Material = sample.material && sample.material.constructor;
        const Attribute = sample.geometry.attributes.position.constructor;
        const geo = sample.geometry.clone ? sample.geometry.clone() : sample.geometry;
        if (geo.computeBoundingSphere) geo.computeBoundingSphere();
        const pos = geo.attributes.position;
        const colors = new Float32Array(pos.count * 3);
        const scale = (GEO_RADIUS * 1.12) / ((geo.boundingSphere && geo.boundingSphere.radius) || 1);
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
          const r = Math.hypot(x, y, z) || 1;
          const lat = Math.asin(Math.max(-1, Math.min(1, y / r))) * 180 / Math.PI;
          const lon = Math.atan2(z, -x) * 180 / Math.PI - 180;
          const meters = geoMeters(lat, ((lon + 540) % 360) - 180);
          const lift = meters > 0 ? (meters * GEO_EXAGGERATION / 6371) / scale : 0;
          pos.setXYZ(i, x * (1 + lift / r), y * (1 + lift / r), z * (1 + lift / r));
          const hex = parseInt(geoColor(meters, 1).slice(1), 16);
          colors[i * 3] = ((hex >> 16) & 255) / 255;
          colors[i * 3 + 1] = ((hex >> 8) & 255) / 255;
          colors[i * 3 + 2] = (hex & 255) / 255;
        }
        pos.needsUpdate = true;
        geo.setAttribute("color", new Attribute(colors, 3));
        const mat = new Material({ vertexColors: true });
        const mesh = new Mesh(geo, mat);
        if (geo.computeBoundingSphere) geo.computeBoundingSphere();
        const base = (geo.boundingSphere && geo.boundingSphere.radius) || 1;
        mesh.scale.setScalar((GEO_RADIUS * 1.12) / base);
        mesh.position.set(0, 0, 0);
        mesh.name = "geo-mesh";
        scene.add(mesh);
        window.__geoMesh = mesh;
        say("Height on the mesh. Mountains poke out.");
      } catch (err) {
        say("Mesh failed: " + err.message + ". Earth stays beaded.");
      }
    }
const COUNTRY_LINES = [[[61.2, 35.7], [65.7, 37.7], [69.5, 37.6], [71.4, 37.1], [74.6, 37.0], [71.2, 34.3], [68.6, 31.7], [64.1, 29.3], [60.5, 33.0]], [[16.3, -5.9], [19.2, -7.7], [21.9, -8.3], [23.9, -10.9], [22.6, -16.9], [12.8, -16.9], [12.7, -13.1], [12.9, -9.0], [13.4, -5.9]], [[-65.0, -22.1], [-57.8, -25.2], [-54.1, -25.5], [-58.1, -32.0], [-56.8, -36.9], [-62.7, -41.0], [-64.4, -42.9], [-65.6, -47.2], [-68.6, -52.3], [-72.6, -48.9], [-71.8, -44.2], [-70.8, -38.6], [-70.5, -31.4], [-68.4, -24.5]], [[-68.5, -71.0], [-73.1, -72.2], [-71.8, -70.7], [-68.7, -70.5]], [[-58.6, -64.2], [-62.6, -65.9], [-65.3, -68.4], [-61.5, -71.1], [-63.3, -74.6], [-72.2, -76.7], [-74.8, -78.2], [-73.2, -80.4], [-58.7, -82.8], [-44.8, -81.8], [-30.1, -80.6], [-35.9, -79.1], [-27.5, -76.5], [-17.5, -75.1], [-13.3, -72.7], [-7.4, -71.3], [-0.2, -71.6], [7.7, -69.9], [14.7, -70.0], [21.9, -70.4], [30.0, -69.9], [36.2, -69.2], [42.9, -68.5], [49.9, -67.1], [56.4, -66.0], [62.4, -68.0], [69.7, -69.0], [68.4, -71.4], [73.1, -70.7], [78.4, -68.7], [84.7, -67.2], [90.6, -67.2], [97.8, -67.2], [104.2, -66.0], [111.7, -66.1], [118.6, -67.2], [126.1, -66.6], [133.9, -66.3], [137.5, -67.0], [146.2, -67.2], [153.6, -68.9], [160.8, -70.2], [169.5, -71.2], [168.0, -73.8], [163.5, -76.7], [163.7, -79.1], [162.5, -82.1], [173.2, -84.4], [-176.1, -84.1], [-168.5, -84.2], [-145.9, -85.3], [-153.0, -82.8], [-150.6, -81.3], [-153.4, -79.2], [-155.3, -77.2], [-146.1, -76.1], [-138.9, -75.0], [-129.6, -74.5], [-118.7, -74.2], [-111.3, -74.4], [-100.6, -75.3], [-102.9, -72.8], [-93.7, -73.3], [-85.2, -73.5], [-76.9, -73.6], [-68.0, -72.8], [-68.5, -69.7], [-66.7, -66.6], [-61.4, -64.3], [-58.6, -64.2]], [[143.6, -13.8], [145.9, -16.9], [149.3, -21.3], [152.9, -25.3], [153.1, -30.9], [150.1, -36.4], [145.5, -38.6], [140.6, -38.0], [137.7, -35.1], [136.0, -34.9], [131.3, -31.5], [123.7, -33.9], [118.5, -34.7], [115.7, -33.3], [114.6, -28.5], [114.2, -26.3], [113.7, -22.5], [117.4, -20.7], [121.7, -18.7], [123.8, -16.1], [126.1, -14.1], [129.9, -13.6], [131.8, -11.3], [136.3, -12.0], [135.4, -14.7], [139.3, -17.4], [141.6, -14.3], [142.5, -10.7]], [[17.0, 48.1], [13.8, 46.5], [9.6, 47.3], [12.9, 47.5], [16.0, 48.7]], [[47.4, 41.2], [49.6, 40.2], [48.1, 39.6], [45.6, 40.8], [46.4, 41.9]], [[2.7, 6.3], [0.9, 11.0], [3.6, 11.3], [2.7, 6.3]], [[-2.8, 9.6], [-5.2, 11.4], [-2.2, 14.2], [1.0, 13.3], [0.0, 11.0]], [[92.7, 22.0], [90.5, 22.8], [88.5, 23.6], [89.8, 26.0], [91.7, 23.0]], [[22.7, 44.2], [28.6, 43.7], [24.5, 41.6], [23.0, 43.2]], [[23.5, 53.9], [29.2, 55.9], [31.7, 53.8], [30.9, 52.0], [27.5, 51.6], [23.8, 52.7]], [[-64.8, 32.3], [-64.8, 32.3], [-64.9, 32.3], [-64.8, 32.3], [-64.9, 32.3], [-64.8, 32.3], [-64.7, 32.3], [-64.7, 32.4], [-64.7, 32.4], [-64.7, 32.3], [-64.7, 32.3]], [[-62.8, -22.0], [-68.8, -20.4], [-69.3, -15.0], [-68.0, -10.7], [-63.2, -12.6], [-60.3, -15.1], [-57.7, -19.0], [-62.3, -20.5]], [[-57.6, -30.2], [-54.4, -25.2], [-55.8, -22.4], [-57.7, -19.0], [-60.3, -15.1], [-63.2, -12.6], [-68.0, -10.7], [-72.2, -10.1], [-73.1, -6.6], [-69.4, -1.6], [-69.8, 1.1], [-65.5, 0.8], [-64.4, 3.1], [-61.0, 4.5], [-59.8, 3.6], [-57.7, 1.7], [-55.6, 2.4], [-52.6, 2.5], [-50.7, 0.2], [-44.6, -2.7], [-35.2, -5.5], [-38.7, -13.1], [-40.9, -21.9], [-48.5, -25.9], [-52.3, -32.2], [-56.0, -30.9]], [[25.6, -18.5], [29.4, -22.1], [25.0, -25.7], [20.9, -26.8], [21.7, -18.2]], [[15.3, 7.4], [18.8, 9.0], [23.6, 10.1], [25.8, 7.0], [25.3, 5.2], [21.7, 4.2], [17.1, 3.7], [14.5, 4.7]], [[-56.1, 50.7], [-53.8, 48.5], [-54.2, 47.8], [-58.8, 48.3], [-56.1, 50.7]], [[-90.5, 69.5], [-85.5, 69.9], [-83.3, 66.4], [-90.7, 63.6], [-92.8, 57.8], [-83.4, 55.2], [-79.1, 54.1], [-77.3, 59.9], [-71.7, 61.5], [-65.2, 59.9], [-58.0, 54.9], [-58.8, 51.1], [-70.0, 47.7], [-64.8, 47.0], [-63.3, 44.7], [-67.8, 45.7], [-71.1, 45.3], [-76.8, 43.6], [-81.3, 42.2], [-82.1, 43.6], [-84.1, 46.5], [-87.4, 47.9], [-94.3, 48.7], [-107.0, 49], [-124.9, 50.0], [-130.5, 54.8], [-135.5, 59.8], [-141.0, 69.7], [-129.8, 70.2], [-123.1, 69.6], [-115.3, 67.9], [-107.0, 68.7], [-98.6, 68.4], [-96.5, 70.1]], [[-114.2, 73.1], [-108.4, 73.1], [-101.1, 69.6], [-111.5, 68.6], [-113.7, 70.2], [-119.4, 71.6]], [[-86.6, 73.2], [-75.6, 72.2], [-68.8, 68.7], [-66.7, 66.4], [-66.3, 62.9], [-71.9, 63.7], [-74.0, 65.5], [-76.2, 69.1], [-88.7, 70.4], [-86.6, 73.2]], [[-94.7, 77.1], [-86.4, 75.5], [-83.2, 74.6], [-96.0, 76.4]], [[-68.5, 83.1], [-65.5, 81.5], [-76.2, 79.0], [-77.9, 76.8], [-88.3, 77.9], [-86.5, 79.7], [-90.2, 81.3], [-83.2, 82.3], [-68.5, 83.1]], [[-68.2, -21.5], [-68.3, -26.9], [-69.8, -34.2], [-71.9, -40.8], [-71.7, -45.0], [-73.0, -50.7], [-70.8, -52.9], [-75.0, -51.0], [-73.2, -44.5], [-73.5, -38.3], [-71.5, -28.9], [-69.6, -17.6]], [[127.7, 49.8], [134.1, 47.2], [130.6, 42.4], [125.1, 40.6], [121.6, 40.9], [118.9, 37.4], [119.7, 35.6], [121.5, 30.1], [117.3, 23.6], [110.4, 20.3], [106.7, 22.8], [101.8, 21.2], [98.9, 23.1], [97.9, 28.3], [92.5, 27.9], [88.1, 27.9], [81.5, 30.4], [78.9, 34.3], [74.3, 38.6], [76.9, 41.1], [81.9, 45.3], [87.8, 49.3], [93.5, 45.0], [101.8, 42.5], [111.1, 43.4], [116.0, 45.7], [117.3, 47.7], [119.3, 50.6], [125.1, 53.2]], [[-2.9, 5.0], [-7.6, 5.2], [-8.4, 7.7], [-8.2, 10.1], [-6.1, 10.1], [-2.8, 9.6]], [[13.1, 2.3], [8.9, 3.9], [10.5, 7.1], [13.2, 9.6], [14.5, 12.9], [14.0, 9.5], [14.5, 5.5], [16.0, 2.3]], [[30.8, 3.5], [29.6, -0.6], [29.5, -5.4], [28.4, -9.2], [28.9, -13.2], [24.8, -11.2], [22.2, -9.9], [20.1, -6.9], [17.1, -7.5], [12.2, -5.8], [14.2, -4.8], [17.5, -0.7], [18.5, 3.5], [22.7, 4.6], [26.4, 5.2], [30.0, 4.2]], [[13.0, -4.8], [12.5, -2.4], [14.3, 1.2], [16.0, 2.3], [17.8, 0.9], [16.0, -3.5], [13.0, -4.8]], [[-75.4, -0.2], [-79.0, 1.7], [-77.3, 4.7], [-77.5, 8.5], [-74.3, 11.1], [-71.3, 11.8], [-72.7, 8.6], [-70.1, 7.0], [-67.8, 4.5], [-67.1, 1.1], [-69.5, 0.7], [-70.7, -3.7], [-74.1, -1.0]], [[-83.0, 8.2], [-84.7, 9.9], [-85.7, 10.8], [-83.9, 10.7], [-82.9, 8.8]], [[-82.3, 23.2], [-76.5, 21.2], [-75.6, 19.9], [-79.3, 21.6], [-83.9, 22.2], [-82.5, 23.1]], [[17.0, 48.6], [12.5, 49.5], [15.0, 51.1], [18.4, 50.0], [17.5, 48.8]], [[9.9, 55.0], [14.4, 53.2], [14.1, 50.9], [13.2, 48.4], [10.4, 47.3], [6.7, 49.2], [7.1, 53.1], [9.3, 54.8]], [[-71.7, 19.7], [-68.8, 19.0], [-70.7, 18.4], [-71.6, 19.2]], [[12.0, 23.5], [1.8, 20.6], [-6.1, 29.7], [-1.1, 32.7], [1.5, 36.6], [8.2, 36.4], [9.5, 30.3], [9.9, 25.4]], [[-80.3, -3.4], [-80.4, -0.3], [-76.6, 0.3], [-78.5, -3.9], [-80.3, -3.4]], [[34.9, 29.5], [32.3, 29.8], [35.5, 23.1], [24.7, 30.0], [29.7, 31.2], [34.3, 31.2]], [[42.4, 12.5], [38.5, 14.5], [37.9, 17.4], [42.6, 13.0]], [[-9.0, 41.9], [-1.9, 43.4], [0.8, 41.0], [-2.1, 36.7], [-7.5, 37.1], [-7.0, 40.2], [-8.3, 42.3]], [[37.9, 15.0], [42.0, 12.9], [42.8, 10.9], [43.7, 5.0], [38.9, 3.5], [35.3, 5.5], [34.0, 8.7], [36.4, 14.4]], [[28.6, 69.1], [31.5, 62.9], [21.3, 60.7], [23.9, 66.0], [24.7, 68.6]], [[3.6, 50.4], [7.6, 48.3], [6.8, 46.0], [4.6, 43.4], [-1.4, 44.0], [-1.9, 49.8]], [[11.1, -4.0], [9.8, 1.1], [13.3, 1.3], [13.1, -2.4]], [[-3.0, 58.6], [-1.1, 54.6], [0.6, 50.8], [-4.3, 51.2], [-3.1, 53.4], [-5.0, 55.8]], [[1.1, 5.9], [-2.6, 8.2], [-0.0, 10.7], [1.1, 5.9]], [[-8.4, 7.7], [-10.2, 8.4], [-12.2, 9.9], [-14.6, 10.2], [-13.7, 11.8], [-11.7, 12.4], [-9.9, 12.1], [-8.6, 10.8], [-7.8, 8.6]], [[26.6, 41.6], [23.3, 40.0], [24.0, 37.7], [21.1, 38.3], [21.7, 40.9], [26.1, 41.3]], [[-46.8, 82.6], [-26.5, 82.3], [-20.6, 81.5], [-18.9, 79.4], [-20.7, 75.2], [-22.3, 72.2], [-25.5, 71.4], [-31.8, 68.1], [-40.7, 64.1], [-48.3, 60.9], [-54.0, 67.2], [-54.7, 69.6], [-55.8, 71.7], [-63.4, 76.2], [-73.3, 78.0], [-62.2, 81.3], [-46.6, 82.0]], [[-90.1, 13.7], [-91.7, 16.1], [-91.0, 17.8], [-88.2, 15.7], [-89.7, 14.1]], [[-59.8, 8.4], [-57.9, 4.8], [-57.3, 1.9], [-60.0, 2.8], [-61.4, 6.0]], [[-87.3, 13.0], [-88.8, 14.1], [-88.1, 15.7], [-86.0, 16.0], [-83.8, 15.4], [-84.6, 14.7], [-85.8, 13.8], [-87.3, 13.0]], [[18.8, 45.9], [16.3, 45.0], [18.6, 42.6], [14.9, 45.1], [14.9, 45.5], [18.5, 45.8]], [[16.2, 46.9], [18.8, 48.1], [22.1, 48.4], [18.8, 45.9]], [[134.1, -1.2], [141.0, -2.6], [138.7, -7.3], [132.8, -3.7], [130.9, -1.4]], [[125.2, 1.4], [121.5, -1.0], [123.2, -4.7], [120.9, -3.6], [119.5, -3.5], [121.7, 1.0]], [[117.9, 1.8], [116.0, -3.7], [110.2, -2.9], [110.5, 0.8], [115.5, 3.2]], [[105.8, -5.9], [99.3, 0.2], [95.9, 5.4], [103.1, 0.6], [106.1, -3.1]], [[77.8, 35.5], [81.1, 30.2], [86.0, 26.6], [88.8, 27.1], [93.4, 28.6], [97.1, 27.7], [93.3, 24.1], [91.2, 23.5], [89.4, 26.0], [88.9, 22.9], [83.9, 18.3], [80.2, 13.8], [77.9, 8.3], [74.4, 14.6], [69.2, 22.1], [70.2, 26.5], [75.3, 32.3]], [[53.9, 37.2], [60.4, 36.5], [60.9, 31.5], [63.2, 27.2], [56.5, 27.1], [49.6, 30.0], [46.1, 33.0], [44.4, 38.3], [48.1, 39.6], [52.3, 36.7]], [[45.4, 36.0], [47.7, 31.0], [41.9, 31.2], [42.3, 37.2]], [[12.4, 46.8], [12.6, 44.1], [17.5, 40.9], [17.1, 38.9], [15.4, 40.0], [10.5, 42.9], [7.0, 44.3], [8.5, 46.0], [12.2, 47.1]], [[141.0, 37.1], [135.1, 34.6], [130.4, 32.3], [135.7, 35.5], [141.4, 41.4]], [[71.0, 42.3], [66.0, 42.0], [58.5, 45.6], [52.4, 42.0], [51.3, 45.2], [49.1, 46.4], [47.5, 50.5], [58.4, 51.1], [61.7, 53.0], [71.2, 54.1], [80.0, 50.9], [86.8, 49.8], [81.9, 45.3], [76.0, 43.0]], [[41.0, -0.9], [39.2, -4.7], [35.0, 1.9], [36.2, 4.4], [40.8, 4.3]], [[71.0, 42.3], [77.7, 43.0], [76.5, 40.4], [69.5, 39.5], [70.4, 41.5]], [[105.2, 14.3], [102.4, 17.9], [100.3, 20.8], [104.4, 20.8], [107.6, 15.2]], [[-7.7, 4.4], [-10.7, 7.9], [-8.7, 7.7], [-7.5, 5.3]], [[14.9, 22.9], [9.9, 25.4], [9.5, 30.3], [12.7, 32.8], [19.6, 30.5], [23.6, 32.2], [25, 25.7]], [[-5.2, 35.8], [-1.1, 32.7], [-6.1, 29.7], [-9.7, 26.9], [-14.2, 22.3], [-16.3, 23.0], [-13.1, 27.6], [-9.4, 32.0]], [[26.6, 48.2], [29.6, 46.9], [28.9, 46.3], [27.2, 47.8]], [[49.5, -12.5], [49.7, -15.7], [47.5, -23.8], [43.3, -22.8], [44.0, -18.3], [46.9, -15.2], [49.5, -12.5]], [[-97.1, 25.9], [-96.5, 19.9], [-91.4, 18.9], [-87.1, 21.5], [-88.1, 18.5], [-91.0, 17.8], [-91.7, 16.1], [-95.3, 16.1], [-101.7, 17.6], [-105.4, 20.5], [-107.9, 24.5], [-111.2, 27.9], [-114.2, 31.5], [-113.3, 28.8], [-111.0, 25.3], [-110.0, 22.8], [-113.5, 26.8], [-114.2, 28.6], [-114.7, 32.7], [-106.1, 31.4], [-101.7, 29.8], [-97.5, 25.8]], [[-12.2, 14.6], [-5.5, 15.5], [2.1, 20.1], [2.7, 15.4], [-2.2, 14.2], [-5.2, 11.4], [-6.9, 10.1], [-8.6, 11.1], [-10.2, 11.8], [-11.6, 13.1]], [[99.5, 20.2], [98.5, 15.3], [98.6, 9.9], [97.2, 16.9], [93.7, 19.7], [93.3, 23.0], [97.1, 27.1], [98.7, 25.9], [100.4, 21.6]], [[87.8, 49.3], [97.3, 49.7], [103.7, 50.1], [111.6, 49.4], [115.7, 47.7], [117.4, 46.7], [111.7, 44.1], [104.5, 41.9], [95.3, 44.2], [88.9, 48.1]], [[34.6, -11.5], [40.3, -10.3], [39.5, -16.7], [35.2, -21.3], [35.0, -24.5], [32.0, -26.3], [32.7, -20.3], [31.6, -16.1], [34.5, -14.6], [35.3, -13.9]], [[-12.2, 14.6], [-16.5, 16.1], [-17.1, 21.0], [-8.7, 27.4], [-9.7, 15.3]], [[34.6, -11.5], [35.0, -16.8], [32.7, -13.7], [33.7, -9.4]], [[101.1, 6.2], [103.3, 3.7], [101.4, 2.8], [101.1, 6.2]], [[118.6, 4.5], [112.9, 1.5], [111.2, 1.9], [115.3, 4.3], [118.3, 5.7]], [[16.3, -28.6], [13.9, -21.7], [13.5, -17.0], [24.7, -17.4], [20.9, -18.3], [17.4, -28.8]], [[2.2, 11.9], [1.4, 15.3], [12.0, 23.5], [15.7, 20.0], [14.5, 12.9], [11.0, 13.4], [6.4, 13.5], [2.5, 12.2]], [[8.5, 4.8], [3.6, 6.3], [3.8, 10.7], [6.4, 13.5], [11.0, 13.4], [14.5, 11.9], [12.1, 7.8], [8.8, 5.5]], [[-85.7, 11.1], [-87.3, 13.0], [-85.8, 13.8], [-84.6, 14.7], [-83.3, 14.7], [-83.7, 11.9], [-84.7, 11.1]], [[28.2, 71.2], [26.2, 69.8], [19.9, 68.4], [13.6, 64.0], [10.4, 59.5], [10.5, 64.5], [26.4, 71.0]], [[173.0, -40.9], [173.1, -43.9], [167.8, -46.3], [171.1, -42.5]], [[174.6, -36.2], [178.5, -37.7], [176.0, -41.3], [174.6, -38.8], [173.0, -34.5]], [[58.9, 21.1], [56.6, 18.6], [53.6, 16.7], [55.5, 23.5], [58.1, 23.7], [58.9, 21.1]], [[75.2, 37.1], [74.1, 33.4], [70.6, 28.0], [67.4, 23.9], [63.2, 27.2], [64.1, 29.3], [68.6, 31.7], [71.2, 34.3], [74.6, 37.0]], [[-77.9, 7.2], [-79.8, 8.6], [-81.1, 7.8], [-83.0, 8.2], [-82.2, 9.2], [-79.6, 9.6], [-77.2, 7.9]], [[-69.6, -17.6], [-76.4, -13.8], [-81.2, -6.1], [-80.0, -4.3], [-75.2, -0.9], [-71.8, -2.2], [-70.9, -4.4], [-74.0, -7.5], [-70.5, -11.0], [-69.2, -15.3]], [[126.4, 8.4], [124.2, 6.2], [122.3, 8.0], [126.2, 9.3]], [[121.3, 18.5], [121.5, 15.1], [123.3, 13.0], [120.7, 14.8], [121.3, 18.5]], [[147.2, -7.4], [150.7, -10.6], [144.7, -7.6], [141.0, -2.6], [147.0, -6.7]], [[15.0, 51.1], [16.4, 54.5], [23.5, 53.9], [23.9, 50.4], [19.8, 49.2], [16.7, 50.2]], [[130.6, 42.4], [128.6, 40.2], [127.8, 38.3], [125.2, 37.9], [124.7, 39.7], [129.6, 42.4]], [[-9.0, 41.9], [-6.9, 41.1], [-7.2, 37.8], [-9.3, 38.4], [-9.0, 41.9]], [[-62.7, -22.2], [-57.9, -20.7], [-55.0, -24.0], [-56.5, -27.5], [-62.7, -22.2]], [[22.7, 47.9], [26.6, 48.2], [28.7, 45.3], [27.2, 44.2], [22.7, 44.6], [21.0, 46.3]], [[57.5, 70.7], [54.4, 73.6], [68.2, 76.9], [55.6, 71.5]], [[107.0, 77.0], [110.2, 74.5], [118.8, 73.6], [128.5, 72.0], [139.9, 71.5], [159.8, 70.5], [170.8, 69.0], [180.0, 65.0], [177.4, 62.5], [165.8, 60.2], [162.1, 56.1], [156.4, 51.7], [161.9, 60.3], [154.2, 59.8], [142.2, 59.0], [141.3, 53.1], [135.5, 44.0], [130.6, 42.9], [134.5, 47.6], [127.3, 50.7], [120.2, 52.8], [115.5, 49.8], [107.9, 49.8], [100.0, 51.6], [93.1, 50.5], [85.1, 50.1], [76.5, 54.2], [69.1, 55.4], [60.9, 52.4], [55.7, 50.6], [47.0, 49.2], [47.7, 45.6], [46.7, 41.8], [40.9, 43.4], [37.7, 46.6], [39.7, 48.8], [35.4, 50.8], [32.2, 52.1], [31.7, 53.8], [29.2, 55.9], [28.0, 59.5], [29.5, 64.9], [32.1, 69.9], [33.9, 66.8], [36.5, 64.8], [44.5, 66.8], [46.3, 66.7], [55.4, 68.4], [64.9, 69.2], [66.7, 71.0], [72.8, 70.4], [74.2, 67.3], [74.9, 72.1], [79.7, 72.3], [87.2, 75.1], [100.8, 76.4]], [[-8.8, 27.1], [-12.9, 23.3], [-14.6, 21.9], [-10.2, 26.9]], [[42.8, 16.3], [39.8, 20.3], [37.2, 25.1], [34.8, 29.0], [37.0, 31.5], [47.7, 28.5], [50.2, 25.6], [52.0, 23.0], [47.5, 17.1], [43.4, 17.6]], [[34.0, 9.5], [32.7, 12.0], [29.6, 10.1], [26.5, 9.6], [23.8, 8.7], [22.5, 11.7], [22.3, 14.3], [29.0, 22], [38.4, 18.0], [35.9, 12.6]], [[34.0, 9.5], [34.7, 6.6], [30.8, 3.5], [27.2, 5.6], [24.2, 8.7], [27.1, 9.6], [30.8, 9.7], [33.2, 12.2]], [[-16.7, 13.6], [-15.1, 16.6], [-11.6, 13.1], [-13.7, 12.6], [-15.5, 13.3], [-15.1, 13.9]], [[49.7, 11.6], [50.6, 9.2], [43.1, 0.3], [42.8, 4.3], [48.9, 11.4]], [[20.9, 45.4], [22.4, 44.0], [21.6, 42.2], [21.0, 43.1], [19.5, 43.4], [19.1, 45.5]], [[-57.1, 6.0], [-54.2, 3.2], [-56.0, 1.8], [-57.3, 5.1]], [[18.9, 49.5], [22.3, 48.8], [19.2, 48.1], [17.1, 48.8], [18.9, 49.5]], [[22.2, 65.7], [17.9, 59.0], [11.8, 57.4], [13.6, 64.0], [19.9, 68.4]], [[38.8, 33.4], [36.4, 34.6], [38.2, 36.9], [41.4, 35.6]], [[14.5, 12.9], [15.7, 20.0], [23.8, 19.6], [22.0, 13.0], [21.7, 10.6], [16.7, 7.5], [14.5, 9.0], [14.9, 12.2]], [[102.6, 12.2], [99.2, 9.2], [101.2, 5.7], [98.3, 7.8], [99.1, 13.8], [97.8, 18.6], [101.0, 18.4], [104.8, 16.4]], [[71.0, 40.2], [74.3, 38.6], [71.8, 36.7], [70.1, 37.6], [67.4, 39.1], [71.0, 40.2]], [[61.2, 35.7], [55.5, 38.0], [52.9, 40.9], [52.9, 42.1], [58.6, 42.8], [64.2, 38.9], [64.5, 36.3]], [[9.5, 30.3], [8.2, 36.4], [10.6, 35.9], [11.4, 32.4]], [[36.9, 41.3], [43.7, 40.3], [43.9, 37.3], [37.1, 36.6], [34.7, 36.8], [27.6, 36.7], [31.1, 41.1]], [[33.9, -0.9], [39.5, -7.1], [38.4, -11.3], [33.9, -9.7], [29.6, -6.5], [30.7, -3.0], [33.9, -0.9]], [[31.9, -1.0], [30.1, 1.1], [32.7, 3.8], [33.9, 0.1]], [[31.8, 52.1], [35.0, 51.2], [40.1, 49.3], [36.8, 46.7], [33.9, 44.4], [31.7, 46.7], [28.7, 45.9], [29.9, 46.7], [26.9, 48.4], [23.1, 48.1], [23.4, 50.3], [27.5, 51.6], [30.9, 52.0]], [[-124.7,48.4],[-124.2,46.2],[-124.0,44.0],[-124.4,42.0],[-123.0,39.0],[-122.4,37.8],[-121.9,36.6],[-120.6,34.5],[-118.4,33.8],[-117.2,32.7],[-114.7,32.5],[-111.0,31.3],[-108.2,31.3],[-106.5,31.8],[-103.0,29.0],[-101.0,29.7],[-97.4,25.9],[-97.1,28.0],[-94.0,29.7],[-90.0,29.2],[-89.4,30.2],[-87.5,30.3],[-85.0,29.7],[-83.5,29.7],[-82.6,27.8],[-81.8,26.0],[-80.0,25.2],[-80.5,26.8],[-81.4,30.7],[-79.0,33.0],[-77.9,34.2],[-75.5,35.2],[-75.9,36.9],[-75.5,38.0],[-74.0,39.3],[-74.0,40.5],[-73.0,40.8],[-71.8,41.3],[-70.0,41.7],[-70.2,43.1],[-69.0,43.8],[-67.0,44.8],[-67.8,46.7],[-68.5,47.3],[-70.0,45.5],[-71.5,45.0],[-74.0,45.0],[-76.5,44.0],[-79.0,43.3],[-82.5,42.0],[-83.0,42.3],[-82.4,45.0],[-84.5,46.5],[-87.0,45.0],[-88.0,48.0],[-89.5,48.0],[-95.2,49.0],[-104.0,49.0],[-113.0,49.0],[-123.0,49.0],[-124.7,48.4]], [[-141,60],[-140,69],[-136,69],[-128,70],[-120,70],[-110,68],[-95,68],[-90,64],[-85,66],[-80,63],[-78,62],[-70,60],[-64,60],[-60,55],[-56,52],[-56,47],[-60,46],[-64,45],[-67,45],[-70,47],[-74,45],[-79,43.5],[-82,42.5],[-83,46],[-88,48.3],[-95,49],[-104,49],[-113,49],[-123,49],[-130,54],[-133,57],[-136,59],[-141,60]], [[66.5, 37.4], [60.5, 41.2], [55.9, 45.0], [66.1, 43.0], [70.4, 42.1], [71.0, 40.2], [67.4, 39.1]], [[-71.3, 11.8], [-71.0, 9.9], [-68.2, 10.9], [-63.1, 10.7], [-59.8, 8.4], [-60.7, 5.2], [-64.8, 4.1], [-64.6, 1.3], [-67.3, 3.3], [-68.3, 6.2], [-72.5, 7.6], [-72.6, 10.8]], [[108.1, 21.6], [109.3, 13.4], [104.3, 10.5], [107.3, 15.9], [103.2, 20.8], [106.7, 22.8]], [[53.1, 16.7], [47.9, 14.0], [44.5, 12.7], [42.8, 15.3], [44.1, 17.4], [49.1, 18.6]], [[31.5, -29.3], [26.4, -33.6], [21.5, -34.3], [18.2, -33.9], [16.3, -28.6], [19.9, -24.8], [22.8, -25.5], [26.5, -24.6], [31.2, -22.3], [30.7, -26.4], [32.2, -28.8]], [[32.8, -9.2], [33.2, -14.0], [27.0, -17.9], [23.2, -17.5], [24.0, -11.2], [27.2, -11.6], [28.6, -12.0], [30.7, -8.3]], [[31.2, -22.3], [27.7, -20.5], [27.0, -17.9], [31.2, -15.9], [32.8, -19.7]]];
    function loadCountryLines() {
      return;
    }
    document.getElementById("btn-geo").onclick = () => {
      if (viewMode === "geo") { showMushroom(); return; }
      showGeoFresh();
    };
    function applyPolyLayout() {
      applyMushroomLayout();
      const byId = new Map(fullData.nodes.map(n => [n.id, n]));
      for (let pass = 0; pass < 3; pass++) {
        fullData.nodes.forEach(n => {
          if (n.node_type === "region") return;
          const pids = (n.parents || []).filter(id => id && byId.has(id));
          if (pids.length < 2) return;
          let x = 0, y = 0, z = 0;
          pids.forEach(id => {
            const p = byId.get(id);
            x += p.fx ?? p.x ?? 0;
            y += p.fy ?? p.y ?? 0;
            z += p.fz ?? p.z ?? 0;
          });
          x /= pids.length; y /= pids.length; z /= pids.length;
          n.x = x; n.y = y; n.z = z;
          n.fx = x; n.fy = y; n.fz = z;
        });
      }
    }

    function latLonToVec(lat, lon, r) {
      const phi = (90 - lat) * Math.PI / 180;
      const theta = (lon + 180) * Math.PI / 180;
      return {
        x: -r * Math.sin(phi) * Math.cos(theta),
        z: r * Math.sin(phi) * Math.sin(theta),
        y: r * Math.cos(phi)
      };
    }
    function layoutGeo() {
      const r = 700;
      const known = {
        "earth": [20, -20],
        "the moon": [0, 180],
        "geography & place": [30, -90],
        "continents & regions": [45, 10],
        "oceans & marine systems": [0, -40]
      };
      fullData.nodes.forEach(n => {
        if (n.node_type === "region") { n.fx = n.fy = n.fz = null; }
        const lat = n.lat ?? known[(n.label || "").toLowerCase()]?.[0];
        const lon = n.lon ?? known[(n.label || "").toLowerCase()]?.[1];
        if (lat == null || lon == null) {
          n.fx = n.fy = n.fz = null;
          return;
        }
        n.lat = lat; n.lon = lon;
        const p = latLonToVec(lat, lon, r);
        n.x = p.x; n.y = p.y; n.z = p.z;
        n.fx = p.x; n.fy = p.y; n.fz = p.z;
      });
    }
    function cullGeoBackside() {
      if (!geoMode) return;
      const cam = Graph.camera();
      if (!cam) return;
      (Graph.graphData().nodes || []).forEach(n => {
        const dot = (n.x || 0) * cam.position.x + (n.y || 0) * cam.position.y + (n.z || 0) * cam.position.z;
        n.__far = dot < 0;
      });
    }
    async function ensureGlobe() {
      if (window.__globe) { window.__globe.visible = true; return window.__globe; }
      const scene = Graph.scene && Graph.scene();
      if (!scene) { setStatus("Geo scene is not ready", true); return null; }
      const THREE = await import("https://unpkg.com/three@0.160.0/build/three.module.js");
      const group = new THREE.Group();
      group.position.set(0, 0, 0);
      group.add(new THREE.Mesh(
        new THREE.SphereGeometry(678, 64, 48),
        new THREE.MeshBasicMaterial({ color: 0x16324a })
      ));
      const grid = new THREE.LineSegments(
        new THREE.WireframeGeometry(new THREE.SphereGeometry(682, 24, 16)),
        new THREE.LineBasicMaterial({ color: 0x4a6a88, transparent: true, opacity: 0.3 })
      );
      group.add(grid);
      scene.add(group);
      window.__globe = group;
      loadCountryLines(THREE, group);
      addOceanLabels(THREE, group);
      return group;
    }
    function addOceanLabels(THREE, group) {
      const oceans = [
        ["Pacific", 0, -160], ["Atlantic", 20, -40], ["Indian", -20, 80],
        ["Arctic", 80, 0], ["Southern", -65, 0]
      ];
      oceans.forEach(([name, lat, lon]) => {
        const p = latLonToVec(lat, lon, 700);
        const sprite = makeLabel(THREE, name, "#7eb6d9");
        sprite.position.set(p.x, p.y, p.z);
        group.add(sprite);
      });
    }
    function makeLabel(THREE, text, color) {
      const canvas = document.createElement("canvas");
      canvas.width = 256; canvas.height = 64;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = color;
      ctx.font = "24px system-ui";
      ctx.textAlign = "center";
      ctx.fillText(text, 128, 40);
      const tex = new THREE.CanvasTexture(canvas);
      const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
      const sprite = new THREE.Sprite(mat);
      sprite.scale.set(80, 20, 1);
      return sprite;
    }
    function loadCountryLines(THREE, group) {
      fetch("https://raw.githubusercontent.com/johan/world.geo.json/master/countries.geo.json")
        .then(r => r.json())
        .then(data => {
          const mat = new THREE.LineBasicMaterial({ color: 0xd7e6f2 });
          const labelMat = new Set();
          (data.features || []).forEach(f => {
            const name = f.properties?.name;
            drawRings(THREE, group, mat, f.geometry);
            if (name && !labelMat.has(name)) {
              labelMat.add(name);
              const c = featureCenter(f.geometry);
              if (!c) return;
              const p = latLonToVec(c[1], c[0], 690);
              const sprite = makeLabel(THREE, name, "#e8eef4");
              sprite.scale.set(46, 12, 1);
              sprite.position.set(p.x, p.y, p.z);
              group.add(sprite);
            }
          });
        })
        .catch(() => setStatus("Country outlines did not load", true));
    }
    function drawRings(THREE, group, mat, geometry) {
      const polys = geometry?.type === "Polygon" ? [geometry.coordinates] : geometry?.coordinates || [];
      polys.forEach(poly => {
        (poly || []).forEach(ring => {
          const pts = ring.filter((_, i) => i % 2 === 0).map(([lon, lat]) => {
            const p = latLonToVec(lat, lon, 682);
            return new THREE.Vector3(p.x, p.y, p.z);
          });
          if (pts.length < 2) return;
          group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat));
        });
      });
    }
    function featureCenter(geometry) {
      const ring = geometry?.type === "Polygon" ? geometry.coordinates?.[0] : geometry?.coordinates?.[0]?.[0];
      if (!ring?.length) return null;
      let x = 0, y = 0;
      ring.forEach(([lon, lat]) => { x += lon; y += lat; });
      return [x / ring.length, y / ring.length];
    }
    document.getElementById("scene-close").onclick = () => {
      document.getElementById("scene-overlay").classList.remove("open");
    };

    function openSceneDemo(title) {
      const overlay = document.getElementById("scene-overlay");
      document.getElementById("scene-title").textContent = title + " — interactive demo";
      overlay.classList.add("open");
      const canvas = document.getElementById("scene-canvas");
      const ctx = canvas.getContext("2d");
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
      let t = 0;
      function draw() {
        if (!overlay.classList.contains("open")) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        // Simple animated energy flow: bouncing ball + bars
        const cx = canvas.width / 2;
        const cy = canvas.height / 2 + Math.sin(t) * 40;
        ctx.fillStyle = "#6ab0ff";
        ctx.beginPath();
        ctx.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx.fill();
        // Energy bars
        for (let i = 0; i < 5; i++) {
          const h = 40 + Math.sin(t + i) * 30;
          ctx.fillStyle = `hsl(${200 + i * 20}, 70%, 55%)`;
          ctx.fillRect(40 + i * 50, canvas.height - 60 - h, 30, h);
        }
        ctx.fillStyle = "#aaa";
        ctx.font = "13px system-ui";
        ctx.fillText("Click-drag style demo (placeholder for full scene)", 20, 30);
        t += 0.05;
        requestAnimationFrame(draw);
      }
      draw();
    }

    // Basic [[link]] support in notes: focus matching node
    document.getElementById("btn-add-block").onclick = () => addBlock("");
    document.getElementById("btn-read-toggle").onclick = () => {
      const view = document.getElementById("note-read");
      const on = view.style.display === "none";
      if (on) {
        const note = { blocks: readBlocks(), content: readBlocks().join("\n\n") };
        renderReading(note);
      }
      showReading(on);
    };
    document.getElementById("btn-save-note").onclick = () => {
      const blocks = readBlocks();
      const title = document.getElementById("note-title").value.trim() || blocks[0]?.slice(0, 40) || "Untitled";
      if (!blocks.length && !title) return;
      const content = blocks.join("\n\n");
      const pathNodes = treeRootId
        ? [ix().byId.get(treeRootId), ...expandedPath.map(id => ix().byId.get(id))].filter(Boolean)
        : [];
      const current = pathNodes[pathNodes.length - 1] || lastClickedNode;
      const existingId = document.getElementById("note-editor-wrap").dataset.noteId;
      const existing = existingId ? notebookNotes.find(n => n.id === existingId) : null;
      const note = {
        id: existingId || ("note_" + Date.now()),
        title,
        label: title,
        content,
        blocks,
        props: {
          type: document.getElementById("note-type").value.trim(),
          source: document.getElementById("note-source").value.trim(),
          location: document.getElementById("note-location").value.trim(),
          evidence: document.getElementById("note-evidence").value.trim(),
          status: document.getElementById("note-status").value,
          date: document.getElementById("note-date").value,
          confidence: document.getElementById("note-confidence").value.trim()
        },
        nodeId: current ? current.id : null,
        nodeLabel: current ? current.label : "",
        created: existing?.created || new Date().toISOString(),
        createdBy: existing?.createdBy || "Hunter",
        updated: new Date().toISOString(),
        updatedBy: "Hunter",
        icon: document.getElementById("note-icon").value.trim(),
        color: document.getElementById("note-color").value,
        previous: existing?.previous || []
      };
      if (existing && existing.content && existing.content !== content) {
        note.previous = [{ at: existing.updated || new Date().toISOString(), by: existing.updatedBy || "Hunter", blocks: existing.blocks || [], content: existing.content }, ...note.previous].slice(0, 8);
      }
      const idx = notebookNotes.findIndex(n => n.id === note.id);
      if (idx >= 0) notebookNotes[idx] = note;
      else notebookNotes.push(note);
      saveNotes();
      document.getElementById("note-editor-wrap").dataset.noteId = note.id;
      renderNotebookList();
      brightenMentions(content);
      if (current) showNodeDetails(current);
      setStatus(current ? `Note saved on ${current.label}` : "Note saved");
    };

    let expandedPath = []; // ids under the root, in order
    let treeRootId = null;

    let treeMode = false;
    const treeOpen = new Set();
    function renderUnfoldTree() {
      const list = document.getElementById("notebook-list");
      if (!list) return;
      const regions = (fullData.nodes || []).filter(n => n.node_type === "region");
      const kidsOf = id => (fullData.nodes || []).filter(n => n.primary_parent === id && n.node_type !== "draft");
      function branch(node, depth) {
        const kids = kidsOf(node.id);
        const open = treeOpen.has(node.id);
        const arrow = kids.length ? (open ? "▾" : "▸") : "·";
        const pad = depth * 14;
        let html = `<div class="nb-row" data-tree="${node.id}" style="padding-left:${pad}px;"><span class="mark">${arrow}</span><span>${node.label}</span></div>`;
        if (open) kids.forEach(c => { html += branch(c, depth + 1); });
        return html;
      }
      list.innerHTML = `<div class="nb-section">Tree</div>` + regions.map(r => branch(r, 0)).join("");
      list.querySelectorAll("[data-tree]").forEach(el => {
        el.onclick = (e) => {
          e.stopPropagation();
          const node = ix().byId.get(el.dataset.tree);
          if (!node) return;
          if (treeOpen.has(node.id)) treeOpen.delete(node.id);
          else treeOpen.add(node.id);
          lastClickedNode = node;
          if (viewMode === "mushroom") openBranch(node);
          else focusOn(node);
          renderUnfoldTree();
          syncNotesPanel();
        };
      });
    }
    let sources = [];
    try { sources = JSON.parse(storeGet("sk_sources") || "[]"); } catch (e) { sources = []; }
    function saveSources() { storeSet("sk_sources", JSON.stringify(sources)); }
    function sourceKey(s) {
      const url = (s.url || "").trim().toLowerCase().replace(/\/$/, "");
      if (url) return "url:" + url;
      return "title:" + (s.title || "").trim().toLowerCase();
    }
    function addSource(item) {
      const key = sourceKey(item);
      const existing = sources.find(s => sourceKey(s) === key);
      if (existing) return existing;
      const rec = {
        id: "src_" + Date.now(),
        title: item.title || "Untitled",
        url: item.url || "",
        type: item.type || "page",
        status: item.status || "queued",
        nodeId: item.nodeId || null,
        added: new Date().toISOString()
      };
      sources.unshift(rec);
      saveSources();
      return rec;
    }
    function renderSources() {
      const box = document.getElementById("sources-list");
      if (!box) return;
      const counts = {
        queued: sources.filter(s => s.status === "queued").length,
        ingested: sources.filter(s => s.status === "ingested").length,
        checked: sources.filter(s => s.status === "checked").length
      };
      box.innerHTML = `<div class="nb-about"><strong>Sources</strong><p>Queued ${counts.queued} · Ingested ${counts.ingested} · Checked ${counts.checked}. A source is checked once. The same URL or title is not added again.</p></div>`
        + `<div style="display:flex; gap:6px; margin:8px 0;">
            <input id="src-title" placeholder="Title" style="flex:1; background:#1c1c1c; color:#fff; border:1px solid #333; border-radius:6px; padding:6px;">
            <input id="src-url" placeholder="URL" style="flex:1; background:#1c1c1c; color:#fff; border:1px solid #333; border-radius:6px; padding:6px;">
          </div>
          <button id="src-add" type="button">Add to queue</button>`
        + (sources.length ? sources.map(s => `<div class="nb-row" data-src="${s.id}"><span class="mark">${s.status === "checked" ? "✓" : s.status === "ingested" ? "•" : "○"}</span><span style="flex:1;">${s.title}</span><span class="nb-count">${s.status}</span></div>`).join("") : `<div class="nb-empty">No sources yet</div>`);
      document.getElementById("src-add").onclick = () => {
        const title = document.getElementById("src-title").value.trim();
        const url = document.getElementById("src-url").value.trim();
        if (!title && !url) return;
        const existing = addSource({ title: title || url, url, type: "page", status: "queued", nodeId: lastClickedNode?.id || null });
        if (existing && sources[0] !== existing && sourceKey(existing) === sourceKey({ title, url })) setStatus("Already in the list");
        else setStatus("Queued");
        renderSources();
      };
      box.querySelectorAll("[data-src]").forEach(el => {
        el.onclick = () => {
          const s = sources.find(x => x.id === el.dataset.src);
          if (!s) return;
          const order = ["queued", "ingested", "checked"];
          s.status = order[(order.indexOf(s.status) + 1) % order.length];
          saveSources();
          renderSources();
        };
      });
    }
    document.getElementById("btn-sources").onclick = () => {
      const box = document.getElementById("sources-list");
      const list = document.getElementById("notebook-list");
      const open = box.style.display === "none";
      box.style.display = open ? "block" : "none";
      if (open) { list.style.display = "none"; renderSources(); }
      else list.style.display = "";
    };

    let openGroups = new Set();
    let lastRenderedNode = null;