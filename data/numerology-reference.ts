import type { FAQItem } from "@/lib/faq-schema";
import {
  getInterpretation,
  type LifePathInterpretation,
  type PersonalYearInterpretation,
} from "@/lib/interpretations";

export const LIFE_PATH_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22, 33] as const;
export type LifePathNumber = (typeof LIFE_PATH_NUMBERS)[number];

export const PERSONAL_YEAR_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const;
export type PersonalYearNumber = (typeof PERSONAL_YEAR_NUMBERS)[number];

export interface NumerologyReferenceSection {
  heading: string;
  body: string[];
}

export interface WorkedCalculationExample {
  birthDateIso: string;
  displayDate: string;
  targetYear?: number;
  steps: string;
  summary: string;
}

export interface LifePathEditorialEntry {
  seoTitle: string;
  seoDescription: string;
  intro: string;
  workedExample: WorkedCalculationExample;
  sections: [
    NumerologyReferenceSection,
    NumerologyReferenceSection,
    NumerologyReferenceSection,
    NumerologyReferenceSection,
  ];
  faqs: [FAQItem, FAQItem, FAQItem];
}

export interface PersonalYearEditorialEntry {
  seoTitle: string;
  seoDescription: string;
  intro: string;
  workedExample: WorkedCalculationExample & { targetYear: number };
  sections: [
    NumerologyReferenceSection,
    NumerologyReferenceSection,
    NumerologyReferenceSection,
    NumerologyReferenceSection,
  ];
  faqs: [FAQItem, FAQItem, FAQItem];
}

export interface LifePathReference extends LifePathEditorialEntry {
  number: LifePathNumber;
  interpretation: LifePathInterpretation;
}

export interface PersonalYearReference extends PersonalYearEditorialEntry {
  number: PersonalYearNumber;
  interpretation: PersonalYearInterpretation;
}

export function isLifePathNumber(value: number): value is LifePathNumber {
  return (LIFE_PATH_NUMBERS as readonly number[]).includes(value);
}

export function isPersonalYearNumber(value: number): value is PersonalYearNumber {
  return (PERSONAL_YEAR_NUMBERS as readonly number[]).includes(value);
}

export function parseLifePathNumber(raw: string): LifePathNumber | null {
  if (!/^\d+$/.test(raw)) {
    return null;
  }
  const parsed = Number(raw);
  return isLifePathNumber(parsed) ? parsed : null;
}

export function parsePersonalYearNumber(raw: string): PersonalYearNumber | null {
  if (!/^\d+$/.test(raw)) {
    return null;
  }
  const parsed = Number(raw);
  return isPersonalYearNumber(parsed) ? parsed : null;
}

