import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
const END = 23,
  SPEED = 2;
export default function Intro({ done }) {
  const ref = useRef();
  useEffect(() => {
    const cv = ref.current,
      g = cv.getContext("2d");
    const ws = new WebSocket(
      `${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/ws/eye`,
    );
    let start,
      timer,
      over = false;
    const finish = () => {
      if (!over) {
        over = true;
        done();
      }
    };
    const fail = setTimeout(finish, 12000);
    const ask = () => {
      const t = ((performance.now() - start) / 1000) * SPEED;
      t > END ? finish() : ws.send(JSON.stringify({ t }));
    };
    ws.binaryType = "arraybuffer";
    ws.onopen = () => {
      start = performance.now();
      ask();
    };
    ws.onerror = finish;
    ws.onclose = finish;
    ws.onmessage = ({ data }) => {
      clearTimeout(fail);
      const h = new DataView(data),
        c = h.getUint16(0, true),
        r = h.getUint16(2, true),
        n = c * r,
        b = new Uint8Array(data, 4);
      if (cv.width !== c * 5) {
        cv.width = c * 5;
        cv.height = r * 9;
      }
      g.fillStyle = "#060208";
      g.fillRect(0, 0, cv.width, cv.height);
      g.font = "bold 8px ui-monospace, Menlo, monospace";
      for (let i = 0; i < n; i++) {
        if (b[i] === 32) continue;
        const k = n + i * 3;
        g.fillStyle = `rgb(${b[k]},${b[k + 1]},${b[k + 2]})`;
        g.fillText(
          String.fromCharCode(b[i]),
          (i % c) * 5,
          ((i / c) | 0) * 9 + 8,
        );
      }
      g.save();
      g.globalCompositeOperation = "lighter";
      g.filter = "blur(3px)";
      g.globalAlpha = 0.7;
      g.drawImage(cv, 0, 0);
      g.filter = "blur(14px)";
      g.globalAlpha = 0.45;
      g.drawImage(cv, 0, 0);
      g.restore();
      timer = setTimeout(ask, 30);
    };
    return () => {
      over = true;
      clearTimeout(fail);
      clearTimeout(timer);
      ws.close();
    };
  }, []);
  return (
    <motion.div
      className="fixed inset-0 z-50 bg-void"
      exit={{ scale: 6, opacity: 0 }}
      transition={{ duration: 1.4, ease: "easeIn" }}
    >
      <canvas ref={ref} className="h-full w-full object-cover" />
      <button
        onClick={done}
        className="absolute bottom-8 right-6 border border-white/30 px-4 py-2 text-sm"
      >
        Lewati
      </button>
    </motion.div>
  );
}
