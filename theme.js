/* Remembers Light / Dark / Auto (default Light) and adds a small switch. Loaded in <head>, so the page never flashes the wrong theme. */
(function () {
  var K = "sl_theme", R = document.documentElement;
  function get() { try { var v = localStorage.getItem(K); return v === "dark" || v === "auto" ? v : "light"; } catch (e) { return "light"; } }
  function paint() { var b = document.getElementById("themeBtn"); if (!b) return; var v = get(), p = {light: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>', dark: '<path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z"/>', auto: '<circle cx="12" cy="12" r="8"/><path d="M12 4v16M12 8l5 5M12 12l3.5 3.5"/>'}[v]; b.innerHTML = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg> ' + {light: "Light theme", dark: "Dark theme", auto: "Auto theme"}[v]; }
  R.setAttribute("data-theme", get());
  window.setTheme = function (v) { try { localStorage.setItem(K, v); } catch (e) {} R.setAttribute("data-theme", v); paint(); };
  document.addEventListener("DOMContentLoaded", function () {
    var side = document.querySelector(".side");
    if (side) { var logo = side.querySelector(".logo"), m = document.createElement("button"); m.type = "button"; m.className = "menubtn"; m.textContent = "\u2630 Menu"; m.onclick = function () { var o = side.classList.toggle("open"); m.textContent = o ? "\u2715 Close" : "\u2630 Menu"; }; if (logo) logo.after(m); }
    var host = document.querySelector(".side .grow") || document.querySelector("header .hr");
    if (!host) return;
    var b = document.createElement("button"); b.id = "themeBtn"; b.type = "button"; b.className = "themebtn"; b.title = "Switch between light, dark and automatic";
    b.onclick = function () { var o = ["light", "dark", "auto"]; setTheme(o[(o.indexOf(get()) + 1) % 3]); };
    if (host.classList.contains("grow")) host.after(b); else host.prepend(b);
    paint();
  });
})();
