(function () {
  var side = document.getElementById("cup");
  if (!side) return;
  var sec = side;
  var lid = side.querySelector(".cv-lid");
  var splash = side.querySelector(".cv-splash");
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function cl(v) {
    return Math.min(1, Math.max(0, v));
  }
  function ease(t) {
    return t * t * (3 - 2 * t);
  }
  function mix(a, b, t) {
    return a + (b - a) * t;
  }
  function draw(p) {
    var sf = 1 - ease(cl(p / 0.7));
    var t = ease(cl((p - 0.25) / 0.75));
    splash.setAttribute("transform", "translate(352 421) scale(" + sf + ") translate(-352 -421)");
    splash.style.opacity = cl(sf * 4);
    lid.setAttribute(
      "transform",
      "translate(" +
        mix(235.5, 352, t) +
        " " +
        mix(268.5, 414, t) +
        ") rotate(" +
        15.4 * t +
        ") scale(1 " +
        mix(1, 0.34, t) +
        ") rotate(" +
        17 * t +
        ") translate(-235.5 -268.5)",
    );
  }
  function update() {
    if (still) {
      draw(0);
      return;
    }
    var r = sec.getBoundingClientRect();
    var vh = window.innerHeight;
    draw(1 - cl((vh * 0.9 - r.top) / (vh * 0.9 - (vh - r.height) / 2)));
  }
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
})();
