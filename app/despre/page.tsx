import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MainLayout } from "@/components/layout/main-layout";
import { BreadcrumbSchema } from "@/components/shared/breadcrumb-schema";
import { Card } from "@/components/ui/card";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Despre SpiritHub.ro",
  description:
    "Ce calculează SpiritHub.ro: instrumente gratuite de numerologie, bioritm și texte simbolice zilnice în limba română.",
  alternates: {
    canonical: "https://www.spirithub.ro/despre",
  },
  openGraph: {
    title: "Despre SpiritHub.ro",
    description:
      "Ce calculează SpiritHub.ro: instrumente gratuite de numerologie, bioritm și texte simbolice zilnice în limba română.",
    url: "https://www.spirithub.ro/despre",
    type: "website",
    locale: "ro_RO",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Despre SpiritHub.ro",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Despre SpiritHub.ro",
    description:
      "Ce calculează SpiritHub.ro: instrumente gratuite de numerologie, bioritm și texte simbolice zilnice în limba română.",
    images: ["/og-image.jpg"],
  },
};

const PLATFORM_LINKS = [
  {
    href: "/numerologie",
    title: "Calculatoare de numerologie",
    description: "Calea Vieții, An Personal, Numărul Destinului, Numărul Zilei și compatibilitate.",
  },
  {
    href: "/bioritm",
    title: "Bioritm și zile critice",
    description: "Curbele fizică, emoțională și intelectuală, compatibilitate și energia zilei.",
  },
  {
    href: "/ghiduri",
    title: "Ghiduri explicative",
    description: "Articole originale în limba română cu formule, exemple lucrate și limite clare.",
  },
  {
    href: "/contact",
    title: "Contact și sesizări",
    description: "Trimite corecturi editoriale, erori tehnice sau solicitări GDPR.",
  },
] as const;

export default function DesprePage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Acasă", url: "https://www.spirithub.ro" },
          { name: "Despre" },
        ]}
      />
      <MainLayout>
        <article className="mx-auto max-w-3xl space-y-8 py-8 text-[#E0E0E0]">
          <header className="space-y-3 text-center">
            <p className="text-sm uppercase tracking-[0.2em] text-[#9F2BFF]">SpiritHub.ro</p>
            <h1 className="text-3xl font-bold text-white">Despre SpiritHub.ro</h1>
            <p className="text-lg leading-relaxed">
              SpiritHub.ro este un proiect editorial independent din România, dedicat instrumentelor
              gratuite de reflecție simbolică, numerologie și bioritm, construite clar și accesibile
              fără cont de utilizator.
            </p>
          </header>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">Cine realizează platforma</h2>
            <p className="leading-relaxed">
              Platforma este dezvoltată și întreținută independent în România, cu accent pe
              rapiditate, simplitate și texte curate în limba română. Fiecare instrument este gândit
              să funcționeze direct în browser, fără formulare obligatorii de înregistrare, fără
              abonamente ascunse și fără profilarea vizitatorilor.
            </p>
            <p className="leading-relaxed">
              Ne dorim ca vizitatorii care caută un calculator de Calea Vieții, Numărul Destinului,
              An Personal sau bioritm să primească atât rezultatul imediat, cât și explicația
              transparentă a modului în care a fost obținut acel rezultat.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-white">
              Transparență în formule și calcule deterministe
            </h2>
            <p className="leading-relaxed">
              Toate calculatoarele de pe SpiritHub.ro folosesc reguli matematice deterministe.
              Aceleași date introduse produc mereu același rezultat, fără elemente aleatorii și fără
              generare imprevizibilă de conținut.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <Card className="p-5 space-y-2">
                <h3 className="text-base font-semibold text-white">
                  Numerologie cu diacritice românești
                </h3>
                <p className="text-sm leading-relaxed text-[#E0E0E0]/85">
                  Pentru calculul din nume folosim tabelul pitagoreic 1 la 9 adaptat limbii române:
                  Ă și Â primesc valoarea lui A (1), Î primește valoarea lui I (9), Ș primește
                  valoarea lui S (1), iar Ț primește valoarea lui T (2). Caracterele care nu sunt
                  litere sunt ignorate.
                </p>
              </Card>

              <Card className="p-5 space-y-2">
                <h3 className="text-base font-semibold text-white">
                  Regula numerelor maestre și Anul Personal
                </h3>
                <p className="text-sm leading-relaxed text-[#E0E0E0]/85">
                  La Calea Vieții și Numărul Destinului păstrăm numerele maestre 11, 22 și 33 fără
                  reducere suplimentară. La Anul Personal reducem întotdeauna rezultatul final la o
                  singură cifră de la 1 la 9, pentru a reflecta clar ciclul anual de nouă etape.
                </p>
              </Card>

              <Card className="p-5 space-y-2 sm:col-span-2">
                <h3 className="text-base font-semibold text-white">
                  Formulele sinusoidale pentru bioritm
                </h3>
                <p className="text-sm leading-relaxed text-[#E0E0E0]/85">
                  Modulul de bioritm calculează numărul de zile scurse de la data nașterii și aplică
                  funcția sinus pentru cele trei cicluri clasice: 23 de zile pentru ciclul fizic, 28
                  de zile pentru ciclul emoțional și 33 de zile pentru ciclul intelectual. O zi este
                  marcată ca zi critică atunci când cel puțin o curbă traversează zona zero în
                  intervalul ±0,15 (între -15% și +15%).
                </p>
              </Card>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">Standard editorial</h2>
            <p className="leading-relaxed">
              Ghidurile și interpretările de pe SpiritHub.ro sunt redactate original în limba română,
              într-un ton echilibrat și ușor de urmărit. Evităm promisiunile nerealiste, formulele
              alarmiste și concluziile rigide. Preferăm exemplele de calcul verificabile, întrebările
              de autoobservare și explicațiile care respectă discernământul cititorului.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-white">Scop simbolic și limite clare</h2>
            <p className="leading-relaxed">
              Numerologia, bioritmul, fazele lunii și textele zilnice de pe SpiritHub.ro au caracter
              exclusiv simbolic și recreativ. Aceste metode nu au fundament științific și nu prezic
              viitorul. Rezultatele nu înlocuiesc evaluarea medicală, psihologică, juridică sau
              financiară și nu trebuie folosite ca unic criteriu pentru decizii critice.
            </p>
          </section>

          <section className="space-y-4" aria-labelledby="despre-links-heading">
            <div className="space-y-1">
              <h2 id="despre-links-heading" className="text-xl font-semibold text-white">
                Explorează platforma și contact
              </h2>
              <p className="text-sm text-[#E0E0E0]/80">
                Poți testa direct calculatoarele sau ne poți trimite o observație editorială pe pagina
                de contact.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {PLATFORM_LINKS.map((item) => (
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
                    Accesează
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
