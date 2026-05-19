/**
 * Seed complet : upload images + articles + partenaires + défis + agenda + ticker + paramètres site
 * Usage: node seed-media.mjs <email> <password>
 */
import { readFileSync, existsSync } from 'fs';
import { basename } from 'path';

const STRAPI = 'http://localhost:1337';
const PUBLIC_DIR = 'C:/Users/amira/Downloads/V1/democis/public/logos';
const [,, email, password] = process.argv;

if (!email || !password) {
  console.error('Usage: node seed-media.mjs <email> <password>');
  process.exit(1);
}

// ── Connexion ─────────────────────────────────────────────────────────────────
const auth = await fetch(`${STRAPI}/admin/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password }),
}).then(r => r.json());

if (!auth.data?.token) { console.error('Login failed:', auth); process.exit(1); }
const token = auth.data.token;
console.log('✓ Connecté');

// ── Créer un API Token pour les uploads ───────────────────────────────────────
const existingTokens = await fetch(`${STRAPI}/admin/api-tokens`, {
  headers: { Authorization: `Bearer ${token}` },
}).then(r => r.json());
const oldToken = (existingTokens.data || []).find(t => t.name === 'seed-upload-token');
if (oldToken) {
  await fetch(`${STRAPI}/admin/api-tokens/${oldToken.id}`, {
    method: 'DELETE', headers: { Authorization: `Bearer ${token}` },
  });
}
const apiTokenRes = await fetch(`${STRAPI}/admin/api-tokens`, {
  method: 'POST',
  headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'seed-upload-token', type: 'full-access', lifespan: null }),
}).then(r => r.json());
const apiToken = apiTokenRes.data?.accessKey;
if (!apiToken) { console.error('Impossible de créer un API token:', apiTokenRes); process.exit(1); }
console.log('✓ API Token créé');

// ── Helpers ────────────────────────────────────────────────────────────────────
async function uploadImage(filePath, folder = '') {
  if (!existsSync(filePath)) { console.warn(`  Fichier manquant: ${filePath}`); return null; }
  const file = readFileSync(filePath);
  const name = basename(filePath);
  const ext = name.split('.').pop().toLowerCase();
  const mimeTypes = { png:'image/png', jpg:'image/jpeg', jpeg:'image/jpeg', svg:'image/svg+xml', gif:'image/gif', webp:'image/webp' };
  const mime = mimeTypes[ext] || 'application/octet-stream';
  const form = new FormData();
  form.append('files', new Blob([file], { type: mime }), name);
  if (folder) form.append('path', folder);
  const res = await fetch(`${STRAPI}/api/upload`, {
    method: 'POST', headers: { Authorization: `Bearer ${apiToken}` }, body: form,
  }).then(r => r.json());
  if (Array.isArray(res) && res[0]?.id) return res[0];
  console.warn(`  ✗ Upload échoué pour ${name}:`, JSON.stringify(res).slice(0, 100));
  return null;
}

async function cleanCollection(uid) {
  const old = await fetch(`${STRAPI}/content-manager/collection-types/${uid}?pageSize=100`, {
    headers: { Authorization: `Bearer ${token}` },
  }).then(r => r.json());
  for (const item of old.results || []) {
    await fetch(`${STRAPI}/content-manager/collection-types/${uid}/${item.documentId}`, {
      method: 'DELETE', headers: { Authorization: `Bearer ${token}` },
    });
  }
  return old.results?.length || 0;
}

async function createEntry(uid, data) {
  const res = await fetch(`${STRAPI}/content-manager/collection-types/${uid}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).then(r => r.json());
  return res.data?.id ?? res.id ?? null;
}

// ── Supprimer anciens articles ─────────────────────────────────────────────────
console.log('\n→ Nettoyage...');
const nDel = await cleanCollection('api::article.article');
const pDel = await cleanCollection('api::partenaire.partenaire');
const dDel = await cleanCollection('api::defi.defi');
const aDel = await cleanCollection('api::agenda-item.agenda-item');
const tDel = await cleanCollection('api::ticker-item.ticker-item');
console.log(`  Supprimé: ${nDel} articles, ${pDel} partenaires, ${dDel} défis, ${aDel} agenda, ${tDel} ticker`);

