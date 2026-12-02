(() => {
  if (document.getElementById("svn-font-switcher-box")) return;
  const BASE = "https://tanpham380.github.io/svn-font-preview/";
  const box = document.createElement("div");
  box.id = "svn-font-switcher-box";
  box.style.cssText =
    "position:fixed;top:16px;right:16px;z-index:2147483647;width:300px;background:#0f172a;color:#f8fafc;" +
    "border:1px solid #38bdf8;border-radius:12px;padding:12px;box-shadow:0 10px 30px rgba(0,0,0,.45);" +
    "font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;font-size:13px;";

  box.innerHTML =
    '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
    '<strong style="color:#38bdf8;">SVN Font Switcher (388)</strong>' +
    '<button id="svn-fs-close" style="background:none;border:none;color:#94a3b8;cursor:pointer;font-size:16px;">✕</button>' +
    "</div>" +
    '<input id="svn-fs-search" placeholder="Tìm font..." style="width:100%;padding:6px 8px;border-radius:6px;border:1px solid #334155;background:#1e293b;color:#fff;margin-bottom:8px;box-sizing:border-box;">' +
    '<select id="svn-fs-scope" style="width:100%;padding:6px 8px;border-radius:6px;border:1px solid #334155;background:#1e293b;color:#fff;margin-bottom:8px;">' +
    '<option value="*">Áp dụng toàn trang (*)</option>' +
    '<option value="h1,h2,h3,h4,h5,h6">Chỉ tiêu đề (H1-H6)</option>' +
    "</select>" +
    '<div id="svn-fs-list" style="max-height:220px;overflow-y:auto;border:1px solid #334155;border-radius:6px;margin-bottom:8px;"></div>' +
    '<button id="svn-fs-reset" style="width:100%;padding:6px;border-radius:6px;border:1px solid #475569;background:#1e293b;color:#f8fafc;cursor:pointer;">Khôi phục font gốc</button>';

  document.body.appendChild(box);

  let styleEl = document.getElementById("svn-font-switcher-style");
  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = "svn-font-switcher-style";
    document.head.appendChild(styleEl);
  }

  let fonts = [];
  const loaded = new Map();
  const listEl = box.querySelector("#svn-fs-list");
  const searchEl = box.querySelector("#svn-fs-search");
  const scopeEl = box.querySelector("#svn-fs-scope");

  async function applyFont(f) {
    let fam = loaded.get(f.file);
    if (!fam) {
      fam = "SVNInject_" + f.name.replace(/[^a-zA-Z0-9]/g, "_");
      const face = new FontFace(fam, `url("${BASE}fonts/${encodeURIComponent(f.file)}")`);
      const res = await face.load();
      document.fonts.add(res);
      loaded.set(f.file, fam);
    }
    const sel = scopeEl.value;
    styleEl.textContent = `${sel} { font-family: "${fam}", sans-serif !important; }`;
  }

  function renderList() {
    const q = searchEl.value.trim().toLowerCase();
    const filtered = fonts.filter((f) => !q || f.name.toLowerCase().includes(q)).slice(0, 80);
    listEl.innerHTML = "";
    filtered.forEach((f) => {
      const btn = document.createElement("div");
      btn.textContent = `${f.name} (${f.ext})`;
      btn.style.cssText = "padding:6px 8px;cursor:pointer;border-bottom:1px solid #1e293b;";
      btn.onmouseenter = () => (btn.style.background = "#1e293b");
      btn.onmouseleave = () => (btn.style.background = "transparent");
      btn.onclick = () => applyFont(f);
      listEl.appendChild(btn);
    });
  }

  box.querySelector("#svn-fs-close").onclick = () => box.remove();
  box.querySelector("#svn-fs-reset").onclick = () => (styleEl.textContent = "");
  searchEl.oninput = renderList;

  fetch(BASE + "fonts.json")
    .then((r) => r.json())
    .then((data) => {
      fonts = data;
      renderList();
    })
    .catch(() => {
      listEl.innerHTML = '<div style="padding:8px;color:#f87171;">Trang này chặn tải script/font ngoài (CSP).</div>';
    });
})();
