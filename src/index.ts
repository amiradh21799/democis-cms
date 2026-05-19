import type { Core } from '@strapi/strapi';

// Content types accessible publiquement en lecture (sans token)
const PUBLIC_READ_APIS = [
  'api::article.article',
  'api::agenda-item.agenda-item',
  'api::defi.defi',
  'api::researcher.researcher',
  'api::partenaire.partenaire',
  'api::ticker-item.ticker-item',
  'api::navigation.navigation',
  'api::page-accueil.page-accueil',
  'api::page-apropos.page-apropos',
  'api::page-defis.page-defis',
  'api::page-actualites.page-actualites',
  'api::page-resultats.page-resultats',
  'api::page-ressources.page-ressources',
  'api::global.global',
  'api::site-setting.site-setting',
  'api::chiffres-cles.chiffres-cles',
  'api::publication.publication',
];

export default {
  register({ strapi }: { strapi: Core.Strapi }) {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    // Accorde l'accès public en lecture au démarrage si pas encore configuré
    const publicRole = await strapi
      .query('plugin::users-permissions.role')
      .findOne({ where: { type: 'public' }, populate: ['permissions'] });

    if (!publicRole) return;

    const existingPerms = new Set(
      (publicRole.permissions as Array<{ action: string }>).map(p => p.action)
    );

    const toCreate: Array<{ action: string; role: number }> = [];

    for (const uid of PUBLIC_READ_APIS) {
      for (const action of ['find', 'findOne']) {
        const key = `${uid}.${action}`;
        if (!existingPerms.has(key)) {
          toCreate.push({ action: key, role: publicRole.id });
        }
      }
    }

    if (toCreate.length > 0) {
      await strapi.query('plugin::users-permissions.permission').createMany({
        data: toCreate,
      });
      strapi.log.info(`[DemoCIS] Accès public accordé à ${toCreate.length} endpoints`);
    }
  },
};
