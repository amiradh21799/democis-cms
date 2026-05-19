#!/usr/bin/env node
// Seeds all 8 page Single Types with the default French/English content.
// Run after restarting Strapi: node seed-pages.mjs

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

async function seedSingleType(jwt, uid, data) {
  const r = await fetch(`${BASE}/content-manager/single-types/${uid}`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${jwt}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const d = await r.json();
  if (d.data?.id || d.id) {
    console.log(`  ✓ ${uid}`);
  } else {
    console.warn(`  WARN ${uid}:`, JSON.stringify(d).slice(0, 200));
  }
}

// ── Page data ─────────────────────────────────────────────────────────────────

const NAVIGATION = {
  nav_home_fr: 'Accueil',            nav_home_en: 'Home',
  nav_about_fr: 'À Propos',          nav_about_en: 'About',
  nav_defis_fr: 'Les Défis',         nav_defis_en: 'Challenges',
  nav_results_fr: 'Résultats',       nav_results_en: 'Results',
  nav_actu_fr: 'Actualités',         nav_actu_en: 'News',
  nav_ressources_fr: 'Ressources',   nav_ressources_en: 'Resources',
  nav_convention_fr: 'Convention Citoyenne', nav_convention_en: "Citizens' Convention",
  intranet_link_fr: 'Intranet Projet', intranet_link_en: 'Project Intranet',
  search_ph_fr: 'Rechercher dans tout le site…', search_ph_en: 'Search the entire site…',
  search_hint_title_fr: 'Recherche rapide', search_hint_title_en: 'Quick search',
  search_tip_fr: 'Dès 1 lettre, la recherche démarre', search_tip_en: 'Search starts from 1 character',
  no_results_fr: 'Aucun résultat pour', no_results_en: 'No results for',
  try_other_fr: "Essayez un autre mot-clé ou vérifiez l'orthographe", try_other_en: 'Try another keyword or check spelling',
  results_s_fr: 'résultat pour', results_s_en: 'result for',
  results_p_fr: 'résultats pour', results_p_en: 'results for',
  read_more_fr: 'Lire la suite ›', read_more_en: 'Read more ›',
  read_more_short_fr: 'Lire la suite', read_more_short_en: 'Read more',
  ext_link_fr: 'Lien externe', ext_link_en: 'External link',
  partner_one_fr: '1 partenaire', partner_one_en: '1 partner',
  partner_many_fr: 'partenaires', partner_many_en: 'partners',
  hover_hint_fr: 'Survolez pour en savoir plus', hover_hint_en: 'Hover to learn more',
};

const PAGE_ACCUEIL = {
  hero_title_fr: 'Démocraties, citoyenneté et institutions face aux transformations des espaces publics',
  hero_title_en: 'Democracies, citizenship and institutions facing transformations of public spaces',
  hero_sub_fr: 'Un programme de recherche interdisciplinaire France 2030 (2025–2032) explorant les mutations démocratiques contemporaines.',
  hero_sub_en: 'An interdisciplinary France 2030 research programme (2025–2032) exploring contemporary democratic changes.',
  hero_btn1_fr: 'Découvrir le projet', hero_btn1_en: 'Discover the project',
  hero_btn2_fr: 'Voir les résultats',  hero_btn2_en: 'View results',
  hero_more_fr: 'En savoir plus ›',    hero_more_en: 'Learn more ›',
  ticker_more_fr: 'Lire la suite ›',   ticker_more_en: 'Read more ›',
  sect_about_fr: '', sect_about_en: 'About',
  intro_h2_fr: 'DemoCIS (Démocraties, citoyenneté et institutions face aux transformations des espaces publics)',
  intro_h2_en: 'DemoCIS (Democracies, Citizenship and Institutions facing transformations of public spaces)',
  intro_p_fr: "DemoCIS est un projet de recherche en sciences humaines et sociales, qui vise à repenser les fondements de la démocratie face aux crises politiques, sociales et informationnelles.",
  intro_p_en: 'DemoCIS is a humanities and social sciences research project aimed at rethinking the foundations of democracy in the face of political, social and informational crises.',
  intro_p2_fr: "Montée de l'abstention, défiance envers les institutions, polarisation de la société, désordres de l'information... Pour répondre à ces défis majeurs, le projet s'appuie sur la recherche participative et l'innovation démocratique.\nL'objectif ? Reconstruire le lien entre citoyen·nes, institutions et espaces publics.",
  intro_p2_en: "Rising abstention, distrust of institutions, societal polarisation, information disorders... To address these major challenges, the project draws on participatory research and democratic innovation. The goal? Rebuilding the link between citizens, institutions and public spaces.",
  agenda_fr: 'Agenda', agenda_en: 'Agenda',
  see_all_fr: 'Voir toutes les actualités ›', see_all_en: 'View all news ›',
  sect_defis_label_fr: 'Structure Scientifique', sect_defis_label_en: 'Scientific Structure',
  sect_defis_title_fr: 'Les 4 Défis Scientifiques', sect_defis_title_en: 'The 4 Scientific Challenges',
  sect_defis_sub_fr: 'Chaque défi mobilise des méthodologies innovantes pour répondre aux enjeux démocratiques contemporains.',
  sect_defis_sub_en: 'Each challenge mobilises innovative methodologies to address contemporary democratic issues.',
  defi_lbl_fr: 'Défi', defi_lbl_en: 'Challenge',
  explore_fr: 'Explorer le défi ›', explore_en: 'Explore the challenge ›',
  baro_label_fr: 'Résultats & Données ouvertes', baro_label_en: 'Results & Open Data',
  baro_title_fr: 'Découvrir les résultats de recherche', baro_title_en: 'Discover the research results',
  baro_desc_fr: "Accédez à nos outils d'analyse interactive, aux publications en accès ouvert et aux données d'enquête. Le baromètre suit l'évolution des conceptions de la citoyenneté à travers 6 vagues d'enquêtes panélisées.",
  baro_desc_en: "Access our interactive analysis tools, open-access publications and survey data. The barometer tracks the evolution of conceptions of citizenship across 6 waves of panel surveys.",
  baro_btn1_fr: 'Voir les résultats',         baro_btn1_en: 'View results',
  baro_btn2_fr: 'Publications & Ressources',  baro_btn2_en: 'Publications & Resources',
  baro_chart_fr: 'Baromètre — Indice de confiance démocratique', baro_chart_en: 'Barometer — Democratic confidence index',
  consortium_lbl_fr: 'Consortium',             consortium_lbl_en: 'Consortium',
  consortium_title_fr: 'Un ancrage national fort', consortium_title_en: 'A strong national presence',
  partners_head_fr: 'Partenaires du consortium', partners_head_en: 'Consortium partners',
};

const PAGE_APROPOS = {
  about_h1_fr: 'À Propos du Projet DemoCIS', about_h1_en: 'About the DemoCIS Project',
  about_gov_fr: 'Gouvernance',               about_gov_en: 'Governance',
  about_gov_p_fr: "Le projet est piloté par un Comité de Pilotage institutionnel. La direction scientifique est assurée par Julien TALPIN, assisté d'Agnès de GEOFFROY, cheffe de projet.",
  about_gov_p_en: 'The project is steered by an institutional Steering Committee. Scientific leadership is provided by Julien TALPIN, assisted by Agnès de GEOFFROY, Project Manager.',
  about_coord_fr: 'Équipe Coordination',     about_coord_en: 'Coordination Team',
  about_copil_fr: 'Comité de Pilotage',      about_copil_en: 'Steering Committee',
  about_copil_p_fr: 'Le Copil réunit les responsables de chaque défi et les représentants des établissements partenaires pour assurer la coordination scientifique et institutionnelle du projet.',
  about_copil_p_en: 'The Steering Committee brings together the leaders of each challenge and representatives of partner institutions to ensure scientific and institutional coordination of the project.',
  about_ur_fr: 'Unités de Recherche',        about_ur_en: 'Research Units',
  about_consortium_fr: 'Consortium',          about_consortium_en: 'Consortium',
  about_finance_fr: 'Financement',            about_finance_en: 'Funding',
  about_finance_p_fr: "Ce projet, «ANR-24-RSHS-0001», est financé par France 2030 dans le cadre de l'appel à manifestation d'intérêt Programmes de recherche en sciences humaines et sociales lancé en 2024. Il est opéré par l'ANR pour la période 2025–2032.",
  about_finance_p_en: "This project, «ANR-24-RSHS-0001», is funded by France 2030 under the call for expressions of interest in Social Sciences and Humanities Research Programmes launched in 2024. It is operated by the ANR for the period 2025–2032.",
};

const PAGE_DEFIS = {
  defis_hero_lbl_fr: 'Structure scientifique',    defis_hero_lbl_en: 'Scientific structure',
  defis_hero_h1_fr: 'Les 4 Défis Scientifiques',  defis_hero_h1_en: 'The 4 Scientific Challenges',
  defis_hero_p_fr: 'DemoCIS est structuré autour de quatre défis qui articulent données quantitatives, qualitatives et corpus documentaires.',
  defis_hero_p_en: 'DemoCIS is structured around four challenges combining quantitative and qualitative data and documentary corpora.',
};

const PAGE_ACTUALITES = {
  actu_hero_lbl_fr: 'Projet DemoCIS',  actu_hero_lbl_en: 'DemoCIS Project',
  actu_hero_h1_fr: 'Actualités',       actu_hero_h1_en: 'News',
  actu_hero_p_fr: "Événements, séminaires, RDV ANR, appels à communications et offres d'emploi.",
  actu_hero_p_en: 'Events, seminars, ANR meetings, calls for papers and job openings.',
  upcoming_fr: 'Prochains événements', upcoming_en: 'Upcoming events',
  filter_type_fr: 'Filtrer par type',  filter_type_en: 'Filter by type',
  newsletter_fr: 'Newsletter',         newsletter_en: 'Newsletter',
  newsletter_p_fr: 'Recevez les actualités DemoCIS dans votre boîte mail.',
  newsletter_p_en: 'Receive DemoCIS news in your inbox.',
  newsletter_ph_fr: 'votre@email.fr',  newsletter_ph_en: 'your@email.com',
  subscribe_fr: "S'ABONNER",           subscribe_en: 'SUBSCRIBE',
};

const PAGE_RESULTATS = {
  results_lbl_fr: 'Résultats & Données ouvertes',          results_lbl_en: 'DemoCIS Project',
  results_h1_fr: 'Découvrir les résultats de recherche',   results_h1_en: 'Discover the research results',
  baro_live_fr: 'Baromètre de la Démocratie',              baro_live_en: 'Democracy Barometer',
  baro_live_p_fr: "Visualisez l'évolution des opinions et des pratiques démocratiques en France. Filtrez les résultats par vague d'enquête et par région.",
  baro_live_p_en: 'Visualise the evolution of democratic opinions and practices in France. Filter results by survey wave and region.',
  repos_h3_fr: 'Entrepôts de données', repos_h3_en: 'Data repositories',
  repos_p_fr: 'Jeux de données anonymisés déposés sur des entrepôts répondant aux principes FAIR.',
  repos_p_en: 'Anonymised datasets deposited in repositories following FAIR principles.',
  doc_h3_fr: 'Documentation',          doc_h3_en: 'Documentation',
};

const PAGE_RESSOURCES = {
  ress_lbl_fr: 'Projet DemoCIS',  ress_lbl_en: 'DemoCIS Project',
  ress_h1_fr: 'Ressources',       ress_h1_en: 'Resources',
  ress_p_fr: 'Publications, données, vidéos et outils pédagogiques produits par le consortium.',
  ress_p_en: 'Publications, data, videos and educational tools produced by the consortium.',
  aud0_fr: 'Tous publics', aud0_en: 'All audiences',
  aud1_fr: 'Chercheurs',   aud1_en: 'Researchers',
  aud2_fr: 'Partenaires',  aud2_en: 'Partners',
  hal_h3_fr: 'Toutes nos publications sur HAL', hal_h3_en: 'All our publications on HAL',
  hal_p_fr: "Retrouvez l'intégralité des travaux du consortium en accès ouvert sur la plateforme nationale HAL.",
  hal_p_en: 'Access the entire corpus of consortium work in open access on the national HAL platform.',
  hal_btn_fr: 'Accéder à HAL-DemoCIS',  hal_btn_en: 'Access HAL-DemoCIS',
  filter_theme_fr: 'Filtrer par thématique', filter_theme_en: 'Filter by theme',
  filter_labo_fr: 'Filtrer par laboratoire', filter_labo_en: 'Filter by laboratory',
};

const GLOBAL = {
  footer_nav_fr: 'Navigation',     footer_nav_en: 'Navigation',
  footer_open_fr: 'Open Science',  footer_open_en: 'Open Science',
  footer_press_fr: 'Espace Presse', footer_press_en: 'Press Room',
  footer_press_p_fr: 'Communiqués, dossiers de presse et ressources visuelles.',
  footer_press_p_en: 'Press releases, press kits and visual resources.',
  footer_press_btn_fr: 'TÉLÉCHARGER LE KIT MÉDIA', footer_press_btn_en: 'DOWNLOAD MEDIA KIT',
  footer_funding_fr: "Ce projet, « ANR-24-RSHS-0001 », est financé par France 2030 dans le cadre de l'appel à manifestation d'intérêt Programmes de recherche en sciences humaines et sociales lancé en 2024.",
  footer_funding_en: "This project, «ANR-24-RSHS-0001», is funded by France 2030 under the call for expressions of interest in Social Sciences and Humanities Research Programmes launched in 2024.",
  legal1_fr: '© 2025–2032 PROJET DEMOCIS',  legal1_en: '© 2025–2032 DEMOCIS PROJECT',
  legal2_fr: 'Mentions légales',             legal2_en: 'Legal notices',
  legal3_fr: 'Confidentialité',              legal3_en: 'Privacy',
  legal4_fr: 'Accessibilité (RGAA)',         legal4_en: 'Accessibility (WCAG)',
  intranet_h1_fr: 'Intranet Projet',         intranet_h1_en: 'Project Intranet',
  intranet_sub_fr: "Accès restreint à l'équipe projet DemoCIS",
  intranet_sub_en: 'Restricted access for the DemoCIS project team',
  intranet_login_fr: 'Identifiant institutionnel', intranet_login_en: 'Institutional identifier',
  intranet_login_ph_fr: 'prénom.nom@univ-lille.fr', intranet_login_ph_en: 'firstname.lastname@univ-lille.fr',
  intranet_pass_fr: 'Mot de passe',  intranet_pass_en: 'Password',
  intranet_btn_fr: 'SE CONNECTER',   intranet_btn_en: 'LOG IN',
  intranet_note_fr: "Vous n'avez pas accès ? Contactez l'administrateur système (MESHS).",
  intranet_note_en: 'No access? Contact the system administrator (MESHS).',
};

async function main() {
  console.log('🔑 Logging in…');
  const jwt = await adminJwt();

  const pages = [
    ['api::navigation.navigation',         NAVIGATION],
    ['api::page-accueil.page-accueil',     PAGE_ACCUEIL],
    ['api::page-apropos.page-apropos',     PAGE_APROPOS],
    ['api::page-defis.page-defis',         PAGE_DEFIS],
    ['api::page-actualites.page-actualites', PAGE_ACTUALITES],
    ['api::page-resultats.page-resultats', PAGE_RESULTATS],
    ['api::page-ressources.page-ressources', PAGE_RESSOURCES],
    ['api::global.global',                 GLOBAL],
  ];

  console.log('\n📝 Seeding page single types…');
  for (const [uid, data] of pages) {
    await seedSingleType(jwt, uid, data);
  }

  console.log('\n✅ Done.');
}

main().catch(err => { console.error(err); process.exit(1); });
