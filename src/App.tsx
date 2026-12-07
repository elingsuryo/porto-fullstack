import { education, experience, profile, projects, skills } from "./data";

const nav = [
  ["Proyek", "#proyek"],
  ["Keahlian", "#keahlian"],
  ["Pengalaman", "#pengalaman"],
  ["Kontak", "#kontak"],
] as const;

function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#" className="font-display text-lg font-bold">
          Eling Suryo
        </a>
        <nav aria-label="Navigasi utama" className="flex gap-5 text-sm font-medium text-slate2">
          {nav.map(([label, href]) => (
            <a key={href} href={href} className="hover:text-cobalt">
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

/** Hero: profil ditampilkan sebagai respons API, bahasa sehari-hari seorang backend developer. */
function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-20 pt-16 md:grid-cols-[1.1fr_1fr] md:items-center md:pt-24">
      <div>
        <p className="mb-4 text-sm font-medium text-slate2">{profile.role}</p>
        <h1 className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
          {profile.name}
        </h1>
        <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-slate2">{profile.summary}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#proyek"
            className="rounded-md bg-cobalt px-5 py-2.5 text-sm font-semibold text-white hover:bg-ink"
          >
            Lihat proyek
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="rounded-md border border-ink px-5 py-2.5 text-sm font-semibold hover:bg-ink hover:text-paper"
          >
            Kirim email
          </a>
        </div>
      </div>

      <figure
        className="overflow-hidden rounded-lg bg-panel font-mono text-[13px] leading-6 text-slate-300 shadow-xl"
        aria-label="Ringkasan profil dalam format respons API"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
          <span>
            <span className="text-mint">GET</span> /api/eling
          </span>
          <span className="text-mint">200 OK</span>
        </div>
        <pre className="overflow-x-auto px-4 py-4">{`{
  "nama": "${profile.name}",
  "peran": ["backend", "full-stack"],
  "bahasa": ["Go", "PHP", "Rust", "TypeScript"],
  "database": ["PostgreSQL", "MySQL", "Redis"],
  "pendidikan": "S1 Informatika, UAD",
  "kontak": "${profile.email}"
}`}</pre>
      </figure>
    </section>
  );
}

function SectionTitle({ id, children }: { id: string; children: string }) {
  return (
    <h2 id={id} className="mb-10 scroll-mt-20 font-display text-3xl font-bold tracking-tight">
      {children}
    </h2>
  );
}

function Projects() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <SectionTitle id="proyek">Proyek</SectionTitle>
      <ul className="divide-y divide-line border-y border-line">
        {projects.map((p) => (
          <li key={p.title} className="grid gap-4 py-8 md:grid-cols-[1fr_1.6fr] md:gap-10">
            <div>
              <h3 className="font-display text-xl font-bold">{p.title}</h3>
              <p className="mt-1 text-sm text-slate2">
                {p.client} · {p.role}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Teknologi">
                {p.stack.map((s) => (
                  <li key={s} className="rounded bg-ink px-2 py-1 font-mono text-xs text-paper">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <ul className="max-w-[65ch] list-disc space-y-2 pl-5 leading-relaxed text-slate2 marker:text-cobalt">
              {p.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Skills() {
  return (
    <section className="bg-ink py-16 text-paper">
      <div className="mx-auto max-w-6xl px-5">
        <h2 id="keahlian" className="mb-10 scroll-mt-20 font-display text-3xl font-bold tracking-tight">
          Keahlian teknis
        </h2>
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s) => (
            <div key={s.group}>
              <dt className="mb-3 font-display text-lg font-semibold text-mint">{s.group}</dt>
              <dd className="flex flex-wrap gap-2">
                {s.items.map((i) => (
                  <span key={i} className="rounded border border-white/20 px-2.5 py-1 text-sm">
                    {i}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <SectionTitle id="pengalaman">Pengalaman & pendidikan</SectionTitle>
      <ol className="space-y-10 border-l-2 border-line pl-6">
        {experience.map((e) => (
          <li key={e.title} className="relative">
            <span className="absolute -left-[31px] top-1.5 size-3 rounded-full bg-cobalt" aria-hidden />
            <p className="font-mono text-sm text-slate2">{e.period}</p>
            <h3 className="font-display text-xl font-bold">{e.title}</h3>
            <p className="text-slate2">{e.org}</p>
            <ul className="mt-3 max-w-[65ch] list-disc space-y-1.5 pl-5 leading-relaxed text-slate2 marker:text-cobalt">
              {e.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </li>
        ))}
        <li className="relative">
          <span className="absolute -left-[31px] top-1.5 size-3 rounded-full border-2 border-cobalt bg-paper" aria-hidden />
          <h3 className="font-display text-xl font-bold">{education.program}</h3>
          <p className="text-slate2">{education.school}</p>
        </li>
      </ol>
    </section>
  );
}

function Contact() {
  const links = [
    ["Email", profile.email, `mailto:${profile.email}`],
    ["WhatsApp", profile.phone, profile.whatsapp],
    ["GitHub", "github.com/elingsuryo", profile.github],
    ["LinkedIn", "eling-suryo-nugroho", profile.linkedin],
  ];
  return (
    <section className="border-t border-line bg-white/60 py-16">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle id="kontak">Mari berkolaborasi</SectionTitle>
        <p className="mb-8 max-w-[55ch] text-lg text-slate2">
          Punya proyek backend atau aplikasi web yang perlu dibangun? Hubungi saya lewat salah satu kanal berikut.
        </p>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {links.map(([label, text, href]) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="block rounded-md border border-line bg-paper p-4 hover:border-cobalt"
              >
                <span className="block text-sm text-slate2">{label}</span>
                <span className="break-all font-semibold">{text}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-12 text-sm text-slate2">© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
