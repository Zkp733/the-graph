    async function loadGraph() {
      setStatus("Loading graph…");
      try {
        const response = await fetch("example_graph.json", { cache: "no-cache" });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        if (!data.nodes || !data.edges) throw new Error("Invalid graph format");
        fullData.nodes = data.nodes;
        fullData.links = data.edges.map(e => ({
          source: e.source,
          target: e.target,
          relation_type: e.relation_type
        }));
        viewMode = "mushroom";
        const count = fullData.nodes.length;
        fullData.nodes.forEach((n, i) => {
          const y = 1 - ((i + 0.5) / count) * 2;
          const ring = Math.sqrt(Math.max(0, 1 - y * y));
          const theta = Math.PI * (1 + Math.sqrt(5)) * i;
          n.x = Math.cos(theta) * ring * 1200;
          n.y = y * 1200;
          n.z = Math.sin(theta) * ring * 1200;
          n.fx = n.x; n.fy = n.y; n.fz = n.z;
        });
        pinMainRegions();
        applyMushroomLayout();
        if (!fullData.nodes.some(n => n.id === "draft_center")) {
          fullData.nodes.push({ id: "draft_center", label: "Draft", node_type: "draft", description: "Center marker for layout. Not part of the knowledge." });
        }
        const draft = fullData.nodes.find(n => n.id === "draft_center");
        draft.x = 0; draft.y = 0; draft.z = 0; draft.fx = 0; draft.fy = 0; draft.fz = 0;
        window.__mushroomPos = new Map(fullData.nodes.map(n => [n.id, { x: n.fx ?? n.x, y: n.fy ?? n.y, z: n.fz ?? n.z, fx: n.fx ?? n.x, fy: n.fy ?? n.y, fz: n.fz ?? n.z }]));
        window.__lockedPos = new Map(fullData.nodes.map(n => [n.id, { x: n.fx ?? n.x, y: n.fy ?? n.y, z: n.fz ?? n.z }]));
        const charge = Graph.d3Force("charge");
        const link = Graph.d3Force("link");
        if (charge) charge.strength(0);
        if (link) link.strength(0);
        showCanvas("mushroom");
        Graph.width(window.innerWidth).height(window.innerHeight);
        Graph.backgroundColor("#121212");
        Graph.cameraPosition({ x: 0, y: 600, z: 5200 }, { x: 0, y: 0, z: 0 }, 0);
        const border = showBorders ? hemisphereAsNodes() : { nodes: [], links: [] };
        Graph.graphData({
          nodes: [...fullData.nodes.map(n => ({ ...n })), ...border.nodes],
          links: [...primaryLinks(fullData.links).map(l => ({ ...l })), ...border.links]
        });
        setStatus("Build 234 — hash links, unsourced mark, phone hint");
        rebuildLookup();
        startGyro();
        showPhoneHint();
        openFromHash();
        let lastDist = 9999;
        setInterval(() => {
          const cam = Graph.cameraPosition();
          if (!cam) return;
          const dist = Math.hypot(cam.x || 0, cam.y || 0, cam.z || 0);
          if (Math.abs(dist - lastDist) < 50) return;
          lastDist = dist;
          const show = dist < 4000;
          const labels = document.querySelectorAll('#mushroom-canvas text, .scene-container text, svg text');
          labels.forEach(el => { el.style.opacity = show ? '1' : '0'; });
          if (show && labels.length === 0) {
            Graph.nodeLabel(n => n.label || "");
          }
        }, 300);
        document.getElementById("info").innerHTML = "";
        document.getElementById("search-row").classList.remove("open");
        window.__graphReady = true;
        applyFilter();
        if (searchTerm) runSearch();
      } catch (err) {
        console.error("Graph load error:", err);
        document.getElementById("info").innerHTML = "<strong>Could not load graph data.</strong><br>Make sure example_graph.json is in the same folder and you are serving the files over HTTP (not opening as a raw file).";
        setStatus(err.message, true);
      }
    }

    window.addEventListener("orientationchange", () => {
      setTimeout(() => {
        if (Graph) {
          Graph.width(window.innerWidth).height(window.innerHeight);
        }
      }, 100);
    });
    window.addEventListener("resize", () => {
      if (Graph) Graph.width(window.innerWidth).height(window.innerHeight);
    });


    function showPhoneHint() {
      if (window.innerWidth > 600) return;
      const regions = (fullData.nodes || []).filter(n => n.node_type === "region").map(n => n.label).join(", ");
      const el = document.getElementById("status");
      if (el) el.innerHTML = `<span style="color:#8ab;">Tap a region to start. Regions: ${regions}</span>`;
    }
    function openFromHash() {
      const hash = (location.hash || "").replace("#", "").trim();
      if (!hash) return;
      const node = fullData.nodes.find(n => n.id === hash || (n.label || "").toLowerCase() === hash.toLowerCase());
      if (node) {
        lastClickedNode = node;
        showNodeDetails(node);
        if (typeof openTreeAt === "function") openTreeAt(node);
        setStatus(`Opened ${node.label}`);
      }
    }
    window.addEventListener("hashchange", openFromHash);

       loadGraph();