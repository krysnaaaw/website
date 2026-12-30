
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import Ascii from "./Ascii";
import Intro from "./Intro";
import mail from "./email";
import { socialIcon, toolIcon } from "./icons";
import {
  hero,
  about,
  projects,
  experiences,
  skills,
  tools,
  socials,
} from "./data";

const btn =
  "border border-white/30 px-4 py-2 text-sm hover:bg-white hover:text-void";
const box = "border border-white/15 bg-void/80 p-5";

const H = ({ jp, sub, children }) => (
  <header className="mb-10 text-center">
    <h2 className="font-head text-3xl md:text-5xl">
      {children}
      <span className="ml-3 text-sm text-white/40">{jp}</span>
    </h2>
    {sub && <p className="mx-auto mt-3 max-w-2xl text-white/60">{sub}</p>}
  </header>
);

const Section = ({ id, children, className = "" }) => (
  <section id={id} className="relative flex min-h-svh items-center">
    <div
      className={
        "relative mx-auto w-full max-w-6xl px-5 py-14 md:py-20 " + className
      }
    >
      {children}
    </div>
  </section>
);

const List = ({ items }) => (
  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-white/70">
    {items.map((i) => (
      <li key={i}>{i}</li>
    ))}
  </ul>
);

export default function App() {
  const [intro, setIntro] = useState(true);
  const [status, setStatus] = useState("");

  const send = async (e) => {
    e.preventDefault();
    const f = e.target;
    setStatus("...");

    try {
      await emailjs.send(
        mail.service,
        mail.template,
        {
          from_name: f.elements.namedItem("name").value,
          from_email: f.email.value,
          message: f.message.value,
        },
        mail.key,
      );

      f.reset();
      setStatus("Pesan terkirim.");
    } catch {
      setStatus("Pesan gagal terkirim. Coba lagi.");
    }
  };

  return (
    <>
      <AnimatePresence>
        {intro && <Intro done={() => setIntro(false)} />}
      </AnimatePresence>

      {!intro && (
        <>
          <div className="fixed inset-0 -z-10">
            <Ascii scene="stars" fps={6} className="h-full w-full" />
          </div>

          <Section className="grid items-center gap-6 md:grid-cols-2 md:gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <p className="text-white/50">クレスナ</p>
              <h1 className="font-head text-5xl md:text-7xl">
                {hero.name}
              </h1>
              <p className="mt-4 max-w-md text-white/70">
                {hero.tagline}
              </p>
              <p className="mt-3 text-sky-200">{hero.role}</p>

              <div className="mt-6 flex gap-3">
                <a className={btn} href="#projects">
                  Lihat Proyek
                </a>
                <a className={btn} href="#contact">
                  Hubungi Saya
                </a>
              </div>
            </motion.div>

            <Ascii
              scene="angel"
              className="order-first h-[46svh] w-full object-contain md:order-none md:h-[80vh]"
            />
          </Section>

          <Section
            id="about"
            className="grid items-center gap-8 md:grid-cols-2"
          >
            <div className="relative mx-auto aspect-[3/4] w-full max-w-sm p-[26px]">
              <img
                src="/foto.jpg"
                alt={hero.name}
                className="h-full w-full object-cover"
              />
              <Ascii
                scene="frame"
                className="pointer-events-none absolute inset-0 h-full w-full"
              />
            </div>

            <div>
              <H jp="自己紹介">Tentang Saya</H>

              {about.text.map((p) => (
                <p key={p} className="mb-3 text-white/80">
                  {p}
                </p>
              ))}

              <List items={about.facts} />

              <dl className="mt-6 grid grid-cols-3 gap-3">
                {about.stats.map(([v, l]) => (
                  <div key={l} className={box + " !p-3"}>
                    <dt className="font-head text-2xl">{v}</dt>
                    <dd className="text-xs text-white/60">{l}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Section>

          <Section id="projects">
            <H
              jp="作品"
              sub="Berbagai proyek yang saya kembangkan sebagai bentuk eksplorasi, penerapan keterampilan, dan pengembangan solusi di bidang teknologi."
            >
              Proyek
            </H>

            <div className="grid gap-4 md:grid-cols-2">
              {projects.map((p) => (
                <article
                  key={p.title}
                  className={box + " flex flex-col md:last:odd:col-span-2"}
                >
                  <h3 className="font-head text-2xl">{p.title}</h3>

                  <p className="text-sm text-white/50">
                    {p.sub} · LIVE {p.jp}
                  </p>

                  <p className="mt-3 text-sm text-white/70">{p.desc}</p>

                  <p className="mt-3 font-head text-sm">Fitur utama:</p>
                  <List items={p.features} />

                  <p className="mt-4 text-sm text-sky-200/80">
                    Teknologi: {p.tech.join(" · ")}
                  </p>

                  <div className="mt-auto pt-4">
                    <a
                      className={btn + " inline-block"}
                      href={p.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live Demo
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </Section>

          <Section id="experience">
            <H
              jp="経験"
              sub="Perjalanan pendidikan dan pengembangan keterampilan melalui pembelajaran formal, program pelatihan, serta pengalaman berbasis proyek."
            >
              Pendidikan & Pengalaman
            </H>

            <div className="grid gap-8 md:grid-cols-2">
              <Ascii
                scene="knight"
                className="h-[50svh] w-full object-contain md:sticky md:top-8 md:h-[85vh]"
              />

              <div className="space-y-4">
                {experiences.map((e) => (
                  <article key={e.title} className={box}>
                    <h3 className="font-head text-xl">{e.title}</h3>

                    <p className="text-sm text-white/50">
                      {e.org} · {e.period}
                    </p>

                    <p className="mt-2 text-sm text-white/70">
                      {e.desc}
                    </p>

                    <p className="mt-3 text-sm text-sky-200/80">
                      Bidang pembelajaran: {e.tags.join(" · ")}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </Section>

          <Section id="skills">
            <H
              jp="技術"
              sub="Bidang kemampuan yang dikembangkan dan diterapkan melalui berbagai proyek."
            >
              Keahlian
            </H>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {skills.map(([n, l]) => (
                <div key={n} className={box}>
                  <h3 className="font-head text-xl">{n}</h3>
                  <List items={l} />
                </div>
              ))}
            </div>
          </Section>

          <Section id="tools">
            <H
              jp="使用技術"
              sub="Teknologi, framework, platform, dan perangkat yang digunakan dalam proses pengembangan."
            >
              Tools & Technologies
            </H>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {tools.map(([g, l]) => (
                <div key={g} className={box}>
                  <h3 className="mb-4 font-head text-lg">{g}</h3>

                  <ul className="grid grid-cols-2 gap-3 text-sm">
                    {l.map((n) => {
                      const [I, c] = toolIcon(n);

                      return (
                        <li key={n} className="flex items-center gap-2">
                          <I size={20} color={c} aria-hidden="true" />
                          {n}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </Section>

          <Ascii scene="hole" className="h-svh w-full" />

          <Section id="contact">
            <H
              jp="連絡"
              sub="Terbuka untuk diskusi proyek, kolaborasi, dan kesempatan belajar."
            >
              Kontak
            </H>

            <div className="grid gap-6 md:grid-cols-2">
              <ul className="grid gap-3">
                {socials.map(([n, v, u]) => {
                  const I = socialIcon[n];

                  if (n === "CV") {
                    return (
                      <li key={n} className="relative">
                        <details className="group">
                          <summary
                            className={
                              box +
                              " flex h-full cursor-pointer list-none items-center gap-4 !p-4 hover:border-white/60"
                            }
                          >
                            <I size={24} aria-hidden="true" />

                            <span className="min-w-0 flex-1">
                              <span className="block font-head">{n}</span>
                              <span className="block truncate text-xs text-white/60">
                                {v}
                              </span>
                            </span>

                            <span className="text-white/50 transition-transform group-open:rotate-180">
                              ▾
                            </span>
                          </summary>

                          <div className="absolute left-0 right-0 top-full z-20 mt-2 border border-white/20 bg-void p-2 shadow-xl">
                            <a
                              href={u}
                              target="_blank"
                              rel="noreferrer"
                              className="block p-3 text-sm hover:bg-white hover:text-void"
                            >
                              Lihat
                            </a>

                            <a
                              href={u}
                              download="Kresna-Aji-Wicaksono-CV.pdf"
                              className="block p-3 text-sm hover:bg-white hover:text-void"
                            >
                              Unduh
                            </a>
                          </div>
                        </details>
                      </li>
                    );
                  }

                  return (
                    <li key={n}>
                      <a
                        href={u}
                        target="_blank"
                        rel="noreferrer"
                        className={
                          box +
                          " flex h-full items-center gap-4 !p-4 hover:border-white/60"
                        }
                      >
                        <I size={24} aria-hidden="true" />

                        <span className="min-w-0">
                          <span className="block font-head">{n}</span>
                          <span className="block truncate text-xs text-white/60">
                            {v}
                          </span>
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>

              <form onSubmit={send} className="flex flex-col gap-3">
                <input
                  name="name"
                  required
                  placeholder="Nama Anda"
                  aria-label="Nama Anda"
                  className="w-full border border-white/30 bg-void p-3"
                />

                <input
                  name="email"
                  type="email"
                  required
                  placeholder="Email Anda"
                  aria-label="Email Anda"
                  className="w-full border border-white/30 bg-void p-3"
                />

                <textarea
                  name="message"
                  required
                  rows="8"
                  placeholder="Pesan"
                  aria-label="Pesan"
                  className="w-full flex-1 border border-white/30 bg-void p-3"
                />

                <button
                  disabled={status === "..."}
                  className="bg-white px-6 py-3 text-void"
                >
                  Kirim pesan
                </button>

                <p role="status">
                  {status === "..." ? "" : status}
                </p>
              </form>
            </div>
          </Section>

          <footer className="relative py-8 text-center text-sm text-white/50">
            © {new Date().getFullYear()} Kresna Aji Wicaksono
          </footer>
        </>
      )}
    </>
  );
}
