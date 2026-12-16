/* What's new: edit this list only. Newest first; keep about two weeks. */
(function () {
  var items = [
    ["15 Dec", "library.html#capability-consciousness", "Library: Capability vs. Consciousness"],
    ["15 Dec", "library.html#precaution-progress", "Library: Precaution as a Principle"],
    ["12 Dec", "governance.html", "The table: first seats filled"],
    ["11 Dec", "principles.html", "Principles: independence and declared interests"],
    ["8 Dec", "record.html", "The record of claims"]
  ];
  var btn = document.querySelector(".whatsnew-btn"), panel = document.getElementById("whatsnew-panel");
  if (!btn || !panel || !items.length) return;
  var ul = document.createElement("ul"); ul.className = "news";
  items.forEach(function (it) {
    var li = document.createElement("li"), d = document.createElement("span"), a = document.createElement("a");
    d.className = "when"; d.textContent = it[0]; a.href = it[1]; a.textContent = it[2];
    li.appendChild(d); li.appendChild(a); ul.appendChild(li);
  });
  panel.appendChild(ul);
  var box0 = btn.parentNode, nav = document.getElementById("site-nav"), menu = document.querySelector(".menu-button"), narrow = window.matchMedia("(max-width: 52rem)");
  function place() {
    if (narrow.matches && menu) { if (menu.nextSibling !== box0) menu.parentNode.insertBefore(box0, menu.nextSibling); box0.classList.add("beside-menu"); }
    else if (nav && box0.parentNode !== nav) { nav.appendChild(box0); box0.classList.remove("beside-menu"); }
  }
  place(); if (narrow.addEventListener) narrow.addEventListener("change", place);
  btn.hidden = false;
  var box = btn.parentNode, fine = window.matchMedia("(hover: hover) and (min-width: 52.01rem)");
  function set(o) { btn.setAttribute("aria-expanded", String(o)); panel.hidden = !o; }
  btn.addEventListener("click", function (e) { e.stopPropagation(); set(fine.matches ? true : panel.hidden); });
  document.addEventListener("click", function (e) { if (!panel.contains(e.target)) set(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") set(false); });
  box.addEventListener("mouseenter", function () { if (fine.matches) set(true); });
  box.addEventListener("mouseleave", function () { if (fine.matches) set(false); });
})();