// ── Upload des images d'articles ───────────────────────────────────────────────
console.log('\n→ Upload images articles...');
const bannerImages = { 'bandeau-20260526-fr.png': null, 'bandeau-debats.png': null, 'bandeau-enquete-culture.png': null };
for (const filename of Object.keys(bannerImages)) {
  const media = await uploadImage(`${PUBLIC_DIR}/${filename}`, 'articles');
  if (media) { bannerImages[filename] = media.id; console.log(`  ✓ ${filename} (id:${media.id})`); }
}

// ── Upload logos partenaires ───────────────────────────────────────────────────
console.log('\n→ Upload logos partenaires...');
const partnerFiles = [
  { nom: 'Université de Lille',             file: 'universite-lille.svg',      url: 'https://www.univ-lille.fr',             ordre: 1 },
  { nom: 'Sciences Po Grenoble / UGA',      file: 'sciences-po-grenoble.png',  url: 'https://www.sciencespo-grenoble.fr',    ordre: 2 },
  { nom: 'Sciences Po Lille',               file: 'sciences-po-lille.png',     url: 'https://www.sciencespo-lille.eu',       ordre: 3 },
  { nom: 'Sciences Po Saint-Germain-en-Laye', file: 'sciences-po-germain.png', url: 'https://www.sciencespo-saintgermain.fr', ordre: 4 },
  { nom: 'Université Lyon 3',               file: 'universite-lyon3.png',      url: 'https://www.univ-lyon3.fr',             ordre: 5 },
  { nom: 'Université Grenoble Alpes',       file: 'universite-grenoble.png',   url: 'https://www.univ-grenoble-alpes.fr',    ordre: 6 },
  { nom: 'CY Cergy Paris Université',       file: 'cergy.png',                 url: 'https://www.cyu.fr',                    ordre: 7 },
  { nom: 'IMT',                             file: 'imt.png',                   url: 'https://www.imt.fr',                    ordre: 8 },
  { nom: 'INRIA',                           file: 'inria.png',                 url: 'https://www.inria.fr',                  ordre: 9 },
];
let pOk = 0;
for (const p of partnerFiles) {
  const media = await uploadImage(`${PUBLIC_DIR}/${p.file}`, 'partenaires');
  const data = { nom: p.nom, url: p.url, ordre: p.ordre };
  if (media) data.logo = media.id;
  const id = await createEntry('api::partenaire.partenaire', data);
  if (id) { pOk++; console.log(`  ✓ ${p.nom}`); }
  else console.warn(`  ✗ ${p.nom}`);
}
console.log(`  ${pOk}/${partnerFiles.length} partenaires créés`);

// ── Upload logo DemoCIS + paramètres site ──────────────────────────────────────
console.log('\n→ Upload logos site...');
const logoDemocis    = await uploadImage(`${PUBLIC_DIR}/democis.jpg`, 'site');
const logoFrance2030 = await uploadImage(`${PUBLIC_DIR}/france2030.png`, 'site');
if (logoDemocis)    console.log(`  ✓ democis.jpg (id:${logoDemocis.id})`);
if (logoFrance2030) console.log(`  ✓ france2030.png (id:${logoFrance2030.id})`);

