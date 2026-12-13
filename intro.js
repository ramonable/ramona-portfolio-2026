(function (BASE, WHEEL, SECONDS, START) {
  function drift(box, WHEEL, SECONDS, from, glow) {
    var c = box.querySelector(".wash-c"),
      n = box.querySelector(".wash-g"),
      x = c.getContext("2d", { alpha: false });
    var now = from || 0,
      last = 0,
      over = false;
    if (!x)
      return {
        now: function () {
          return now;
        },
        stop: function () {},
        bloom: function () {},
        dusk: function () {},
      };
    box.classList.add("live");
    var rgb = WHEEL.map(function (h) {
      return [1, 3, 5].map(function (i) {
        return parseInt(h.slice(i, i + 2), 16);
      });
    });
    var NIGHT = [14, 26, 51],
      night = 0,
      nightTo = 0; // dusk: how far the colours are mixed into night blue
    var at = function (p, a) {
      // the colour at p on the wheel (0 is the first, 0.5 halfway to the second)
      var k = rgb.length,
        i = Math.floor(p),
        t = p - i,
        f = rgb[i % k],
        to = rgb[(i + 1) % k];
      return (
        "rgba(" +
        f
          .map(function (v, j) {
            var c = v + (to[j] - v) * t;
            return Math.round(c + (NIGHT[j] - c) * night * 0.72);
          })
          .join() +
        "," +
        a +
        ")"
      );
    };
    var blob = function (p, cx, cy, r, w, h) {
      var m = Math.max(w, h),
        g = x.createRadialGradient(cx * w, cy * h, 0, cx * w, cy * h, r * m);
      g.addColorStop(0, at(p, 0.9));
      g.addColorStop(0.5, at(p, 0.45));
      g.addColorStop(1, at(p, 0));
      x.fillStyle = g;
      x.fillRect(0, 0, w, h);
    };
    var hand = {
      x: 0.5,
      y: 0.5,
      tx: 0.5,
      ty: 0.5,
      on: 0,
      in: 0,
      b: 0,
      bt: 0,
      held: false,
    }; // the pointer, eased; b = how far it has bloomed
    if (glow) {
      hand.x = hand.tx = glow.x;
      hand.y = hand.ty = glow.y;
      hand.on = hand.in = 1;
      hand.b = 0.6;
      hand.bt = 1;
      hand.held = true;
      setTimeout(function () {
        hand.bt = 0;
        hand.in = 0;
        hand.held = false;
      }, 450);
    }
    var draw = function (s) {
      var w = c.width,
        h = c.height,
        p = s / SECONDS,
        g = x.createLinearGradient(0, h, w, 0);
      g.addColorStop(0, at(p, 1));
      g.addColorStop(0.5, at(p + 1, 1));
      g.addColorStop(1, at(p + 2, 1));
      x.fillStyle = g;
      x.fillRect(0, 0, w, h);
      blob(
        p + 1.7,
        0.16 + 0.16 * Math.sin(s * 0.31),
        0.2 + 0.18 * Math.cos(s * 0.26),
        0.5,
        w,
        h,
      );
      blob(
        p + 0.3,
        0.84 + 0.14 * Math.cos(s * 0.28),
        0.78 + 0.18 * Math.sin(s * 0.35),
        0.52,
        w,
        h,
      );
      /* the soft white light in the middle (the same as .wash::after), under the glow so the glow still shows round the form */
      x.save();
      x.translate(w * 0.5, h * 0.48);
      x.scale(w * 0.62, h * 0.58);
      var wl = x.createRadialGradient(0, 0, 0, 0, 0, 1),
        lit = 1 - night * 0.85;
      wl.addColorStop(0, "rgba(255,255,255," + 0.6 * lit + ")");
      wl.addColorStop(0.45, "rgba(255,255,255," + 0.34 * lit + ")");
      wl.addColorStop(1, "rgba(255,255,255,0)");
      x.fillStyle = wl;
      x.fillRect(-1, -1, 2, 2);
      x.restore();
      night += (nightTo - night) * 0.06;
      hand.x += (hand.tx - hand.x) * 0.12;
      hand.y += (hand.ty - hand.y) * 0.12;
      hand.on += (hand.in - hand.on) * 0.08;
      hand.b += (hand.bt - hand.b) * 0.07;
      if (hand.on > 0.01) {
        var m = Math.max(w, h),
          q = x.createRadialGradient(
            hand.x * w,
            hand.y * h,
            0,
            hand.x * w,
            hand.y * h,
            0.38 * m * (1 + 1.6 * hand.b),
          );
        q.addColorStop(0, at(p + 3.2, 0.95 * hand.on));
        q.addColorStop(0.55, at(p + 3.2, 0.4 * hand.on));
        q.addColorStop(1, at(p + 3.2, 0));
        x.fillStyle = q;
        x.fillRect(0, 0, w, h);
      }
    };
    var follow = function (e) {
      if (hand.held) return;
      hand.tx = e.clientX / innerWidth;
      hand.ty = e.clientY / innerHeight;
      if (e.pointerType !== "touch" || e.buttons) hand.in = 1;
    };
    var away = function (e) {
      if (!hand.held && (e.type !== "pointerout" || !e.relatedTarget))
        hand.in = 0;
    };
    var lift = function (e) {
      if (e.pointerType === "touch" && !hand.held) hand.in = 0;
    };
    var on = [
      ["pointermove", follow],
      ["pointerdown", follow],
      ["pointerup", lift],
      ["pointerout", away],
      ["pointercancel", away],
      ["blur", away],
    ];
    on.forEach(function (o) {
      addEventListener(o[0], o[1]);
    });
    var still = matchMedia("(prefers-reduced-motion: reduce)");
    var fit = function () {
      c.width = Math.max(80, Math.min(960, Math.round(innerWidth / 2)));
      c.height = Math.max(
        40,
        Math.round((c.width * innerHeight) / Math.max(1, innerWidth)),
      );
      draw(now);
      /* a little grain, like the home page's */
      var y = n.getContext("2d"),
        tile = document.createElement("canvas"),
        z = tile.getContext("2d");
      tile.width = tile.height = 512; // (big enough that the repeat doesn't show)
      var d = z.createImageData(512, 512);
      for (var i = 0; i < d.data.length; i += 4) {
        d.data[i] =
          d.data[i + 1] =
          d.data[i + 2] =
            Math.random() < 0.5 ? 0 : 255;
        d.data[i + 3] = Math.random() * 11;
      }
      z.putImageData(d, 0, 0);
      var dpr = Math.min(2, devicePixelRatio || 1);
      n.width = Math.round(innerWidth * dpr);
      n.height = Math.round(innerHeight * dpr);
      y.fillStyle = y.createPattern(tile, "repeat");
      y.fillRect(0, 0, n.width, n.height);
    };
    fit();
    addEventListener("resize", fit);
    var tick = function (t) {
      if (over) return;
      requestAnimationFrame(tick);
      if (still.matches || t - last < 30) return; // about 30 frames a second
      now += Math.min(0.1, (t - last) / 1000);
      last = t;
      draw(now);
    };
    requestAnimationFrame(function (t) {
      last = t;
      tick(t);
    });
    return {
      now: function () {
        return now;
      },
      stop: function () {
        over = true;
        removeEventListener("resize", fit);
        on.forEach(function (o) {
          removeEventListener(o[0], o[1]);
        });
      },
      dusk: function (on) {
        nightTo = on ? 1 : 0;
        if (still.matches) {
          night = nightTo;
          draw(now);
        }
      },
      bloom: function (bx, by) {
        hand.tx = bx;
        hand.ty = by;
        if (hand.on < 0.05) {
          hand.x = bx;
          hand.y = by;
        }
        hand.in = 1;
        hand.bt = 1;
        hand.held = true;
      },
    };
  }
  if (location.hash) return;
  var el = document.createElement("div");
  el.id = "hello";
  el.setAttribute("aria-hidden", "true");
  el.innerHTML =
    '<div class="wash"><canvas class="wash-c"></canvas><canvas class="wash-g"></canvas></div><div class="hello-box"><div class="hi-1">Hi, I’m <span class="hi-name"></span></div><div class="hi-2"><span class="hi-role"></span> <br>based in Toronto</div></div>';
  el.querySelector(".hi-name").textContent = portfolio.name;
  el.querySelector(".hi-role").textContent = portfolio.title;
  document.body.appendChild(el);
  document.documentElement.classList.add("hello");
  var wash = drift(el.querySelector(".wash"), WHEEL, SECONDS, START * SECONDS);
  var h = (window.__hello = {
    el: el,
    placed: false,
    at: performance.now(),
    taken: false,
    remove: function () {
      wash.stop();
      el.remove();
      document.documentElement.classList.remove("hello", "go");
      window.__hello = null;
    },
  });
  setTimeout(function () {
    if (!h.taken && window.__hello === h) h.remove();
  }, 6000);
})(
  null,
  [
    "#f7add6",
    "#ffafae",
    "#f9b786",
    "#f6d673",
    "#a7d797",
    "#74ddd0",
    "#7dd4fb",
    "#aac8ff",
    "#d1b9fe",
  ],
  3,
  7.5,
);
