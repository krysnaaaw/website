import { useEffect, useRef } from "react";
export default function Ascii({ scene, className = "", fps = 12 }) {
  const ref = useRef();
  useEffect(() => {
    const cv = ref.current,
      g = cv.getContext("2d");
    let ws,
      timer,
      visible = false,
      start = 0,
      sent = 0;
    const ask = () => {
      if (!visible || ws?.readyState !== 1) return;
      sent = performance.now();
      if (!start) start = sent;
      const c = Math.round((cv.clientWidth || 600) / 5),
        r = Math.round((cv.clientHeight || 600) / 8);
      ws.send(JSON.stringify({ t: (sent - start) / 1000, c, r }));
    };
    const open = () => {
      ws = new WebSocket(
        `${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/ws/${scene}`,
      );
      ws.binaryType = "arraybuffer";
      ws.onopen = ask;
      ws.onclose = () => {
        if (visible) timer = setTimeout(open, 3000);
      };
      ws.onmessage = ({ data }) => {
        const h = new DataView(data),
          c = h.getUint16(0, true),
          r = h.getUint16(2, true),
          n = c * r,
          b = new Uint8Array(data, 4);
        if (cv.width !== c * 5 || cv.height !== r * 8) {
          cv.width = c * 5;
          cv.height = r * 8;
        }
        g.clearRect(0, 0, cv.width, cv.height);
        g.font = "bold 8px ui-monospace, Menlo, monospace";
        for (let i = 0; i < n; i++) {
          if (b[i] === 32) continue;
          const k = n + i * 3;
          g.fillStyle = `rgb(${b[k]},${b[k + 1]},${b[k + 2]})`;
          g.fillText(
            String.fromCharCode(b[i]),
            (i % c) * 5,
            ((i / c) | 0) * 8 + 7,
          );
        }
        if (scene !== "stars") {
          g.save();
          g.globalCompositeOperation = "lighter";
          g.filter = "blur(3px)";
          g.globalAlpha = 0.75;
          g.drawImage(cv, 0, 0);
          g.filter = "blur(12px)";
          g.globalAlpha = 0.4;
          g.drawImage(cv, 0, 0);
          g.restore();
        }
        timer = setTimeout(
          ask,
          Math.max(0, 1000 / fps - (performance.now() - sent)),
        );
      };
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      clearTimeout(timer);
      if (!visible) {
        ws?.close();
        ws = null;
      } else open();
    });
    io.observe(cv);
    return () => {
      visible = false;
      io.disconnect();
      clearTimeout(timer);
      ws?.close();
    };
  }, [scene, fps]);
  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
