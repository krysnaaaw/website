import react from "@vitejs/plugin-react";
export default {
  plugins: [react()],
  server: { proxy: { "/ws": { target: "ws://localhost:8000", ws: true } } },
};
