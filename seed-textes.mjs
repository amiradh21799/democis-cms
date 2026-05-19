#!/usr/bin/env node
// Seeds all TRANS string keys into the Strapi "texte" collection type
// so every piece of site text is editable from the CMS admin.

const BASE = 'http://localhost:1337';

async function adminJwt() {
  const r = await fetch(`${BASE}/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'amira.dhorbani@univ-lille.fr', password: 'Admin1234!' }),
  });
  const d = await r.json();
  const token = d.data?.token;
  if (!token) throw new Error('Admin login failed: ' + JSON.stringify(d));
  return token;
}

async function cleanCollection(jwt, uid) {
  let page = 1;
  while (true) {
    const r = await fetch(
      `${BASE}/content-manager/collection-types/${uid}?page=${page}&pageSize=100`,
      { headers: { Authorization: `Bearer ${jwt}` } }
    );
    const d = await r.json();
    const items = d.results || d.data || [];
    if (!items.length) break;
    for (const item of items) {
      const id = item.documentId || item.id;
      await fetch(`${BASE}/content-manager/collection-types/${uid}/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${jwt}` },
      });
    }
    if (items.length < 100) break;
    page++;
  }
  console.log(`  cleaned ${uid}`);
}

async function createTexte(jwt, cle, valeur_fr, valeur_en, section) {
  const body = { cle, valeur_fr, section };
  if (valeur_en) body.valeur_en = valeur_en;
  const r = await fetch(`${BASE}/content-manager/collection-types/api::texte.texte`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${jwt}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const d = await r.json();
  const id = d.data?.id ?? d.id;
  if (!id) {
    console.warn(`  WARN: ${cle} →`, JSON.stringify(d).slice(0, 200));
  } else {
    console.log(`  ✓ ${cle}`);
  }
}

// ── All TRANS string entries ──────────────────────────────────────────────────
const ENTRIES = [
  // Navigation
  { cle:'nav_home',       fr:'Accueil',                        en:'Home',                       section:'Navigation' },
  { cle:'nav_about',      fr:'À Propos',                       en:'About',                      section:'Navigation' },
  { cle:'nav_defis',      fr:'Les Défis',                      en:'Challenges',                 section:'Navigation' },
  { cle:'nav_results',    fr:'Résultats',                      en:'Results',                    section:'Navigation' },
  { cle:'nav_actu',       fr:'Actualités',                     en:'News',                       section:'Navigation' },
  { cle:'nav_ressources', fr:'Ressources',                     en:'Resources',                  section:'Navigation' },
  { cle:'nav_convention', fr:'Convention Citoyenne',           en:"Citizens' Convention",       section:'Navigation' },
  { cle:'intranet_link',  fr:'Intranet Projet',                en:'Project Intranet',           section:'Navigation' },

  // Recherche
  { cle:'search_ph',         fr:'Rechercher dans tout le site…', en:'Search the entire site…',    section:'Recherche' },
  { cle:'search_hint_title', fr:'Recherche rapide',              en:'Quick search',               section:'Recherche' },
  { cle:'search_tip',        fr:'Dès 1 lettre, la recherche démarre', en:'Search starts from 1 character', section:'Recherche' },
  { cle:'no_results',        fr:'Aucun résultat pour',           en:'No results for',             section:'Recherche' },
  { cle:'try_other',         fr:"Essayez un autre mot-clé ou vérifiez l'orthographe", en:'Try another keyword or check spelling', section:'Recherche' },
  { cle:'results_s',         fr:'résultat pour',                 en:'result for',                 section:'Recherche' },
  { cle:'results_p',         fr:'résultats pour',                en:'results for',                section:'Recherche' },

  // Hero
  { cle:'hero_title', fr:'Démocraties, citoyenneté et institutions face aux transformations des espaces publics', en:'Democracies, citizenship and institutions facing transformations of public spaces', section:'Hero' },
  { cle:'hero_sub',   fr:'Un programme de recherche interdisciplinaire France 2030 (2025–2032) explorant les mutations démocratiques contemporaines.', en:'An interdisciplinary France 2030 research programme (2025–2032) exploring contemporary democratic changes.', section:'Hero' },
  { cle:'hero_btn1',  fr:'Découvrir le projet',  en:'Discover the project', section:'Hero' },
  { cle:'hero_btn2',  fr:'Voir les résultats',   en:'View results',         section:'Hero' },
  { cle:'hero_more',  fr:'En savoir plus ›',     en:'Learn more ›',         section:'Hero' },
  { cle:'ticker_more',fr:'Lire la suite ›',      en:'Read more ›',          section:'Hero' },

  // Accueil — section intro
  { cle:'sect_about', fr:'',      en:'About', section:'Accueil' },
  { cle:'intro_h2',   fr:'DemoCIS (Démocraties, citoyenneté et institutions face aux transformations des espaces publics)', en:'DemoCIS (Democracies, Citizenship and Institutions facing transformations of public spaces)', section:'Accueil' },
  { cle:'intro_p',    fr:"DemoCIS est un projet de recherche en sciences humaines et sociales, qui vise à repenser les fondements de la démocratie face aux crises politiques, sociales et informationnelles.", en:'DemoCIS is a humanities and social sciences research project aimed at rethinking the foundations of democracy in the face of political, social and informational crises.', section:'Accueil' },
  { cle:'intro_p2',   fr:"Montée de l'abstention, défiance envers les institutions, polarisation de la société, désordres de l'information... Pour répondre à ces défis majeurs, le projet s'appuie sur la recherche participative et l'innovation démocratique.\nL'objectif ? Reconstruire le lien entre citoyen·nes, institutions et espaces publics.\nDemoCIS se saisit des défis que rencontrent les démocraties sous toutes leurs formes.", en:"Rising abstention, distrust of institutions, societal polarisation, information disorders... To address these major challenges, the project draws on participatory research and democratic innovation. The goal? Rebuilding the link between citizens, institutions and public spaces.", section:'Accueil' },
  { cle:'agenda',     fr:'Agenda',                    en:'Agenda',                section:'Accueil' },
  { cle:'see_all',    fr:'Voir toutes les actualités ›', en:'View all news ›',   section:'Accueil' },

  // Accueil — section défis
  { cle:'sect_defis_label', fr:'Structure Scientifique',     en:'Scientific Structure',  section:'Accueil' },
  { cle:'sect_defis_title', fr:'Les 4 Défis Scientifiques',  en:'The 4 Scientific Challenges', section:'Accueil' },
  { cle:'sect_defis_sub',   fr:'Chaque défi mobilise des méthodologies innovantes pour répondre aux enjeux démocratiques contemporains.', en:'Each challenge mobilises innovative methodologies to address contemporary democratic issues.', section:'Accueil' },
  { cle:'defi_lbl',         fr:'Défi',    en:'Challenge', section:'Accueil' },
  { cle:'explore',          fr:'Explorer le défi ›', en:'Explore the challenge ›', section:'Accueil' },

  // Accueil — section baromètre
  { cle:'baro_label',  fr:'Résultats & Données ouvertes',       en:'Results & Open Data',           section:'Accueil' },
  { cle:'baro_title',  fr:'Découvrir les résultats de recherche', en:'Discover the research results', section:'Accueil' },
  { cle:'baro_desc',   fr:"Accédez à nos outils d'analyse interactive, aux publications en accès ouvert et aux données d'enquête. Le baromètre suit l'évolution des conceptions de la citoyenneté à travers 6 vagues d'enquêtes panélisées.", en:"Access our interactive analysis tools, open-access publications and survey data. The barometer tracks the evolution of conceptions of citizenship across 6 waves of panel surveys.", section:'Accueil' },
  { cle:'baro_btn1',   fr:'Voir les résultats',          en:'View results',           section:'Accueil' },
  { cle:'baro_btn2',   fr:'Publications & Ressources',   en:'Publications & Resources', section:'Accueil' },
  { cle:'baro_chart',  fr:'Baromètre — Indice de confiance démocratique', en:'Barometer — Democratic confidence index', section:'Accueil' },

  // Accueil — consortium
  { cle:'consortium_lbl',   fr:'Consortium',                en:'Consortium',               section:'Accueil' },
  { cle:'consortium_title', fr:'Un ancrage national fort',  en:'A strong national presence', section:'Accueil' },
  { cle:'partners_head',    fr:'Partenaires du consortium', en:'Consortium partners',       section:'Accueil' },

  // À Propos
  { cle:'about_h1',        fr:'À Propos du Projet DemoCIS', en:'About the DemoCIS Project', section:'À Propos' },
  { cle:'about_gov',       fr:'Gouvernance',                en:'Governance',               section:'À Propos' },
  { cle:'about_gov_p',     fr:'Le projet est piloté par un Comité de Pilotage institutionnel. La direction scientifique est assurée par Julien TALPIN, assisté d\'Agnès de GEOFFROY, cheffe de projet.', en:'The project is steered by an institutional Steering Committee. Scientific leadership is provided by Julien TALPIN, assisted by Agnès de GEOFFROY, Project Manager.', section:'À Propos' },
  { cle:'about_coord',     fr:'Équipe Coordination',        en:'Coordination Team',        section:'À Propos' },
  { cle:'about_copil',     fr:'Comité de Pilotage',         en:'Steering Committee',       section:'À Propos' },
  { cle:'about_copil_p',   fr:'Le Copil réunit les responsables de chaque défi et les représentants des établissements partenaires pour assurer la coordination scientifique et institutionnelle du projet.', en:'The Steering Committee brings together the leaders of each challenge and representatives of partner institutions to ensure scientific and institutional coordination of the project.', section:'À Propos' },
  { cle:'about_ur',        fr:'Unités de Recherche',        en:'Research Units',           section:'À Propos' },
  { cle:'about_consortium',fr:'Consortium',                 en:'Consortium',               section:'À Propos' },
  { cle:'about_finance',   fr:'Financement',                en:'Funding',                  section:'À Propos' },
  { cle:'about_finance_p', fr:"Ce projet, «ANR-24-RSHS-0001», est financé par France 2030 dans le cadre de l'appel à manifestation d'intérêt Programmes de recherche en sciences humaines et sociales lancé en 2024. Il est opéré par l'ANR pour la période 2025–2032.", en:"This project, «ANR-24-RSHS-0001», is funded by France 2030 under the call for expressions of interest in Social Sciences and Humanities Research Programmes launched in 2024. It is operated by the ANR for the period 2025–2032.", section:'À Propos' },

  // Défis
  { cle:'defis_hero_lbl', fr:'Structure scientifique',         en:'Scientific structure',             section:'Défis' },
  { cle:'defis_hero_h1',  fr:'Les 4 Défis Scientifiques',      en:'The 4 Scientific Challenges',      section:'Défis' },
  { cle:'defis_hero_p',   fr:'DemoCIS est structuré autour de quatre défis qui articulent données quantitatives, qualitatives et corpus documentaires.', en:'DemoCIS is structured around four challenges combining quantitative and qualitative data and documentary corpora.', section:'Défis' },

  // Actualités
  { cle:'actu_hero_lbl', fr:'Projet DemoCIS',  en:'DemoCIS Project', section:'Actualités' },
  { cle:'actu_hero_h1',  fr:'Actualités',       en:'News',            section:'Actualités' },
  { cle:'actu_hero_p',   fr:'Événements, séminaires, RDV ANR, appels à communications et offres d\'emploi.', en:'Events, seminars, ANR meetings, calls for papers and job openings.', section:'Actualités' },
  { cle:'upcoming',      fr:'Prochains événements', en:'Upcoming events',  section:'Actualités' },
  { cle:'filter_type',   fr:'Filtrer par type',     en:'Filter by type',   section:'Actualités' },
  { cle:'newsletter',    fr:'Newsletter',            en:'Newsletter',       section:'Actualités' },
  { cle:'newsletter_p',  fr:'Recevez les actualités DemoCIS dans votre boîte mail.', en:'Receive DemoCIS news in your inbox.', section:'Actualités' },
  { cle:'newsletter_ph', fr:'votre@email.fr',        en:'your@email.com',   section:'Actualités' },
  { cle:'subscribe',     fr:'S\'ABONNER',            en:'SUBSCRIBE',        section:'Actualités' },
  { cle:'read_more',     fr:'Lire la suite ›',       en:'Read more ›',      section:'Actualités' },

  // Résultats
  { cle:'results_lbl',  fr:'Résultats & Données ouvertes',        en:'DemoCIS Project',                section:'Résultats' },
  { cle:'results_h1',   fr:'Découvrir les résultats de recherche', en:'Discover the research results',  section:'Résultats' },
  { cle:'baro_live',    fr:'Baromètre de la Démocratie',           en:'Democracy Barometer',            section:'Résultats' },
  { cle:'baro_live_p',  fr:'Visualisez l\'évolution des opinions et des pratiques démocratiques en France. Filtrez les résultats par vague d\'enquête et par région.', en:'Visualise the evolution of democratic opinions and practices in France. Filter results by survey wave and region.', section:'Résultats' },
  { cle:'repos_h3',     fr:'Entrepôts de données',                 en:'Data repositories',              section:'Résultats' },
  { cle:'repos_p',      fr:'Jeux de données anonymisés déposés sur des entrepôts répondant aux principes FAIR.', en:'Anonymised datasets deposited in repositories following FAIR principles.', section:'Résultats' },
  { cle:'doc_h3',       fr:'Documentation',                        en:'Documentation',                  section:'Résultats' },

  // Ressources
  { cle:'ress_lbl',     fr:'Projet DemoCIS',   en:'DemoCIS Project',  section:'Ressources' },
  { cle:'ress_h1',      fr:'Ressources',       en:'Resources',         section:'Ressources' },
  { cle:'ress_p',       fr:'Publications, données, vidéos et outils pédagogiques produits par le consortium.', en:'Publications, data, videos and educational tools produced by the consortium.', section:'Ressources' },
  { cle:'aud0',         fr:'Tous publics',     en:'All audiences',     section:'Ressources' },
  { cle:'aud1',         fr:'Chercheurs',       en:'Researchers',       section:'Ressources' },
  { cle:'aud2',         fr:'Partenaires',      en:'Partners',          section:'Ressources' },
  { cle:'hal_h3',       fr:'Toutes nos publications sur HAL', en:'All our publications on HAL', section:'Ressources' },
  { cle:'hal_p',        fr:"Retrouvez l'intégralité des travaux du consortium en accès ouvert sur la plateforme nationale HAL.", en:'Access the entire corpus of consortium work in open access on the national HAL platform.', section:'Ressources' },
  { cle:'hal_btn',      fr:'Accéder à HAL-DemoCIS', en:'Access HAL-DemoCIS',    section:'Ressources' },
  { cle:'filter_theme', fr:'Filtrer par thématique', en:'Filter by theme',       section:'Ressources' },
  { cle:'filter_labo',  fr:'Filtrer par laboratoire', en:'Filter by laboratory', section:'Ressources' },

  // Footer
  { cle:'footer_nav',      fr:'Navigation',        en:'Navigation',       section:'Footer' },
  { cle:'footer_open',     fr:'Open Science',      en:'Open Science',     section:'Footer' },
  { cle:'footer_press',    fr:'Espace Presse',     en:'Press Room',       section:'Footer' },
  { cle:'footer_press_p',  fr:'Communiqués, dossiers de presse et ressources visuelles.', en:'Press releases, press kits and visual resources.', section:'Footer' },
  { cle:'footer_press_btn',fr:'TÉLÉCHARGER LE KIT MÉDIA', en:'DOWNLOAD MEDIA KIT', section:'Footer' },
  { cle:'footer_funding',  fr:"Ce projet, « ANR-24-RSHS-0001 », est financé par France 2030 dans le cadre de l'appel à manifestation d'intérêt Programmes de recherche en sciences humaines et sociales lancé en 2024.", en:"This project, «ANR-24-RSHS-0001», is funded by France 2030 under the call for expressions of interest in Social Sciences and Humanities Research Programmes launched in 2024.", section:'Footer' },
  { cle:'legal1',          fr:'© 2025–2032 PROJET DEMOCIS',  en:'© 2025–2032 DEMOCIS PROJECT', section:'Footer' },
  { cle:'legal2',          fr:'Mentions légales',             en:'Legal notices',               section:'Footer' },
  { cle:'legal3',          fr:'Confidentialité',              en:'Privacy',                     section:'Footer' },
  { cle:'legal4',          fr:'Accessibilité (RGAA)',         en:'Accessibility (WCAG)',        section:'Footer' },

  // Intranet
  { cle:'intranet_h1',       fr:'Intranet Projet',                en:'Project Intranet',                section:'Intranet' },
  { cle:'intranet_sub',      fr:'Accès restreint à l\'équipe projet DemoCIS', en:'Restricted access for the DemoCIS project team', section:'Intranet' },
  { cle:'intranet_login',    fr:'Identifiant institutionnel',     en:'Institutional identifier',        section:'Intranet' },
  { cle:'intranet_login_ph', fr:'prénom.nom@univ-lille.fr',       en:'firstname.lastname@univ-lille.fr', section:'Intranet' },
  { cle:'intranet_pass',     fr:'Mot de passe',                   en:'Password',                        section:'Intranet' },
  { cle:'intranet_btn',      fr:'SE CONNECTER',                   en:'LOG IN',                          section:'Intranet' },
  { cle:'intranet_note',     fr:'Vous n\'avez pas accès ? Contactez l\'administrateur système (MESHS).', en:'No access? Contact the system administrator (MESHS).', section:'Intranet' },

  // Divers
  { cle:'ext_link',       fr:'Lien externe',    en:'External link',    section:'Divers' },
  { cle:'read_more_short',fr:'Lire la suite',   en:'Read more',        section:'Divers' },
  { cle:'partner_one',    fr:'1 partenaire',    en:'1 partner',        section:'Divers' },
  { cle:'partner_many',   fr:'partenaires',     en:'partners',         section:'Divers' },
  { cle:'hover_hint',     fr:'Survolez pour en savoir plus', en:'Hover to learn more', section:'Divers' },
];

async function main() {
  console.log('🔑 Logging in…');
  const jwt = await adminJwt();

  console.log('\n🗑  Cleaning texte collection…');
  await cleanCollection(jwt, 'api::texte.texte');

  console.log(`\n📝 Seeding ${ENTRIES.length} texte entries…`);
  for (const e of ENTRIES) {
    await createTexte(jwt, e.cle, e.fr, e.en, e.section);
  }

  console.log('\n✅ Done — all text entries seeded.');
}

main().catch(err => { console.error(err); process.exit(1); });
