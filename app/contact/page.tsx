import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, ShieldCheck, Wrench } from "lucide-react";
import { MainLayout } from "@/components/layout/main-layout";
import { BreadcrumbSchema } from "@/components/shared/breadcrumb-schema";
import { Card } from "@/components/ui/card";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Contact | SpiritHub.ro",
  description:
    "Contactează echipa SpiritHub.ro pentru corecturi editoriale, raportarea erorilor tehnice, solicitări GDPR și propuneri de instrumente noi de numerologie și bioritm.",
  alternates: {
    canonical: "https://www.spirithub.ro/contact",
  },
  openGraph: {
    title: "Contact | SpiritHub.ro",
    description:
      "Datele de contact SpiritHub.ro pentru corecturi editoriale, erori tehnice, solicitări privind confidențialitatea și propuneri de instrumente.",
    url: "https://www.spirithub.ro/contact",
    type: "website",
    locale: "ro_RO",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | SpiritHub.ro",
    description:
      "Datele de contact SpiritHub.ro pentru corecturi editoriale, erori tehnice și solicitări GDPR.",
  },
};

const WELCOME_TOPICS = [
  {
    title: "Corecturi editoriale și formule",
    description:
      "Dacă observi o greșeală de redactare, o diacritică lipsă, o neconcordanță într-un exemplu de calcul sau o explicație neclară în ghiduri, trimite-ne adresa paginii și fragmentul vizat.",
  },
  {
    title: "Erori tehnice și afișare",
    description:
      "Ne ajută să știm dacă un calculator nu încarcă rezultatul, un link partajabil nu se deschide corect sau o pagină are probleme de afișare pe telefon ori desktop.",
  },
  {
    title: "Solicitări GDPR și confidențialitate",
    description:
      "Pentru întrebări despre datele tehnice prelucrate, setările de consimțământ pentru publicitate sau exercitarea drepturilor prevăzute de GDPR, scrie-ne cu subiectul Solicitare GDPR.",
  },
  {
    title: "Propuneri de instrumente și ghiduri noi",
    description:
      "Poți sugera calculatoare gratuite noi, teme de numerologie sau explicații pe care ai vrea să le găsești explicate pas cu pas în limba română.",
  },
] as const;

const HELPFUL_LINKS = [
  {
    href: "/despre",
    title: "Despre SpiritHub.ro",
    description: "Vezi cine realizează platforma, cum funcționează formulele și standardul editorial.",
  },
  {
    href: "/confidentialitate",
    title: "Politica de Confidențialitate",
    description: "Informații despre datele introduse în calculatoare, găzduire, publicitate și GDPR.",
  },
  {
    href: "/termeni",
    title: "Termeni și Condiții",
    description: "Regulile de utilizare și caracterul simbolic al conținutului de pe SpiritHub.ro.",
  },
] as const;

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Acasă", url: "https://www.spirithub.ro" },
          { name: "Contact" },
        ]}
      />
      <MainLayout>
        <article className="mx-auto max-w-3xl space-y-8 py-8 text-[#E0E0E0]">
          <header className="space-y-3 text-center">
            <p className="text-sm uppercase tracking-[0.2em] text-[#9F2BFF]">SpiritHub.ro</p>
            <h1 className="text-3xl font-bold text-white">Contact</h1>
            <p className="text-lg leading-relaxed">
              Dacă ai o observație legată de un calculator, un ghid sau confidențialitatea datelor,
              ne poți scrie direct pe e-mail. Citim fiecare mesaj relevant și actualizăm platforma
              constant.
            </p>
          </header>

          <Card className="p-6 space-y-4">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#9F2BFF]/40 bg-[#9F2BFF]/10">
                <Mail className="h-5 w-5 text-[#9F2BFF]" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <h2 className="text-xl font-semibold text-white">Adresă de contact</h2>
                <p className="leading-relaxed">
                  Ne poți scrie la{" "}
                  <a
                    href="mailto:contact@spirithub.ro"
                    className="font-medium text-[#A5B4FC] underline underline-offset-4 hover:text-white"
                  >
                    contact@spirithub.ro
                  </a>
                  . Include adresa paginii și câteva detalii concrete despre situația semnalată ca
                  să putem verifica rapid.
                </p>
                <p className="text-sm text-[#E0E0E0]/80 leading-relaxed">
                  Timp estimat de răspuns: de regulă între 2 și 5 zile lucrătoare, în ordinea
                  primirii mesajelor. Solicitările de confidențialitate și raportările de erori
                  tehnice au prioritate.
                </p>
              </div>
            </div>
          </Card>

          <section className="space-y-4" aria-labelledby="contact-topics-heading">
            <div className="flex items-center gap-3">
              <Wrench className="h-5 w-5 text-[#A5B4FC]" aria-hidden="true" />
              <h2 id="contact-topics-heading" className="text-xl font-semibold text-white">
                Pentru ce mesaje ne poți scrie
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {WELCOME_TOPICS.map((topic) => (
                <Card key={topic.title} className="p-5 space-y-2">
                  <h3 className="text-base font-semibold text-white">{topic.title}</h3>
                  <p className="text-sm leading-relaxed text-[#E0E0E0]/85">{topic.description}</p>
                </Card>
              ))}
            </div>
          </section>

          <Card className="p-6 space-y-3">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-[#A5B4FC]" aria-hidden="true" />
              <h2 className="text-xl font-semibold text-white">Ce servicii nu oferim</h2>
            </div>
            <p className="leading-relaxed">
              SpiritHub.ro este un proiect editorial gratuit. Nu oferim ședințe individuale contra
              cost, interpretări personalizate trimise pe e-mail, predicții și nici servicii de
              consultanță.
            </p>
            <p className="leading-relaxed">
              De asemenea, nu oferim sfaturi medicale, psihologice, juridice sau financiare.
              Calculatoarele de numerologie, bioritm și textele zilnice au scop exclusiv simbolic și
              recreativ. Pentru decizii cu impact real asupra sănătății, bugetului sau situației
              tale legale, adresează-te întotdeauna unui specialist autorizat.
            </p>
          </Card>

          <section className="space-y-4" aria-labelledby="contact-resources-heading">
            <h2 id="contact-resources-heading" className="text-xl font-semibold text-white">
              Pagini utile înainte să ne scrii
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {HELPFUL_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group rounded-xl border border-white/10 bg-black/20 p-4 transition-colors hover:border-[#9F2BFF]/50 hover:bg-[#9F2BFF]/5"
                >
                  <h3 className="text-sm font-semibold text-white group-hover:text-[#A5B4FC]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#E0E0E0]/75">
                    {item.description}
                  </p>
                  <span className="mt-3 inline-flex items-center text-xs font-medium text-[#9F2BFF]">
                    Deschide pagina
                    <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </MainLayout>
    </>
  );
}
