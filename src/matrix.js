let running = false;

export function startMatrix(theme) {
  if (running) return;
  running = true;

  const root = document.documentElement;
  const current = root.dataset.theme || "default";
  if (theme) root.dataset.theme = theme;       // switch briefly to read its colors
  const styles = getComputedStyle(root);
  const bg = styles.getPropertyValue("--bg").trim();
  const ink = styles.getPropertyValue("--a").trim();
  root.dataset.theme = current;                // switch back

  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:50";
  canvas.style.background = bg;
  document.body.appendChild(canvas);
  document.activeElement?.blur();

  const ctx = canvas.getContext("2d");
  const chars = "アイウエオカキクケコサシスセソタチツテトABCDEFGHIJKLMNOPQRSTUVWXYZ!#$%&'()*+,-./:;<=>?@[\]^_`{|}~0123456789010101010101010101010101010101010101010101010101010101010101010101010101";
  const size = 16;
  let drops = [];

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    drops = Array.from({ length: Math.ceil(canvas.width / size) }, () => Math.random() * -50);
  };
  resize();

  const timer = setInterval(() => {
    ctx.globalAlpha = 0.08;
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.globalAlpha = 1;
    ctx.fillStyle = ink;
    ctx.font = `${size}px monospace`;
    drops.forEach((y, i) => {
      ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * size, y * size);
      drops[i] = y * size > canvas.height && Math.random() > 0.975 ? 0 : y + 1;
    });
  }, 50);

  function stop() {
    clearInterval(timer);
    canvas.remove();
    window.removeEventListener("keydown", onKey);
    window.removeEventListener("resize", resize);
    running = false;
    document.querySelector("input")?.focus();
  }
  function onKey(e) {
    if (e.key === "Escape") stop();
  }

  window.addEventListener("keydown", onKey);
  window.addEventListener("resize", resize);
  canvas.addEventListener("click", stop);
}