// ── Paramètres site (tous les textes) ─────────────────────────────────────────
console.log('\n→ Paramètres site (textes)...');
const siteData = {
  hero_title_fr: 'Démocraties, citoyenneté et institutions face aux transformations des espaces publics',
  hero_title_en: 'Democracies, citizenship and institutions facing transformations of public spaces',
  hero_subtitle_fr: 'Un programme de recherche interdisciplinaire France 2030 (2025–2032) explorant les mutations démocratiques contemporaines.',
  hero_subtitle_en: 'An interdisciplinary France 2030 research programme (2025–2032) exploring contemporary democratic changes.',

  intro_h2_fr: 'DemoCIS (Démocraties, citoyenneté et institutions face aux transformations des espaces publics)',
  intro_h2_en: 'DemoCIS (Democracies, Citizenship and Institutions facing transformations of public spaces)',
  intro_p_fr: 'DemoCIS est un projet de recherche en sciences humaines et sociales, qui vise à repenser les fondements de la démocratie face aux crises politiques, sociales et informationnelles.',
  intro_p_en: 'DemoCIS is a humanities and social sciences research project aimed at rethinking the foundations of democracy in the face of political, social and informational crises.',
  intro_p2_fr: 'Montée de l\'abstention, défiance envers les institutions, polarisation de la société, désordres de l\'information... Pour répondre à ces défis majeurs, le projet s\'appuie sur la recherche participative et l\'innovation démocratique.\nL\'objectif ? Reconstruire le lien entre citoyen·nes, institutions et espaces publics.\nDemoCIS se saisit des défis que rencontrent les démocraties sous toutes leurs formes.',
  intro_p2_en: 'Rising abstention, distrust of institutions, societal polarisation, information disorders... To address these major challenges, the project draws on participatory research and democratic innovation. The goal? Rebuilding the link between citizens, institutions and public spaces.',

  sect_defis_title_fr: 'Les 4 Défis Scientifiques',
  sect_defis_title_en: 'The 4 Scientific Challenges',
  sect_defis_sub_fr: 'Chaque défi mobilise des méthodologies innovantes pour répondre aux enjeux démocratiques contemporains.',
  sect_defis_sub_en: 'Each challenge mobilises innovative methodologies to address contemporary democratic issues.',

  baro_title_fr: 'Découvrir les résultats de recherche',
  baro_title_en: 'Discover the research results',
  baro_desc_fr: 'Accédez à nos outils d\'analyse interactive, aux publications en accès ouvert et aux données d\'enquête. Le baromètre suit l\'évolution des conceptions de la citoyenneté à travers 6 vagues d\'enquêtes panélisées.',
  baro_desc_en: 'Access our interactive analysis tools, open-access publications and survey data. The barometer tracks the evolution of conceptions of citizenship across 6 waves of panel surveys.',

  consortium_title_fr: 'Un ancrage national fort',
  consortium_title_en: 'A strong national presence',

  about_h1_fr: 'À Propos du Projet DemoCIS',
  about_h1_en: 'About the DemoCIS Project',
  about_gov_p_fr: 'Le projet est piloté par un Comité de Pilotage institutionnel. La direction scientifique est assurée par Julien TALPIN, assisté d\'Agnès de GEOFFROY, cheffe de projet.',
  about_gov_p_en: 'The project is steered by an institutional Steering Committee. Scientific leadership is provided by Julien TALPIN, assisted by Agnès de GEOFFROY, Project Manager.',
  about_copil_p_fr: 'Le Copil réunit les responsables de chaque défi et les représentants des établissements partenaires pour assurer la coordination scientifique et institutionnelle du projet.',
  about_copil_p_en: 'The Steering Committee brings together the leaders of each challenge and representatives of partner institutions to ensure scientific and institutional coordination of the project.',
  about_finance_p_fr: 'Ce projet, «ANR-24-RSHS-0001», est financé par France 2030 dans le cadre de l\'appel à manifestation d\'intérêt Programmes de recherche en sciences humaines et sociales lancé en 2024. Il est opéré par l\'ANR pour la période 2025–2032.',
  about_finance_p_en: 'This project, «ANR-24-RSHS-0001», is funded by France 2030 under the call for expressions of interest in Social Sciences and Humanities Research Programmes launched in 2024. It is operated by the ANR for the period 2025–2032.',

  actu_hero_p_fr: 'Événements, séminaires, RDV ANR, appels à communications et offres d\'emploi.',
  actu_hero_p_en: 'Events, seminars, ANR meetings, calls for papers and job openings.',

  defis_hero_p_fr: 'DemoCIS est structuré autour de quatre défis qui articulent données quantitatives, qualitatives et corpus documentaires.',
  defis_hero_p_en: 'DemoCIS is structured around four challenges combining quantitative and qualitative data and documentary corpora.',

  baro_live_p_fr: 'Visualisez l\'évolution des opinions et des pratiques démocratiques en France. Filtrez les résultats par vague d\'enquête et par région.',
  baro_live_p_en: 'Visualise the evolution of democratic opinions and practices in France. Filter results by survey wave and region.',
  repos_p_fr: 'Jeux de données anonymisés déposés sur des entrepôts répondant aux principes FAIR.',
  repos_p_en: 'Anonymised datasets deposited in repositories following FAIR principles.',

  ress_p_fr: 'Publications, données, vidéos et outils pédagogiques produits par le consortium.',
  ress_p_en: 'Publications, data, videos and educational tools produced by the consortium.',
  hal_p_fr: 'Retrouvez l\'intégralité des travaux du consortium en accès ouvert sur la plateforme nationale HAL.',
  hal_p_en: 'Access the entire corpus of consortium work in open access on the national HAL platform.',

  footer_funding_fr: 'Ce projet, « ANR-24-RSHS-0001 », est financé par France 2030 dans le cadre de l\'appel à manifestation d\'intérêt Programmes de recherche en sciences humaines et sociales lancé en 2024.',
  footer_funding_en: 'This project, «ANR-24-RSHS-0001», is funded by France 2030 under the call for expressions of interest in Social Sciences and Humanities Research Programmes launched in 2024.',
  footer_press_p_fr: 'Communiqués, dossiers de presse et ressources visuelles.',
  footer_press_p_en: 'Press releases, press kits and visual resources.',
};
if (logoDemocis)    siteData.logo_principal  = logoDemocis.id;
if (logoFrance2030) siteData.logo_france2030 = logoFrance2030.id;