const LIFE_PATH_EDITORIAL = {
  1: {
    seoTitle: "Calea Vieții 1 (Pionierul): Semnificație, Calcul și Ghid Practic",
    seoDescription:
      "Descoperă ce înseamnă Calea Vieții 1 în numerologie: calcul pas cu pas, carieră, relații, provocări frecvente și limitele interpretării simbolice.",
    intro:
      "Calea Vieții 1 este asociată simbolic cu inițiativa, autonomia și capacitatea de a deschide direcții noi. În numerologia pitagoreică, acest număr nu promite succes automat, ci descrie un profil care învață cel mai bine prin acțiune directă, decizii asumate și curajul de a face primul pas atunci când situația nu are încă un traseu stabilit.",
    workedExample: {
      birthDateIso: "1991-03-14",
      displayDate: "14 martie 1991",
      steps:
        "Ziua: 14 → 1 + 4 = 5. Luna: 3. Anul: 1991 → 1 + 9 + 9 + 1 = 20 → 2 + 0 = 2. Suma componentelor reduse: 5 + 3 + 2 = 10 → 1 + 0 = 1.",
      summary:
        "Reducerea separată a zilei, lunii și anului conduce la suma 10, care se reduce la Calea Vieții 1.",
    },
    sections: [
      {
        heading: "Cum se manifestă Calea Vieții 1 în practică",
        body: [
          "În viața de zi cu zi, tema lui 1 apare prin nevoia de spațiu personal și libertate de mișcare. Persoanele care se regăsesc în acest profil preferă să testeze o idee direct decât să aștepte aprobări interminabile. Când un grup ezită cine să ia cuvântul sau cine să stabilească planul de pornire, impulsul firesc al acestui arhetip este să preia coordonarea și să clarifice direcția.",
          "Latura mai dificilă a aceleiași tendințe este sentimentul că totul depinde exclusiv de efortul propriu. Dacă un proiect încetinește, poate apărea graba sau frustrarea față de ritmul celorlalți. Maturizarea acestui profil se vede în clipa în care autonomia nu mai înseamnă izolare, ci responsabilitate clară și capacitatea de a construi alături de oameni cu abilități complementare.",
        ],
      },
      {
        heading: "Muncă, proiecte și stil de decizie",
        body: [
          "La nivel profesional, Calea Vieții 1 se potrivește rolurilor în care există autonomie reală, obiective măsurabile și libertatea de a propune soluții originale. Antreprenoriatul, coordonarea de produs, consultanța independentă, arhitectura de proiect sau zonele tehnice cu decizie rapidă oferă teren fertil pentru acest temperament. Mediile rigide, cu aprobări pe multe niveluri pentru detalii minore, generează de obicei demotivare.",
          "Stilul de decizie al lui 1 este direct și orientat spre rezolvare. Riscul apare atunci când viteza înlocuiește analiza sau când feedbackul critic este interpretat ca atac personal. Un obicei simplu și eficient este regula verificării în doi pași: o decizie rapidă pentru experimente mici, dar un interval de douăzeci și patru de ore și o a doua opinie înaintea angajamentelor financiare sau contractuale importante.",
        ],
      },
      {
        heading: "Relații, comunicare și compatibilitate",
        body: [
          "În relațiile personale, acest număr aduce loialitate, sinceritate directă și dorința de a proteja oamenii apropiați. Comunicarea este clară și fără ocolișuri, ceea ce ajută la rezolvarea problemelor practice, dar uneori poate suna tăios pentru partenerii mai sensibili la ton. Ascultarea activă, fără impulsul imediat de a oferi o soluție, face conversațiile mult mai calde.",
          "În tabloul simbolic al compatibilității, Calea Vieții 1 interacționează natural cu 2, 5 și 7, unde diplomația, mobilitatea sau analiza completează spiritul de inițiativă. Cu un alt 1 sau cu 8 pot apărea negocieri ferme despre cine conduce, dar tocmai împărțirea clară a responsabilităților transformă rivalitatea în parteneriat solid.",
        ],
      },
      {
        heading: "Echilibru personal și limitele interpretării",
        body: [
          "Pentru a păstra energia pe termen lung, profilul lui 1 are nevoie de pauze programate, activitate fizică regulată și proiecte duse la capăt înainte de a deschide altele noi. Delegarea unor sarcini rutiniere și acceptarea faptului că există mai multe moduri corecte de a ajunge la același rezultat reduc considerabil stresul inutil.",
          "Este esențial de reținut că Calea Vieții 1 este un reper simbolic pentru reflecție personală, nu o etichetă fixă și nu o metodă științifică. Rezultatul din data nașterii nu determină cariera, caracterul sau viitorul tău; el funcționează cel mai bine ca punct de pornire pentru întrebări lucide despre alegerile tale zilnice.",
        ],
      },
    ],
    faqs: [
      {
        question: "Calea Vieții 1 înseamnă că trebuie să lucrez neapărat pe cont propriu?",
        answer:
          "Nu. Autonomia poate exista foarte bine și într-o organizație, atât timp cât rolul îți oferă responsabilitate clară, spațiu de inițiativă și obiective pe care le poți influența direct.",
      },
      {
        question: "Care este principala provocare asociată cu Calea Vieții 1?",
        answer:
          "Cea mai frecventă provocare simbolică este nerăbdarea combinată cu tendința de a face totul singur. Delegarea și comunicarea calmă a așteptărilor echilibrează această dinamică.",
      },
      {
        question: "Cum verific rapid dacă am Calea Vieții 1?",
        answer:
          "Reduci separat ziua, luna și anul nașterii păstrând numerele maestre 11, 22 și 33, apoi aduni cele trei valori și reduci rezultatul final până obții 1.",
      },
    ],
  },
  2: {
    seoTitle: "Calea Vieții 2 (Diplomatul): Semnificație, Calcul și Ghid Practic",
    seoDescription:
      "Află ce înseamnă Calea Vieții 2 în numerologie: calcul explicat pas cu pas, cooperare, relații, echilibru personal și limite sănătoase.",
    intro:
      "Calea Vieții 2 pune în lumină atenția la detalii, cooperarea și capacitatea de a citi dinamica dintre oameni. În simbolistica numerologică, cifra 2 vorbește despre echilibru, mediere și răbdare constructivă, arătând cum rezultatele durabile se construiesc adesea prin dialog calm și parteneriate bazate pe încredere reciprocă.",
    workedExample: {
      birthDateIso: "1989-05-15",
      displayDate: "15 mai 1989",
      steps:
        "Ziua: 15 → 1 + 5 = 6. Luna: 5. Anul: 1989 → 1 + 9 + 8 + 9 = 27 → 2 + 7 = 9. Suma componentelor reduse: 6 + 5 + 9 = 20 → 2 + 0 = 2.",
      summary:
        "Suma componentelor reduse este 20, care nu este număr maestru și se reduce la Calea Vieții 2.",
    },
    sections: [
      {
        heading: "Cum se manifestă Calea Vieții 2 în practică",
        body: [
          "În situațiile cotidiene, arhetipul lui 2 se remarcă prin tact, răbdare și abilitatea de a observa nuanțe pe care alții le trec cu vederea. Atunci când două tabere nu reușesc să cadă de acord, persoana cu această temă simbolică tinde să asculte ambele variante și să găsească punctul comun care deblochează conversația.",
          "Provocarea acestui profil apare atunci când dorința de liniște devine mai mare decât nevoia de claritate. Evitarea conflictelor cu orice preț duce la acumularea nemulțumirilor și la acceptarea unor compromisuri dezechilibrate. Lecția centrală a cifrei 2 este diplomația fermă: poți rămâne calm și respectuos în timp ce spui clar care sunt limitele tale.",
        ],
      },
      {
        heading: "Muncă, proiecte și stil de decizie",
        body: [
          "În plan profesional, Calea Vieții 2 se potrivește activităților care cer colaborare strânsă, coordonare fină și atenție la calitatea relațiilor. Domenii precum resursele umane, medierea, psihologia organizațională, consilierea clienților, managementul de cont sau analiza de detalii valorifică natural această sensibilitate practică.",
          "Când ia decizii, acest profil cântărește cu atenție consecințele asupra tuturor celor implicați. Deși prudența previne erori impulsive, analiza prelungită poate produce ezitare exact când situația cere un răspuns ferm. Stabilirea unor criterii scrise și a unui termen clar de decizie ajută la depășirea îndoielilor și protejează încrederea în propriul raționament.",
        ],
      },
      {
        heading: "Relații, comunicare și compatibilitate",
        body: [
          "Afectiv, Calea Vieții 2 caută stabilitate, respect reciproc și conversații sincere, fără jocuri de putere. Gesturile mici, consecvența și tonul cald contează mai mult decât declarațiile zgomotoase. Într-un cuplu sau într-o prietenie, acest număr oferă susținere reală, dar are nevoie să simtă că grija circulă în ambele sensuri.",
          "Simbolic, cifra 2 se completează frecvent cu 1, 4, 6 și 8, combinând tactul cu inițiativa, structura sau simțul practic. În relațiile cu profiluri mai impulsive sau mai distante, comunicarea directă a nevoilor încă din faza timpurie previne interpretările tăcute și păstrează echilibrul emoțional.",
        ],
      },
      {
        heading: "Echilibru personal și limitele interpretării",
        body: [
          "Un mediu de lucru ordonat, conversații oneste și obiceiul de a spune nu atunci când agenda este plină sunt ancore foarte utile pentru Calea Vieții 2. Timpul petrecut fără zgomot informațional ajută la separarea propriilor emoții de tensiunile preluate de la cei din jur.",
          "Ca orice interpretare numerologică, Calea Vieții 2 este un cadru simbolic de autoobservare și nu o metodă științifică sau un diagnostic de personalitate. Ea nu îți limitează abilitățile de lider și nu impune un rol pasiv; folosește ideile utile ca repere de reflecție adaptate vieții tale concrete.",
        ],
      },
    ],
    faqs: [
      {
        question: "Care este diferența dintre Calea Vieții 2 și Numărul Maestru 11?",
        answer:
          "Ambele împart simbolic sensibilitatea și atenția la relații, deoarece 11 se reduce la 2. Diferența ține de calcul: 2 apare din sume precum 20 sau 29 redus doar dacă nu oprești la 11, în timp ce 11 este păstrat separat atunci când suma componentelor ajunge direct la 11.",
      },
      {
        question: "Cum poate o persoană cu Calea Vieții 2 să evite compromisurile excesive?",
        answer:
          "Prin formularea clară a așteptărilor înainte de a accepta o sarcină sau o înțelegere și prin obiceiul de a cere un timp scurt de gândire înainte de a răspunde da.",
      },
      {
        question: "Este Calea Vieții 2 potrivită pentru roluri de conducere?",
        answer:
          "Da. Conducerea nu înseamnă doar stil autoritar; coordonarea prin consens, ascultare și alinierea echipelor reprezintă un tip de leadership foarte eficient în organizațiile moderne.",
      },
    ],
  },
  3: {
    seoTitle: "Calea Vieții 3 (Artistul): Semnificație, Calcul și Ghid Practic",
    seoDescription:
      "Ghid detaliat pentru Calea Vieții 3: cum se calculează, puncte forte în comunicare și creativitate, provocări de focus și repere practice.",
    intro:
      "Calea Vieții 3 simbolizează expresia personală, comunicarea vie și capacitatea de a transforma ideile în mesaje ușor de înțeles. În numerologie, cifra 3 aduce accent pe creativitate aplicată, dialog și optimism realist, dar cere totodată disciplină pentru ca entuziasmul să producă rezultate concrete și nu doar proiecte începute pe jumătate.",
    workedExample: {
      birthDateIso: "1992-06-12",
      displayDate: "12 iunie 1992",
      steps:
        "Ziua: 12 → 1 + 2 = 3. Luna: 6. Anul: 1992 → 1 + 9 + 9 + 2 = 21 → 2 + 1 = 3. Suma componentelor reduse: 3 + 6 + 3 = 12 → 1 + 2 = 3.",
      summary:
        "Componentele reduse 3, 6 și 3 dau suma 12, care prin adunarea cifrelor duce la Calea Vieții 3.",
    },
    sections: [
      {
        heading: "Cum se manifestă Calea Vieții 3 în practică",
        body: [
          "În viața de zi cu zi, tema lui 3 se observă prin ușurința cu care persoana explică subiecte complicate, găsește analogii potrivite și destinde atmosfera în grupuri tensionate. Scrisul, vorbitul în public, designul, predarea sau povestirea unor experiențe cotidiene vin adesea natural și oferă energie autentică.",
          "Pe de altă parte, același temperament poate oscila între perioade de entuziasm ridicat și momente de autocritică tăcută. Când apar prea multe idei simultan, atenția se fragmentează, iar proiectele aproape terminate riscă să fie abandonate pentru următoarea noutate. Structura ușoară, fără rigiditate, devine cel mai bun aliat al cifrei 3.",
        ],
      },
      {
        heading: "Muncă, proiecte și stil de decizie",
        body: [
          "Profesional, Calea Vieții 3 prosperă în domenii legate de comunicare, editorial, educație, marketing de conținut, design, relații publice, producție media sau vânzări consultative. Oricare ar fi meseria aleasă, implicarea crește vizibil atunci când există spațiu pentru idei proprii, interacțiune umană și varietate.",
          "La capitolul decizii, riscul principal este alegerea bazată pe entuziasmul de moment fără o verificare a resurselor de timp și buget. Un sistem simplu de lucru, în care limita maximă este de două proiecte majore active simultan și fiecare idee nouă intră întâi pe o listă de așteptare, transformă creativitatea în rezultate măsurabile.",
        ],
      },
      {
        heading: "Relații, comunicare și compatibilitate",
        body: [
          "În relațiile apropiate, profilul lui 3 aduce căldură, umor și curiozitate autentică față de lumea celuilalt. Discuțiile deschise, activitățile culturale și timpul petrecut cu prietenii mențin relația vie. Totuși, atunci când apar subiecte sensibile, există uneori tendința de a schimba tonul în glumă pentru a evita disconfortul emoțional.",
          "În interpretarea simbolică a compatibilității, 3 rezonează ușor cu 6 și 9 prin empatie și valori sociale, dar poate construi tandemuri foarte echilibrate și cu 4 sau 7, dacă diferențele de ritm sunt respectate. Claritatea în promisiuni și prezența consecventă în momentele serioase întăresc încrederea în cuplu.",
        ],
      },
      {
        heading: "Echilibru personal și limitele interpretării",
        body: [
          "Pentru a evita risipirea energiei, profilului 3 îi prind bine intervale zilnice de lucru profund fără notificări, un jurnal de idei și momente de liniște în care nu trebuie să întrețină conversația. Finalizarea conștientă a unui proiect mic pe săptămână consolidează încrederea în sine mai mult decât zece planuri ambițioase rămase pe hârtie.",
          "Reamintim că Calea Vieții 3 este un instrument simbolic de reflecție și nu o metodă științifică. Nu trebuie să ai o profesie artistică pentru a te regăsi în această interpretare; creativitatea se manifestă la fel de bine în inginerie, finanțe, medicină sau organizarea familiei.",
        ],
      },
    ],
    faqs: [
      {
        question: "Calea Vieții 3 înseamnă neapărat talent artistic clasic?",
        answer:
          "Nu. În numerologie, 3 acoperă orice formă de expresie și comunicare clară, de la predare, scris și design până la modul în care rezolvi creativ probleme tehnice sau organizezi o echipă.",
      },
      {
        question: "Cum gestionează profilul 3 tendința de a începe prea multe lucruri?",
        answer:
          "Stabilind o listă scurtă de priorități, termene intermediare vizibile și regula de a încheia sau arhiva un proiect existent înainte de a porni unul nou.",
      },
      {
        question: "Ce aduce în plus citirea Căii Vieții 3 alături de Anul Personal?",
        answer:
          "Calea Vieții descrie tema constantă a expresiei tale, în timp ce Anul Personal arată dacă anul curent cere mai multă vizibilitate, structură sau reflecție pentru acele idei.",
      },
    ],
  },
  4: {
    seoTitle: "Calea Vieții 4 (Constructorul): Semnificație, Calcul și Ghid Practic",
    seoDescription:
      "Tot ce trebuie să știi despre Calea Vieții 4 în numerologie: calcul pas cu pas, disciplină, carieră, relații și prevenirea suprasolicitării.",
    intro:
      "Calea Vieții 4 reprezintă construcția temeinică, metoda și consecvența pe termen lung. În numerologie, cifra 4 este legată simbolic de stabilitate, reguli clare și răbdarea de a duce lucrurile la capăt pas cu pas, chiar și atunci când progresul nu este spectaculos peste noapte.",
    workedExample: {
      birthDateIso: "1991-06-14",
      displayDate: "14 iunie 1991",
      steps:
        "Ziua: 14 → 1 + 4 = 5. Luna: 6. Anul: 1991 → 1 + 9 + 9 + 1 = 20 → 2 + 0 = 2. Suma componentelor reduse: 5 + 6 + 2 = 13 → 1 + 3 = 4.",
      summary:
        "Adunând valorile reduse ale zilei, lunii și anului obținem 13, care se reduce la Calea Vieții 4.",
    },
    sections: [
      {
        heading: "Cum se manifestă Calea Vieții 4 în practică",
        body: [
          "În activitățile obișnuite, Calea Vieții 4 se vede prin preferința pentru planuri clare, promisiuni respectate și soluții verificate. Persoanele cu această temă preferă să știe exact ce au de făcut, care sunt resursele disponibile și cum se măsoară rezultatul. Într-un context haotic, ele sunt adesea primele care pun ordine în pași și recâștigă controlul situației.",
          "Punctul sensibil al aceluiași stil este rezistența la schimbări neanunțate și tendința de a munci peste măsură din dorința ca totul să fie impecabil. Când standardele devin rigide, odihna este amânată, iar metodele noi sunt privite cu suspiciune. Flexibilitatea controlată transformă disciplina din povară în avantaj real.",
        ],
      },
      {
        heading: "Muncă, proiecte și stil de decizie",
        body: [
          "Domeniile care valorifică rigoarea și construcția pe termen lung se potrivesc natural cu profilul lui 4: inginerie, finanțe, contabilitate, operațiuni, arhitectură, management de proiect, logistică, drept sau dezvoltare software. Încrederea colegilor crește rapid atunci când văd că livrările vin la timp și fără omisiuni.",
          "Deciziile sunt luate pe baza faptelor, cifrelor și experienței trecute. Acest realism protejează împotriva promisiunilor fără acoperire, dar poate duce la pierderea unor oportunități bune dacă se cere garanție totală înainte de a începe. Împărțirea schimbărilor mari în etape pilot cu risc limitat permite adaptarea fără a renunța la prudență.",
        ],
      },
      {
        heading: "Relații, comunicare și compatibilitate",
        body: [
          "În viața personală, cifra 4 exprimă afecțiunea prin fapte concrete: sprijin practic, seriozitate, punctualitate și grijă față de siguranța familiei. Chiar dacă emoțiile nu sunt întotdeauna exprimate teatral, devotamentul pe termen lung este evident. Exprimarea verbală mai frecventă a aprecierii ajută partenerii să simtă căldura din spatele acțiunilor.",
          "În plan simbolic, Calea Vieții 4 face pereche stabilă cu 2, 6 și 8, unde grija, diplomația sau ambiția practică susțin construcția comună. În interacțiunea cu profiluri spontane precum 3 sau 5, negocierea unui echilibru între rutină și timp liber creativ evită tensiunile legate de program.",
        ],
      },
      {
        heading: "Echilibru personal și limitele interpretării",
        body: [
          "Cel mai sănătos obicei pentru acest arhetip este să trateze odihna și timpul personal cu aceeași seriozitate cu care tratează sarcinile de lucru. O plimbare fără telefon, un hobby manual fără obiectiv de performanță și delegarea responsabilităților care nu îi aparțin previn uzura acumulată.",
          "Calea Vieții 4 rămâne o interpretare simbolică de autoobservare, nu o metodă științifică și nu o regulă rigidă despre cine ești. Ea nu te obligă la o viață lipsită de spontaneitate, ci oferă un limbaj simplu pentru a observa cum echilibrezi structura cu deschiderea spre nou.",
        ],
      },
    ],
    faqs: [
      {
        question: "Calea Vieții 4 este asociată cu rigiditatea?",
        answer:
          "Doar în forma ei dezechilibrată. În varianta matură, 4 înseamnă fiabilitate, metodă și capacitatea de a construi sisteme stabile care oferă de fapt mai multă libertate pe termen lung.",
      },
      {
        question: "Cum se deosebește Calea Vieții 4 de Numărul Maestru 22?",
        answer:
          "Ambele pun accent pe construcție și disciplină, pentru că 22 se reduce la 4. Diferența simbolică ține de scară: 4 se concentrează pe fundații solide și ritm constant, iar 22 îmbină organizarea practică cu proiecte de anvergură mai mare.",
      },
      {
        question: "Ce poate îmbunătăți rapid starea de bine la profilul 4?",
        answer:
          "Includerea pauzelor reale în calendar, renunțarea la perfecționism pe sarcinile secundare și testarea periodică a unei activități noi fără presiunea rezultatului.",
      },
    ],
  },
  5: {
    seoTitle: "Calea Vieții 5 (Exploratorul): Semnificație, Calcul și Ghid Practic",
    seoDescription:
      "Descoperă semnificația Căii Vieții 5 în numerologie: calcul pas cu pas, adaptabilitate, libertate responsabilă, carieră și relații.",
    intro:
      "Calea Vieții 5 simbolizează mișcarea, curiozitatea și capacitatea de adaptare în fața schimbărilor. În numerologie, cifra 5 vorbește despre învățarea prin experiență directă, dorința de varietate și nevoia de libertate, cu condiția ca această libertate să fie susținută de discernământ și angajamente asumate conștient.",
    workedExample: {
      birthDateIso: "1987-04-12",
      displayDate: "12 aprilie 1987",
      steps:
        "Ziua: 12 → 1 + 2 = 3. Luna: 4. Anul: 1987 → 1 + 9 + 8 + 7 = 25 → 2 + 5 = 7. Suma componentelor reduse: 3 + 4 + 7 = 14 → 1 + 4 = 5.",
      summary:
        "Reducerea fiecărei componente oferă valorile 3, 4 și 7, a căror sumă 14 se reduce la Calea Vieții 5.",
    },
    sections: [
      {
        heading: "Cum se manifestă Calea Vieții 5 în practică",
        body: [
          "În viața cotidiană, profilul lui 5 se remarcă prin curiozitate rapidă, deschidere către oameni din medii diferite și ușurința de a se reorienta atunci când planurile se schimbă din mers. Călătoriile, învățarea unor abilități diverse și proiectele dinamice întrețin motivația mult mai bine decât sarcinile repetitive fără final vizibil.",
          "Provocarea principală apare atunci când nevoia de noutate devine un reflex de evitare. Dacă un proiect intră în etapa de rutină sau o relație cere răbdare, tentația este să schimbi decorul prea repede. Maturitatea acestui număr înseamnă să distingi între o schimbare necesară și o simplă neliniște de moment.",
        ],
      },
      {
        heading: "Muncă, proiecte și stil de decizie",
        body: [
          "Pe plan profesional, Calea Vieții 5 se simte bine în roluri variate, cu ritm viu și contact constant cu idei sau piețe noi: jurnalism, turism, vânzări, marketing digital, consultanță, management de produs, evenimente sau activități freelance. Posibilitatea de a lucra flexibil și de a alterna sarcinile păstrează implicarea ridicată.",
          "În luarea deciziilor, viteza și intuiția practică sunt puncte tari, dar impulsivitatea poate crea costuri financiare sau promisiuni greu de onorat. O regulă utilă este păstrarea unui fond de rezervă clar și aplicarea unei pauze de reflecție înaintea schimbărilor radicale de job, locuință sau buget.",
        ],
      },
      {
        heading: "Relații, comunicare și compatibilitate",
        body: [
          "În relații, profilul lui 5 aduce prospețime, conversații vii, simț al aventurii și dorința de a evolua împreună cu partenerul. Controlul excesiv sau programul dictat până la ultimul minut creează rapid distanță, în timp ce încrederea și libertatea reciprocă stimulează atașamentul real.",
          "Simbolic, Calea Vieții 5 se înțelege ușor cu 1, 3 și 7, unde inițiativa, comunicarea sau curiozitatea intelectuală păstrează relația dinamică. Pentru ca legăturile să dureze, este important ca nevoia de spațiu personal să fie comunicată calm și însoțită de repere clare de loialitate și prezență.",
        ],
      },
      {
        heading: "Echilibru personal și limitele interpretării",
        body: [
          "Paradoxal, profilul 5 se bucură cel mai mult de libertate atunci când are câteva ancore zilnice simple: somn regulat, un buget clar și o listă scurtă de angajamente respectate. Mișcarea fizică și varietatea controlată în timpul liber consumă sănătos nevoia de noutate, fără a destabiliza deciziile majore.",
          "Calea Vieții 5 este un model simbolic de reflecție și nu o metodă științifică. Ea nu justifică impulsivitatea și nu prezice instabilitate; o poți folosi ca oglindă practică pentru a îmbina curiozitatea cu consecvența în proiectele importante pentru tine.",
        ],
      },
    ],
    faqs: [
      {
        question: "Pot avea o relație sau o carieră stabilă cu Calea Vieții 5?",
        answer:
          "Da. Stabilitatea pentru profilul 5 nu înseamnă monotonie, ci construirea unui cadru solid în care există spațiu pentru învățare, proiecte noi și evoluție comună.",
      },
      {
        question: "De ce apare uneori neliniștea în interpretarea lui 5?",
        answer:
          "Pentru că simbolistica lui 5 este asociată cu mișcarea și stimularea intelectuală. Când rutina nu mai oferă niciun element de creștere, apare semnalul de a ajusta modul de lucru.",
      },
      {
        question: "Cum se combină Calea Vieții 5 cu un An Personal 4 sau 7?",
        answer:
          "Într-un An Personal 4 sau 7, profilul 5 poate simți ritmul mai lent, dar tocmai acele etape oferă structura sau claritatea necesară pentru viitoarele proiecte.",
      },
    ],
  },
  6: {
    seoTitle: "Calea Vieții 6 (Vindecătorul): Semnificație, Calcul și Ghid Practic",
    seoDescription:
      "Citește ghidul complet pentru Calea Vieții 6: calcul pas cu pas, grijă față de familie și comunitate, echilibru emoțional și limite sănătoase.",
    intro:
      "Calea Vieții 6 este asociată simbolic cu responsabilitatea, grija autentică față de oameni și dorința de armonie în familie și comunitate. În numerologie, cifra 6 vorbește despre sprijin practic, simț estetic și loialitate, subliniind totodată importanța limitelor sănătoase pentru a nu confunda grija cu epuizarea.",
    workedExample: {
      birthDateIso: "1994-05-14",
      displayDate: "14 mai 1994",
      steps:
        "Ziua: 14 → 1 + 4 = 5. Luna: 5. Anul: 1994 → 1 + 9 + 9 + 4 = 23 → 2 + 3 = 5. Suma componentelor reduse: 5 + 5 + 5 = 15 → 1 + 5 = 6.",
      summary:
        "Cele trei componente reduse egale cu 5 dau suma 15, care se reduce la Calea Vieții 6.",
    },
    sections: [
      {
        heading: "Cum se manifestă Calea Vieții 6 în practică",
        body: [
          "În viața de zi cu zi, tema lui 6 se observă prin atenția față de confortul celor din jur, disponibilitatea de a ajuta concret și sensibilitatea la atmosfera din casă sau de la birou. Persoanele cu acest profil sesizează repede când cineva are nevoie de sprijin și tind să creeze ordine, căldură și predictibilitate în spațiul comun.",
          "Umbra acestei calități apare atunci când responsabilitatea depășește măsura sănătoasă. Dorința de a proteja poate aluneca în control, perfecționism critic sau preluarea problemelor pe care alți adulți ar trebui să le rezolve singuri. Învățarea diferenței dintre sprijin real și salvare forțată eliberează enormă energie.",
        ],
      },
      {
        heading: "Muncă, proiecte și stil de decizie",
        body: [
          "Profesional, Calea Vieții 6 se regăsește adesea în educație, sănătate și îngrijire, consiliere, design interior, resurse umane, ospitalitate, coordonare comunitară sau servicii orientate către client. Munca capătă sens deplin atunci când impactul asupra oamenilor este vizibil și etica echipei este clară.",
          "În luarea deciziilor, acest profil cântărește atent impactul asupra familiei și colegilor. Riscul este să amâne propriile obiective profesionale sau financiare de teamă să nu supere pe cineva. Stabilirea unor acorduri clare privind timpul, remunerația și responsabilitățile protejează atât relațiile, cât și sustenabilitatea muncii.",
        ],
      },
      {
        heading: "Relații, comunicare și compatibilitate",
        body: [
          "În cuplu și familie, Calea Vieții 6 aduce devotament, stabilitate și dorința de a construi un cămin primitor. Generozitatea este reală, dar are nevoie de reciprocitate. Atunci când oboseala se acumulează fără să fie spusă cu voce tare, pot apărea reproșuri bruște despre lipsa de apreciere. Cererea directă de ajutor previne aceste acumulări.",
          "Simbolic, 6 se armonizează ușor cu 2, 3, 4 și 9, unde empatia, comunicarea sau seriozitatea susțin valorile familiale. În raport cu profiluri mai independente precum 1 sau 5, respectarea nevoii de autonomie a celuilalt face relația mult mai relaxată și echilibrată.",
        ],
      },
      {
        heading: "Echilibru personal și limitele interpretării",
        body: [
          "Echilibrul lui 6 începe cu un principiu simplu: nu poți susține pe termen lung pe ceilalți dacă propriile nevoi de somn, sănătate și timp personal rămân mereu ultimele pe listă. Practicarea unor limite blânde dar ferme și renunțarea la standardul perfecțiunii în casă readuc bucuria în gesturile zilnice.",
          "Calea Vieții 6 este un reper simbolic de reflecție personală și nu o metodă științifică. Interpretarea nu stabilește obligații fixe de familie sau carieră, ci oferă întrebări utile despre cum îmbini grija pentru alții cu respectul față de propriul ritm.",
        ],
      },
    ],
    faqs: [
      {
        question: "Cum evită cineva cu Calea Vieții 6 epuizarea în relații?",
        answer:
          "Împărțind clar responsabilitățile casnice sau profesionale, spunând deschis când are nevoie de pauză și lăsând adulții din jur să își asume propriile alegeri.",
      },
      {
        question: "Ce legătură există între Calea Vieții 6 și Numărul Maestru 33?",
        answer:
          "Cifra 33 se reduce la 6 și împarte aceeași temă a compasiunii și sprijinului, dar 33 este tratat separat atunci când apare direct în calculul datei nașterii.",
      },
      {
        question: "Este Calea Vieții 6 legată exclusiv de viața de familie?",
        answer:
          "Nu. Tema grijii și a armoniei se manifestă la fel de bine în conducerea etică a unei echipe, în educație, design, proiecte civice sau antreprenoriat orientat spre comunitate.",
      },
    ],
  },
  7: {
    seoTitle: "Calea Vieții 7 (Filozoful): Semnificație, Calcul și Ghid Practic",
    seoDescription:
      "Află ce înseamnă Calea Vieții 7 în numerologie: calcul pas cu pas, gândire analitică, nevoia de liniște, carieră și echilibru în relații.",
    intro:
      "Calea Vieții 7 este asociată simbolic cu analiza profundă, discernământul și dorința de a înțelege mecanismele din spatele lucrurilor. În numerologie, cifra 7 descrie un profil reflexiv care preferă calitatea în locul zgomotului, verifică faptele înainte de a trage concluzii și are nevoie de spațiu interior pentru a-și ordona gândurile.",
    workedExample: {
      birthDateIso: "1988-03-14",
      displayDate: "14 martie 1988",
      steps:
        "Ziua: 14 → 1 + 4 = 5. Luna: 3. Anul: 1988 → 1 + 9 + 8 + 8 = 26 → 2 + 6 = 8. Suma componentelor reduse: 5 + 3 + 8 = 16 → 1 + 6 = 7.",
      summary:
        "Valorile reduse 5, 3 și 8 se adună la 16, iar reducerea finală produce Calea Vieții 7.",
    },
    sections: [
      {
        heading: "Cum se manifestă Calea Vieții 7 în practică",
        body: [
          "În viața cotidiană, profilul lui 7 iese în evidență prin curiozitate metodică, atenție la detalii și preferința pentru conversații de substanță în locul discuțiilor superficiale. Când primește o informație nouă, această persoană tinde să pună întrebări de fond, să verifice sursele și să caute explicația completă înainte de a fi de acord.",
          "Latura delicată a acestei profunzimi este tendința de retragere excesivă sau scepticismul rigid. Atunci când obosește din cauza mediilor aglomerate, profilul 7 se poate închide brusc, lăsându-i pe cei apropiați să creadă că este indiferent. Comunicarea clară a nevoii de liniște păstrează atât spațiul personal, cât și căldura legăturilor umane.",
        ],
      },
      {
        heading: "Muncă, proiecte și stil de decizie",
        body: [
          "Profesional, Calea Vieții 7 excelează în activități care cer cercetare, specializare înaltă și gândire structurată: știința datelor, programare, audit, medicină, cercetare academică, analiză financiară, strategie, redactare tehnică sau consultanță de nișă. Lucrul individual în blocuri neîntrerupte de concentrare produce cele mai bune rezultate.",
          "În decizii, rigoarea este un mare atu, însă perfecționismul analitic poate genera paralizie prin supragândire. Dacă aștepți sută la sută certitudine înainte de a acționa, oportunitățile practice trec pe lângă tine. Stabilirea unui prag clar de informații suficiente și testarea ipotezelor în pași mici leagă analiza de rezultatul concret.",
        ],
      },
      {
        heading: "Relații, comunicare și compatibilitate",
        body: [
          "În relațiile personale, cifra 7 caută încredere autentică, respect pentru intimitate și parteneri cu care poate purta discuții inteligente și calme. Nu își deschide lumea interioară din prima zi, dar odată construită încrederea, oferă o loialitate profundă și o prezență extrem de atentă.",
          "Simbolic, Calea Vieții 7 se potrivește bine cu 1, 5 și 4, combinând profunzimea cu inițiativa, curiozitatea sau stabilitatea. Provocarea în orice relație este să traducă gândurile în cuvinte simple, fără a presupune că celălalt ghicește automat ce simte în tăcere.",
        ],
      },
      {
        heading: "Echilibru personal și limitele interpretării",
        body: [
          "Plimbările în natură, lectura fără presiune, jurnalul structurat și activitățile fizice care scot mintea din analiza continuă oferă un echilibru excelent pentru Calea Vieții 7. Păstrarea a două sau trei relații de prietenie în care există dialog sincer previne izolarea treptată.",
          "Ca toate cifrele numerologice, Calea Vieții 7 este un reper simbolic de autoobservare, nu o metodă științifică și nu o etichetă de introvertire permanentă. Folosește descrierea ca punct de reflecție despre modul în care împletești studiul cu prezența practică în lume.",
        ],
      },
    ],
    faqs: [
      {
        question: "Calea Vieții 7 înseamnă că preferi singurătatea tot timpul?",
        answer:
          "Nu. Înseamnă mai degrabă că îți încarci bateria în liniște și preferi relații profunde și autentice în locul interacțiunilor superficiale sau agitate.",
      },
      {
        question: "Cum depășește profilul 7 blocajul cauzat de analiza excesivă?",
        answer:
          "Definind de la început trei criterii esențiale pentru o decizie și un termen limită după care trece la un test practic de mică amploare.",
      },
      {
        question: "De ce apare tema studiului constant la Calea Vieții 7?",
        answer:
          "În tradiția simbolică a numerologiei, 7 este asociat cu cercetarea, introspecția și aprofundarea unui domeniu până la înțelegerea principiilor sale de bază.",
      },
    ],
  },
  8: {
    seoTitle: "Calea Vieții 8 (Liderul): Semnificație, Calcul și Ghid Practic",
    seoDescription:
      "Descoperă ce înseamnă Calea Vieții 8 în numerologie: calcul pas cu pas, organizare, resurse financiare, leadership responsabil și echilibru.",
    intro:
      "Calea Vieții 8 simbolizează organizarea la scară largă, asumarea responsabilității și gestionarea lucidă a resurselor materiale și profesionale. În numerologie, cifra 8 pune accent pe rezultate tangibile, disciplină strategică și corectitudine în exercitarea autorității, arătând că puterea reală se construiește pe termen lung.",
    workedExample: {
      birthDateIso: "1989-03-14",
      displayDate: "14 martie 1989",
      steps:
        "Ziua: 14 → 1 + 4 = 5. Luna: 3. Anul: 1989 → 1 + 9 + 8 + 9 = 27 → 2 + 7 = 9. Suma componentelor reduse: 5 + 3 + 9 = 17 → 1 + 7 = 8.",
      summary:
        "Componentele reduse 5, 3 și 9 formează totalul 17, care se reduce la Calea Vieții 8.",
    },
    sections: [
      {
        heading: "Cum se manifestă Calea Vieții 8 în practică",
        body: [
          "În practică, tema lui 8 se vede prin orientarea clară spre obiective măsurabile, reziliență în situații solicitante și interes firesc pentru felul în care funcționează banii, contractele și organizațiile. Când apare o criză operațională, profilul 8 tinde să își păstreze sângele rece, să evalueze costurile și să pună lucrurile din nou în mișcare.",
          "Provocarea acestui număr este să nu reducă întreaga valoare personală la cifra de afaceri, titlu sau control. Când presiunea performanței devine continuă, relațiile personale și odihna trec pe plan secund. Maturitatea lui 8 se recunoaște prin echilibrul dintre ambiție fermă, etică și respect sincer pentru oamenii cu care lucrează.",
        ],
      },
      {
        heading: "Muncă, proiecte și stil de decizie",
        body: [
          "Profesional, Calea Vieții 8 se potrivește rolurilor de management, finanțe, antreprenoriat, investiții, dezvoltare de afaceri, drept comercial, imobiliare sau conducere de operațiuni. Capacitatea de a vedea atât imaginea strategică, cât și cifrele concrete face din acest profil un coordonator de încredere.",
          "Stilul de decizie este pragmatic și orientat spre randament. Riscul apare atunci când dorința de control împiedică delegarea sau când tonul ferm pare distant în negocieri. Transparentizarea criteriilor, împărțirea echitabilă a meritului și ascultarea opiniilor incomode din echipă cresc considerabil calitatea hotărârilor.",
        ],
      },
      {
        heading: "Relații, comunicare și compatibilitate",
        body: [
          "În viața personală, cifra 8 oferă protecție, stabilitate materială și seriozitate în angajamente. Partenerii apreciază faptul că se pot baza pe cuvântul dat, însă pot simți uneori că agenda profesională ocupă prea mult spațiu. Prezența reală, fără verificarea mesajelor de serviciu în timpul liber, schimbă radical calitatea relației.",
          "Simbolic, Calea Vieții 8 colaborează foarte bine cu 2, 4 și 6, unde tactul, structura sau grija familială echilibrează ritmul ambițios. În pereche cu 1 sau cu un alt 8, cheia este transformarea competiției în obiective comune și reguli clare de parteneriat.",
        ],
      },
      {
        heading: "Echilibru personal și limitele interpretării",
        body: [
          "Pentru a preveni epuizarea profesională, profilul 8 beneficiază de granițe clare între programul de muncă și timpul privat, sport constant pentru descărcarea tensiunii și activități care nu au niciun scop financiar. Generozitatea practică și mentoratul echilibrează ambiția individuală.",
          "Calea Vieții 8 nu este o garanție automată de prosperitate și nu reprezintă o metodă științifică. Numerologia oferă doar un cadru simbolic de reflecție; rezultatele financiare și profesionale depind întotdeauna de educație, muncă consecventă, context economic și decizii responsabile.",
        ],
      },
    ],
    faqs: [
      {
        question: "Calea Vieții 8 garantează succesul financiar?",
        answer:
          "Nu. În simbolistica numerologică, 8 indică o temă legată de resurse, disciplină și responsabilitate, dar rezultatele concrete depind de alegeri reale, competențe și administrare atentă.",
      },
      {
        question: "Care este principala capcană asociată cu Calea Vieții 8?",
        answer:
          "Suprasolicitarea profesională și tendința de a controla fiecare detaliu. Delegarea și păstrarea timpului de refacere mențin performanța pe termen lung.",
      },
      {
        question: "Cum se citește Calea Vieții 8 împreună cu Anul Personal?",
        answer:
          "Într-un An Personal 4 sau 8, tema construcției și a rezultatelor este accentuată; într-un An Personal 7 sau 9, accentul se mută pe revizuirea strategiei și închiderea proiectelor neprofitabile.",
      },
    ],
  },
  9: {
    seoTitle: "Calea Vieții 9 (Umanitarul): Semnificație, Calcul și Ghid Practic",
    seoDescription:
      "Ghid practic pentru Calea Vieții 9: calcul pas cu pas, perspectivă largă, empatie matură, carieră cu sens și capacitatea de a încheia capitole.",
    intro:
      "Calea Vieții 9 încheie seria cifrelor de la 1 la 9 și simbolizează perspectiva largă, empatia matură și dorința de a lăsa ceva util în urmă. În numerologie, cifra 9 îmbină sensibilitatea socială cu nevoia de luciditate, încurajând contribuția concretă și capacitatea de a încheia sănătos etapele care și-au îndeplinit rolul.",
    workedExample: {
      birthDateIso: "1995-06-15",
      displayDate: "15 iunie 1995",
      steps:
        "Ziua: 15 → 1 + 5 = 6. Luna: 6. Anul: 1995 → 1 + 9 + 9 + 5 = 24 → 2 + 4 = 6. Suma componentelor reduse: 6 + 6 + 6 = 18 → 1 + 8 = 9.",
      summary:
        "Toate cele trei componente se reduc la 6, iar suma 18 se reduce la Calea Vieții 9.",
    },
    sections: [
      {
        heading: "Cum se manifestă Calea Vieții 9 în practică",
        body: [
          "În viața de zi cu zi, profilul lui 9 se remarcă prin deschidere culturală, toleranță și interes autentic față de problemele mai mari decât rutina personală. Persoanele cu această temă înțeleg ușor puncte de vedere diverse și caută activități care aduc beneficii vizibile comunității, colegilor sau familiei extinse.",
          "Dificultatea acestui profil apare când idealismul se lovește de imperfecțiunile reale ale oamenilor sau când atașamentul față de trecut întârzie despărțirea de proiecte și obiceiuri epuizate. Empatia devine sustenabilă atunci când este însoțită de realism financiar, răbdare și acceptarea faptului că nu poți repara singur toate nedreptățile.",
        ],
      },
      {
        heading: "Muncă, proiecte și stil de decizie",
        body: [
          "Profesional, Calea Vieții 9 se simte motivată în domenii cu impact social sau educațional clar: învățământ, medicină, organizații non-guvernamentale, cultură, comunicare, consiliere, arhitectură sustenabilă, resurse umane sau antreprenoriat social. Chiar și într-o companie strict comercială, acest profil caută sensul practic al produsului livrat.",
          "În decizii, riscul este să spună da prea multor cauze din generozitate, fără a verifica bugetul real de timp și energie. Stabilirea unor criterii clare privind proiectele prioritare și păstrarea unei remunerații corecte pentru munca depusă transformă idealismul într-o contribuție stabilă și respectată.",
        ],
      },
      {
        heading: "Relații, comunicare și compatibilitate",
        body: [
          "În relații, cifra 9 aduce căldură, capacitate de iertare și dorința de a construi pe baza unor valori comune. Comunicarea este deschisă și empatică, însă profilul 9 trebuie să fie atent să nu ascundă propriile nevoi de teamă să nu pară egoist. O relație echilibrată presupune atât dăruire, cât și disponibilitatea de a primi sprijin.",
          "Simbolic, Calea Vieții 9 se potrivește ușor cu 3 și 6, unde creativitatea și grija familială susțin generozitatea. În raport cu profiluri foarte pragmatice precum 4 sau 8, dialogul sincer despre pașii concreți transformă viziunea largă în proiecte comune solide.",
        ],
      },
      {
        heading: "Echilibru personal și limitele interpretării",
        body: [
          "Echilibrul lui 9 se menține prin obiceiul periodic de bilanț: ce merită continuat, ce trebuie încheiat cu respect și unde s-a risipit energia fără rezultat. Activitățile creative, timpul petrecut în natură și limitele clare față de cererile excesive ale celor din jur păstrează seninătatea interioară.",
          "Calea Vieții 9 este un cadru simbolic de reflecție personală și nu o metodă științifică. Ea nu impune sacrificiu personal și nu prezice pierderi; folosește interpretarea ca sprijin pentru a îmbina generozitatea cu grija lucidă față de propriile obiective.",
        ],
      },
    ],
    faqs: [
      {
        question: "Calea Vieții 9 înseamnă că trebuie să renunț la obiectivele mele personale?",
        answer:
          "Deloc. Generozitatea matură presupune să ai grijă mai întâi de stabilitatea și sănătatea ta, astfel încât sprijinul oferit celorlalți să fie real și durabil.",
      },
      {
        question: "De ce este asociat numărul 9 cu ideea de încheiere?",
        answer:
          "Fiind ultima cifră din ciclul 1 la 9, simbolizează bilanțul, integrarea experiențelor acumulate și maturitatea de a închide capitolele care nu mai au rost.",
      },
      {
        question: "Ce profesii se potrivesc cel mai des cu tema lui 9?",
        answer:
          "Orice domeniu în care munca are utilitate vizibilă pentru oameni, de la educație, medicină și cultură până la coordonarea de echipe sau proiecte comunitare.",
      },
    ],
  },
  11: {
    seoTitle: "Calea Vieții 11 (Număr Maestru Iluminatul): Semnificație și Calcul",
    seoDescription:
      "Află cum se calculează Numărul Maestru 11 pentru Calea Vieții, ce înseamnă baza lui 2, cum ancorezi intuiția în fapte și ce capcane să eviți.",
    intro:
      "Calea Vieții 11 este primul dintre cele trei Numere Maestre păstrate ca atare în calculul numerologic (11, 22 și 33). În simbolistica pitagoreică, 11 combină sensibilitatea și tactul cifrei 2 cu o receptivitate intensă față de idei noi, oameni și contexte subtile, cerând ancorare practică pentru a evita agitația interioară.",
    workedExample: {
      birthDateIso: "1990-12-25",
      displayDate: "25 decembrie 1990",
      steps:
        "Ziua: 25 → 2 + 5 = 7. Luna: 12 → 1 + 2 = 3. Anul: 1990 → 1 + 9 + 9 + 0 = 19 → 1 + 9 = 10 → 1 + 0 = 1. Suma componentelor reduse: 7 + 3 + 1 = 11 (Număr Maestru, păstrat neredus).",
      summary:
        "Suma componentelor reduse este exact 11, motiv pentru care calculatorul păstrează Numărul Maestru 11 în locul reducerii la 2.",
    },
    sections: [
      {
        heading: "Cum se manifestă Calea Vieții 11 în practică",
        body: [
          "În viața de zi cu zi, profilul lui 11 se distinge printr-o combinație aparte de intuiție rapidă și sensibilitate la stările celorlalți. Persoanele care se regăsesc în acest număr observă adesea conexiuni creative sau tensiuni din încăpere înainte ca ele să fie formulate explicit și pot inspira oamenii prin perspective neobișnuite dar lucide.",
          "Pentru că 11 poartă și baza cifrei 2, intensitatea trăirilor poate deveni obositoare în medii zgomotoase sau conflictuale. Când ideile rămân doar în minte fără un plan concret, apare neliniștea sau îndoiala de sine. Transformarea viziunii în pași mici, verificabili zilnic, aduce imediat calm și încredere.",
        ],
      },
      {
        heading: "Muncă, proiecte și stil de decizie",
        body: [
          "Profesional, Calea Vieții 11 se potrivește domeniilor care îmbină înțelegerea umană cu ideile originale: educație, consiliere, design, scris, strategie, mentorat, cercetare creativă sau coordonarea proiectelor cu impact cultural. Munca în care există sens și autonomie creativă susține cel mai bine energia acestui profil.",
          "În decizii, intuiția poate oferi un semnal valoros de pornire, dar merită verificată prin fapte, cifre și un calendar realist. A lucra alături de colegi pragmatici sau a folosi liste scurte de verificare previne amânarea sarcinilor administrative și duce ideile bune până la lansare.",
        ],
      },
      {
        heading: "Relații, comunicare și compatibilitate",
        body: [
          "În relațiile personale, numărul 11 caută profunzime, sinceritate emoțională și un partener care îi respectă sensibilitatea fără să o dramatizeze. Conversațiile autentice, sprijinul calm și momentele de liniște în doi contează enorm. Este util să exprime direct când are nevoie de odihnă, ca retragerea să nu fie confundată cu răceala.",
          "În compatibilitatea simbolică, 11 se armonizează foarte bine cu cifra sa de bază 2, precum și cu 4, 6 și celelalte Numere Maestre 22 și 33. Stabilitatea practică a partenerului oferă un cadru sigur în care creativitatea lui 11 se poate manifesta relaxat.",
        ],
      },
      {
        heading: "Echilibru personal și limitele interpretării",
        body: [
          "Rutinele simple de ancorare sunt esențiale pentru Calea Vieții 11: somn regulat, mișcare fizică moderată, limitarea știrilor stresante și scrisul într-un jurnal pentru a limpezi gândurile. Atunci când presiunea interioară crește, revenirea la calitățile calme ale cifrei 2 (răbdare, pas cu pas, dialog) readuce echilibrul.",
          "Un Număr Maestru nu înseamnă superioritate față de cifrele 1 la 9 și nu constituie o metodă științifică sau o predicție despre un destin special. În numerologie, 11 este doar un reper simbolic de autoobservare care invită la echilibru între sensibilitate și acțiune concretă.",
        ],
      },
    ],
    faqs: [
      {
        question: "De ce nu se reduce 11 la 2 în calculul Căii Vieții?",
        answer:
          "În metodologia numerologică aplicată pe SpiritHub, 11, 22 și 33 sunt păstrate ca Numere Maestre atunci când apar la reducerea unei componente sau la suma finală, dar pot fi citite în paralel și prin cifra lor de bază (2, 4 și 6).",
      },
      {
        question: "Calea Vieții 11 înseamnă o viață mai dificilă?",
        answer:
          "Nu neapărat mai dificilă, ci descrisă simbolic ca fiind mai sensibilă la presiune și așteptări mari. Rutinele simple și obiectivele realiste elimină ușor această tensiune.",
      },
      {
        question: "Se păstrează 11 și la calculul Anului Personal?",
        answer:
          "Nu. Ciclul Anului Personal folosește strict cifrele de la 1 la 9, astfel încât 11 se reduce întotdeauna la Anul Personal 2.",
      },
    ],
  },
  22: {
    seoTitle: "Calea Vieții 22 (Maestrul Constructor): Semnificație, Calcul și Ghid",
    seoDescription:
      "Ghid complet pentru Numărul Maestru 22 în Calea Vieții: calcul verificat, combinația dintre viziune și structură, muncă, relații și echilibru.",
    intro:
      "Calea Vieții 22 este cunoscută simbolic drept Maestrul Constructor, deoarece reunește amplitudinea ideilor asociate cu 11 și rigoarea practică a cifrei 4. În numerologie, 22 vorbește despre transformarea planurilor mari în structuri funcționale, pas cu pas, prin disciplină, colaborare și răbdare pe termen lung.",
    workedExample: {
      birthDateIso: "1983-11-17",
      displayDate: "17 noiembrie 1983",
      steps:
        "Ziua: 17 → 1 + 7 = 8. Luna: 11 (păstrată ca Număr Maestru). Anul: 1983 → 1 + 9 + 8 + 3 = 21 → 2 + 1 = 3. Suma componentelor reduse: 8 + 11 + 3 = 22 (Număr Maestru, păstrat neredus).",
      summary:
        "Luna 11 rămâne neredusă, iar suma 8 + 11 + 3 ajunge exact la Numărul Maestru 22.",
    },
    sections: [
      {
        heading: "Cum se manifestă Calea Vieții 22 în practică",
        body: [
          "În practică, tema lui 22 se vede prin capacitatea de a gândi sisteme întregi, nu doar sarcini izolate. Persoanele care rezonează cu acest profil sesizează rapid cum se leagă oamenii, bugetele, etapele și rezultatele finale, având răbdarea să construiască lucruri solide care rezistă în timp.",
          "Provocarea centrală a lui 22 este autocritica severă și greutatea propriilor standarde. Când viziunea pare prea mare față de resursele prezentului, poate apărea blocajul sau nevoia excesivă de control asupra fiecărui detaliu. Împărțirea oricărui obiectiv amplu în etape trimestriale concrete transformă presiunea în progres real.",
        ],
      },
      {
        heading: "Muncă, proiecte și stil de decizie",
        body: [
          "Profesional, Calea Vieții 22 se potrivește mediilor unde viziunea trebuie susținută de execuție impecabilă: arhitectură, inginerie complexă, antreprenoriat, conducere executivă, planificare urbană, sisteme informatice, finanțe structurate sau coordonarea programelor educaționale și sociale de anvergură.",
          "Stilul de decizie îmbină intuiția strategică cu verificarea riguroasă a fezabilității. Pentru a evita epuizarea, profilul 22 câștigă enorm atunci când construiește echipe de încredere și deleagă execuția, păstrând pentru sine direcția, standardele de calitate și deciziile de arhitectură.",
        ],
      },
      {
        heading: "Relații, comunicare și compatibilitate",
        body: [
          "În relațiile personale, 22 oferă stabilitate, seriozitate și o loialitate care se vede în grija concretă față de viitorul familiei. Uneori, concentrarea intensă asupra proiectelor poate lăsa impresia de distanță emoțională, motiv pentru care timpul de calitate neîntrerupt și ascultarea fără agendă sunt esențiale.",
          "Simbolic, Calea Vieții 22 se potrivește foarte bine cu cifra sa de bază 4, dar și cu 2, 6, 8 și celelalte Numere Maestre 11 și 33. Un partener cald și comunicativ ajută profilul 22 să se relaxeze și să se bucure de prezent, nu doar de următorul obiectiv.",
        ],
      },
      {
        heading: "Echilibru personal și limitele interpretării",
        body: [
          "Deoarece 22 amplifică energia de muncă a lui 4, prevenirea epuizării merită tratată ca o prioritate strategică: vacanțe respectate, somn suficient și hobby-uri fără indicatori de performanță. Sărbătorirea etapelor intermediare, nu doar a rezultatului final, menține motivația sănătoasă.",
          "Reamintim că Calea Vieții 22 este o interpretare simbolică de reflecție personală și nu o metodă științifică. Nu trebuie să construiești proiecte uriașe pentru a trăi împlinit; temeinicia, corectitudinea și grija față de propria familie sau comunitate sunt forme la fel de valoroase de construcție.",
        ],
      },
    ],
    faqs: [
      {
        question: "De ce apar mai rar date de naștere cu Calea Vieții 22?",
        answer:
          "Pentru că reducerea separată a zilei, lunii și anului ajunge la suma 22 mult mai rar decât la sumele care se reduc la cifrele 1 până la 9, mai ales atunci când componentele sunt mici.",
      },
      {
        question: "Ce legătură are Calea Vieții 22 cu cifra 4?",
        answer:
          "Adunând cifrele lui 22 (2 + 2) rezultă 4. De aceea, în etapele mai liniștite sau când simți oboseală, profilul 22 funcționează excelent prin ritmul simplu, ordonat și stabil al lui 4.",
      },
      {
        question: "Cum evită cineva cu Calea Vieții 22 blocajul perfecționismului?",
        answer:
          "Împărțind proiectele mari în livrabile mici cu termene realiste și acceptând că o primă versiune funcțională valorează mai mult decât un plan perfect rămas neterminat.",
      },
    ],
  },
  33: {
    seoTitle: "Calea Vieții 33 (Ghidul Spiritual): Semnificație, Calcul și Ghid",
    seoDescription:
      "Descoperă ce înseamnă Numărul Maestru 33 în Calea Vieții: calcul explicat pas cu pas, compasiune lucidă, relații, profesie și limite sănătoase.",
    intro:
      "Calea Vieții 33 este cel mai rar dintre Numerele Maestre și îmbină simbolic expresivitatea cifrei 3 cu responsabilitatea și grija cifrei 6. În numerologie, 33 nu înseamnă perfecțiune sau sacrificiu permanent, ci maturitatea de a oferi sprijin calm, educație și empatie păstrând în același timp limite personale foarte clare.",
    workedExample: {
      birthDateIso: "1993-09-20",
      displayDate: "20 septembrie 1993",
      steps:
        "Ziua: 20 → 2 + 0 = 2. Luna: 9. Anul: 1993 → 1 + 9 + 9 + 3 = 22 (păstrat ca Număr Maestru). Suma componentelor reduse: 2 + 9 + 22 = 33 (Număr Maestru, păstrat neredus).",
      summary:
        "Anul 1993 se reduce la Numărul Maestru 22, iar suma 2 + 9 + 22 ajunge exact la Calea Vieții 33.",
    },
    sections: [
      {
        heading: "Cum se manifestă Calea Vieții 33 în practică",
        body: [
          "În viața cotidiană, profilul lui 33 se remarcă prin prezență calmă, ascultare răbdătoare și capacitatea de a încuraja oamenii fără a judeca sau a impune soluții cu forța. Atunci când în jur există tensiune, vocea echilibrată a acestui arhetip ajută grupul să își recapete luciditatea și să revină la dialog constructiv.",
          "Cea mai mare provocare simbolică a lui 33 este confuzia dintre compasiune și auto-sacrificiu. Dacă preiei responsabilitățile emoționale ale tuturor celor apropiați, oboseala și resentimentul apar inevitabil. Compasiunea matură înseamnă să sprijini oamenii să își folosească propriile resurse, nu să le trăiești viața în locul lor.",
        ],
      },
      {
        heading: "Muncă, proiecte și stil de decizie",
        body: [
          "Profesional, Calea Vieții 33 se regăsește adesea în predare, mentorat, sănătate, psihologie, asistență socială, comunicare etică, management de echipe orientat spre oameni sau inițiative culturale și comunitare. Îmbinarea clarității din cifra 3 cu grija practică din cifra 6 ajută la explicarea lucrurilor complicate într-un mod accesibil și cald.",
          "În luarea deciziilor, profilul 33 este atent la impactul uman al fiecărei alegeri. Pentru a nu amâna hotărâri necesare din dorința de a nu dezamăgi pe nimeni, ajută definirea unor reguli corecte și transparente, aplicate consecvent atât față de ceilalți, cât și față de sine.",
        ],
      },
      {
        heading: "Relații, comunicare și compatibilitate",
        body: [
          "În familie și cuplu, numărul 33 aduce tandrețe, loialitate și dorința sinceră de armonie. Oamenii se simt ușor ascultați și înțeleși în preajma lui, însă parteneriatul sănătos cere reciprocitate reală: și cel care oferă sprijin are nevoie de momente în care să fie ascultat, îngrijit și degrevat de responsabilități.",
          "Simbolic, Calea Vieții 33 rezonează foarte bine cu cifra sa de bază 6, precum și cu 2, 3, 9 și celelalte Numere Maestre 11 și 22. Relațiile cele mai liniștite sunt cele în care limitele emoționale sunt discutate deschis, fără vinovăție.",
        ],
      },
      {
        heading: "Echilibru personal și limitele interpretării",
        body: [
          "Îngrijirea propriului corp, odihna reală, activitățile creative făcute strict pentru bucurie și refuzul politicos atunci când agenda este plină reprezintă fundația echilibrului pentru Calea Vieții 33. Când ritmul devine intens, revenirea la bucuriile simple ale cifrei 6 (acasă, familie, ordine calmă) reface energia.",
          "Calea Vieții 33 este un reper simbolic de reflecție personală și nu o metodă științifică sau o obligație de a salva lumea. Numerologia oferă doar un limbaj orientativ; valoarea fiecărei vieți stă în alegerile concrete, echilibrate și umane de zi cu zi.",
        ],
      },
    ],
    faqs: [
      {
        question: "De ce este Calea Vieții 33 atât de rară în calcule?",
        answer:
          "Pentru ca suma componentelor reduse ale zilei, lunii și anului să ajungă exact la 33, este necesar ca cel puțin una dintre componente să fie un Număr Maestru (11 sau 22), situație care apare mult mai rar în calendar.",
      },
      {
        question: "Cum se citește baza cifrei 6 în interiorul lui 33?",
        answer:
          "Suma 3 + 3 dă 6, cifra familiei și responsabilității. Astfel, profilul 33 își găsește echilibrul practic prin grijă așezată, armonie acasă și limite sănătoase.",
      },
      {
        question: "Numărul Maestru 33 implică o misiune religioasă sau ezoterică?",
        answer:
          "Nu. În lectura modernă și echilibrată, 33 simbolizează pur și simplu empatie lucidă, educație, comunicare constructivă și sprijin practic în comunitate.",
      },
    ],
  },
} satisfies Record<LifePathNumber, LifePathEditorialEntry>;

