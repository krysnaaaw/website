# Portfolio kosmik ASCII

Framework: React 18, Vite 5, Tailwind 3, Framer Motion 11, EmailJS, FastAPI, Uvicorn, NumPy, Pillow, Nginx, Docker Compose.

## Instal (CasaOS)

`docker compose up -d --build`, lalu buka `http://IP-SERVER:8080`.
Di Coolify: deploy sebagai Docker Compose, arahkan domain ke service `frontend` port 80 (hapus `ports` bila tidak perlu).

## Pengembangan lokal

Backend: `cd backend && pip install -r requirements.txt && uvicorn main:app --reload`
Frontend: `cd frontend && npm install && npm run dev`

## Mengubah isi

- Semua teks (hero, about, proyek, pengalaman, skill, tools, kontak): `frontend/src/data.js`. Foto: `frontend/public/foto.jpg`. CV: `frontend/public/Kresna-Aji-Wicaksono-CV.pdf`.
- Font: variabel di `frontend/src/index.css`. Animasi: `backend/scenes.py`.
- Email: `frontend/src/email.js`. Template EmailJS memakai `from_name`, `from_email`, `message`.
- Gambar `backend/assets/angel.jpg` berasal dari referensi; pastikan Anda berhak memakainya.
- `backend/black_hole.py` adalah karya JIN2 (@jin_22ee): gratis untuk belajar dan proyek pribadi, jangan hapus kreditnya.