const siteRes = await fetch(`${STRAPI}/content-manager/single-types/api::site-setting.site-setting`, {
  method: 'PUT',
  headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
  body: JSON.stringify(siteData),
}).then(r => r.json());
console.log('  Paramètres site:', (siteRes.data?.id ?? siteRes.id) ? '✓ sauvegardés' : '✗ ' + JSON.stringify(siteRes).slice(0, 120));

// ── Défis scientifiques ────────────────────────────────────────────────────────
console.log('\n→ Création des 4 défis...');
const DEFIS = [
  {
    numero: 1, couleur: '#7e2729',
    titre_fr: 'Démocratie institutionnelle & Innovation',
    titre_en: 'Institutional Democracy & Innovation',
    sous_titre_fr: 'Répondre à la crise des institutions par la prise de décision et la délibération.',
    sous_titre_en: 'Addressing the crisis of institutions through decision-making and deliberation.',
    description_fr: 'Répondre à la crise des institutions par l\'innovation démocratique : prise de décision, délibération et évolution des espaces publics institutionnels.',
    description_en: 'Addressing the institutional crisis through democratic innovation: decision-making, deliberation and evolution of institutional public spaces.',
    actions_fr: ['Baromètre de la confiance politique', 'Enquêtes électorales', 'Analyse des discours parlementaires', 'Expériences délibératives'],
    actions_en: ['Political trust barometer', 'Electoral surveys', 'Parliamentary discourse analysis', 'Deliberative experiments'],
  },
  {
    numero: 2, couleur: '#cfb13a',
    titre_fr: 'Citoyenneté ordinaire & Nouveaux espaces',
    titre_en: 'Ordinary Citizenship & New Spaces',
    sous_titre_fr: 'Repenser les lieux et formes d\'expression de la citoyenneté.',
    sous_titre_en: 'Rethinking the places and forms of expression of citizenship.',
    description_fr: 'Repenser les lieux et formes d\'expression de la citoyenneté : citoyenneté ordinaire et nouveaux espaces de la démocratie.',
    description_en: 'Rethinking the places and forms of citizenship expression: ordinary citizenship and new democratic spaces.',
    actions_fr: ['Archives orales et numériques', 'Focus groups citoyens', 'Ethnographies d\'initiatives locales', 'Cartographie participative'],
    actions_en: ['Oral and digital archives', 'Citizens\' focus groups', 'Ethnographies of local initiatives', 'Participatory mapping'],
  },
  {
    numero: 3, couleur: '#fef5df',
    titre_fr: 'Information & Polarisation',
    titre_en: 'Information & Polarisation',
    sous_titre_fr: 'Agir contre la polarisation des sociétés et les désordres informationnels.',
    sous_titre_en: 'Acting against the polarisation of societies and information disorders.',
    description_fr: 'Agir contre la polarisation des sociétés et les désordres informationnels : information et transmissions des savoirs.',
    description_en: 'Acting against societal polarisation and information disorders: information and knowledge transmission.',
    actions_fr: ['Cartographie des médias', 'Analyse des réseaux sociaux', 'Propagation des infox', 'Éducation aux médias'],
    actions_en: ['Media mapping', 'Social network analysis', 'Fake news propagation', 'Media literacy'],
  },
  {
    numero: 4, couleur: '#3a3930',
    titre_fr: 'Démocraties menacées & État de droit',
    titre_en: 'Threatened Democracies & Rule of Law',
    sous_titre_fr: 'Renforcer les démocraties menacées face aux conflits et insécurités.',
    sous_titre_en: 'Strengthening threatened democracies facing conflicts and insecurities.',
    description_fr: 'Renforcer les démocraties menacées : conflits et insécurités démocratiques au prisme de l\'État de droit.',
    description_en: 'Strengthening threatened democracies: democratic conflicts and insecurities through the lens of the rule of law.',
    actions_fr: ['Archives judiciaires', 'Observatoire des conflictualités', 'Bases de données radicalisation', 'Comparaisons européennes'],
    actions_en: ['Judicial archives', 'Conflict observatory', 'Radicalisation databases', 'European comparisons'],
  },
];
let dOk = 0;
for (const d of DEFIS) {
  const id = await createEntry('api::defi.defi', d);
  if (id) { dOk++; console.log(`  ✓ Défi ${d.numero}: ${d.titre_fr}`); }
  else console.warn(`  ✗ Défi ${d.numero}`);
}
console.log(`  ${dOk}/4 défis créés`);

