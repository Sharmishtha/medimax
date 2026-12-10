import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DoctorCard } from "@/components/doctor-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  DOCTORS,
  HOSPITAL,
  SPECIALTIES,
  TONES,
  whatsappLink,
  type DepartmentInfo,
  type InfoGroup,
  type ProcedureDetail,
  type ProcedurePart,
} from "@/lib/content";
import { JsonLd, specialtyJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return SPECIALTIES.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const s = SPECIALTIES.find((x) => x.slug === slug);
  if (!s) return {};
  const doctors = s.doctors.map((d) => DOCTORS[d].name).join(", ");
  const description = `${s.name} at ${HOSPITAL.name}, Hanumangarh. ${s.line}${
    doctors ? ` Consult ${doctors}.` : ""
  } Book on ${HOSPITAL.phoneDisplay}.`;
  const path = `/specialties/${s.slug}/`;
  return {
    title: s.name,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${s.name} · ${HOSPITAL.name}`, description, url: path },
  };
}

function List({ title, items, dot }: { title: string; items: string[]; dot: string }) {
  return (
    <div className="rounded-3xl border-[1.5px] border-line bg-white p-7">
      <h2 className="mb-5 text-2xl font-black">{title}</h2>
      <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
        {items.map((i) => (
          <li key={i} className="flex gap-3 leading-snug text-body">
            <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${dot}`} aria-hidden="true" />
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Facts({ part }: { part: Omit<ProcedurePart, "name"> }) {
  return (
    <>
      {part.tagline && <p className="font-extrabold text-ink">{part.tagline}</p>}
      {part.text?.map((t) => (
        <p key={t} className="leading-relaxed text-body">
          {t}
        </p>
      ))}
      {part.idealFor && (
        <p className="leading-relaxed text-body">
          <span className="font-extrabold text-ink">Ideal for: </span>
          {part.idealFor}
        </p>
      )}
      {part.downtime && (
        <p className="leading-relaxed text-body">
          <span className="font-extrabold text-ink">Downtime: </span>
          {part.downtime}
        </p>
      )}
    </>
  );
}

function ProcedureBody({ d, dot }: { d: ProcedureDetail; dot: string }) {
  return (
    <div className="flex flex-col gap-3 pb-5 pl-5 pr-2">
      <Facts part={d} />
      {d.list && (
        <div>
          {d.listTitle && <p className="mb-2 font-extrabold text-ink">{d.listTitle}</p>}
          <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {d.list.map((i) => (
              <li key={i} className="flex gap-3 leading-snug text-body">
                <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${dot}`} aria-hidden="true" />
                {i}
              </li>
            ))}
          </ul>
        </div>
      )}
      {d.textAfter?.map((t) => (
        <p key={t} className="leading-relaxed text-body">
          {t}
        </p>
      ))}
      {d.parts?.map((p) => (
        <div key={p.name} className="flex flex-col gap-2 rounded-2xl bg-mist p-5">
          <h4 className="text-lg font-black">{p.name}</h4>
          <Facts part={p} />
        </div>
      ))}
    </div>
  );
}

function Procedures({
  items,
  details,
  dot,
}: {
  items: string[];
  details: Record<string, ProcedureDetail>;
  dot: string;
}) {
  return (
    <div className="rounded-3xl border-[1.5px] border-line bg-white p-7">
      <h2 className="mb-2 text-2xl font-black">Procedures &amp; treatments</h2>
      <p className="mb-4 text-body">Tap a treatment to read more.</p>
      <div className="divide-y divide-line">
        {items.map((name) => {
          const d = details[name];
          if (!d) {
            return (
              <div key={name} className="flex gap-3 py-4 font-extrabold">
                <span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${dot}`} aria-hidden="true" />
                {name}
              </div>
            );
          }
          return (
            <details key={name} className="group">
              <summary className="flex cursor-pointer list-none items-center gap-3 py-4 font-extrabold [&::-webkit-details-marker]:hidden">
                <span className={`h-2 w-2 shrink-0 rounded-full ${dot}`} aria-hidden="true" />
                <span className="flex-1">{name}</span>
                <span className="text-xl leading-none text-body transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <ProcedureBody d={d} dot={dot} />
            </details>
          );
        })}
      </div>
    </div>
  );
}

