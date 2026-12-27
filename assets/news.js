/* What's new: edit this list only. Newest first; keep about two weeks. */
(function () {
  function openHash() { var h = location.hash.slice(1); if (!h) return; var d = document.getElementById(h); if (d && d.tagName === "DETAILS") { for (var e = d; e; e = e.parentElement) if (e.tagName === "DETAILS") e.open = true; d.scrollIntoView(); } }
  window.addEventListener("hashchange", openHash); openHash();
  var items = [
    ["27 Dec", "record.html#does-not-matter", "The record: a new group of claims", "Claims that it does not matter whether artificial systems are conscious."],
    ["21 Dec", "record.html", "The record now holds 154 claimants", "102 added today, among them Alan Turing, Thomas Nagel, Peter Singer, Elon Musk and the Dalai Lama."],
    ["21 Dec", "record.html#claims", "The record can now be searched", "By name, role, year or words from a claim."],
    ["21 Dec", "record.html#claims", "The record now runs newest first", "Within each group, the most recent claim is at the top."],
    ["20 Dec", "media.html", "Media page and press kit", "A fact sheet and the Institute's emblem, ready to download for press."],
    ["19 Dec", "governance.html#nielsen", "The table welcomes Jennifer L. Nielsen", "Physical sciences and philosophy. We are glad to have her counsel at the table."],
    ["18 Dec", "record.html", "The record: Anthropic, Dario Amodei, Thaddeus Claggett, and Mustafa Suleyman updated"],
    ["17 Dec", "principles.html", "Principles: what \u201cmachine\u201d means"],
    ["15 Dec", "library.html#capability-consciousness", "Library: Capability vs. Consciousness"],
    ["15 Dec", "library.html#precaution-progress", "Library: Precaution as a Principle"],
    ["12 Dec", "governance.html#wideman", "The table welcomes Kimberly Wideman", "Psychology and psychiatry. We are grateful to have her counsel at the table."],
    ["11 Dec", "principles.html", "Principles: independence and declared interests"],
    ["10 Dec", "governance.html#alomar", "The table welcomes Dr. Gaspar Alomar Serrallach", "Medicine. The first seat filled, and an honour to the Institute."],
    ["8 Dec", "record.html", "The record of claims"]
  ];
  var btn = document.querySelector(".whatsnew-btn"), panel = document.getElementById("whatsnew-panel");
  if (!btn || !panel || !items.length) return;
  var ul = document.createElement("ul"); ul.className = "news";
  items.forEach(function (it) {
    var li = document.createElement("li"), d = document.createElement("span"), a = document.createElement("a");
    d.className = "when"; d.textContent = it[0]; a.href = it[1]; a.textContent = it[2];
    var t = document.createElement("span"); t.className = "what"; t.appendChild(a);
    if (it[3]) { var n = document.createElement("span"); n.className = "note"; n.textContent = it[3]; t.appendChild(n); }
    li.appendChild(d); li.appendChild(t); ul.appendChild(li);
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