// ── Agenda items ───────────────────────────────────────────────────────────────
console.log('\n→ Création des événements agenda...');
const AGENDA = [
  { titre_fr: 'Séminaire Débats sur le débat — Écolinguistique', titre_en: 'Debates on debate — Ecolinguistics seminar', date: '2026-05-07', categorie_fr: 'Séminaire', categorie_en: 'Seminar', categorie_css: 'cat-seminar', lieu: 'En ligne', defi_num: 3, couleur: '#8a6d00', icone: '📡', description_fr: 'Sune Vork Steffensen présente le « corporeal turn » en écolinguistique.', description_en: 'Sune Vork Steffensen presents the corporeal turn in ecolinguistics.' },
  { titre_fr: 'Colloque international — Analyses of illiberal regimes (J.1)', titre_en: 'International conference — Analyses of illiberal regimes (Day 1)', date: '2026-05-26', categorie_fr: 'Colloque', categorie_en: 'Conference', categorie_css: 'cat-event', lieu: 'Lyon 3', defi_num: 4, couleur: '#7e2429', icone: '🌍', description_fr: 'Deux jours de débats comparatifs sur les régimes illibéraux à l\'Université Jean Moulin Lyon 3.', description_en: 'Two days of comparative debates on illiberal regimes at Université Jean Moulin Lyon 3.' },
  { titre_fr: 'Colloque international — Analyses of illiberal regimes (J.2)', titre_en: 'International conference — Analyses of illiberal regimes (Day 2)', date: '2026-05-27', categorie_fr: 'Colloque', categorie_en: 'Conference', categorie_css: 'cat-event', lieu: 'Lyon 3', defi_num: 4, couleur: '#7e2429', icone: '🌍', description_fr: 'Deuxième journée du colloque international sur les régimes illibéraux.', description_en: 'Second day of the international conference on illiberal regimes.' },
  { titre_fr: 'Réunion plénière ANR France 2030', titre_en: 'ANR France 2030 Plenary meeting', date: '2026-06-15', categorie_fr: 'RDV ANR', categorie_en: 'ANR Meeting', categorie_css: 'cat-news', lieu: 'Paris', defi_num: null, couleur: '#2563eb', icone: '🗓', description_fr: 'Présentation du bilan scientifique intermédiaire devant le jury ANR France 2030.', description_en: 'Presentation of the interim scientific report to the ANR France 2030 jury.' },
  { titre_fr: 'Clôture enquête libertés associatives', titre_en: 'Deadline: associative freedoms survey', date: '2026-06-30', categorie_fr: 'Appel à com.', categorie_en: 'Call for papers', categorie_css: 'cat-call', lieu: '', defi_num: 4, couleur: '#9333ea', icone: '🚀', hot: true, description_fr: 'Clôture de l\'enquête nationale sur les libertés associatives et le pouvoir d\'agir dans la culture.', description_en: 'Deadline for the national survey on associative freedoms and empowerment in culture.' },
  { titre_fr: 'Journée d\'étude : Territoires de la démocratie', titre_en: 'Study Day: Territories of Democracy', date: '2026-06-26', categorie_fr: 'Événement', categorie_en: 'Event', categorie_css: 'cat-event', lieu: 'Lille', defi_num: null, couleur: '#7e2429', icone: '🏛', description_fr: 'La journée réunit les chercheurs du consortium autour des nouvelles formes de délibération territoriale.', description_en: 'The day brings together consortium researchers around new forms of territorial deliberation.' },
  { titre_fr: 'Séminaire Défi 3 : Désordres informationnels', titre_en: 'Seminar Challenge 3: Information Disorders', date: '2026-09-12', categorie_fr: 'Séminaire', categorie_en: 'Seminar', categorie_css: 'cat-seminar', lieu: '', defi_num: 3, couleur: '#8a6d00', icone: '📡', description_fr: 'Ce séminaire fait le point sur les travaux autour de la cartographie des médias et de la propagation des infox.', description_en: 'This seminar reviews work on media mapping and the spread of misinformation.' },
  { titre_fr: 'Clôture candidatures post-doc Data Manager (MESHS)', titre_en: 'Deadline: Post-doc Data Manager (MESHS)', date: '2026-10-04', categorie_fr: 'Recrutement', categorie_en: 'Recruitment', categorie_css: 'cat-job', lieu: 'MESHS Lille', defi_num: null, couleur: '#dc2626', icone: '💼', hot: true, description_fr: 'Le projet recrute un·e post-doctorant·e pour la gestion et valorisation des données d\'enquête.', description_en: 'The project is recruiting a postdoctoral researcher for survey data management.' },
  { titre_fr: 'Colloque international — Démocraties en tension', titre_en: 'International Conference — Democracies under Tension', date: '2026-11-19', categorie_fr: 'Événement', categorie_en: 'Event', categorie_css: 'cat-event', lieu: 'Grenoble', defi_num: 4, couleur: '#7e2429', icone: '🌍', description_fr: 'Colloque international co-organisé avec Sciences Po Grenoble et l\'Université Grenoble Alpes.', description_en: 'International conference co-organised with Sciences Po Grenoble and Université Grenoble Alpes.' },
];
let aOk = 0;
for (const a of AGENDA) {
  const id = await createEntry('api::agenda-item.agenda-item', a);
  if (id) { aOk++; console.log(`  ✓ ${a.titre_fr.slice(0, 55)}`); }
  else console.warn(`  ✗ ${a.titre_fr.slice(0, 40)}`);
}
console.log(`  ${aOk}/${AGENDA.length} événements créés`);

