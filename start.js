// Static HTML keeps the work readable when WebGL or scripting is unavailable.
(() => {
  const root = document.getElementById("root");
  const base = new URL(".", document.baseURI);
  const path = location.pathname.slice(base.pathname.length).replace(/index\.html$/, "");
  const context = document.createElement("canvas").getContext("webgl2");
  if (!context) return;
  context.getExtension("WEBGL_lose_context")?.loseContext();

  const load = (src) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = false;
    script.onerror = () => {
      window.__hello?.remove();
      root.classList.remove("loading");
    };
    document.body.append(script);
  };
  root.classList.add("loading");
  if (location.protocol === "file:") load("assets/offline.js");
  if (!path && !location.hash) load("intro.js");
  load("assets/gallery.js");
})();

// A freshly opened gallery also accepts keys before a visitor clicks on it.
window.addEventListener("keydown", (event) => {
  if (
    event.defaultPrevented ||
    event.target !== document.body ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey
  )
    return;
  if (!["ArrowLeft", "ArrowRight", "Home", "End", "Enter"].includes(event.key)) return;
  const gallery = document.querySelector(".stage:not(.under):not(.zoomed) .flex-carousel");
  if (!gallery) return;
  event.preventDefault();
  gallery.focus({ preventScroll: true });
  gallery.dispatchEvent(new KeyboardEvent("keydown", { key: event.key }));
});