const PERSONAL_YEAR_EDITORIAL = {
  1: {
    seoTitle: "Anul Personal 1 în 2027: Începuturi, Planificare și Ghid Complet",
    seoDescription:
      "Ce aduce Anul Personal 1 în ciclul de 9 ani: calcul verificat pentru 2027, priorități pe trimestre, relații, capcane frecvente și tranziție.",
    intro:
      "Anul Personal 1 deschide un nou ciclu numerologic de nouă ani și aduce în prim-plan inițiativa, autonomia și curajul de a stabili o direcție proaspătă. În 2027, pe fundalul Anului Universal 2, impulsul de pornire al lui 1 funcționează cel mai bine când este combinat cu pași calculați, parteneriate atent alese și răbdare față de ritmul real al proiectelor.",
    workedExample: {
      birthDateIso: "1991-04-13",
      displayDate: "13 aprilie (în 2027)",
      targetYear: 2027,
      steps:
        "Ziua: 1 + 3 = 4. Luna: 4. Anul țintă 2027: 2 + 0 + 2 + 7 = 11. Suma: 4 + 4 + 11 = 19 → 1 + 9 = 10 → 1 + 0 = 1.",
      summary:
        "Pentru o persoană născută pe 13 aprilie, anul calendaristic 2027 corespunde Anului Personal 1.",
    },
    sections: [
      {
        heading: "Ce aduce Anul Personal 1 în ciclul de 9 ani",
        body: [
          "În arhitectura ciclului de nouă ani, Anul Personal 1 este momentul în care pui fundația direcției pentru aproape un deceniu. Nu este obligatoriu să schimbi radical totul din prima lună, dar devine evident unde ai nevoie de o decizie proprie și unde nu mai are sens să repeți obiceiuri vechi doar din inerție.",
          "Anul 1 răsplătește acțiunea inițiată de tine: lansarea unui proiect personal, schimbarea unei strategii profesionale, asumarea unui rol nou sau adoptarea unei rutine de sănătate. Deoarece 2027 este An Universal 2, noutățile prind rădăcini mai repede atunci când colaborezi deschis cu oamenii potriviți, în loc să forțezi totul pe cont propriu.",
        ],
      },
      {
        heading: "Priorități practice pentru 2027 și planificare pe trimestre",
        body: [
          "În primul trimestru, concentrează-te pe clarificare: alege cel mult două obiective majore și elimină angajamentele minore care îți fragmentează agenda. Al doilea trimestru este potrivit pentru primele teste practice, lansări în variantă simplă și colectarea de feedback real din piață sau din echipă.",
          "În al treilea trimestru ajustezi direcția pe baza rezultatelor observate, fără să renunți la primul obstacol. Ultimul trimestru al lui 2027 merită dedicat stabilizării obiceiurilor care au funcționat și pregătirii colaborărilor pe termen lung, astfel încât intrarea în anul următor să te găsească organizat.",
        ],
      },
      {
        heading: "Relații, ritm de lucru și capcane frecvente",
        body: [
          "În relațiile apropiate, Anul Personal 1 aduce o nevoie mai mare de autonomie și sinceritate directă. Dacă ai rămas mult timp pe plan secund, acum poți simți impulsul să spui clar ce vrei. Comunicate calm, aceste limite întăresc relațiile mature; exprimate cu nerăbdare, pot crea tensiuni inutile.",
          "Capcana clasică a acestui an este pornirea prea multor inițiative simultan, urmată de dezamăgire dacă rezultatele mari nu apar imediat. Încăpățânarea și refuzul de a asculta sfaturi utile încetinesc progresul. Amintește-ți că Anul Personal este un cadru simbolic de organizare și reflecție, nu o metodă științifică și nu o predicție certă.",
        ],
      },
      {
        heading: "Tranziția din anul anterior și pregătirea anului următor",
        body: [
          "Anul Personal 1 vine imediat după Anul Personal 9, etapa de încheieri și bilanț. Dacă în anul precedent ai reușit să închizi restanțe și să renunți la angajamente epuizate, acum simți o ușurare clară și mai mult spațiu pentru idei noi; dacă au mai rămas lucruri neterminate, închide-le în primele luni ca să nu îți tragă energia înapoi.",
          "Spre finalul anului, pregătește trecerea către Anul Personal 2, care va pune accent pe răbdare, detalii și parteneriate. Semințele puse curajos în Anul 1 vor avea nevoie în anul următor de îngrijire constantă, nu de o nouă schimbare bruscă de macaz.",
        ],
      },
    ],
    faqs: [
      {
        question: "Trebuie să încep proiecte complet noi în Anul Personal 1?",
        answer:
          "Nu este obligatoriu să schimbi totul de la zero. Începutul poate însemna și o abordare nouă în cariera actuală, un stil mai autonom de lucru sau obiective redefinite clar.",
      },
      {
        question: "Când se simte cel mai puternic schimbarea spre Anul Personal 1?",
        answer:
          "Multe persoane observă schimbarea treptat între ianuarie și primăvară, pe măsură ce temele de bilanț ale anului 9 se închid și prioritățile noi prind contur.",
      },
      {
        question: "Cum interacționează Anul Personal 1 cu Anul Universal 2 din 2027?",
        answer:
          "Anul Personal 1 aduce impulsul de pornire, iar Anul Universal 2 adaugă nevoia de tact, negociere și răbdare. Împreună susțin începuturile construite inteligent alături de aliați.",
      },
    ],
  },
  2: {
    seoTitle: "Anul Personal 2 în 2027: Răbdare, Alianțe și Ghid Complet",
    seoDescription:
      "Află ce înseamnă Anul Personal 2 în 2027: calcul pas cu pas, dublarea temei lui 2 în Anul Universal 2, relații, ritm de lucru și planificare.",
    intro:
      "Anul Personal 2 este etapa de așezare, cooperare și atenție fină la detalii după ritmul activ al Anului Personal 1. În 2027, această temă se întâlnește cu Anul Universal 2, ceea ce accentuează diplomația, parteneriatele pe termen lung și progresul construit cu răbdare, fără grabă forțată.",
    workedExample: {
      birthDateIso: "1988-05-13",
      displayDate: "13 mai (în 2027)",
      targetYear: 2027,
      steps:
        "Ziua: 1 + 3 = 4. Luna: 5. Anul țintă 2027: 2 + 0 + 2 + 7 = 11. Suma: 4 + 5 + 11 = 20 → 2 + 0 = 2.",
      summary:
        "Pentru data de naștere 13 mai, suma componentelor în 2027 este 20, care se reduce strict la Anul Personal 2.",
    },
    sections: [
      {
        heading: "Ce aduce Anul Personal 2 în ciclul de 9 ani",
        body: [
          "După deciziile de start din Anul 1, Anul Personal 2 mută reflectorul pe consolidare, ascultare și colaborare. Este o etapă în care rezultatele cresc în ritm mai așezat, prin relații de încredere, negocieri calme și ajustarea detaliilor pe care graba anului anterior le-a lăsat nefinisate.",
          "Deoarece 2027 este tot un An Universal 2, simbolistica răbdării și a lucrului în echipă se simte dublu. Încercarea de a grăbi artificial un contract, o promovare sau o decizie personală generează de obicei fricțiune, în timp ce consecvența discretă deschide uși durabile.",
        ],
      },
      {
        heading: "Priorități practice pentru 2027 și planificare pe trimestre",
        body: [
          "Primul trimestru este ideal pentru a revizui parteneriatele actuale, contractele și modul în care împarți responsabilitățile la serviciu și acasă. În al doilea trimestru, investește în rafinarea proceselor și în dialoguri deschise cu colegii, clienții sau mentorii care pot susține planurile tale.",
          "Al treilea trimestru aduce ocazia de a media diferențe vechi și de a regla așteptările fără a renunța la limitele proprii. În ultimul trimestru, adună rezultatele colaborărilor din timpul anului și pregătește ideile pe care vrei să le faci vizibile în etapa mai expresivă ce urmează.",
        ],
      },
      {
        heading: "Relații, ritm de lucru și capcane frecvente",
        body: [
          "Relațiile ocupă locul central în Anul Personal 2: cuplul, partenerii de afaceri, prietenii apropiați și echipa de lucru cer mai multă prezență și ascultare reală. O conversație sinceră purtată la timp valorează mai mult decât luni de presupuneri tăcute.",
          "Capcana principală este amânarea deciziilor din teama de conflict sau acceptarea unor condiții dezavantajoase doar pentru a păstra armonia aparentă. De asemenea, sensibilitatea crescută la critică poate încetini munca dacă nu separi feedbackul profesional de valoarea personală. Păstrează perspectiva realistă: numerologia este un instrument simbolic de reflecție, nu o metodă științifică.",
        ],
      },
      {
        heading: "Tranziția din anul anterior și pregătirea anului următor",
        body: [
          "Venind din Anul Personal 1, schimbarea de viteză poate părea la început frustrantă, ca și cum lucrurile ar stagna. În realitate, Anul 2 este etapa în care semințele plantate anul trecut își dezvoltă rădăcinile; lipsa spectacolului imediat nu înseamnă lipsă de progres.",
          "Pe măsură ce te apropii de finalul lui 2027, vei pregăti intrarea în Anul Personal 3, dedicat comunicării, creativității și vizibilității. Parteneriatele solide și încrederea câștigată în Anul 2 devin exact scena pe care ideile tale vor putea fi împărtășite în anul următor.",
        ],
      },
    ],
    faqs: [
      {
        question: "De ce nu există An Personal 11 în loc de An Personal 2?",
        answer:
          "Ciclul Anului Personal folosește strict cifrele de la 1 la 9 pentru a urmări secvența completă a celor nouă etape anuale. De aceea, suma 11 sau 29 se reduce întotdeauna la 2.",
      },
      {
        question: "Este Anul Personal 2 un an lent sau neproductiv?",
        answer:
          "Nu este neproductiv, ci diferit ca ritm. Progresul vine prin alianțe, calitate, negocieri bune și consolidarea proiectelor începute anterior, nu prin grabă.",
      },
      {
        question: "Cum gestionez indecizia în Anul Personal 2?",
        answer:
          "Stabilește criterii simple în scris, cere o a doua opinie de la cineva de încredere și fixează un termen clar pentru răspuns, fără a amâna la nesfârșit.",
      },
    ],
  },
  3: {
    seoTitle: "Anul Personal 3 în 2027: Creativitate, Dialog și Ghid Complet",
    seoDescription:
      "Descoperă ce aduce Anul Personal 3 în 2027: calcul verificat, planificare pe trimestre, vizibilitate profesională, relații și focus practic.",
    intro:
      "Anul Personal 3 aduce mai multă deschidere, comunicare și energie creativă în ciclul de nouă ani. După răbdarea și munca discretă din Anul 2, această etapă te invită să îți exprimi ideile mai vizibil, să lărgești cercul social și să redescoperi bucuria proiectelor făcute cu entuziasm, păstrând totuși disciplina finalizării.",
    workedExample: {
      birthDateIso: "1992-06-13",
      displayDate: "13 iunie (în 2027)",
      targetYear: 2027,
      steps:
        "Ziua: 1 + 3 = 4. Luna: 6. Anul țintă 2027: 2 + 0 + 2 + 7 = 11. Suma: 4 + 6 + 11 = 21 → 2 + 1 = 3.",
      summary:
        "Pentru data de naștere 13 iunie, calculul pentru anul 2027 ajunge la 21, care se reduce la Anul Personal 3.",
    },
    sections: [
      {
        heading: "Ce aduce Anul Personal 3 în ciclul de 9 ani",
        body: [
          "În ciclul de nouă ani, Anul Personal 3 este etapa în care proiectele pornite în Anul 1 și consolidate în Anul 2 încep să capete voce și vizibilitate. Este un interval favorabil pentru scris, prezentări, cursuri de comunicare, portofolii creative, colaborări sociale și reluarea hobby-urilor neglijate.",
          "Pe fundalul Anului Universal 2 din 2027, creativitatea ta are cele mai bune șanse când lucrezi în dialog cu publicul, clienții sau colegii. Ideile exprimate simplu și constant atrag atenția potrivită fără a avea nevoie de artificii exagerate.",
        ],
      },
      {
        heading: "Priorități practice pentru 2027 și planificare pe trimestre",
        body: [
          "În primul trimestru, notează ideile adunate în ultimii doi ani și alege un singur proiect creativ sau de comunicare pe care să îl lansezi concret. Al doilea trimestru se potrivește perfect evenimentelor, colaborărilor noi, publicării constante și actualizării modului în care îți prezinți munca.",
          "În al treilea trimestru, evaluează unde s-a dus timpul și taie activitățile sociale care te obosesc fără să aducă satisfacție reală. Ultimul trimestru merită folosit pentru a finisa proiectele deschise și a pune ordine în buget și program înaintea etapei mai structurate a anului următor.",
        ],
      },
      {
        heading: "Relații, ritm de lucru și capcane frecvente",
        body: [
          "Viața socială devine mai animată în Anul Personal 3, cu prilejuri frecvente de a cunoaște oameni noi și de a aduce mai mult umor și ușurință în cuplu sau familie. Conversațiile sincere și activitățile culturale comune întăresc legăturile existente.",
          "Capcanele acestui an sunt împrăștierea atenției în prea multe direcții, cheltuielile impulsive pe divertisment și tendința de a evita subiectele serioase prin glumă. Păstrează un buget simplu și termene clare pentru proiecte. Reține că Anul Personal este un reper simbolic de planificare personală și nu o metodă științifică.",
        ],
      },
      {
        heading: "Tranziția din anul anterior și pregătirea anului următor",
        body: [
          "Față de ritmul interior și precaut al Anului Personal 2, intrarea în Anul 3 se simte ca o gură de aer proaspăt: conversațiile curg mai ușor, iar inițiativele primesc mai repede reacții. Păstrează însă tactul și parteneriatele construite în anul trecut, pentru că ele îți dau stabilitate.",
          "Spre finalul lui 2027, începe să pregătești terenul pentru Anul Personal 4, care va cere metodă, structură și muncă temeinică. Dacă închei Anul 3 cu două sau trei rezultate concrete și o agendă curată, tranziția spre rigoarea anului 4 va fi naturală și productivă.",
        ],
      },
    ],
    faqs: [
      {
        question: "Cum valorific Anul Personal 3 dacă am o meserie tehnică sau administrativă?",
        answer:
          "Expresia nu ține doar de artă. Poți documenta mai clar procesele, poți susține prezentări interne, poți preda colegilor sau poți investi într-un hobby creativ în timpul liber.",
      },
      {
        question: "Care este cel mai bun mod de a evita risipirea energiei în Anul Personal 3?",
        answer:
          "Păstrează un jurnal pentru toate ideile noi, dar limitează execuția simultană la un proiect profesional și un proiect personal până le duci la bun sfârșit.",
      },
      {
        question: "Este Anul Personal 3 potrivit pentru extinderea cercului profesional?",
        answer:
          "Da. Simbolic, 3 susține dialogul, prezența la conferințe, ateliere și conversațiile constructive care pot genera colaborări utile în anii următori.",
      },
    ],
  },
  4: {
    seoTitle: "Anul Personal 4 în 2027: Construcție, Ordine și Ghid Complet",
    seoDescription:
      "Ghid complet pentru Anul Personal 4 în 2027: calcul verificat, organizare financiară, rutine durabile, relații și prevenirea oboselii.",
    intro:
      "Anul Personal 4 este etapa de construcție temeinică, disciplină și ordine practică din ciclul de nouă ani. După entuziasmul și varietatea Anului 3, acest an îți cere să transformi ideile bune în sisteme reale, finanțe clare și obiceiuri zilnice pe care te poți baza pe termen lung.",
    workedExample: {
      birthDateIso: "1995-01-01",
      displayDate: "1 ianuarie (în 2027)",
      targetYear: 2027,
      steps:
        "Ziua: 1. Luna: 1. Anul țintă 2027: 2 + 0 + 2 + 7 = 11. Suma: 1 + 1 + 11 = 13 → 1 + 3 = 4.",
      summary:
        "Pentru data de naștere 1 ianuarie, totalul pentru 2027 este 13, care se reduce la Anul Personal 4.",
    },
    sections: [
      {
        heading: "Ce aduce Anul Personal 4 în ciclul de 9 ani",
        body: [
          "În dinamica celor nouă ani, Anul Personal 4 reprezintă șantierul serios al ciclului. Accentul cade pe calitate, responsabilitate, reguli clare și închiderea restanțelor administrative, fiscale sau domestice pe care le-ai tot amânat. Munca poate părea mai densă, dar fiecare oră investită inteligent aduce stabilitate reală.",
          "Îmbinat cu Anul Universal 2 din 2027, Anul 4 favorizează construcția metodică alături de oameni de încredere. Proiectele grăbite sau scurtăturile riscă să ceară refacere mai târziu, în timp ce pașii verificați construiesc reputație și liniște financiară.",
        ],
      },
      {
        heading: "Priorități practice pentru 2027 și planificare pe trimestre",
        body: [
          "În primul trimestru, fă un audit onest al bugetului, abonamentelor, actelor, programului de somn și volumului de lucru. Al doilea trimestru este cel mai potrivit pentru a construi proceduri simple, a economisi consecvent și a avansa într-un proiect profesional care cere răbdare.",
          "În al treilea trimestru, verifică starea sănătății, reparațiile din locuință și sustenabilitatea ritmului tău de lucru, ajustând acolo unde simți suprasolicitare. În ultimul trimestru, documentează progresul obținut și lasă-ți spațiu liber în calendar pentru flexibilitatea anului următor.",
        ],
      },
      {
        heading: "Relații, ritm de lucru și capcane frecvente",
        body: [
          "În relațiile personale, Anul Personal 4 prețuiește seriozitatea, promisiunile respectate și discuțiile clare despre buget, locuință și planuri comune. Chiar dacă agenda profesională este plină, rezervarea timpului pentru familie fără întreruperi previne distanțarea treptată.",
          "Principalele capcane sunt suprasolicitarea, rigiditatea în fața micilor schimbări și frustrarea când rezultatele vin treptat. Disciplina sănătoasă include pauze reale și mișcare fizică, nu doar ore suplimentare. Nu uita că Anul Personal este un ghid simbolic de organizare și autoobservare, nu o metodă științifică.",
        ],
      },
      {
        heading: "Tranziția din anul anterior și pregătirea anului următor",
        body: [
          "Trecerea din Anul Personal 3 în Anul 4 se simte adesea ca o revenire bruscă la realitate: distracțiile și improvizația fac loc listelor clare și responsabilităților concrete. Primește această schimbare ca pe o șansă de a da formă durabilă ideilor valoroase din anul precedent.",
          "La finalul lui 2027 te vei îndrepta spre Anul Personal 5, etapa schimbării și a mobilității. Cu cât fundația construită în Anul 4 este mai solidă (finanțe ordonate, sănătate îngrijită, competențe clare), cu atât te vei bucura mai liber și mai sigur de oportunitățile dinamice ale anului 5.",
        ],
      },
    ],
    faqs: [
      {
        question: "Este Anul Personal 4 un an dificil sau lipsit de satisfacții?",
        answer:
          "Nu este lipsit de satisfacții, ci orientat spre rezultate câștigate prin consecvență. Satisfacția lui 4 vine din ordine, siguranță financiară și proiecte construite temeinic.",
      },
      {
        question: "Ce ar trebui să prioritizez financiar în Anul Personal 4?",
        answer:
          "Un buget lunar clar, constituirea sau consolidarea fondului de rezervă, reducerea datoriilor scumpe și evitarea investițiilor speculative neînțelese complet.",
      },
      {
        question: "Cum evit epuizarea într-un An Personal 4?",
        answer:
          "Planificând odihna, sportul și concediile în calendar la fel de ferm ca ședințele de lucru și renunțând la perfecționism pe sarcinile fără impact real.",
      },
    ],
  },
  5: {
    seoTitle: "Anul Personal 5 în 2027: Schimbare, Mobilitate și Ghid Complet",
    seoDescription:
      "Vezi ce aduce Anul Personal 5 în 2027: calcul verificat pas cu pas, adaptabilitate, planificare pe trimestre, relații și echilibru.",
    intro:
      "Situat exact la mijlocul ciclului de nouă ani, Anul Personal 5 aduce mișcare, aer proaspăt și nevoia de a revizui rutinele care au devenit prea strâmte. În 2027, această energie dinamică se împletește cu Anul Universal 2, încurajând schimbările făcute cu tact, comunicare deschisă și discernământ practic.",
    workedExample: {
      birthDateIso: "1990-07-14",
      displayDate: "14 iulie (în 2027)",
      targetYear: 2027,
      steps:
        "Ziua: 1 + 4 = 5. Luna: 7. Anul țintă 2027: 2 + 0 + 2 + 7 = 11. Suma: 5 + 7 + 11 = 23 → 2 + 3 = 5.",
      summary:
        "Pentru data de naștere 14 iulie, calculul pentru 2027 dă suma 23, care se reduce la Anul Personal 5.",
    },
    sections: [
      {
        heading: "Ce aduce Anul Personal 5 în ciclul de 9 ani",
        body: [
          "Anul Personal 5 marchează punctul de cotitură al ciclului de nouă ani. După disciplina și munca structurată din Anul 4, acum simți dorința de a testa metode noi, de a schimba decorul, de a călători mai mult sau de a moderniza felul în care lucrezi și comunici.",
          "Schimbările acestui an pot veni fie din inițiativa ta, fie din ajustări ale mediului profesional sau personal. Flexibilitatea este principalul atu: când privești modificările de plan cu curiozitate și calm, descoperi oportunități pe care un program rigid le-ar fi blocat.",
        ],
      },
      {
        heading: "Priorități practice pentru 2027 și planificare pe trimestre",
        body: [
          "În primul trimestru, identifică una sau două rutine învechite care îți consumă inutil energia și înlocuiește-le treptat cu variante mai simple. Al doilea trimestru este excelent pentru cursuri noi, deplasări, experimente profesionale controlate și extinderea contactelor.",
          "În al treilea trimestru, ritmul poate deveni intens, așa că verifică atent bugetul și păstrează ancorele de sănătate construite anterior. Ultimul trimestru ajută la selectarea schimbărilor care merită păstrate definitiv și la așezarea treptată a vieții de zi cu zi.",
        ],
      },
      {
        heading: "Relații, ritm de lucru și capcane frecvente",
        body: [
          "În relații, Anul Personal 5 cere sinceritate și aer proaspăt: activități noi în doi, conversații deschise despre nevoia de spațiu personal și renunțarea la tiparele plictisitoare. Dacă există nemulțumiri vechi, ele ies mai ușor la suprafață pentru a fi renegociate matur.",
          "Capcanele lui 5 sunt deciziile radicale luate din impuls, risipa financiară pe noutăți de moment și abandonarea obiceiurilor bune construite în Anul 4. Aplică regula celor patruzeci și opt de ore înaintea hotărârilor majore. Reamintim că Anul Personal este un sistem simbolic de reflecție și nu o metodă științifică.",
        ],
      },
      {
        heading: "Tranziția din anul anterior și pregătirea anului următor",
        body: [
          "Venind din Anul Personal 4, libertatea de mișcare din Anul 5 se simte eliberatoare. Nu arunca însă la coș sistemele utile construite anul trecut; păstrează disciplina de bază în finanțe și odihnă ca plasă de siguranță pentru experimentele tale.",
          "Către finalul lui 2027, ritmul va începe să se așeze spre Anul Personal 6, care aduce în prim-plan casa, familia și angajamentele mature. Experiențele adunate în Anul 5 te ajută să alegi mult mai lucid responsabilitățile pe care vrei să ți le asumi în etapa următoare.",
        ],
      },
    ],
    faqs: [
      {
        question: "Anul Personal 5 înseamnă neapărat schimbarea jobului sau a locuinței?",
        answer:
          "Nu obligatoriu. Schimbarea poate însemna un nou mod de lucru, dobândirea unor competențe digitale, călătorii, reorganizarea programului sau abordarea diferită a relațiilor.",
      },
      {
        question: "Cum păstrez echilibrul într-un An Personal 5 agitat?",
        answer:
          "Păstrând trei ancore fixe indiferent de program: ore stabile de somn, o evidență simplă a cheltuielilor și timp săptămânal pentru reflecție fără ecrane.",
      },
      {
        question: "Este bine să iau decizii majore în Anul Personal 5?",
        answer:
          "Da, dacă sunt verificate atent și susținute de cifre și discuții calme, nu luate din plictiseală sau din dorința de a fugi de o sarcină inconfortabilă.",
      },
    ],
  },
  6: {
    seoTitle: "Anul Personal 6 în 2027: Familie, Armonie și Ghid Complet",
    seoDescription:
      "Descoperă ce aduce Anul Personal 6 în 2027: calcul verificat, echilibru între casă și muncă, responsabilități mature și limite sănătoase.",
    intro:
      "Anul Personal 6 aduce liniștire după mișcarea Anului 5 și mută atenția asupra casei, familiei, relațiilor apropiate și responsabilităților de comunitate. În 2027, pe fundalul Anului Universal 2, această etapă simbolică susține vindecarea legăturilor, confortul locuinței și acordurile echitabile între oamenii care contează pentru tine.",
    workedExample: {
      birthDateIso: "1986-08-14",
      displayDate: "14 august (în 2027)",
      targetYear: 2027,
      steps:
        "Ziua: 1 + 4 = 5. Luna: 8. Anul țintă 2027: 2 + 0 + 2 + 7 = 11. Suma: 5 + 8 + 11 = 24 → 2 + 4 = 6.",
      summary:
        "Pentru data de naștere 14 august, suma componentelor în 2027 este 24, care se reduce la Anul Personal 6.",
    },
    sections: [
      {
        heading: "Ce aduce Anul Personal 6 în ciclul de 9 ani",
        body: [
          "În secvența celor nouă ani, Anul Personal 6 este dedicat grijii reale și stabilizării vieții private. Subiectele legate de locuință, renovări, familie, sănătatea celor apropiați, parteneriate de lungă durată și responsabilități morale revin firesc pe primul plan.",
          "Este o etapă în care calitatea relațiilor devine mai importantă decât agitația profesională. Pentru că 2027 este An Universal 2, diplomația și ascultarea reciprocă te ajută să repari neînțelegeri mai vechi și să construiești un climat domestic mult mai calm.",
        ],
      },
      {
        heading: "Priorități practice pentru 2027 și planificare pe trimestre",
        body: [
          "În primul trimestru, stabilește ce îmbunătățiri concrete vrei să aduci locuinței, programului familial și bugetului comun. Al doilea trimestru se potrivește discuțiilor calme despre împărțirea sarcinilor, vizitelor la familie și proiectelor care îmbunătățesc calitatea vieții de zi cu zi.",
          "Al treilea trimestru este un moment bun pentru a evalua dacă oferi prea mult în raport cu energia pe care o primești înapoi și pentru a ajusta limitele cu blândețe. Ultimul trimestru pregătește treptat retragerea constructivă și nevoia de studiu care vor apărea în anul următor.",
        ],
      },
      {
        heading: "Relații, ritm de lucru și capcane frecvente",
        body: [
          "În cuplu și familie, Anul Personal 6 scoate la lumină atât afecțiunea profundă, cât și eventualele dezechilibre de responsabilitate. Relațiile sănătoase se consolidează prin angajamente clare, în timp ce legăturile unilaterale cer discuții oneste pentru a redeveni echitabile.",
          "Capcana principală a lui 6 este rolul de salvator: preluarea problemelor altor adulți, perfecționismul critic față de cei dragi și neglijarea propriei odihne. Păstrează timp săptămânal strict pentru tine, fără vinovăție. Reține că Anul Personal este un instrument simbolic de reflecție și nu o metodă științifică.",
        ],
      },
      {
        heading: "Tranziția din anul anterior și pregătirea anului următor",
        body: [
          "După dinamica alertă și schimbările din Anul Personal 5, trecerea în Anul 6 aduce dorința firească de a așeza lucrurile și de a petrece mai mult timp acasă. Experiențele adunate anul trecut îți arată acum mult mai clar ce oameni și ce obiceiuri merită păstrate aproape.",
          "Spre finalul lui 2027, începi pregătirea pentru Anul Personal 7, o etapă orientată spre introspecție, studiu și clarificare personală. Când casa și relațiile sunt în ordine în Anul 6, liniștea anului 7 devine profund regeneratoare.",
        ],
      },
    ],
    faqs: [
      {
        question: "Anul Personal 6 vorbește doar despre căsătorie sau familie?",
        answer:
          "Nu exclusiv. Tema grijii și responsabilității se aplică și în carieră (roluri de mentorat, servicii orientate spre oameni, echipe unite) și în modul în care ai grijă de propria sănătate.",
      },
      {
        question: "Cum păstrez limite sănătoase în Anul Personal 6?",
        answer:
          "Întrebându-te înainte de a interveni dacă persoana ți-a cerut explicit ajutorul și dacă ai realmente timpul și energia necesare fără să îți sacrifici odihna.",
      },
      {
        question: "Este un an bun pentru proiecte legate de locuință?",
        answer:
          "În simbolistica numerologică, 6 este asociat frecvent cu îmbunătățirea confortului casei, reorganizarea spațiului sau decizii imobiliare atent bugetate.",
      },
    ],
  },
  7: {
    seoTitle: "Anul Personal 7 în 2027: Reflecție, Studiu și Ghid Complet",
    seoDescription:
      "Află ce aduce Anul Personal 7 în 2027: calcul verificat, învățare aprofundată, planificare pe trimestre, relații calme și claritate interioară.",
    intro:
      "Anul Personal 7 reprezintă pauza strategică de analiză, studiu și limpezire din ciclul de nouă ani. După implicarea intensă în proiecte și responsabilități familiale din anii precedenți, această etapă te invită să încetinești zgomotul exterior, să aprofundezi o competență valoroasă și să îți reevaluezi direcția pe termen lung.",
    workedExample: {
      birthDateIso: "1988-12-29",
      displayDate: "29 decembrie (în 2027)",
      targetYear: 2027,
      steps:
        "Ziua: 2 + 9 = 11. Luna: 1 + 2 = 3. Anul țintă 2027: 2 + 0 + 2 + 7 = 11. Suma: 11 + 3 + 11 = 25 → 2 + 5 = 7.",
      summary:
        "Pentru data de naștere 29 decembrie, calculul în 2027 adună 11, 3 și 11 obținând 25, care se reduce la Anul Personal 7.",
    },
    sections: [
      {
        heading: "Ce aduce Anul Personal 7 în ciclul de 9 ani",
        body: [
          "În ciclul de nouă ani, Anul Personal 7 este etapa calității în locul cantității. Accentul nu stă pe extindere rapidă sau alergătură socială, ci pe cercetare, specializare profesională, audit al propriilor obiceiuri și timp real de reflecție. Răspunsurile pe care le cauți apar mai clar atunci când reduci zgomotul și analizezi faptele la rece.",
          "Alături de Anul Universal 2 din 2027, acest an favorizează conversațiile profunde unu la unu, mentoratul calm și munca individuală temeinică. Este momentul excelent pentru cursuri avansate, certificări, scrierea unui material de fond sau rafinarea strategiei înaintea unui an mai solicitant.",
        ],
      },
      {
        heading: "Priorități practice pentru 2027 și planificare pe trimestre",
        body: [
          "În primul trimestru, eliberează agenda de activitățile fără sens real și alege un subiect profesional sau personal pe care vrei să îl studiezi temeinic. Al doilea trimestru susține analiza detaliată a carierei, a finanțelor și a sănătății, cu verificări preventive și corectarea micilor pierderi de timp.",
          "În al treilea trimestru, alternează studiul cu perioade de odihnă reală în natură, pentru a evita suprasolicitarea mentală. Ultimul trimestru al lui 2027 merită dedicat formulării unui plan concret de acțiune, astfel încât concluziile din Anul 7 să se transforme rapid în rezultate în Anul 8.",
        ],
      },
      {
        heading: "Relații, ritm de lucru și capcane frecvente",
        body: [
          "În relațiile personale, nevoia de liniște și spațiu interior este mai accentuată. Dacă explici calm partenerului și prietenilor că ai nevoie de ore de lectură sau odihnă, apropiații îți vor respecta ritmul; dacă dispari fără explicații, se poate crea impresia de distanță rece.",
          "Capcanele lui 7 sunt izolarea excesivă, scepticismul care blochează încrederea și analiza nesfârșită fără decizie practică. Notează concluziile într-un jurnal și discută-le periodic cu un om de încredere. Amintește-ți că Anul Personal este un reper simbolic de autoobservare, nu o metodă științifică.",
        ],
      },
      {
        heading: "Tranziția din anul anterior și pregătirea anului următor",
        body: [
          "Venind din Anul Personal 6, unde grija pentru casă și cei apropiați a ocupat mult spațiu, intrarea în Anul 7 aduce dorința firească de a te întoarce spre propriile gânduri, lecturi și standarde profesionale. Această reechilibrare este sănătoasă și necesară.",
          "Spre finalul lui 2027 vei simți deja pregătirea pentru Anul Personal 8, etapa rezultatelor vizibile, negocierilor și responsabilității practice. Claritatea și expertiza câștigate în liniștea Anului 7 devin exact avantajul care îți va susține autoritatea și deciziile în anul 8.",
        ],
      },
    ],
    faqs: [
      {
        question: "Înseamnă Anul Personal 7 că trebuie să opresc proiectele profesionale?",
        answer:
          "Nu. Înseamnă că randamentul maxim vine din rafinarea calității, specializare, analiză strategică și eliminarea risipei, nu din extindere grăbită.",
      },
      {
        question: "Cum evit izolarea într-un An Personal 7?",
        answer:
          "Păstrând întâlniri regulate, scurte și de calitate cu oamenii apropiați și explicând deschis când ai nevoie de timp de odihnă și concentrare.",
      },
      {
        question: "De ce este Anul Personal 7 considerat pregătitor pentru Anul 8?",
        answer:
          "Pentru că deciziile financiare și profesionale majore ale Anului 8 dau cele mai bune rezultate atunci când se bazează pe analiza lucidă și competențele consolidate în Anul 7.",
      },
    ],
  },
  8: {
    seoTitle: "Anul Personal 8 în 2027: Rezultate, Resurse și Ghid Complet",
    seoDescription:
      "Ghid complet pentru Anul Personal 8 în 2027: calcul verificat, carieră, finanțe, planificare pe trimestre, responsabilitate și echilibru.",
    intro:
      "Anul Personal 8 este etapa culegerii rezultatelor, a deciziilor profesionale ferme și a administrării mature a resurselor în ciclul de nouă ani. În 2027, pe fundalul Anului Universal 2, ambiția practică a lui 8 dă cel mai bun randament atunci când este susținută de negocieri corecte, alianțe solide și răbdare strategică.",
    workedExample: {
      birthDateIso: "1993-07-17",
      displayDate: "17 iulie (în 2027)",
      targetYear: 2027,
      steps:
        "Ziua: 1 + 7 = 8. Luna: 7. Anul țintă 2027: 2 + 0 + 2 + 7 = 11. Suma: 8 + 7 + 11 = 26 → 2 + 6 = 8.",
      summary:
        "Pentru data de naștere 17 iulie, suma componentelor în 2027 este 26, care se reduce la Anul Personal 8.",
    },
    sections: [
      {
        heading: "Ce aduce Anul Personal 8 în ciclul de 9 ani",
        body: [
          "În structura ciclului de nouă ani, Anul Personal 8 aduce evaluarea concretă a muncii depuse din Anul 1 până în Anul 7. Este o etapă simbolică orientată spre vizibilitate profesională, salarii sau venituri renegociate corect, contracte importante, investiții atent verificate și asumarea rolurilor de coordonare.",
          "Anul 8 reflectă fidel calitatea pregătirii anterioare: acolo unde ai construit disciplinat, apar recunoașterea și stabilitatea; acolo unde au existat neglijențe financiare sau promisiuni neclare, anul cere ordine fermă și corectarea imediată a strategiei.",
        ],
      },
      {
        heading: "Priorități practice pentru 2027 și planificare pe trimestre",
        body: [
          "În primul trimestru, definește obiective financiare și profesionale măsurabile, verifică situația fiscală și pregătește argumentele pentru negocieri sau promovări. Al doilea trimestru este potrivit pentru decizii comerciale importante, lansări cu impact financiar clar și consolidarea autorității în echipă.",
          "În al treilea trimestru, monitorizează marjele reale, timpul investit și echilibrul dintre muncă și sănătate, delegând sarcinile care nu îți folosesc expertiza. Ultimul trimestru al lui 2027 merită dedicat securizării câștigurilor, închiderii contractelor neprofitabile și pregătirii unui bilanț onest.",
        ],
      },
      {
        heading: "Relații, ritm de lucru și capcane frecvente",
        body: [
          "Ritmului intens al Anului Personal 8 îi poate scăpa din vedere latura afectivă dacă munca ocupă toate serile și weekendurile. În cuplu și familie, transparența financiară și timpul liber protejat cu strictețe păstrează armonia și previn discuțiile tensionate despre priorități.",
          "Capcanele acestui an sunt excesul de control, măsurarea valorii personale doar prin bani sau statut și acceptarea unor riscuri financiare prea mari din dorința unui câștig rapid. Păstrează etica impecabilă în toate acordurile. Reamintim că Anul Personal este un cadru simbolic de planificare și reflecție, nu o metodă științifică și nu o garanție de profit.",
        ],
      },
      {
        heading: "Tranziția din anul anterior și pregătirea anului următor",
        body: [
          "Față de ritmul reflexiv și liniștit al Anului Personal 7, intrarea în Anul 8 aduce un impuls clar spre acțiune, decizii ferme și asumarea responsabilității. Folosește concluziile și competențele dobândite anul trecut pentru a acționa cu calm și precizie, nu din grabă.",
          "Către finalul lui 2027 vei începe trecerea spre Anul Personal 9, etapa bilanțului final și a eliberării. Rezultatele stabilizate în Anul 8 îți vor oferi confortul material și liniștea necesare pentru a încheia cu generozitate capitolele care își termină firesc ciclul în anul următor.",
        ],
      },
    ],
    faqs: [
      {
        question: "Anul Personal 8 aduce automat promovări sau câștiguri mari?",
        answer:
          "Nu automat. Simbolic, 8 pune reflectorul pe carieră, resurse și responsabilitate, dar rezultatele concrete depind de munca acumulată, negocieri corecte și decizii pragmatice.",
      },
      {
        question: "Ce greșeală financiară merită evitată în Anul Personal 8?",
        answer:
          "Supraindatorarea, acordurile verbale fără contract scris și investițiile făcute sub presiunea grabei sau a orgoliului.",
      },
      {
        question: "Cum echilibrez ambiția cu viața personală în Anul Personal 8?",
        answer:
          "Stabilind ore clare de încheiere a programului, delegând eficient și păstrând cel puțin o zi pe săptămână dedicată familiei și refacerii fizice.",
      },
    ],
  },
  9: {
    seoTitle: "Anul Personal 9 în 2027: Încheieri, Bilanț și Ghid Complet",
    seoDescription:
      "Descoperă ce aduce Anul Personal 9 în 2027: calcul verificat, finalizarea proiectelor vechi, bilanțul ciclului de 9 ani și pregătirea noului început.",
    intro:
      "Anul Personal 9 încheie ciclul numerologic de nouă ani și aduce accent pe finalizare, bilanț lucid și eliberarea spațiului de angajamentele care și-au îndeplinit rolul. În 2027, pe fundalul Anului Universal 2, această etapă susține încheierile făcute cu tact, recunoștință și maturitate emoțională, pregătind terenul curat pentru un nou început.",
    workedExample: {
      birthDateIso: "1989-09-16",
      displayDate: "16 septembrie (în 2027)",
      targetYear: 2027,
      steps:
        "Ziua: 1 + 6 = 7. Luna: 9. Anul țintă 2027: 2 + 0 + 2 + 7 = 11. Suma: 7 + 9 + 11 = 27 → 2 + 7 = 9.",
      summary:
        "Pentru data de naștere 16 septembrie, suma componentelor în 2027 este 27, care se reduce la Anul Personal 9.",
    },
    sections: [
      {
        heading: "Ce aduce Anul Personal 9 în ciclul de 9 ani",
        body: [
          "Ultima treaptă a ciclului de nouă ani este dedicată închiderii capitolelor deschise, evaluării cinstite a ultimilor opt ani și simplificării vieții de zi cu zi. Proiectele, colaborările sau obiceiurile care nu mai corespund valorilor tale actuale cer o încheiere curată, nu prelungiri obositoare din simplă obișnuință.",
          "Anul 9 aduce adesea și o perspectivă mai largă, orientată spre contribuție, mentorat și generozitate practică. În contextul Anului Universal 2 din 2027, despărțirile profesionale sau personale gestionate cu diplomație păstrează respectul reciproc și eliberează energie prețioasă.",
        ],
      },
      {
        heading: "Priorități practice pentru 2027 și planificare pe trimestre",
        body: [
          "În primul trimestru, fă inventarul tuturor proiectelor neterminate, obiectelor nefolosite și obligațiilor care îți consumă timp fără sens. Al doilea trimestru este potrivit pentru a duce la bun sfârșit restanțele importante, a închide conturi sau colaborări inactive și a ordona arhiva personală.",
          "În al treilea trimestru, lasă loc pentru odihnă, bilanț scris și clarificarea lecțiilor învățate în ultimul deceniu. Ultimul trimestru al lui 2027 este momentul perfect pentru a schița discret direcțiile noului ciclu, fără să forțezi încă lansări masive înainte de vreme.",
        ],
      },
      {
        heading: "Relații, ritm de lucru și capcane frecvente",
        body: [
          "În relații, Anul Personal 9 încurajează iertarea lucidă, conversațiile care vindecă tensiuni vechi și onestitatea față de ce mai funcționează cu adevărat. Legăturile autentice devin mai profunde, iar cele bazate doar pe inerție se clarifică sau se încheie firesc.",
          "Capcanele acestui an sunt agățarea nostalgică de trecut, teama că o încheiere înseamnă eșec și lansarea grăbită a unor proiecte uriașe pe termen lung fără a închide mai întâi datoriile și restanțele vechi. Amintește-ți că Anul Personal este un sistem simbolic de reflecție și planificare, nu o metodă științifică.",
        ],
      },
      {
        heading: "Tranziția din anul anterior și pregătirea anului următor",
        body: [
          "Venind din dinamica orientată spre rezultate a Anului Personal 8, intrarea în Anul 9 te invită să transformi succesul sau lecțiile anului anterior în înțelepciune aplicată și simplificare. Ce a funcționat rămâne ca fundație, iar ce a consumat inutil energie poate fi lăsat în urmă.",
          "Pe măsură ce 2027 se apropie de final, vei pregăti intrarea în Anul Personal 1, începutul unui ciclu complet nou de nouă ani. Cu cât închizi mai curat și mai calm restanțele din Anul 9, cu atât vei porni în Anul 1 cu mai multă claritate, libertate și elan autentic.",
        ],
      },
    ],
    faqs: [
      {
        question: "Trebuie să evit complet orice lucru nou în Anul Personal 9?",
        answer:
          "Nu trebuie să pui viața pe pauză, dar este mai eficient să tratezi noutățile ca experimente ușoare și să prioritizezi finalizarea proiectelor vechi înaintea angajamentelor pe mulți ani.",
      },
      {
        question: "Este Anul Personal 9 un an trist sau negativ?",
        answer:
          "Nu. Încheierile sănătoase aduc ușurare, ordine și maturitate. Când eliberezi ce nu mai are rost, recâștigi timpul și energia pentru etapa nouă care urmează.",
      },
      {
        question: "Cum mă pregătesc concret pentru Anul Personal 1 care urmează după 9?",
        answer:
          "Întocmește în ultimele luni o listă scurtă cu lecțiile ultimilor nouă ani, închide restanțele administrative și alege două direcții clare pe care vrei să le pornești anul viitor.",
      },
    ],
  },
} satisfies Record<PersonalYearNumber, PersonalYearEditorialEntry>;

