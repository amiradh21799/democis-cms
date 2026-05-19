/**
 * Met à jour uniquement les couleurs des 4 défis dans Strapi.
 * Usage: node update-defis-colors.mjs <email> <password>
 */

const STRAPI = 'http://localhost:1337';
const [,, email, password] = process.argv;

if (!email || !password) {
  console.error('Usage: node update-defis-colors.mjs <email> <password>');
  process.exit(1);
}

const COLORS = {
  1: '#7e2729',
  2: '#cfb13a',
  3: '#fef5df',
  4: '#3a3930',
};

const auth = await fetch(`${STRAPI}/admin/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password }),
}).then(r => r.json());

if (!auth.data?.token) { console.error('Login failed:', auth); process.exit(1); }
const token = auth.data.token;
console.log('✓ Connecté');

const defis = await fetch(`${STRAPI}/content-manager/collection-types/api::defi.defi?pageSize=10&sort=numero:asc`, {
  headers: { Authorization: `Bearer ${token}` },
}).then(r => r.json());

if (!defis.results?.length) {
  console.error('Aucun défi trouvé. Lance d\'abord seed-media.mjs.');
  process.exit(1);
}

console.log(`\n→ Mise à jour des couleurs (${defis.results.length} défis trouvés)...`);

for (const d of defis.results) {
  const couleur = COLORS[d.numero];
  if (!couleur) { console.warn(`  ✗ Défi ${d.numero} — numéro inconnu`); continue; }
  const docId = d.documentId;
  const res = await fetch(`${STRAPI}/content-manager/collection-types/api::defi.defi/${docId}`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ couleur }),
  }).then(r => r.json());
  const ok = res.data?.id ?? res.id;
  if (ok) console.log(`  ✓ Défi ${d.numero} → ${couleur}`);
  else console.warn(`  ✗ Défi ${d.numero}:`, JSON.stringify(res).slice(0, 100));
}

console.log('\n✅ Couleurs mises à jour. Redémarre Strapi si la page ne reflète pas le changement.');