function Dots({ items, dot }: { items: string[]; dot: string }) {
  return (
    <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
      {items.map((i) => (
        <li key={i} className="flex gap-3 leading-snug text-body">
          <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${dot}`} aria-hidden="true" />
          {i}
        </li>
      ))}
    </ul>
  );
}

function Paras({ items }: { items?: string[] }) {
  return (
    <>
      {items?.map((t) => (
        <p key={t} className="leading-relaxed text-body">
          {t}
        </p>
      ))}
    </>
  );
}

function Group({ g, dot }: { g: InfoGroup; dot: string }) {
  return (
    <div className="flex flex-col gap-3">
      {g.title && <h3 className="text-lg font-black">{g.title}</h3>}
      <Paras items={g.text} />
      {g.listTitle && <p className="font-extrabold text-ink">{g.listTitle}</p>}
      {g.list && <Dots items={g.list} dot={dot} />}
      {g.listTitle2 && <p className="font-extrabold text-ink">{g.listTitle2}</p>}
      {g.list2 && <Dots items={g.list2} dot={dot} />}
      <Paras items={g.textAfter} />
    </div>
  );
}

function DepartmentSections({ info, dot }: { info: DepartmentInfo; dot: string }) {
  return (
    <>
      {info.sections.map((sec) => (
        <div key={sec.title} className="rounded-3xl border-[1.5px] border-line bg-white p-7">
          <h2 className="mb-3 text-2xl font-black">{sec.title}</h2>
          <div className="mb-5 flex flex-col gap-3">
            <Paras items={sec.text} />
          </div>
          <div className="flex flex-col gap-7">
            {sec.groups.map((g, i) => (
              <Group key={g.title ?? i} g={g} dot={dot} />
            ))}
          </div>
          {sec.textAfter && (
            <div className="mt-5 flex flex-col gap-3">
              <Paras items={sec.textAfter} />
            </div>
          )}
        </div>
      ))}
      {info.doctor && (
        <div className="rounded-3xl border-[1.5px] border-line bg-white p-7">
          <h2 className="mb-1 text-2xl font-black">Meet your dermatologist</h2>
          <p className="text-lg font-black">{info.doctor.name}</p>
          <p className="mb-4 font-extrabold text-body">{info.doctor.credentials}</p>
          <div className="flex flex-col gap-3">
            <Paras items={info.doctor.text} />
          </div>
        </div>
      )}
      <div className="rounded-3xl border-[1.5px] border-line bg-mist p-7">
        <h2 className="mb-5 text-2xl font-black">Why choose {HOSPITAL.name} for dermatology?</h2>
        <Dots items={info.whyChoose} dot={dot} />
      </div>
      <div className="rounded-3xl border-[1.5px] border-line bg-white p-7">
        <h2 className="mb-2 text-2xl font-black">Frequently asked questions</h2>
        <div className="divide-y divide-line">
          {info.faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex cursor-pointer list-none items-center gap-3 py-4 font-extrabold [&::-webkit-details-marker]:hidden">
                <span className="flex-1">{f.q}</span>
                <span className="text-xl leading-none text-body transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="pb-5 leading-relaxed text-body">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </>
  );
}

export default async function SpecialtyPage({ params }: Params) {
  const { slug } = await params;
  const s = SPECIALTIES.find((x) => x.slug === slug);
  if (!s) notFound();
  const t = TONES[s.tone];
  const dot = t.text.replace("text-", "bg-");
  const doctors = s.doctors.map((d) => DOCTORS[d]);
  const hasDetails = s.services.length + s.procedures.length > 0;

  return (
    <>
      <JsonLd data={specialtyJsonLd(s)} />
      <SiteHeader />
      <main>
        <section className={`${t.bg} py-16`}>
          <div className="wrap">
            <Link href="/#specialties" className={`text-sm font-extrabold ${t.text}`}>
              ← All specialties
            </Link>
            <h1 className="mb-4 mt-4 text-5xl font-black">{s.name}</h1>
            {s.info && <p className={`mb-2 text-xl font-black ${t.text}`}>{s.info.tagline}</p>}
            <p className="max-w-2xl text-xl leading-relaxed text-body">{s.line}</p>
            <a
              href={whatsappLink(`Hello, I would like to book a ${s.name} appointment.`)}
              className="pill mt-8 bg-magenta text-white hover:bg-magenta-dark"
            >
              Book a {s.name} appointment
            </a>
          </div>
        </section>

        <section className="wrap grid gap-8 py-16 lg:grid-cols-[1fr_360px]">
          <div className="flex flex-col gap-6">
            {s.info && (
              <div className="flex flex-col gap-3 rounded-3xl border-[1.5px] border-line bg-white p-7">
                <p className={`eyebrow ${t.text}`}>{s.info.eyebrow}</p>
                <Paras items={s.info.intro} />
              </div>
            )}
            {s.services.length > 0 && <List title="Services" items={s.services} dot={dot} />}
            {s.procedures.length > 0 &&
              (s.procedureDetails ? (
                <Procedures items={s.procedures} details={s.procedureDetails} dot={dot} />
              ) : (
                <List title="Procedures & treatments" items={s.procedures} dot={dot} />
              ))}
            {s.info && <DepartmentSections info={s.info} dot={dot} />}
            {!hasDetails && (
              <div className="rounded-3xl border-[1.5px] border-line bg-mist p-7">
                <h2 className="mb-2 text-2xl font-black">Full details coming soon</h2>
                <p className="leading-relaxed text-body">
                  We&apos;re preparing the complete list of services and procedures for{" "}
                  {s.name}. For enquiries, call or WhatsApp us on{" "}
                  <a href={HOSPITAL.phoneHref} className="font-extrabold text-blue">
                    {HOSPITAL.phoneDisplay}
                  </a>
                  .
                </p>
              </div>
            )}
          </div>
          <aside className="flex flex-col gap-6">
            {doctors.map((d) => (
              <div key={d.slug} className="overflow-hidden rounded-3xl border-[1.5px] border-line">
                <DoctorCard doctor={d} dept={s.name} tone={s.tone} />
              </div>
            ))}
            <div className="rounded-3xl bg-ink p-7 text-white">
              <div className="font-extrabold text-[#9FD3FF]">OPD timings</div>
              {HOSPITAL.opdTimings.map((x) => (
                <div key={x} className="text-[#D9DEE5]">{x}</div>
              ))}
              <a href={HOSPITAL.phoneHref} className="mt-4 block text-2xl font-black">
                {HOSPITAL.phoneDisplay}
              </a>
            </div>
          </aside>
        </section>
        {s.info && (
          <section className={`${t.bg} py-16`}>
            <div className="wrap max-w-3xl">
              <h2 className="mb-4 text-4xl font-black">{s.info.cta.title}</h2>
              <div className="flex flex-col gap-3 text-lg">
                <Paras items={s.info.cta.text} />
              </div>
              <a
                href={whatsappLink(`Hello, I would like to book a ${s.name} appointment.`)}
                className="pill mt-8 bg-magenta text-white hover:bg-magenta-dark"
              >
                Book your {s.name} consultation
              </a>
              {s.info.cta.footnote && (
                <p className="mt-6 font-extrabold text-body">{s.info.cta.footnote}</p>
              )}
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