export function getLifePathReference(num: LifePathNumber): LifePathReference {
  const interpretation = getInterpretation<LifePathInterpretation>("life-path", num);
  if (!interpretation) {
    throw new Error(`Missing life-path interpretation for number ${num}`);
  }
  return {
    number: num,
    interpretation,
    ...LIFE_PATH_EDITORIAL[num],
  };
}

export function getPersonalYearReference(num: PersonalYearNumber): PersonalYearReference {
  const interpretation = getInterpretation<PersonalYearInterpretation>("personal-year", num);
  if (!interpretation) {
    throw new Error(`Missing personal-year interpretation for number ${num}`);
  }
  return {
    number: num,
    interpretation,
    ...PERSONAL_YEAR_EDITORIAL[num],
  };
}

export function getAdjacentLifePathNumbers(num: LifePathNumber): {
  previous: LifePathNumber | null;
  next: LifePathNumber | null;
} {
  const index = LIFE_PATH_NUMBERS.indexOf(num);
  return {
    previous: index > 0 ? LIFE_PATH_NUMBERS[index - 1] : null,
    next: index >= 0 && index < LIFE_PATH_NUMBERS.length - 1 ? LIFE_PATH_NUMBERS[index + 1] : null,
  };
}

export function getAdjacentPersonalYearNumbers(num: PersonalYearNumber): {
  previous: PersonalYearNumber | null;
  next: PersonalYearNumber | null;
} {
  const index = PERSONAL_YEAR_NUMBERS.indexOf(num);
  return {
    previous: index > 0 ? PERSONAL_YEAR_NUMBERS[index - 1] : null,
    next:
      index >= 0 && index < PERSONAL_YEAR_NUMBERS.length - 1
        ? PERSONAL_YEAR_NUMBERS[index + 1]
        : null,
  };
}
