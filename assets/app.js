(function () {
  "use strict";

  document.documentElement.classList.add("js");

  /* 同一时间只播放一个视频 */
  document.addEventListener(
    "play",
    function (e) {
      if (!e.target || e.target.tagName !== "VIDEO") return;
      Array.prototype.forEach.call(document.querySelectorAll("video"), function (v) {
        if (v !== e.target) v.pause();
      });
    },
    true
  );

  /* 滚动入场 */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.06 }
    );
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }
})();