// ── Ticker items ───────────────────────────────────────────────────────────────
console.log('\n→ Création des éléments ticker...');
const TICKER_ITEMS = [
  { tag_fr: 'Événement',    tag_en: 'Event',          date_fr: '26 juin 2026 · Lille',   date_en: '26 Jun 2026 · Lille',   titre_fr: 'Journée d\'étude : Territoires de la démocratie', titre_en: 'Study Day: Territories of Democracy',     couleur: '#7e2429', ordre: 1 },
  { tag_fr: 'RDV ANR',      tag_en: 'ANR Meeting',    date_fr: '15 juin 2026 · Paris',   date_en: '15 Jun 2026 · Paris',   titre_fr: 'Réunion plénière ANR France 2030',                titre_en: 'ANR France 2030 Plenary Meeting',         couleur: '#2563eb', ordre: 2 },
  { tag_fr: 'Séminaire',    tag_en: 'Seminar',        date_fr: '12 septembre 2026',      date_en: '12 Sep 2026',           titre_fr: 'Séminaire Défi 3 : Désordres informationnels',    titre_en: 'Seminar Challenge 3: Information Disorders', couleur: '#8a6d00', ordre: 3 },
  { tag_fr: 'Recrutement',  tag_en: 'Recruitment',    date_fr: 'Clôture 4 oct. 2026',    date_en: 'Deadline 4 Oct 2026',   titre_fr: 'Post-doc Data Manager — MESHS Lille',             titre_en: 'Post-doc Data Manager — MESHS Lille',     couleur: '#dc2626', ordre: 4 },
  { tag_fr: 'Appel à com.', tag_en: 'Call for papers', date_fr: 'Clôture 30 juin 2026', date_en: 'Deadline 30 Jun 2026',  titre_fr: 'Défi 2 — Citoyenneté ordinaire',                  titre_en: 'Challenge 2 — Ordinary Citizenship',     couleur: '#8a6d00', ordre: 5 },
];
let tOk = 0;
for (const t of TICKER_ITEMS) {
  const id = await createEntry('api::ticker-item.ticker-item', t);
  if (id) { tOk++; console.log(`  ✓ ${t.titre_fr}`); }
  else console.warn(`  ✗ ${t.titre_fr}`);
}
console.log(`  ${tOk}/${TICKER_ITEMS.length} éléments ticker créés`);

