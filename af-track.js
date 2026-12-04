/* kkp-af-track: 案件リンクのクリックを GA4 の af_click で数える（2026-12-04・正本は ~/test/_scripts/add_af_track.py）。
   砦本体の shared/click-track.js の af_click と同じ項目（link_url・link_domain・link_text・link_classes）で送る。 */
(function () {
  var R = /(px\.a8\.net|af\.moshimo\.com|hb\.afl\.rakuten\.co\.jp|a\.r10\.to|ck\.jp\.ap\.valuecommerce\.com|amazon\.co\.jp\/.*tag=|amzn\.to)/;
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || typeof gtag !== "function") return;
    var u; try { u = new URL(a.getAttribute("href"), location.href); } catch (x) { return; }
    if (!(R.test(u.href) || /\bsponsored\b/.test(a.getAttribute("rel") || ""))) return;
    if (/af_click/.test(a.getAttribute("onclick") || "")) return; // 個別に数えているリンクは二重にしない
    var z = a.closest("[data-zone]");
    gtag("event", "af_click", {
      link_url: u.href.slice(0, 100), link_domain: u.hostname,
      link_text: (a.textContent || "").replace(/\s+/g, " ").trim().slice(0, 40),
      link_classes: a.closest("footer") ? "footer" : (z ? z.getAttribute("data-zone") : "body"),
      transport_type: "beacon"
    });
  }, true);
})();
