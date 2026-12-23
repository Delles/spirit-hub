import {
  Activity,
  CalendarDays,
  Calculator,
  Heart,
  Hash,
  LucideIcon,
  TrendingUp,
} from "lucide-react";
import type { FAQItem } from "@/lib/faq-schema";

export interface GuideSection {
  heading: string;
  body: string[];
}

export interface GuideRelatedLink {
  title: string;
  description: string;
  href: string;
}

export interface Guide {
  slug: string;
  title: string;
  description: string;
  updatedAt: string;
  category: "Numerologie" | "Bioritm";
  readMinutes: number;
  icon: LucideIcon;
  intro: string;
  sections: GuideSection[];
  relatedLinks?: GuideRelatedLink[];
  faqs: FAQItem[];
  cta: {
    label: string;
    href: string;
    text: string;
  };
}

export const guides: Guide[] = [
  {
    slug: "ce-este-calea-vietii-in-numerologie",
    title: "Ce este calea vieții în numerologie?",
    description:
      "Ghid clar despre numărul căii vieții: metoda exactă de calcul, exemple verificate, diferența față de alte cifre, greșeli frecvente și limitele interpretării.",
    updatedAt: "2026-12-07",
    category: "Numerologie",
    readMinutes: 9,
    icon: Calculator,
    intro:
      "Calea vieții este reperul central din numerologia pitagoreică pentru că pornește exclusiv din data completă a nașterii și rezumă simbolic ritmul personal, felul în care abordezi deciziile și temele recurente de maturizare. Ghidul de mai jos explică exact metoda de calcul folosită pe SpiritHub, exemple pas cu pas, greșelile frecvente și felul sănătos de a folosi acest indicator în reflecția de zi cu zi.",
    sections: [
      {
        heading: "Ce reprezintă calea vieții",
        body: [
          "În numerologie, calea vieții descrie tema principală a traseului tău personal: felul în care înveți, ce tip de provocări apar des și ce calități merită cultivate conștient. Spre deosebire de indicatorii zilnici sau anuali, această cifră nu se modifică în timp, deoarece data nașterii rămâne constantă.",
          "Nu este o predicție fixă, nu reprezintă o metodă științifică și nu înlocuiește deciziile tale profesionale, financiare sau personale. Este mult mai utilă ca instrument de reflecție și jurnal personal: un mod ordonat de a observa unde acționezi natural, ce obiceiuri îți consumă inutil energia și ce întrebări merită să îți pui înaintea unor alegeri importante.",
        ],
      },
      {
        heading: "Metoda exactă de calcul și exemple verificate",
        body: [
          "Pe SpiritHub, calculul reduce separat cele trei componente ale datei nașterii (ziua, luna și anul), păstrând numerele maestre 11, 22 și 33 la fiecare pas. Apoi cele trei valori reduse se adună, iar totalul se reduce din nou până la o singură cifră (1 la 9) sau până la unul dintre numerele maestre 11, 22 și 33.",
          "Primul exemplu este 25 decembrie 1990: ziua 25 devine 2 + 5 = 7, luna 12 devine 1 + 2 = 3, iar anul 1990 devine 1 + 9 + 9 + 0 = 19, apoi 1 + 9 = 10 și 1 + 0 = 1. Adunând componentele reduse obținem 7 + 3 + 1 = 11. Pentru că 11 este număr maestru, reducerea se oprește aici și rezultatul este Calea Vieții 11.",
          "Al doilea exemplu este 14 martie 1991: ziua 14 devine 1 + 4 = 5, luna 3 rămâne 3, iar anul 1991 devine 1 + 9 + 9 + 1 = 20, apoi 2 + 0 = 2. Suma componentelor este 5 + 3 + 2 = 10, care se reduce la 1 + 0 = 1 (Calea Vieții 1). Un al treilea exemplu arată cum se păstrează un număr maestru intermediar: pentru 17 noiembrie 1983, ziua 17 devine 8, luna 11 rămâne 11, iar anul 1983 devine 21, adică 3. Suma 8 + 11 + 3 = 22 produce direct Numărul Maestru 22.",
        ],
      },
      {
        heading: "Cum citești numerele de la 1 la 9 și numerele maestre",
        body: [
          "Fiecare cifră condensează o temă distinctă de comportament. Cifrele 1, 4 și 8 pun accent pe inițiativă, structură și responsabilitate practică. Cifrele 2, 6 și 9 mută atenția spre cooperare, grijă familială și perspectivă comunitară. Cifrele 3, 5 și 7 scot în evidență expresivitatea, adaptabilitatea și gândirea analitică.",
          "Numerele maestre 11, 22 și 33 nu înseamnă un statut superior față de celelalte cifre. Ele reunesc o intensitate simbolică mai mare cu nevoia de ancorare concretă și se citesc întotdeauna împreună cu cifra lor de bază: 11 cu 2, 22 cu 4 și 33 cu 6. În perioadele aglomerate, revenirea la calitățile simple ale cifrei de bază ajută imediat la recăpătarea calmului.",
        ],
      },
      {
        heading: "Diferența dintre Calea Vieții, Numărul Destinului și Anul Personal",
        body: [
          "O confuzie frecventă este amestecarea celor trei indicatori numerologici principali. Calea Vieții se calculează din data nașterii și descrie tema generală, permanentă. Numărul Destinului (numit și numărul expresiei) se calculează din literele numelui complet și privește talentele, comunicarea și modul în care te exprimi în lume.",
          "Anul Personal folosește ziua și luna nașterii alături de anul calendaristic analizat (fără anul nașterii) și se reduce strict de la 1 la 9. Citite împreună, cele trei repere oferă o hartă clară: cine ești ca ritm constant (Calea Vieții), cum îți pui abilitățile în practică (Numărul Destinului) și ce etapă de planificare traversezi acum (Anul Personal).",
        ],
      },
      {
        heading: "Greșeli frecvente de interpretare și un exercițiu simplu de jurnal",
        body: [
          "Prima greșeală este citirea fatalistă, de tipul am cifra 4, deci nu pot fi creativ sau am cifra 5, deci nu pot avea stabilitate. Niciun număr nu blochează abilitățile tale reale și nu scuză lipsa de responsabilitate. A doua greșeală este calculul amestecat, în care cifrele zilei și lunii sunt adunate fără a păstra numerele maestre ale componentelor, ceea ce poate produce diferențe între calculatoare.",
          "Pentru o aplicare practică, notează pe o foaie trei coloane după ce îți calculezi numărul: situații recente în care calitatea principală a numărului tău te-a ajutat, situații în care umbra lui te-a încurcat și un obicei concret de zece minute pe zi care îți reglează echilibrul. Reia această foaie peste trei luni pentru a observa progresul real, bazat pe fapte și nu pe etichete abstracte.",
        ],
      },
    ],
    relatedLinks: [
      {
        title: "Calea Vieții 1 (Pionierul)",
        description:
          "Vezi ghidul detaliat pentru profilul 1: calcul verificat, carieră, relații și repere practice.",
        href: "/numerologie/calea-vietii/1",
      },
      {
        title: "Calea Vieții 11 (Număr Maestru)",
        description:
          "Citește cum se calculează și cum se ancorează practic Numărul Maestru 11.",
        href: "/numerologie/calea-vietii/11",
      },
      {
        title: "Calculator An Personal",
        description:
          "Vezi în ce etapă din ciclul de 9 ani te afli în 2026, 2027 sau în orice alt an.",
        href: "/numerologie/an-personal",
      },
      {
        title: "Ce este anul personal în numerologie?",
        description:
          "Află formula Anului Personal, exemplele pentru 2027 și diferența față de Calea Vieții.",
        href: "/ghiduri/ce-este-anul-personal-in-numerologie",
      },
      {
        title: "Compatibilitate numerologică",
        description:
          "Vezi cum se combină două căi ale vieții cu numerele destinului într-un scor explicat.",
        href: "/ghiduri/compatibilitate-numerologica-interpretare-scor",
      },
    ],
    faqs: [
      {
        question: "Calea vieții se schimbă în timp?",
        answer:
          "Nu. Calea vieții se calculează din data nașterii, deci rămâne aceeași toată viața. Felul în care o interpretezi și o aplici se maturizează pe măsură ce treci prin experiențe noi.",
      },
      {
        question: "Este calea vieții același lucru cu numărul destinului?",
        answer:
          "Nu. Calea vieții pornește din data nașterii și descrie direcția generală, în timp ce numărul destinului este calculat din literele numelui complet și vorbește despre expresie personală.",
      },
      {
        question: "Ce fac dacă obțin 11, 22 sau 33?",
        answer:
          "Acestea sunt păstrate ca numere maestre în metoda SpiritHub. Le poți citi atât ca profil propriu, cât și prin cifra lor de bază: 11 are nuanțe de 2, 22 de 4, iar 33 de 6.",
      },
      {
        question: "De ce două site-uri pot da uneori rezultate diferite pentru aceeași dată?",
        answer:
          "Diferența apare aproape întotdeauna la numerele maestre: unele calculatoare adună toate cifrele deodată, iar altele reduc separat ziua, luna și anul păstrând 11, 22 și 33 pe fiecare componentă, metodă documentată transparent pe SpiritHub.",
      },
    ],
    cta: {
      label: "Calculează calea vieții",
      href: "/numerologie/calea-vietii",
      text: "Introdu data nașterii și primești instant numărul tău, cu interpretare detaliată în limba română.",
    },
  },
  {
    slug: "cum-se-calculeaza-numarul-destinului",
    title: "Cum se calculează numărul destinului?",
    description:
      "Vezi tabelul pitagoreic, două calcule complete din nume cu și fără diacritice, diferența față de calea vieții și cum interpretezi rezultatul lucid.",
    updatedAt: "2026-12-07",
    category: "Numerologie",
    readMinutes: 9,
    icon: Hash,
    intro:
      "Numărul destinului, cunoscut și sub denumirea de numărul expresiei, se calculează din literele numelui complet. Ghidul de mai jos documentează exact tabelul pitagoreic adaptat alfabetului românesc, exemplele verificate pas cu pas, regulile pentru diacritice și numele schimbat prin căsătorie, precum și limitele firești ale acestei metode simbolice.",
    sections: [
      {
        heading: "Ce nume folosești în calcul",
        body: [
          "Pentru interpretarea de bază se folosește numele complet de la naștere, exact așa cum apare în certificatul de naștere, cu toate prenumele și numele de familie. Acest reper este considerat stratul stabil al expresiei personale, cel de la care pornești analiza.",
          "Dacă folosești astăzi un alt nume prin căsătorie, adopție sau schimbare oficială, poți calcula ambele variante separat. Numele de la naștere rămâne baza de referință, iar numele actual adaugă nuanțe despre felul în care comunici și te prezinți în etapa prezentă. Calculatorul adună numai literele; spațiile, cratimele, apostrofurile și cifrele nu primesc valoare și nu schimbă suma.",
        ],
      },
      {
        heading: "Tabelul pitagoreic folosit de calculator",
        body: [
          "Literele se repetă în grupe de la 1 la 9: 1 = A, J și S; 2 = B, K și T; 3 = C, L și U; 4 = D, M și V; 5 = E, N și W; 6 = F, O și X; 7 = G, P și Y; 8 = H, Q și Z; 9 = I și R. Această corespondență este standardul pitagoreic internațional folosit în numerologia modernă.",
          "Diacriticele românești păstrează valoarea literei de bază: Ă și Â au valoarea lui A (1), Î pe cea a lui I (9), Ș pe cea a lui S (1), iar Ț pe cea a lui T (2). Literele mari și mici sunt tratate identic, astfel încât modul de tastare nu introduce erori de calcul.",
        ],
      },
      {
        heading: "Exemple complete: Ion Popescu și Elena Șerban",
        body: [
          "Pentru Ion Popescu, valorile sunt I=9, O=6, N=5, P=7, O=6, P=7, E=5, S=1, C=3 și U=3. Suma este 52. Apoi reducem 52 la 5 + 2 = 7. Rezultatul calculatorului este Numărul Destinului 7; interpretarea descrie simbolic o expresie orientată spre analiză, profunzime și înțelegere.",
          "Al doilea exemplu include o diacritică românească: pentru Elena Șerban, literele primesc valorile E=5, L=3, E=5, N=5, A=1, Ș=1, E=5, R=9, B=2, A=1 și N=5. Adunarea tuturor valorilor dă 42, iar reducerea 4 + 2 = 6 produce Numărul Destinului 6, asociat simbolic cu responsabilitatea, dialogul calm și grija față de comunitate. Similar, pentru prenumele Ștefan (Ș=1, T=2, E=5, F=6, A=1, N=5), suma este 20, care se reduce la 2.",
        ],
      },
      {
        heading: "Cum se reduce suma și ce se întâmplă cu numerele maestre",
        body: [
          "Dacă suma literelor are două sau mai multe cifre, cifrele se adună din nou până rămâne un număr de la 1 la 9. Calculatorul păstrează numerele maestre 11, 22 și 33 atunci când apar în procesul de reducere, fără să le reducă mai departe.",
          "De exemplu, 52 devine 7, 42 devine 6, iar 29 devine 11 și se oprește acolo. Numerele maestre pot fi citite și prin cifra lor redusă: 11 are nuanțe de 2, 22 de 4, iar 33 de 6. Această dublă lectură evită dramatizarea și ajută la aplicarea practică în activitatea profesională și personală.",
        ],
      },
      {
        heading: "Diferența față de calea vieții și greșeli de evitat",
        body: [
          "Calea vieții arată tema de fond calculată din data nașterii, iar numărul destinului arată expresia personală: cum comunici, construiești, alegi roluri și îți folosești talentele. Cele două se citesc cel mai bine împreună. Dacă direcția și expresia se susțin, apar mai multă claritate și coerență; dacă par în tensiune, pot indica zone interesante de echilibrare, cum ar fi îmbinarea curajului de pornire cu răbdarea diplomatică.",
          "Greșeala frecventă este omiterea celui de-al doilea prenume sau introducerea poreclelor în locul numelui oficial atunci când cauți profilul de bază. De asemenea, nu merită să schimbi un nume de firmă sau o decizie de carieră exclusiv pentru a forța o anumită cifră; analiza practică a pieței și a competențelor tale rămâne decisivă.",
        ],
      },
      {
        heading: "Cum îl folosești practic și unde se oprește interpretarea",
        body: [
          "Nu te opri la eticheta numărului. Transformă profilul în trei întrebări concrete de reflecție: în ce sarcini de lucru mă simt cel mai fluent, cum reacționează colegii și apropiații la stilul meu de comunicare și ce abilitate pot exersa consecvent în următoarele șase luni pentru a-mi valorifica punctele forte?",
          "Citirea devine și mai clară atunci când combini rezultatul cu Calea Vieții. De pildă, dacă Ion Popescu are Calea Vieții 1 (inițiativă și autonomie) și Numărul Destinului 7 (analiză și rigoare), combinația sugerează un stil care pornește proiecte independente bazate pe cercetare temeinică, nu pe impuls. Dacă folosești un nume nou după căsătorie, compară cele două cifre ca pe două straturi ale aceleiași povești: numele de la naștere arată baza de pornire, iar numele actual reflectă modul în care te prezinți în prezent.",
          "Numerologia este un sistem simbolic și nu este o metodă științifică, un diagnostic psihologic sau o predicție despre viitor. O interpretare utilă nu îți impune meserii sau verdicturi rigide, ci îți oferă un vocabular clar pentru autoobservare și dialog sincer cu tine însuți.",
        ],
      },
    ],
    relatedLinks: [
      {
        title: "Ce este calea vieții?",
        description:
          "Compară numărul calculat din data nașterii cu expresia obținută din numele complet.",
        href: "/ghiduri/ce-este-calea-vietii-in-numerologie",
      },
      {
        title: "Calea Vieții 7 (Filozoful)",
        description:
          "Vezi pagina dedicată cifrei 7 pentru a compara expresia analitică cu tema nașterii.",
        href: "/numerologie/calea-vietii/7",
      },
      {
        title: "Compatibilitate numerologică",
        description:
          "Înțelege rolul numărului destinului în scorul de compatibilitate dintre două persoane.",
        href: "/ghiduri/compatibilitate-numerologica-interpretare-scor",
      },
      {
        title: "Calculator de compatibilitate",
        description: "Compară gratuit numele și datele de naștere pentru două persoane.",
        href: "/numerologie/compatibilitate",
      },
    ],
    faqs: [
      {
        question: "Folosesc numele actual sau numele de la naștere?",
        answer:
          "Pentru interpretarea de bază se folosește numele complet de la naștere. Poți calcula separat și numele actual pentru a observa ce nuanțe noi aduce etapa prezentă.",
      },
      {
        question: "Contează diacriticele în calcul?",
        answer:
          "Pentru consecvență, diacriticele sunt tratate ca literele lor de bază: ă și â se citesc ca a, î ca i, ș ca s, iar ț ca t.",
      },
      {
        question: "Spațiile și cratimele schimbă rezultatul?",
        answer:
          "Nu. Calculatorul atribuie valori numai literelor. Spațiile, cratimele, apostrofurile și cifrele sunt ignorate complet la adunare.",
      },
      {
        question: "Numărul destinului este o predicție?",
        answer:
          "Nu. Este o interpretare simbolică a numelui și funcționează cel mai bine ca instrument de autocunoaștere, nu ca metodă științifică sau verdict despre viitor.",
      },
    ],
    cta: {
      label: "Calculează numărul destinului",
      href: "/numerologie/nume-destin",
      text: "Scrie numele complet și vezi interpretarea numerologică a expresiei tale personale.",
    },
  },
  {
    slug: "compatibilitate-numerologica-interpretare-scor",
    title: "Compatibilitate numerologică: cum se interpretează scorul?",
    description:
      "Află cum se calculează compatibilitatea numerologică din nume și date de naștere, vezi un exemplu complet și cum folosești scorul matur.",
    updatedAt: "2026-12-07",
    category: "Numerologie",
    readMinutes: 9,
    icon: Heart,
    intro:
      "Compatibilitatea numerologică pune alături Calea Vieții și Numărul Destinului pentru două persoane, generând două scoruri individuale și o medie generală. Rezultatul devine cu adevărat valoros atunci când îl citești ca pe o hartă de conversație despre ritmuri, priorități și stiluri de comunicare, nu ca pe un verdict definitiv asupra unei relații.",
    sections: [
      {
        heading: "Ce date intră în calcul",
        body: [
          "Calculatorul SpiritHub folosește numele complet și data nașterii pentru fiecare dintre cele două persoane. Din data nașterii rezultă Calea Vieții (cu păstrarea numerelor maestre 11, 22 și 33), iar din literele numelui complet rezultă Numărul Destinului prin tabelul pitagoreic.",
          "Folosirea ambelor repere evită o comparație superficială bazată pe o singură cifră. Calea Vieții descrie direcția de fond și felul în care fiecare persoană reacționează la provocările mari, în timp ce Numărul Destinului adaugă stilul zilnic de exprimare, comunicare și colaborare.",
        ],
      },
      {
        heading: "Cum se calculează scorul și exemplu concret pas cu pas",
        body: [
          "SpiritHub compară mai întâi cele două Căi ale Vieții și obține un scor între 30% și 100%, în funcție de categoria simbolică a perechii: numere identice (100%), un număr maestru cu baza sa (95%), două numere maestre (90%), perechi complementare (85%), combinații neutre (60%) sau combinații cu tensiune de ritm (30%). Apoi aplică aceeași regulă pentru cele două Numere ale Destinului.",
          "Scorul general afișat este media rotunjită a celor două rezultate. De exemplu, pentru Ion Popescu (născut pe 14 martie 1991: Calea Vieții 1, Numărul Destinului 7) și Elena Șerban (născută pe 15 mai 1989: Calea Vieții 2, Numărul Destinului 6), perechea 1 cu 2 primește 85% la Calea Vieții, iar perechea 7 cu 6 primește 60% la Numărul Destinului. Media (85 + 60) împărțită la 2 este 72,5, rotunjită la scorul general de 73%.",
          "Acest mod transparent de calcul îți arată imediat și de ce nu există un scor magic ascuns în spatele paginii: dacă schimbi unul dintre prenume sau verifici o altă dată de naștere, modificarea scorului general vine direct din mutarea uneia dintre cele două perechi într-o altă categorie de armonie simbolică. Compararea separată a celor două procente te ajută să înțelegi exact de unde provine rezultatul final.",
        ],
      },
      {
        heading: "Cum citești un scor mare fără iluzii",
        body: [
          "Un scor ridicat, între 80% și 100%, sugerează simbolic că anumite teme personale se susțin natural. Poate exista ușurință în conversații, ritm asemănător de decizie sau valori apropiate privind familia, munca și timpul liber.",
          "Chiar și un scor de 100% nu înlocuiește munca zilnică a unei relații reale. Uneori, două persoane cu exact același număr își amplifică reciproc și punctele sensibile: doi de 1 pot negocia intens cine decide, iar doi de 4 pot deveni prea rigizi. Limitele clare, empatia și discuțiile oneste rămân esențiale indiferent de procent.",
        ],
      },
      {
        heading: "Cum citești un scor moderat sau mic",
        body: [
          "Un scor mai mic nu înseamnă incompatibilitate totală și nu este un motiv să închei o relație bună. În lectura echilibrată, un procent de 50% sau 60% semnalează diferențe de temperament sau ritm, adică exact zonele unde comunicarea explicită aduce cel mai mare beneficiu.",
          "De pildă, o combinație între Calea Vieții 4 (structură și planificare) și Calea Vieții 3 (spontaneitate și improvizație) primește un scor simbolic redus (30%) tocmai pentru că cele două ritmuri abordează ziua diferit. Dacă însă partenerii stabilesc reguli simple privind bugetul, programul comun și timpul individual, diferențele se transformă dintr-o sursă de frecare într-o completare foarte utilă: unul aduce stabilitate, iar celălalt aduce prospețime.",
          "De asemenea, merită să compari un scor numeric scăzut cu valorile voastre reale: onestitatea, modul în care gestionați banii, disponibilitatea de a asculta și respectul în momentele de oboseală cântăresc infinit mai mult decât orice tabel simbolic.",
        ],
      },
      {
        heading: "Cum folosești rezultatul în conversații reale și limitele metodei",
        body: [
          "Citește întotdeauna separat cele două sub-scoruri înainte de a privi media. Dacă potrivirea pe Calea Vieții este mare, dar cea pe Numărul Destinului este moderată, înseamnă simbolic că aveți obiective de viață compatibile, însă stiluri diferite de a comunica sau de a organiza ziua. Folosește aceste observații pentru patru întrebări practice: cum luăm deciziile importante, cum cerem spațiu când suntem obosiți, cum reparăm neînțelegerile și ce înseamnă sprijinul concret pentru fiecare?",
          "Pentru o discuție constructivă în doi, parcurgeți un exercițiu simplu în trei pași: mai întâi fiecare notează două calități pe care le apreciază la celălalt din profilul citit; apoi fiecare numește o diferență de ritm pe care a observat-o în ultimele luni; la final alegeți o singură ajustare concretă pentru săptămâna următoare, cum ar fi o oră de discuție fără telefoane sau o împărțire mai clară a sarcinilor administrative.",
          "Este important să reții că procentul de compatibilitate nu reprezintă probabilitatea statistică ca o relație să dureze. Numerologia este un sistem simbolic de reflecție, nu o metodă științifică și nu poate măsura maturitatea emoțională, respectul, fidelitatea sau contextul de viață al celor doi oameni.",
        ],
      },
    ],
    relatedLinks: [
      {
        title: "Ce este calea vieții?",
        description: "Înțelege numărul calculat din data nașterii și rolul lui în compatibilitate.",
        href: "/ghiduri/ce-este-calea-vietii-in-numerologie",
      },
      {
        title: "Cum se calculează numărul destinului?",
        description: "Vezi cum este transformat numele complet în al doilea reper al scorului.",
        href: "/ghiduri/cum-se-calculeaza-numarul-destinului",
      },
      {
        title: "Calea Vieții 2 (Diplomatul)",
        description: "Citește profilul parteneriatului și al comunicării calme în numerologie.",
        href: "/numerologie/calea-vietii/2",
      },
      {
        title: "Compatibilitate bioritm",
        description: "Compară și sincronizarea ciclurilor fizic, emoțional și intelectual între două date.",
        href: "/bioritm/compatibilitate",
      },
    ],
    faqs: [
      {
        question: "Cum se calculează procentul de compatibilitate?",
        answer:
          "Calculatorul compară mai întâi cele două Căi ale Vieții, apoi cele două Numere ale Destinului. Procentul general este media rotunjită a celor două scoruri.",
      },
      {
        question: "Un scor mic înseamnă incompatibilitate totală?",
        answer:
          "Nu. Indică doar diferențe simbolice de ritm sau expresie. Relațiile reale depind de comunicare sinceră, valori comune, respect și alegeri zilnice.",
      },
      {
        question: "Pot calcula compatibilitatea pentru prieteni, colegi sau familie?",
        answer:
          "Da. Comparația poate fi folosită pentru orice parteneriat profesional, prietenie sau relație de familie, atâta timp cât o citești ca instrument orientativ de dialog.",
      },
      {
        question: "De ce diferă uneori scorul pe Calea Vieții față de cel pe Numărul Destinului?",
        answer:
          "Pentru că data nașterii și numele complet pot genera cifre diferite. Diferența arată simbolic unde există ușurință naturală și unde ajută comunicarea mai atentă.",
      },
    ],
    cta: {
      label: "Testează compatibilitatea",
      href: "/numerologie/compatibilitate",
      text: "Completează numele și datele de naștere pentru două persoane și primești scorurile explicate clar.",
    },
  },
  {
    slug: "ce-este-bioritmul",
    title: "Ce este bioritmul?",
    description:
      "Explicație clară despre bioritm, formula sinusoidală pe 23, 28 și 33 de zile, citirea graficului, jurnalul de energie și limitele metodei.",
    updatedAt: "2026-12-07",
    category: "Bioritm",
    readMinutes: 8,
    icon: Activity,
    intro:
      "Bioritmul este un model matematic simbolic care reprezintă variații periodice ale energiei fizice, emoționale și intelectuale pornind de la numărul de zile trăite de la data nașterii. Ghidul de mai jos explică formula exactă utilizată pe SpiritHub, cum se citește corect graficul pe șapte zile, cum se folosește în planificarea personală și unde se opresc concluziile sale.",
    sections: [
      {
        heading: "Cele trei cicluri principale",
        body: [
          "Modelul clasic al bioritmului folosește trei cicluri sinusoidale cu durate diferite: ciclul fizic de 23 de zile, ciclul emoțional de 28 de zile și ciclul intelectual de 33 de zile. Toate trei pornesc din punctul zero la data nașterii și oscilează regulat între faze pozitive (active) și faze negative (de refacere).",
          "Ciclul fizic este asociat simbolic cu rezistența, coordonarea și disponibilitatea pentru efort corporal. Ciclul emoțional reflectă sensibilitatea, dispoziția, răbdarea și empatia în interacțiuni. Ciclul intelectual privește concentrarea, sinteza, memoria de lucru și apetitul pentru rezolvarea problemelor analitice.",
        ],
      },
      {
        heading: "Cum se calculează bioritmul și valori concrete",
        body: [
          "Calculatorul numără exact zilele calendaristice dintre data nașterii și data analizată. Pentru fiecare ciclu aplică formula sinusoidală sin(2 × π × zile trăite / durata ciclului), folosind pe rând 23, 28 și 33 de zile. Rezultatul fiecărui ciclu este cuprins între -1 și +1 și este afișat intuitiv ca procent între -100% și +100%.",
          "Pentru a vedea concret cum funcționează curba, să luăm primele săptămâni ale unui ciclu: în ziua 6 a ciclului fizic, sin(2 × π × 6 / 23) este aproximativ +0,998 (+99,8%), adică foarte aproape de vârful pozitiv. În ziua 14 a ciclului emoțional, sin(2 × π × 14 / 28) devine exact 0,00 (0%), marcând o zi de tranziție. În ziua 17 a ciclului intelectual, sin(2 × π × 17 / 33) ajunge la aproximativ -0,095 (-9,5%), intrând în zona de trecere prin zero.",
        ],
      },
      {
        heading: "Cum se citește graficul fără alarme inutile",
        body: [
          "Când o curbă se află deasupra liniei centrale, interpretarea sugerează un interval simbolic potrivit pentru inițiativă, efort susținut sau sarcini solicitante în acel domeniu. Când curba coboară sub linia zero, nu indică o zi proastă, ci o etapă orientată spre conservarea energiei, sarcini rutiniere și refacere.",
          "Trecerea unei curbe prin linia centrală zero este numită zi critică sau zi de tranziție. În acele momente direcția energiei se inversează, motiv pentru care interpretarea recomandă atenție suplimentară la detalii, verificări calme și evitarea grabei, nu anularea planurilor.",
        ],
      },
      {
        heading: "Cum folosești calculatorul pas cu pas și comparația cu realitatea",
        body: [
          "Introdu data nașterii, alege ziua pe care vrei să o verifici și pornește calculul. Vei primi valorile fizică, emoțională și intelectuală, direcția de urcare sau coborâre pentru fiecare curbă și o perspectivă asupra următoarelor șapte zile, astfel încât să poți observa tendința și nu doar o cifră izolată.",
          "Începe întotdeauna cu ciclul aflat cel mai aproape de zero, apoi compară graficul cu agenda ta reală și cu orele de somn din ultimele nopți. Dacă vrei să compari ritmurile cu un partener sau coleg de proiect, poți folosi calculatorul de compatibilitate bioritm, iar pentru tranzițiile lunii viitoare ai pagina dedicată zilelor critice.",
          "Pentru a evita confuziile frecvente, reține că două persoane născute la aceeași dată au curbe matematice identice, dar experiența lor reală dintr-o zi diferă complet în funcție de vârstă, stil de viață, odihnă și programul de muncă. De aceea graficul rămâne un reper personal de introspecție și nu o etichetă mecanică.",
        ],
      },
      {
        heading: "Cum combini cele trei cicluri și diferența față de ritmul circadian",
        body: [
          "În practică, rar se întâmplă ca toate cele trei curbe să fie simultan la vârf sau simultan jos. Mult mai frecvent vei vedea combinații mixte: de exemplu, un ciclu intelectual ridicat (+75%) alături de un ciclu fizic negativ (-55%). Într-o astfel de zi, planificarea atentă înseamnă să pui analiza, scrisul sau studiul în prima parte a zilei și să alegi o plimbare ușoară în locul unui antrenament epuizant. Invers, când ciclul fizic este sus și cel emoțional se află aproape de zero, activitățile practice, sportul moderat și organizarea spațiului merg mai ușor decât discuțiile sensibile.",
          "Merită făcută și o distincție clară față de cronobiologie: ritmul circadian studiat de medicină este ciclul biologic real de aproximativ 24 de ore care reglează somnul, melatonina, temperatura corpului și vigilența zilnică. Bioritmul calculat pe 23, 28 și 33 de zile din data nașterii este un concept complet diferit, strict simbolic, care nu măsoară procese fiziologice reale și nu înlocuiește igiena somnului.",
        ],
      },
      {
        heading: "Ce poate și ce nu poate face bioritmul",
        body: [
          "Bioritmul funcționează cel mai bine ca jurnal simbolic de autoobservare: timp de două sau trei săptămâni, notează seara nivelul tău real de energie de la 1 la 5 alături de valorile afișate de calculator. În acest fel observi singur ce obiceiuri îți influențează cu adevărat randamentul, precum somnul, hidratarea, pauzele și volumul de stres.",
          "Este esențial de subliniat că bioritmul nu este un instrument medical, nu reprezintă o metodă științifică validată și nu trebuie folosit niciodată pentru decizii de sănătate, diagnostic, tratament sau siguranță profesională. Cea mai sănătoasă utilizare rămâne reflecția calmă și organizarea orientativă a propriului ritm.",
        ],
      },
    ],
    relatedLinks: [
      {
        title: "Zile critice în bioritm",
        description: "Înțelege ce înseamnă trecerea unui ciclu prin zero și cum o citești calm.",
        href: "/ghiduri/zile-critice-in-bioritm",
      },
      {
        title: "Energia zilei",
        description: "Combină ritmul personal cu o scurtă practică zilnică de reflecție.",
        href: "/ghiduri/energia-zilei-cum-sa-o-folosesti",
      },
      {
        title: "Compatibilitate bioritm",
        description:
          "Compară sincronizarea ciclurilor fizic, emoțional și intelectual între două date de naștere.",
        href: "/bioritm/compatibilitate",
      },
    ],
    faqs: [
      {
        question: "Bioritmul este științific dovedit?",
        answer:
          "Nu. Bioritmul este folosit ca instrument simbolic de reflecție și planificare personală. Nu este o metodă științifică validată și nu ar trebui tratat ca diagnostic medical sau predicție sigură.",
      },
      {
        question: "De ce se calculează bioritmul din data nașterii?",
        answer:
          "Modelul clasic presupune convențional că toate cele trei curbe sinusoidale pornesc din punctul zero în ziua nașterii și continuă matematic pe durata vieții.",
      },
      {
        question: "Ce înseamnă o valoare negativă pe graficul de bioritm?",
        answer:
          "O valoare sub 0% nu este un avertisment de pericol, ci o etapă simbolică de refacere, potrivită pentru activități mai așezate, revizuiri și odihnă atentă.",
      },
      {
        question: "Pot folosi bioritmul zilnic pentru planificare?",
        answer:
          "Da, ca reper orientativ de reflecție. Verifică curbele dimineața și compară întotdeauna interpretarea cu somnul, agenda și starea ta reală.",
      },
    ],
    cta: {
      label: "Calculează bioritmul",
      href: "/bioritm",
      text: "Alege data nașterii și vezi graficul pentru ciclurile fizic, emoțional și intelectual.",
    },
  },
  {
    slug: "zile-critice-in-bioritm",
    title: "Zile critice în bioritm: ce înseamnă?",
    description:
      "Ce sunt zilele critice în bioritm, cum se calculează pragul de ±0,15 (±15%) pe 23, 28 și 33 de zile și cum le folosești calm.",
    updatedAt: "2026-12-07",
    category: "Bioritm",
    readMinutes: 8,
    icon: TrendingUp,
    intro:
      "O zi critică apare în modelul bioritmului atunci când unul dintre cele trei cicluri traversează linia centrală zero, schimbând faza dintre polul pozitiv și cel negativ. Deși denumirea poate suna alarmantă, în practică o zi critică nu anunță ghinion sau incidente, ci marchează simbolic un moment de tranziție în care atenția la detalii și ritmul calm prind bine.",
    sections: [
      {
        heading: "Cum detectează calculatorul o zi critică (pragul ±0,15)",
        body: [
          "Pentru fiecare zi din intervalul verificat, calculatorul SpiritHub aplică formula sinusoidală sin(2 × π × zile trăite / durata ciclului) pe cele trei durate clasice: 23, 28 și 33 de zile. Valoarea obținută variază matematic între -1,00 (-100%) și +1,00 (+100%).",
          "O zi este marcată drept critică atunci când modulul valorii se află în intervalul de trecere prin zero de ±0,15 (adică între -15% și +15%). De ce există un prag și nu doar egalitatea strictă cu 0,00? Pentru că ciclurile de 23 și 33 de zile au jumătăți fracționare (11,5 zile și 16,5 zile), iar curba nu atinge exact zero la un număr întreg de zile decât la închiderea ciclului. Pragul ±0,15 prinde corect exact zilele de traversare reală.",
        ],
      },
      {
        heading: "Exemple concrete pe ciclurile de 23, 28 și 33 de zile",
        body: [
          "Pentru ciclul fizic de 23 de zile, jumătatea ciclului cade între ziua 11 și ziua 12 de la debut, iar închiderea ciclului cade în ziua 23. Aplicând formula sin(2 × π × zile / 23), în ziua 11 valoarea este aproximativ +0,14 (+14%), iar în ziua 12 coboară la aproximativ -0,14 (-14%). Ambele zile intră în intervalul ±0,15, așa că sunt semnalate ca zile de tranziție fizică. În ziua 23 valoarea devine exact 0,00 (0%), moment în care curba revine în faza ascendentă.",
          "Pe ciclul emoțional de 28 de zile, jumătatea este un număr întreg, deci trecerile exacte prin 0,00 au loc în ziua 14 și ziua 28. Pe ciclul intelectual de 33 de zile, jumătatea cade între ziua 16 (aproximativ +0,095, adică +9,5%) și ziua 17 (aproximativ -0,095, adică -9,5%), ambele încadrându-se în pragul ±0,15 și fiind semnalate ca zile de tranziție mentală.",
        ],
      },
      {
        heading: "Diferența dintre zi critică fizică, emoțională și intelectuală",
        body: [
          "Termenul critic provine din traducerile vechi ale teoriei bioritmurilor și înseamnă schimbare de fază, nu dezastru. Fiecare ciclu are o recomandare practică diferită, pe care o poți adapta simplu la agenda reală a zilei.",
          "O zi critică fizică sugerează încălzire corectă la sport, pauze reale în munca fizică și prudență la eforturi bruște atunci când ești deja obosit. O zi critică emoțională invită la răbdare în conversațiile sensibile și la evitarea răspunsurilor trimise la nervi. O zi critică intelectuală este un bun memento să recitești cifrele, contractele și emailurile importante înainte de a le trimite.",
        ],
      },
      {
        heading: "Ce faci când două sau trei cicluri coincid",
        body: [
          "Deoarece 23, 28 și 33 nu au divizori comuni, din când în când două cicluri sau foarte rar toate trei intră simultan în pragul ±0,15. Aceste date sunt numite zile dublu critice sau triplu critice. Cel mai bun răspuns este organizarea preventivă: lasă-ți cincisprezece minute tampon între întâlniri, nu suprapune sarcini urgente și dormi suficient cu o noapte înainte.",
          "Cea mai mare greșeală este anxietatea anticipativă: dacă intri într-o zi convins că ceva va merge prost, stresul în sine îți scade atenția. Tratează marcajul ca pe un simplu indicator de condus preventiv, care te îndeamnă la calm, verificare și hidratare, fără a bloca proiectele necesare.",
        ],
      },
      {
        heading: "Cât de des apar zilele critice și cum le citești într-o lună obișnuită",
        body: [
          "Mulți utilizatori se surprind când deschid calendarul pe 30 de zile și observă mai multe date marcate. Matematic, acest lucru este complet normal: ciclul fizic trece prin zero de aproximativ 2,6 ori pe lună, cel emoțional de aproximativ 2,1 ori, iar cel intelectual de aproximativ 1,8 ori. Întrucât pragul ±0,15 include adesea perechi de zile consecutive la ciclurile de 23 și 33 de zile, este firesc să apară între șase și zece date cu cel puțin un ciclu în zona de tranziție pe parcursul unei luni.",
          "O listă scurtă în trei puncte ajută să păstrezi calmul în orice zi marcată: verifică de două ori datele importante înainte de expediere, lasă pauze scurte de respirație între sarcini și acordă prioritate somnului din noaptea respectivă. Aceste trei obiceiuri sunt utile în orice zi solicitantă, indiferent de poziția curbelor.",
        ],
      },
      {
        heading: "Cum folosești zilele critice responsabil și limitele metodei",
        body: [
          "Dacă vrei să testezi utilitatea practică a paginii de zile critice, verifică următoarele treizeci de zile o singură dată la începutul lunii și notează în calendar zilele cu două tranziții simultane doar ca repere pentru un ritm mai așezat. Nu îți reorganiza întreaga viață, programările medicale sau examenele după grafic.",
          "Zilele critice fac parte dintr-un model simbolic de reflecție personală; ele nu reprezintă o metodă științifică, nu constituie un diagnostic medical și nu oferă predicții sigure despre accidente, performanță sau riscuri reale. Deciziile importante se iau întotdeauna pe baza faptelor, odihnei reale și recomandărilor de specialitate.",
        ],
      },
    ],
    relatedLinks: [
      {
        title: "Ce este bioritmul?",
        description: "Vezi formula celor trei cicluri și cum sunt transformate în procente.",
        href: "/ghiduri/ce-este-bioritmul",
      },
      {
        title: "Calculator bioritm personal",
        description: "Calculează gratuit graficul și următoarele tranziții pentru data ta.",
        href: "/bioritm",
      },
      {
        title: "Compatibilitate bioritm",
        description: "Vezi cum se aliniază ciclurile a două persoane pe 23, 28 și 33 de zile.",
        href: "/bioritm/compatibilitate",
      },
    ],
    faqs: [
      {
        question: "Ce prag folosește SpiritHub pentru o zi critică?",
        answer:
          "Calculatorul marchează un ciclu ca fiind critic atunci când valoarea sinusoidală se află între -0,15 și +0,15 (±15% în jurul liniei zero).",
      },
      {
        question: "Trebuie să evit orice decizie într-o zi critică?",
        answer:
          "Nu. Poți lua decizii și poți munci normal, dar merită să verifici cifrele, să eviți impulsivitatea și să lași un mic spațiu pentru clarificări.",
      },
      {
        question: "Toate zilele critice se simt la fel?",
        answer:
          "Nu. Multe trec complet neobservate, iar altele pot coincide întâmplător cu oboseală sau program încărcat. Somnul, alimentația și contextul real contează întotdeauna pe primul loc.",
      },
      {
        question: "Zilele critice prezic accidente sau probleme medicale?",
        answer:
          "Nu. Bioritmul este un sistem simbolic de autoobservare, nu o metodă științifică și nu un instrument medical sau de predicție.",
      },
    ],
    cta: {
      label: "Vezi zilele critice",
      href: "/bioritm/critice",
      text: "Calculează următoarele zile critice din luna ta și pregătește-ți ritmul cu mai multă claritate.",
    },
  },
  {
    slug: "energia-zilei-cum-sa-o-folosesti",
    title: "Energia zilei: cum să o folosești?",
    description:
      "Cum combină SpiritHub tema planetară a zilei, numărul zilnic și bioritmul personal într-un ritual scurt, lucid și practic pentru dimineață și seară.",
    updatedAt: "2026-12-07",
    category: "Bioritm",
    readMinutes: 8,
    icon: CalendarDays,
    intro:
      "Energia zilei funcționează cel mai bine ca o pauză scurtă de orientare înainte să intri în avalanșa de mesaje și sarcini: pui alături tema simbolică a datei calendaristice și ritmul tău individual, ca să îți dozezi efortul realist. Ghidul de mai jos arată exact cele trei straturi pe care le combină SpiritHub, cum se calculează fiecare și cum le transformi într-un obicei util de două minute.",
    sections: [
      {
        heading: "Cum combină SpiritHub cele trei repere ale zilei",
        body: [
          "Pe SpiritHub, citirea zilnică unește trei straturi complementare. Primul este tema planetară a zilei din săptămână, un cadru simbolic tradițional care asociază fiecare zi de luni până duminică cu un accent distinct (de exemplu reflecție, acțiune, comunicare, organizare, relații, structură sau odihnă). Al doilea este numărul zilnic din numerologie, obținut prin adunarea și reducerea cifrelor datei curente (zi, lună și an).",
          "Al treilea strat este bioritmul tău personal, calculat din data nașterii pe ciclurile de 23, 28 și 33 de zile. Împreună, fundalul universal al datei și curbele tale individuale oferă o perspectivă mai așezată decât un mesaj generic valabil identic pentru toată lumea.",
        ],
      },
      {
        heading: "Exemplu concret de calcul al numărului zilnic și corelare cu ritmul tău",
        body: [
          "Pentru a înțelege cum se formează numărul zilnic, luăm data de 13 iulie 2026: ziua 13 devine 1 + 3 = 4, luna 7 rămâne 7, iar anul 2026 devine 2 + 0 + 2 + 6 = 10, apoi 1 + 0 = 1. Adunăm cele trei componente reduse: 4 + 7 + 1 = 12, care se reduce la 1 + 2 = 3. Astfel, numărul zilnic este 3, asociat simbolic cu comunicarea, dialogul și creativitatea.",
          "Dacă în aceeași zi bioritmul tău intelectual este ridicat, dar ciclul fizic coboară sub zero, combinația devine foarte clară practic: este un moment excelent să redactezi propuneri, să porți discuții cu colegii sau să planifici prezentări, amânând antrenamentul foarte intens sau munca fizică grea pentru o zi în care te simți odihnit.",
        ],
      },
      {
        heading: "Ritual simplu pentru dimineață și seară",
        body: [
          "Dimineața, poți verifica energia zilei în cel mult două minute, înainte de a deschide rețelele sociale. De exemplu, dacă tema zilei vorbește despre organizare și claritate, iar numărul zilnic este 4 (structură), dar în bioritmul personal ciclul fizic coboară sub zero, îți poți programa sarcini de birou, facturi sau ordine în acte în locul unui efort corporal solicitant. Alege o singură intenție concretă și realistă pentru ziua respectivă.",
          "Seara, revii cu o întrebare scurtă de jurnal: ce a mers ușor astăzi și unde am forțat ritmul inutil? Dacă observi pe parcursul a trei săptămâni că deciziile grăbite au apărut exact în zilele cu somn puțin sau cu tranziții aglomerate, îți vei cunoaște mult mai bine propriile limite și ore de vârf.",
        ],
      },
      {
        heading: "Când te ajută și ce greșeli merită evitate",
        body: [
          "Utilizarea sănătoasă a energiei zilei seamănă cu verificarea prognozei meteo înainte să pleci de acasă: nu îți anulezi treburile pentru că e înnorat, ci îți iei o umbrelă și îți dozezi mai bine drumul. La fel, dacă o zi are o temă de prudență sau reflecție, îți verifici de două ori lista de priorități și eviți suprasolicitarea.",
          "Greșeala cea mai frecventă este citirea literală și forțată, în care încerci să legi fiecare mică întârziere din trafic sau fiecare neînțelegere de la serviciu de textul zilei. O altă capcană este verificarea obsesivă a mai multor surse contradictorii în aceeași dimineață, ceea ce adaugă zgomot în loc de claritate.",
        ],
      },
      {
        heading: "Tema celor șapte zile ale săptămânii și exercițiul de 7 zile",
        body: [
          "În tradiția simbolică a zilelor săptămânii, fiecare zi primește o nuanță orientativă ușor de integrat în agendă: luni susține așezarea intențiilor și ritmul emoțional calm, marți pune accent pe acțiune hotărâtă și sarcini directe, miercuri favorizează dialogul, mesajele și analiza, joi susține planificarea pe termen mediu și învățarea, vineri aduce atenție spre relații, estetică și colaborare, sâmbătă încurajează organizarea practică și închiderea restanțelor, iar duminică invită la odihnă, bilanț și refacere.",
          "Dacă vrei să testezi concret cum funcționează metoda pentru tine, fă un experiment simplu de șapte zile: notează dimineața într-un singur rând tema zilei și prioritatea ta principală, iar seara acordă o notă de la 1 la 5 nivelului real de energie și claritate. La finalul săptămânii vei vedea imediat ce tip de sarcini îți consumă cel mai mult bateria și ce ore ale zilei îți aduc cel mai bun randament.",
        ],
      },
      {
        heading: "Limitele metodei și prioritizarea contextului real",
        body: [
          "Nu încerca să potrivești fiecare întâmplare cu textul zilei și nu folosi lectura zilnică drept scuză pentru a amâna responsabilități importante. Întrebarea practică rămâne mereu aceeași: ce ajustare mică pot face astăzi ca să lucrez mai calm, mai atent și mai respectuos cu energia mea reală?",
          "Această abordare are exclusiv rol simbolic și de reflecție personală. Nu este o metodă științifică și nu oferă predicții despre evenimentele zilei; judecata ta lucidă, sănătatea, odihna și contextul concret rămân întotdeauna pe primul loc.",
        ],
      },
    ],
    relatedLinks: [
      {
        title: "Numărul zilnic în numerologie",
        description: "Vezi calculul și interpretarea cifrei numerologice pentru data de astăzi.",
        href: "/numerologie/numar-zilnic",
      },
      {
        title: "Ce este bioritmul?",
        description: "Înțelege ciclurile fizic, emoțional și intelectual înainte de interpretare.",
        href: "/ghiduri/ce-este-bioritmul",
      },
      {
        title: "Calculator bioritm personal",
        description: "Vezi ritmul tău pentru azi și perspectiva următoarelor șapte zile.",
        href: "/bioritm",
      },
      {
        title: "Compatibilitate bioritm",
        description: "Compară ritmurile a două persoane pentru a coordona mai ușor activitățile.",
        href: "/bioritm/compatibilitate",
      },
      {
        title: "Ce este anul personal în numerologie?",
        description:
          "Vezi cum se leagă tema zilnică de ciclul anual de 9 ani și de Anul Universal 2027.",
        href: "/ghiduri/ce-este-anul-personal-in-numerologie",
      },
    ],
    faqs: [
      {
        question: "Energia zilei este aceeași pentru toată lumea?",
        answer:
          "Tema planetară a zilei și numărul zilnic sunt comune pentru întreaga dată calendaristică, însă bioritmul este personal și depinde de data nașterii fiecăruia.",
      },
      {
        question: "Când ar trebui să verific energia zilei?",
        answer:
          "Dimineața este cel mai util, pentru că poți alege o intenție realistă și o ordine a priorităților. Seara o poți folosi ca reper scurt de reflecție.",
      },
      {
        question: "Energia zilei poate prezice ce mi se va întâmpla?",
        answer:
          "Nu. Este o interpretare simbolică destinată autoobservării și orientării zilnice, nu o metodă științifică sau o predicție.",
      },
      {
        question: "Cum se leagă energia zilei de Anul Personal?",
        answer:
          "Anul Personal descrie tema mare a celor douăsprezece luni, în timp ce energia zilei oferă un cadru punctual de organizare pentru sarcinile de astăzi.",
      },
    ],
    cta: {
      label: "Vezi energia zilei",
      href: "/bioritm/energia-zilei",
      text: "Primește o citire rapidă pentru ritmul zilei și folosește-o ca punct calm de orientare.",
    },
  },
  {
    slug: "ce-este-anul-personal-in-numerologie",
    title: "Ce este anul personal în numerologie și cum se calculează?",
    description:
      "Află formula exactă a Anului Personal (zi + lună + an țintă), exemple verificate pentru 2027, Anul Universal 2 și planificarea pe 9 ani.",
    updatedAt: "2026-12-07",
    category: "Numerologie",
    readMinutes: 9,
    icon: CalendarDays,
    intro:
      "Anul Personal descrie simbolic tema principală a unui an calendaristic pentru tine, indicând dacă etapa curentă favorizează inițiativa, consolidarea, schimbarea, analiza sau încheierea unor capitole. Spre deosebire de Calea Vieții, acest număr se schimbă anual și parcurge ordonat un ciclu complet de nouă ani. Ghidul de mai jos explică formula exactă, exemplele verificate pentru 2027 și modul practic de a folosi ciclul în planificarea personală.",
    sections: [
      {
        heading: "Formula Anului Personal și de ce lipsește anul nașterii",
        body: [
          "Formula Anului Personal adună cifrele din ziua nașterii, luna nașterii și anul țintă pe care vrei să îl analizezi. Suma rezultată se reduce strict până la o singură cifră cuprinsă între 1 și 9, fără a păstra numerele maestre 11, 22 sau 33. Astfel, totalul 11 devine 2, 22 devine 4, iar 33 devine 6.",
          "Anul nașterii este omis intenționat din acest calcul. El aparține Căii Vieții, care rămâne neschimbată pe tot parcursul vieții, în timp ce Anul Personal înlocuiește anul nașterii cu anul calendaristic analizat pentru a urmări succesiunea regulată a etapelor de la 1 la 9. Din același motiv, fiecare an calendaristic nou mărește Anul Personal cu exact 1 (iar după 9 ciclul revine la 1).",
        ],
      },
      {
        heading: "Anul Universal 2027 și două exemple verificate pas cu pas",
        body: [
          "Pentru a înțelege fundalul general al unui an calendaristic, numerologia calculează mai întâi Anul Universal adunând cifrele anului: pentru 2027 calculul este 2 + 0 + 2 + 7 = 11, apoi 1 + 1 = 2. Anul Universal 2027 este 2, asociat simbolic cu răbdarea, colaborarea, negocierile așezate și consolidarea treptată.",
          "Primul exemplu concret este pentru o persoană născută pe 14 iulie în 2027: ziua dă 1 + 4 = 5, luna este 7, iar anul țintă 2027 dă 2 + 0 + 2 + 7 = 11. Adunăm componentele: 5 + 7 + 11 = 23, apoi 2 + 3 = 5. Rezultatul este Anul Personal 5, o etapă simbolică a schimbării și adaptabilității.",
          "Al doilea exemplu arată cum sunt tratate sumele intermediare egale cu 11: pentru o persoană născută pe 29 decembrie în 2027, ziua dă 2 + 9 = 11, luna dă 1 + 2 = 3, iar anul 2027 dă 11. Adunăm componentele: 11 + 3 + 11 = 25, apoi 2 + 5 = 7 (Anul Personal 7). Pentru cineva născut pe 1 ianuarie, ciclul urcă vizibil de la un an la altul: Anul Personal 3 în 2026, Anul Personal 4 în 2027 și Anul Personal 5 în 2028.",
        ],
      },
      {
        heading: "Privire de ansamblu asupra etapelor 1 la 9",
        body: [
          "Anii personali formează o succesiune logică de nouă etape. Anul 1 marchează începuturile, inițiativa și deciziile autonome; Anul 2 aduce răbdare, alianțe și atenție la detalii; Anul 3 încurajează expresia, comunicarea și proiectele creative; Anul 4 cere structură, ordine financiară și muncă consecventă.",
          "La mijlocul ciclului, Anul 5 aduce schimbare, mișcare și aerisirea rutinelor; Anul 6 mută atenția spre casă, familie și responsabilități mature; Anul 7 invită la studiu, introspecție și strategie; Anul 8 pune accent pe rezultate tangibile, carieră și administrarea resurselor; iar Anul 9 încheie ciclul prin bilanț, finalizări și curățarea agendei înaintea unui nou An 1.",
        ],
      },
      {
        heading: "Cum planifici realist pe baza ciclului și greșeli de evitat",
        body: [
          "Cel mai practic mod de a folosi Anul Personal este să îți compari lista de obiective pentru 2027 cu tema etapei tale. Dacă ai An Personal 4, o strategie de economisire și proceduri clare se potrivește natural; dacă ai An Personal 9, merită să finalizezi mai întâi proiectele vechi și să închizi restanțele înainte să deschizi angajamente masive pe cinci ani. Împarte anul pe patru trimestre și notează la începutul fiecărui trimestru cel mult trei priorități concrete.",
          "Evită două greșeli frecvente: să aștepți pasiv ca un An Personal 8 să aducă venituri fără muncă sau să intri cu teamă într-un An Personal 7 ori 9 crezând că totul se va bloca. Niciun an din ciclu nu este bun sau rău în sine; fiecare etapă favorizează un tip diferit de efort util.",
        ],
      },
      {
        heading: "Cum se îmbină Anul Personal cu Anul Universal 2 în 2027",
        body: [
          "Fiecare an calendaristic are un fundal colectiv dat de Anul Universal, iar în 2027 acest fundal este 2 (răbdare, cooperare, consolidare și tact). Atunci când Anul tău Personal este un an activ de pornire, expresie, mișcare sau rezultate (1, 3, 5 sau 8), fundalul lui 2 te ajută să temperezi graba, să negociezi mai inteligent și să construiești alianțe care susțin inițiativa ta.",
          "Atunci când Anul tău Personal este un an de consolidare, grijă, reflecție sau încheiere (2, 4, 6, 7 sau 9), compatibilitatea cu ritmul calm al lui 2027 este naturală: progresele vin prin calitate, ascultare, ordine și decizii cântărite pe îndelete, fără presiunea de a grăbi artificial rezultatele.",
        ],
      },
      {
        heading: "Cum folosești rezultatul și unde se oprește metoda",
        body: [
          "Citirea cea mai bogată apare atunci când pui Anul Personal alături de Calea Vieții: Calea Vieții arată temperamentul tău stabil, iar Anul Personal arată peisajul simbolic al acestui an calendaristic. O întrebare sinceră în jurnal despre alegerile tale concrete valorează întotdeauna mai mult decât o etichetă generală.",
          "Numerologia este un sistem simbolic de reflecție personală și organizare orientativă; nu este o metodă științifică și nu oferă predicții sigure despre carieră, bani, sănătate sau relații. Deciziile financiare, profesionale și medicale trebuie bazate întotdeauna pe fapte verificabile și consultanță de specialitate.",
        ],
      },
    ],
    relatedLinks: [
      {
        title: "Anul Personal 1 în 2027",
        description:
          "Vezi ghidul detaliat pentru începutul ciclului de 9 ani și planificarea pe trimestre.",
        href: "/numerologie/an-personal/1",
      },
      {
        title: "Anul Personal 5 în 2027",
        description:
          "Citește cum gestionezi schimbarea și flexibilitatea în punctul de mijloc al ciclului.",
        href: "/numerologie/an-personal/5",
      },
      {
        title: "Calculator An Personal",
        description:
          "Calculează gratuit Anul Personal pentru 2026, 2027 și vezi ciclul tău complet de 9 ani.",
        href: "/numerologie/an-personal",
      },
      {
        title: "Ce este calea vieții?",
        description:
          "Înțelege diferența dintre indicatorul permanent al nașterii și ciclul anual.",
        href: "/ghiduri/ce-este-calea-vietii-in-numerologie",
      },
      {
        title: "Energia zilei: cum să o folosești?",
        description:
          "Combină perspectiva anului personal cu tema simbolică zilnică și bioritmul tău.",
        href: "/ghiduri/energia-zilei-cum-sa-o-folosesti",
      },
    ],
    faqs: [
      {
        question: "De ce anul nașterii nu intră în calculul Anului Personal?",
        answer:
          "Anul nașterii definește Calea Vieții, care nu se schimbă. Pentru a vedea tema unui an calendaristic concret, formula înlocuiește anul nașterii cu anul țintă analizat.",
      },
      {
        question: "Se păstrează numerele 11, 22 sau 33 la Anul Personal?",
        answer:
          "Nu. Ciclul Anului Personal folosește strict cifrele de la 1 la 9, astfel încât 11 se reduce la 2, 22 la 4 și 33 la 6.",
      },
      {
        question: "Cum se calculează Anul Universal 2027?",
        answer:
          "Se adună cifrele anului 2027: 2 + 0 + 2 + 7 = 11, apoi 1 + 1 = 2. Anul Universal pentru 2027 este 2.",
      },
      {
        question: "Anul Personal poate prezice ce mi se va întâmpla în 2027?",
        answer:
          "Nu. Este un reper simbolic pentru reflecție și organizare a obiectivelor, nu o metodă științifică și nu o predicție certă.",
      },
    ],
    cta: {
      label: "Calculează Anul Personal",
      href: "/numerologie/an-personal",
      text: "Introdu data nașterii și află cifra anului tău personal pentru 2026, 2027 sau orice alt an.",
    },
  },
];

export const guideSlugs = guides.map((guide) => guide.slug);

export function getGuideBySlug(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}