// ── Articles avec images ───────────────────────────────────────────────────────
console.log('\n→ Création des articles...');
const NEWS = [
  {
    title_fr: 'Analyses of illiberal regimes. Deciphering democratic deconsolidation',
    title_en: 'Analyses of illiberal regimes. Deciphering democratic deconsolidation',
    description_fr: 'Comment expliquer l\'essor des régimes illibéraux et le glissement vers la « démocrature » ? Deux jours de débats comparatifs à l\'Université Jean Moulin Lyon 3.',
    description_en: 'How can we explain the rise of illiberal regimes? Two days of comparative debates at Université Jean Moulin Lyon 3.',
    type: 'event', date: '2026-05-26', end_date: '2026-05-27',
    date_display: '26 & 27 mai 2026 · Lyon 3',
    location: 'Université Jean Moulin Lyon 3 — Amphithéâtre Huvelin',
    imageFile: 'bandeau-20260526-fr.png', defi_tag: 'Défi 4', event_language: 'Colloque en anglais',
    url: 'https://www.billetweb.fr/analysis-of-illiberal-regimes-deciphering-democratic-deconsolidation',
    url_label_fr: 'S\'inscrire à l\'événement', url_label_en: 'Register for the event',
    body_fr: ['Même les démocraties les plus solides peuvent dériver : comment expliquer l\'essor des régimes illibéraux ?', 'Ce colloque aborde l\'un des défis les plus pressants auxquels est confrontée la démocratie contemporaine.', 'La conférence sera structurée en quatre panels.'],
    body_en: ['Even the most solid democracies can drift. This conference tackles the rise of illiberal regimes.', 'Four panels will examine how autocratic leaders dismantle the rule of law.'],
  },
  {
    title_fr: 'Débats sur le débat : Language, Bodies, Environments — The Corporeal Turn in Ecolinguistics',
    title_en: 'Debates on debate: Language, Bodies, Environments — The Corporeal Turn in Ecolinguistics',
    description_fr: 'Sune Vork Steffensen (University of Southern Denmark) présente le « corporeal turn » en écolinguistique.',
    description_en: 'Sune Vork Steffensen presents the \'corporeal turn\' in ecolinguistics.',
    type: 'seminar', date: '2026-05-07', date_display: '7 mai 2026 · 15h — en ligne',
    location: 'En ligne', imageFile: 'bandeau-debats.png', defi_tag: 'Défi 3',
    url: 'https://framaforms.org/inscription-au-seminaire-en-ligne-debats-sur-le-debat-7-mai-2026-1777450609',
    url_label_fr: 'S\'inscrire au séminaire', url_label_en: 'Register for the seminar',
    body_fr: ['Sune Vork Steffensen interviendra sur le « corporeal turn » en écolinguistique.', 'Il montrera comment cette approche confère à l\'écolinguistique la cohérence dont elle a besoin.'],
    body_en: ['Sune Vork Steffensen will speak on the corporeal turn in ecolinguistics.'],
  },
  {
    title_fr: 'Enquête nationale sur les libertés associatives et le pouvoir d\'agir dans la culture',
    title_en: 'National survey on associative freedoms and empowerment in culture',
    description_fr: 'Un consortium (UFISC, OLA, DemoCIS, CERAPS) lance une grande enquête sur les entraves aux libertés de création dans le secteur culturel.',
    description_en: 'A consortium launches a major survey on restrictions to creative freedoms in the cultural sector.',
    type: 'cfp', date: '2026-06-30', date_display: 'Jusqu\'au 30 juin 2026',
    imageFile: 'bandeau-enquete-culture.png', defi_tag: 'Défi 4',
    url: 'https://www.ufisc.org/enquete-libertes-associatives-et-pouvoir-dagir-dans-la-culture/',
    url_label_fr: 'Compléter le questionnaire', url_label_en: 'Complete the questionnaire',
    body_fr: ['Une multiplication des entraves avérées à la liberté de création s\'inscrit dans un climat d\'austérité budgétaire.', 'Enquête coordonnée par l\'UFISC et l\'Observatoire des libertés associatives, avec DemoCIS et le CERAPS.'],
    body_en: ['A consortium of researchers and cultural organisations is launching a major national survey.'],
  },
];
let nOk = 0;
for (const n of NEWS) {
  const { imageFile, ...fields } = n;
  if (imageFile && bannerImages[imageFile]) fields.image = bannerImages[imageFile];
  const res = await fetch(`${STRAPI}/content-manager/collection-types/api::article.article`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(fields),
  }).then(r => r.json());
  const artId = res.data?.id ?? res.id;
  const docId = res.data?.documentId ?? res.documentId;
  if (artId && docId) {
    await fetch(`${STRAPI}/content-manager/collection-types/api::article.article/${docId}/actions/publish`, {
      method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    });
    nOk++; console.log(`  ✓ ${n.title_fr.slice(0, 55)}`);
  } else {
    console.warn(`  ✗ ${n.title_fr.slice(0, 40)}:`, JSON.stringify(res).slice(0, 100));
  }
}
console.log(`  ${nOk}/${NEWS.length} articles créés et publiés`);

console.log('\n🎉 Seed complet terminé !');
console.log('   → Vérifiez les permissions Public dans l\'admin Strapi si nécessaire');
console.log('   → http://localhost:1337/admin');
