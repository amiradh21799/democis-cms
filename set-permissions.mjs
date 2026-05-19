/**
 * Set public (read-only) permissions for all DemoCIS content types.
 * Usage: node set-permissions.mjs <email> <password>
 */
const STRAPI = 'http://localhost:1337';
const [,, email, password] = process.argv;

if (!email || !password) {
  console.error('Usage: node set-permissions.mjs <email> <password>');
  process.exit(1);
}

const auth = await fetch(`${STRAPI}/admin/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password }),
}).then(r => r.json());

if (!auth.data?.token) { console.error('Login failed:', auth); process.exit(1); }
const token = auth.data.token;
console.log('✓ Connecté');

const roleRes = await fetch(`${STRAPI}/users-permissions/roles/2`, {
  headers: { Authorization: `Bearer ${token}` },
}).then(r => r.json());

const perms = roleRes.role?.permissions || {};
console.log('✓ Rôle Public récupéré');

// Namespace key = api::<folder> (Strapi v5 format — no controller appended)
const toEnable = {
  // Single types — pages
  'api::navigation':        { 'navigation':     ['find'] },
  'api::page-accueil':      { 'page-accueil':   ['find'] },
  'api::page-apropos':      { 'page-apropos':   ['find'] },
  'api::page-defis':        { 'page-defis':     ['find'] },
  'api::page-actualites':   { 'page-actualites':['find'] },
  'api::page-resultats':    { 'page-resultats': ['find'] },
  'api::page-ressources':   { 'page-ressources':['find'] },
  'api::global':            { 'global':         ['find'] },
  'api::site-setting':      { 'site-setting':   ['find'] },
  // Collection types
  'api::partenaire':        { 'partenaire':     ['find', 'findOne'] },
  'api::defi':              { 'defi':           ['find', 'findOne'] },
  'api::agenda-item':       { 'agenda-item':    ['find', 'findOne'] },
  'api::ticker-item':       { 'ticker-item':    ['find', 'findOne'] },
  'api::article':           { 'article':        ['find', 'findOne'] },
  'api::researcher':        { 'researcher':     ['find', 'findOne'] },
};

for (const [ns, ctrls] of Object.entries(toEnable)) {
  if (!perms[ns]) perms[ns] = { controllers: {} };
  if (!perms[ns].controllers) perms[ns].controllers = {};
  for (const [ctrl, actions] of Object.entries(ctrls)) {
    if (!perms[ns].controllers[ctrl]) perms[ns].controllers[ctrl] = {};
    for (const act of actions) {
      perms[ns].controllers[ctrl][act] = { enabled: true, policy: '' };
    }
  }
}

const updateRes = await fetch(`${STRAPI}/users-permissions/roles/2`, {
  method: 'PUT',
  headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
  body: JSON.stringify({ permissions: perms }),
}).then(r => r.json());

console.log(updateRes.ok !== false ? '✓ Permissions mises à jour' : '✗ Erreur: ' + JSON.stringify(updateRes).slice(0, 200));

const checks = [
  ['/api/navigation', 'Navigation'],
  ['/api/page-accueil', 'Page Accueil'],
  ['/api/page-apropos', 'Page À Propos'],
  ['/api/page-defis', 'Page Défis'],
  ['/api/page-actualites', 'Page Actualités'],
  ['/api/page-resultats', 'Page Résultats'],
  ['/api/page-ressources', 'Page Ressources'],
  ['/api/global', 'Footer & Intranet'],
  ['/api/site-setting?populate=*', 'Médias du site'],
  ['/api/partenaires', 'Partenaires'],
  ['/api/defis', 'Défis'],
  ['/api/agenda-items', 'Agenda'],
  ['/api/ticker-items', 'Ticker'],
];

console.log('\n→ Vérification:');
for (const [path, label] of checks) {
  const d = await fetch(`${STRAPI}${path}`).then(r => r.json()).catch(e => ({ error: { message: e.message } }));
  if (d.error) console.log(`  ${label}: ✗ ${d.error.message}`);
  else console.log(`  ${label}: ✓`);
}
