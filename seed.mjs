/**
 * Seed script — importe chercheurs et actualités dans Strapi
 * Usage: node seed.mjs <email> <password>
 */

const STRAPI = 'http://localhost:1337';
const [,, email, password] = process.argv;

if (!email || !password) {
  console.error('Usage: node seed.mjs <email> <password>');
  process.exit(1);
}

async function post(path, body, token) {
  const res = await fetch(`${STRAPI}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(body),
  });
  return res.json();
}

async function getAll(path, token) {
  const res = await fetch(`${STRAPI}${path}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

// Crée via l'API Content Manager (admin)
async function createEntry(uid, data, token) {
  const res = await fetch(`${STRAPI}/content-manager/collection-types/${uid}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  return res.json();
}

async function publishEntry(uid, id, token) {
  const res = await fetch(`${STRAPI}/content-manager/collection-types/${uid}/${id}/actions/publish`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
  });
  return res.json();
}

// ── Login ──────────────────────────────────────────────────────────────────────
const auth = await post('/admin/login', { email, password });
if (!auth.data?.token) {
  console.error('Erreur de connexion:', JSON.stringify(auth));
  process.exit(1);
}
const token = auth.data.token;
console.log('✓ Connecté à Strapi');

// ── Vérifier si déjà seedé ────────────────────────────────────────────────────
const existing = await getAll('/content-manager/collection-types/api::researcher.researcher?pageSize=1', token);
if ((existing.results?.length ?? 0) > 0 || existing.pagination?.total > 0) {
  console.log(`ℹ  Base déjà seedée. Abandon.`);
  process.exit(0);
}

// ── Chercheurs ────────────────────────────────────────────────────────────────
const RESEARCHERS = [
  {first_name:"Sandrine",last_name:"LEVEQUE",institution:"Université de Lille / Sciences Po Lille",defi:1,sous_defi:"",email:"sandrine.leveque@sciencespo-lille.eu",statut:""},
  {first_name:"Elise",last_name:"UNTERMAIER",institution:"Université Lyon 3",defi:1,sous_defi:"",email:"elise.untermaier-kerleo@univ-lyon3.fr",statut:""},
  {first_name:"Tristan",last_name:"HAUTE",institution:"Université de Lille (CERAPS)",defi:1,sous_defi:"",email:"tristan.haute@orange.fr",statut:""},
  {first_name:"Sami",last_name:"MAKKI",institution:"Sciences Po Lille",defi:1,sous_defi:"",email:"sami.makki@sciencespo-lille.eu",statut:""},
  {first_name:"Céline",last_name:"BRACONNIER",institution:"CY Cergy / Sciences Po Saint-Germain",defi:1,sous_defi:"",email:"celine.braconnier@sciencespo-saintgermain.fr",statut:""},
  {first_name:"Jean-Philippe",last_name:"DEROSIER",institution:"Université de Lille",defi:1,sous_defi:"",email:"jean-philippe.derosier@univ-lille.fr",statut:""},
  {first_name:"Julien",last_name:"BOYADJAN",institution:"Sciences Po Lille",defi:1,sous_defi:"",email:"julien.boyadjian@sciencespo-lille.eu",statut:""},
  {first_name:"Jean-Gabriel",last_name:"CONTAMIN",institution:"Université de Lille (CERAPS)",defi:1,sous_defi:"",email:"jean.gabriel-contamin@univ-lille.eu",statut:""},
  {first_name:"Remi",last_name:"LEFEBVRE",institution:"Université de Lille (CERAPS)",defi:1,sous_defi:"",email:"remi-lefebvre@univ-lille.eu",statut:""},
  {first_name:"Laurence",last_name:"MOREL",institution:"Université de Lille (CERAPS)",defi:1,sous_defi:"",email:"laurence.morel@univ-lille.eu",statut:""},
  {first_name:"Stéphanie",last_name:"ABRIAL",institution:"Sciences Po Grenoble / UGA",defi:2,sous_defi:"2.1",email:"stephanie.abrial@iepg.fr",statut:""},
  {first_name:"Frédéric",last_name:"GONTHIER",institution:"Sciences Po Grenoble / UGA",defi:2,sous_defi:"2.1",email:"frederic.gonthier@iepg.fr",statut:""},
  {first_name:"Somayeh",last_name:"ROSTAMPOUR",institution:"Université de Lille",defi:2,sous_defi:"2.2",email:"rostampour.soma@gmail.com",statut:"post doc"},
  {first_name:"Lucie",last_name:"REY",institution:"Université de Brest",defi:2,sous_defi:"2.2",email:"lucie.rey@univ-brest.fr",statut:""},
  {first_name:"Marion",last_name:"CARREL",institution:"Université de Lille",defi:2,sous_defi:"2.2",email:"marion.carrel@univ-lille.fr",statut:""},
  {first_name:"Sophie",last_name:"DJIGO",institution:"Université de Lille",defi:2,sous_defi:"2.2",email:"sophie.djigo@univ-lille.fr",statut:""},
  {first_name:"Gaia",last_name:"DE LUCA",institution:"Université de Lille",defi:2,sous_defi:"2.3",email:"gaia.DE-LUCA@univ-amu.fr",statut:"post doc"},
  {first_name:"Alienor",last_name:"STERLIN",institution:"Université de Lille",defi:2,sous_defi:"2.3",email:"alienor.sterlin.edu@univ-lille.fr",statut:"doctorant"},
  {first_name:"Guillaume",last_name:"ROUSSET",institution:"Université Lyon 3",defi:2,sous_defi:"2.5",email:"guillaume.rousset@univ-lyon3.fr",statut:""},
  {first_name:"Mabrouka",last_name:"EL HACHANI",institution:"Université Lyon 3",defi:2,sous_defi:"2.5",email:"mabrouka.el-hachani@univ-lyon3.fr",statut:""},
  {first_name:"Vincent",last_name:"LEFRERE",institution:"IMT Business School",defi:3,sous_defi:"3.1",email:"vincent.lefrere@imt-bs.eu",statut:""},
  {first_name:"Ahmad",last_name:"Haidar",institution:"IMT Business School",defi:3,sous_defi:"3.1, 3.2",email:"ahmad.haidar@imt-bs.eu",statut:""},
  {first_name:"Christine",last_name:"BALAGUE",institution:"IMT Business School",defi:3,sous_defi:"3.1, 3.2, 3.3",email:"christine.balague@imt-bs.eu",statut:""},
  {first_name:"Emmanuel",last_name:"Marty",institution:"Université Grenoble Alpes",defi:3,sous_defi:"3.1, 3.2, 3.3",email:"emmanuel.marty@univ-grenoble-alpes.fr",statut:""},
  {first_name:"Gersende",last_name:"BLANCHARD",institution:"Université de Lille",defi:3,sous_defi:"3.2, 3.3",email:"gersende.blanchard@univ-lille.fr",statut:""},
  {first_name:"Paola",last_name:"Sedda",institution:"Université de Lille",defi:3,sous_defi:"3.3",email:"paola.sedda@univ-lille.fr",statut:""},
  {first_name:"Angèle",last_name:"STALDER",institution:"Université Lyon 3",defi:3,sous_defi:"3.3",email:"angele.stalder@univ-lyon3.fr",statut:""},
  {first_name:"Julien",last_name:"TALPIN",institution:"Université de Lille",defi:4,sous_defi:"",email:"julien.talpin@univ-lille.fr",statut:""},
  {first_name:"Renaud",last_name:"EPSTEIN",institution:"CY Cergy / Sciences Po Saint-Germain",defi:4,sous_defi:"",email:"renaud.epstein@sciencespo-saintgermain.fr",statut:""},
  {first_name:"Fabien",last_name:"TERPAN",institution:"Sciences Po Grenoble / UGA",defi:4,sous_defi:"",email:"fabien.terpan@sciencespo-grenoble.fr",statut:""},
  {first_name:"Marie-Laure",last_name:"BASILIEN GAINCHE",institution:"Université Lyon 3",defi:4,sous_defi:"",email:"marie-laure.basilien-gainche@univ-lyon3.fr",statut:""},
  {first_name:"Cécile",last_name:"LECONTE",institution:"Université de Lille",defi:4,sous_defi:"",email:"cecile.leconte@sciencespo-lille.eu",statut:""},
  {first_name:"Anne",last_name:"BORY",institution:"Université de Lille",defi:4,sous_defi:"",email:"anne.bory@univ-lille.fr",statut:""},
  {first_name:"Manon",last_name:"PENGAM",institution:"CY Cergy Paris Université",defi:4,sous_defi:"",email:"manonpengam@gmail.com",statut:""},
];

let rOk = 0;
for (const r of RESEARCHERS) {
  const res = await createEntry('api::researcher.researcher', { ...r, is_active: true }, token);
  if (res.id) rOk++;
  else console.warn('  ✗ Researcher:', r.last_name, res.error?.message || JSON.stringify(res).slice(0,80));
}
console.log(`✓ ${rOk}/${RESEARCHERS.length} chercheurs importés`);

// ── Actualités ────────────────────────────────────────────────────────────────
const NEWS = [
  {
    title_fr: "Analyses of illiberal regimes. Deciphering democratic deconsolidation",
    title_en: "Analyses of illiberal regimes. Deciphering democratic deconsolidation",
    description_fr: "Comment expliquer l'essor des régimes illibéraux et le glissement vers la « démocrature » ? Deux jours de débats comparatifs à l'Université Jean Moulin Lyon 3.",
    description_en: "How can we explain the rise of illiberal regimes and the drift towards 'democrature'? Two days of comparative debates at Université Jean Moulin Lyon 3.",
    type: "event",
    date: "2026-05-26",
    end_date: "2026-05-27",
    date_display: "26 & 27 mai 2026 · Lyon 3",
    location: "Université Jean Moulin Lyon 3 — Amphithéâtre Huvelin",
    image: "/logos/bandeau-20260526-fr.png",
    defi_tag: "Défi 4",
    event_language: "Colloque en anglais",
    url: "https://www.billetweb.fr/analysis-of-illiberal-regimes-deciphering-democratic-deconsolidation",
    url_label_fr: "S'inscrire à l'événement",
    url_label_en: "Register for the event",
    body_fr: ["Même les démocraties les plus solides peuvent dériver : comment expliquer l'essor des régimes illibéraux ?", "Ce colloque aborde l'un des défis les plus pressants auxquels est confrontée la démocratie contemporaine."],
    body_en: ["Even the most solid democracies can drift. This conference tackles the rise of illiberal regimes.", "Four panels will examine how autocratic leaders dismantle the rule of law."],
  },
  {
    title_fr: "Débats sur le débat : Language, Bodies, Environments — The Corporeal Turn in Ecolinguistics",
    title_en: "Debates on debate: Language, Bodies, Environments — The Corporeal Turn in Ecolinguistics",
    description_fr: "Sune Vork Steffensen (University of Southern Denmark) présente le « corporeal turn » en écolinguistique.",
    description_en: "Sune Vork Steffensen presents the 'corporeal turn' in ecolinguistics: studying language as an embodied and ecological phenomenon.",
    type: "seminar",
    date: "2026-05-07",
    date_display: "7 mai 2026 · 15h — en ligne",
    location: "En ligne",
    image: "/logos/bandeau-debats.png",
    defi_tag: "Défi 3",
    url: "https://framaforms.org/inscription-au-seminaire-en-ligne-debats-sur-le-debat-7-mai-2026-1777450609",
    url_label_fr: "S'inscrire au séminaire",
    url_label_en: "Register for the seminar",
    body_fr: ["Sune Vork Steffensen interviendra sur le « corporeal turn » en écolinguistique.", "Il montrera comment cette approche confère à l'écolinguistique la cohérence dont elle a besoin."],
    body_en: ["Sune Vork Steffensen will speak on the corporeal turn in ecolinguistics."],
  },
  {
    title_fr: "Enquête nationale sur les libertés associatives et le pouvoir d'agir dans la culture",
    title_en: "National survey on associative freedoms and empowerment in culture",
    description_fr: "Un consortium (UFISC, OLA, DemoCIS, CERAPS) lance une grande enquête sur les entraves aux libertés de création dans le secteur culturel.",
    description_en: "A consortium launches a major survey on restrictions to creative and associative freedoms in the cultural sector.",
    type: "cfp",
    date: "2026-06-30",
    date_display: "Jusqu'au 30 juin 2026",
    image: "/logos/bandeau-enquete-culture.png",
    defi_tag: "Défi 4",
    url: "https://www.ufisc.org/enquete-libertes-associatives-et-pouvoir-dagir-dans-la-culture/",
    url_label_fr: "Compléter le questionnaire",
    url_label_en: "Complete the questionnaire",
    body_fr: ["Une multiplication des entraves avérées à la liberté de création s'inscrit dans un climat d'austérité budgétaire.", "Enquête coordonnée par l'UFISC et l'Observatoire des libertés associatives, avec DemoCIS et le CERAPS."],
    body_en: ["A consortium of researchers and cultural organisations is launching a major national survey."],
  },
];

let nOk = 0;
for (const n of NEWS) {
  const res = await createEntry('api::article.article', n, token);
  if (res.id) {
    await publishEntry('api::article.article', res.id, token);
    nOk++;
  } else {
    console.warn('  ✗ Article:', n.title_fr?.slice(0,40), res.error?.message || JSON.stringify(res).slice(0,80));
  }
}
console.log(`✓ ${nOk}/${NEWS.length} actualités importées`);
console.log('\n🎉 Seed terminé ! Ouvre http://localhost:1337/admin');
