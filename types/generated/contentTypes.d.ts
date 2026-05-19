import type { Schema, Struct } from '@strapi/strapi';

export interface AdminApiToken extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_api_tokens';
  info: {
    description: '';
    displayName: 'Api Token';
    name: 'Api Token';
    pluralName: 'api-tokens';
    singularName: 'api-token';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    accessKey: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    adminPermissions: Schema.Attribute.Relation<
      'oneToMany',
      'admin::permission'
    >;
    adminUserOwner: Schema.Attribute.Relation<'manyToOne', 'admin::user'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }> &
      Schema.Attribute.DefaultTo<''>;
    encryptedKey: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    expiresAt: Schema.Attribute.DateTime;
    kind: Schema.Attribute.Enumeration<['content-api', 'admin']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'content-api'>;
    lastUsedAt: Schema.Attribute.DateTime;
    lifespan: Schema.Attribute.BigInteger;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::api-token'> &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Schema.Attribute.Relation<
      'oneToMany',
      'admin::api-token-permission'
    >;
    publishedAt: Schema.Attribute.DateTime;
    type: Schema.Attribute.Enumeration<['read-only', 'full-access', 'custom']> &
      Schema.Attribute.DefaultTo<'read-only'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminApiTokenPermission extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_api_token_permissions';
  info: {
    description: '';
    displayName: 'API Token Permission';
    name: 'API Token Permission';
    pluralName: 'api-token-permissions';
    singularName: 'api-token-permission';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'admin::api-token-permission'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    token: Schema.Attribute.Relation<'manyToOne', 'admin::api-token'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminPermission extends Struct.CollectionTypeSchema {
  collectionName: 'admin_permissions';
  info: {
    description: '';
    displayName: 'Permission';
    name: 'Permission';
    pluralName: 'permissions';
    singularName: 'permission';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    actionParameters: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
    apiToken: Schema.Attribute.Relation<'manyToOne', 'admin::api-token'>;
    conditions: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<[]>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::permission'> &
      Schema.Attribute.Private;
    properties: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
    publishedAt: Schema.Attribute.DateTime;
    role: Schema.Attribute.Relation<'manyToOne', 'admin::role'>;
    subject: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminRole extends Struct.CollectionTypeSchema {
  collectionName: 'admin_roles';
  info: {
    description: '';
    displayName: 'Role';
    name: 'Role';
    pluralName: 'roles';
    singularName: 'role';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    code: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::role'> &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Schema.Attribute.Relation<'oneToMany', 'admin::permission'>;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    users: Schema.Attribute.Relation<'manyToMany', 'admin::user'>;
  };
}

export interface AdminSession extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_sessions';
  info: {
    description: 'Session Manager storage';
    displayName: 'Session';
    name: 'Session';
    pluralName: 'sessions';
    singularName: 'session';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    absoluteExpiresAt: Schema.Attribute.DateTime & Schema.Attribute.Private;
    childId: Schema.Attribute.String & Schema.Attribute.Private;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    deviceId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private;
    expiresAt: Schema.Attribute.DateTime &
      Schema.Attribute.Required &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::session'> &
      Schema.Attribute.Private;
    origin: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    sessionId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private &
      Schema.Attribute.Unique;
    status: Schema.Attribute.String & Schema.Attribute.Private;
    type: Schema.Attribute.String & Schema.Attribute.Private;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    userId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private;
  };
}

export interface AdminTransferToken extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_transfer_tokens';
  info: {
    description: '';
    displayName: 'Transfer Token';
    name: 'Transfer Token';
    pluralName: 'transfer-tokens';
    singularName: 'transfer-token';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    accessKey: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }> &
      Schema.Attribute.DefaultTo<''>;
    expiresAt: Schema.Attribute.DateTime;
    lastUsedAt: Schema.Attribute.DateTime;
    lifespan: Schema.Attribute.BigInteger;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'admin::transfer-token'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Schema.Attribute.Relation<
      'oneToMany',
      'admin::transfer-token-permission'
    >;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminTransferTokenPermission
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_transfer_token_permissions';
  info: {
    description: '';
    displayName: 'Transfer Token Permission';
    name: 'Transfer Token Permission';
    pluralName: 'transfer-token-permissions';
    singularName: 'transfer-token-permission';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'admin::transfer-token-permission'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    token: Schema.Attribute.Relation<'manyToOne', 'admin::transfer-token'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminUser extends Struct.CollectionTypeSchema {
  collectionName: 'admin_users';
  info: {
    description: '';
    displayName: 'User';
    name: 'User';
    pluralName: 'users';
    singularName: 'user';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    apiTokens: Schema.Attribute.Relation<'oneToMany', 'admin::api-token'> &
      Schema.Attribute.Private;
    blocked: Schema.Attribute.Boolean &
      Schema.Attribute.Private &
      Schema.Attribute.DefaultTo<false>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    email: Schema.Attribute.Email &
      Schema.Attribute.Required &
      Schema.Attribute.Private &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    firstname: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    isActive: Schema.Attribute.Boolean &
      Schema.Attribute.Private &
      Schema.Attribute.DefaultTo<false>;
    lastname: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::user'> &
      Schema.Attribute.Private;
    password: Schema.Attribute.Password &
      Schema.Attribute.Private &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    preferedLanguage: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    registrationToken: Schema.Attribute.String & Schema.Attribute.Private;
    resetPasswordToken: Schema.Attribute.String & Schema.Attribute.Private;
    roles: Schema.Attribute.Relation<'manyToMany', 'admin::role'> &
      Schema.Attribute.Private;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    username: Schema.Attribute.String;
  };
}

export interface ApiActualiteActualite extends Struct.CollectionTypeSchema {
  collectionName: 'actualites';
  info: {
    description: "Articles d'actualit\u00E9, \u00E9v\u00E9nements, s\u00E9minaires, appels \u00E0 communications";
    displayName: 'Actualit\u00E9';
    pluralName: 'actualites';
    singularName: 'actualite';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    categorie: Schema.Attribute.Enumeration<
      ['event', 'seminar', 'recruitment', 'call', 'news', 'anr']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'news'>;
    corps_en: Schema.Attribute.Blocks;
    corps_fr: Schema.Attribute.Blocks;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    cycle_texte_en: Schema.Attribute.RichText;
    cycle_texte_fr: Schema.Attribute.RichText;
    cycle_titre_en: Schema.Attribute.String;
    cycle_titre_fr: Schema.Attribute.String;
    cycle_url: Schema.Attribute.String;
    date_affichage_en: Schema.Attribute.String;
    date_affichage_fr: Schema.Attribute.String;
    date_tri: Schema.Attribute.Date;
    encart: Schema.Attribute.Component<'shared.encart-bilingue', false>;
    etiquette_defi: Schema.Attribute.String;
    extrait_en: Schema.Attribute.RichText;
    extrait_fr: Schema.Attribute.RichText & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    langue_evenement: Schema.Attribute.String;
    lien_externe: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    lien_label_en: Schema.Attribute.String;
    lien_label_fr: Schema.Attribute.String;
    lien_url: Schema.Attribute.String;
    lieu: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::actualite.actualite'
    > &
      Schema.Attribute.Private;
    mis_en_avant: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    publishedAt: Schema.Attribute.DateTime;
    titre_en: Schema.Attribute.String;
    titre_fr: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiAgendaItemAgendaItem extends Struct.CollectionTypeSchema {
  collectionName: 'agenda_items';
  info: {
    description: "\u00C9v\u00E9nements de l'agenda DemoCIS";
    displayName: '\u00C9v\u00E9nement agenda';
    pluralName: 'agenda-items';
    singularName: 'agenda-item';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    categorie_css: Schema.Attribute.String;
    categorie_en: Schema.Attribute.String;
    categorie_fr: Schema.Attribute.String;
    couleur: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    date: Schema.Attribute.Date & Schema.Attribute.Required;
    defi_num: Schema.Attribute.Integer;
    description_en: Schema.Attribute.RichText;
    description_fr: Schema.Attribute.RichText;
    hot: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    icone: Schema.Attribute.String;
    lieu: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::agenda-item.agenda-item'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    titre_en: Schema.Attribute.String;
    titre_fr: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiArticleArticle extends Struct.CollectionTypeSchema {
  collectionName: 'articles';
  info: {
    description: 'Articles de news, \u00E9v\u00E9nements, s\u00E9minaires, appels \u00E0 communication';
    displayName: 'Actualit\u00E9';
    pluralName: 'articles';
    singularName: 'article';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    badge_en: Schema.Attribute.String;
    badge_fr: Schema.Attribute.String;
    body_en: Schema.Attribute.JSON;
    body_fr: Schema.Attribute.JSON;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    date: Schema.Attribute.Date;
    date_display: Schema.Attribute.String;
    defi_tag: Schema.Attribute.String;
    description_en: Schema.Attribute.RichText;
    description_fr: Schema.Attribute.RichText;
    end_date: Schema.Attribute.Date;
    event_language: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::article.article'
    > &
      Schema.Attribute.Private;
    location: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    title_en: Schema.Attribute.String;
    title_fr: Schema.Attribute.String & Schema.Attribute.Required;
    type: Schema.Attribute.Enumeration<
      ['news', 'event', 'seminar', 'cfp', 'job', 'publication']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'news'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    url: Schema.Attribute.String;
    url_label_en: Schema.Attribute.String;
    url_label_fr: Schema.Attribute.String;
  };
}

export interface ApiChiffresClesChiffresCles extends Struct.SingleTypeSchema {
  collectionName: 'chiffres_cles';
  info: {
    description: "Les 4 statistiques affich\u00E9es sur la page d'accueil (financement, dur\u00E9e, partenaires, chercheurs)";
    displayName: 'Chiffres cl\u00E9s';
    pluralName: 'chiffres-cles-list';
    singularName: 'chiffres-cles';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::chiffres-cles.chiffres-cles'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    stat1_label_en: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Funded by France 2030'>;
    stat1_label_fr: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Financ\u00E9s par France 2030'>;
    stat1_unite_en: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'M\u20AC'>;
    stat1_unite_fr: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'M\u20AC'>;
    stat1_valeur: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<9>;
    stat2_label_en: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Project duration'>;
    stat2_label_fr: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Dur\u00E9e du projet'>;
    stat2_unite_en: Schema.Attribute.String & Schema.Attribute.DefaultTo<'yrs'>;
    stat2_unite_fr: Schema.Attribute.String & Schema.Attribute.DefaultTo<'ans'>;
    stat2_valeur: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<7>;
    stat3_label_en: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Partner institutions'>;
    stat3_label_fr: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'\u00C9tablissements partenaires'>;
    stat3_unite_en: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    stat3_unite_fr: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    stat3_valeur: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<8>;
    stat4_label_en: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Researchers'>;
    stat4_label_fr: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Chercheur\u00B7ses'>;
    stat4_unite_en: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    stat4_unite_fr: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
    stat4_valeur: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<336>;
    titre_en: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Key figures'>;
    titre_fr: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Chiffres cl\u00E9s'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiDefiDefi extends Struct.CollectionTypeSchema {
  collectionName: 'defis';
  info: {
    description: 'Les 4 d\u00E9fis scientifiques du programme DemoCIS';
    displayName: 'D\u00E9fi scientifique';
    pluralName: 'defis';
    singularName: 'defi';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    actions: Schema.Attribute.Component<'shared.action-bilingue', true>;
    couleur: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description_complete_en: Schema.Attribute.RichText;
    description_complete_fr: Schema.Attribute.RichText;
    description_en: Schema.Attribute.RichText;
    description_fr: Schema.Attribute.RichText & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'api::defi.defi'> &
      Schema.Attribute.Private;
    numero: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 4;
          min: 1;
        },
        number
      >;
    publishedAt: Schema.Attribute.DateTime;
    sous_titre_en: Schema.Attribute.String;
    sous_titre_fr: Schema.Attribute.String;
    titre_en: Schema.Attribute.String;
    titre_fr: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiEvenementEvenement extends Struct.CollectionTypeSchema {
  collectionName: 'evenements';
  info: {
    description: "Entr\u00E9es de l'agenda affich\u00E9 en sidebar et sur la home";
    displayName: '\u00C9v\u00E9nement (Agenda)';
    pluralName: 'evenements';
    singularName: 'evenement';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    date_tri: Schema.Attribute.Date & Schema.Attribute.Required;
    etiquette: Schema.Attribute.String & Schema.Attribute.Required;
    jour: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 2;
      }>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::evenement.evenement'
    > &
      Schema.Attribute.Private;
    mois_en: Schema.Attribute.String;
    mois_fr: Schema.Attribute.String & Schema.Attribute.Required;
    nom_en: Schema.Attribute.String;
    nom_fr: Schema.Attribute.String & Schema.Attribute.Required;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    urgent: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface ApiGlobalGlobal extends Struct.SingleTypeSchema {
  collectionName: 'global';
  info: {
    description: 'Footer, mentions l\u00E9gales et textes de la page Intranet';
    displayName: 'Footer & Intranet';
    pluralName: 'globals';
    singularName: 'global';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    footer_funding_en: Schema.Attribute.RichText;
    footer_funding_fr: Schema.Attribute.RichText;
    footer_nav_en: Schema.Attribute.String;
    footer_nav_fr: Schema.Attribute.String;
    footer_open_en: Schema.Attribute.String;
    footer_open_fr: Schema.Attribute.String;
    footer_press_btn_en: Schema.Attribute.String;
    footer_press_btn_fr: Schema.Attribute.String;
    footer_press_en: Schema.Attribute.String;
    footer_press_fr: Schema.Attribute.String;
    footer_press_p_en: Schema.Attribute.RichText;
    footer_press_p_fr: Schema.Attribute.RichText;
    intranet_btn_en: Schema.Attribute.String;
    intranet_btn_fr: Schema.Attribute.String;
    intranet_h1_en: Schema.Attribute.String;
    intranet_h1_fr: Schema.Attribute.String;
    intranet_login_en: Schema.Attribute.String;
    intranet_login_fr: Schema.Attribute.String;
    intranet_login_ph_en: Schema.Attribute.String;
    intranet_login_ph_fr: Schema.Attribute.String;
    intranet_note_en: Schema.Attribute.RichText;
    intranet_note_fr: Schema.Attribute.RichText;
    intranet_pass_en: Schema.Attribute.String;
    intranet_pass_fr: Schema.Attribute.String;
    intranet_sub_en: Schema.Attribute.RichText;
    intranet_sub_fr: Schema.Attribute.RichText;
    legal1_en: Schema.Attribute.String;
    legal1_fr: Schema.Attribute.String;
    legal2_en: Schema.Attribute.String;
    legal2_fr: Schema.Attribute.String;
    legal3_en: Schema.Attribute.String;
    legal3_fr: Schema.Attribute.String;
    legal4_en: Schema.Attribute.String;
    legal4_fr: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::global.global'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiNavigationNavigation extends Struct.SingleTypeSchema {
  collectionName: 'navigation';
  info: {
    description: 'Liens de navigation, libell\u00E9s de recherche et textes communs \u00E0 tout le site';
    displayName: 'Navigation & Recherche';
    pluralName: 'navigations';
    singularName: 'navigation';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    ext_link_en: Schema.Attribute.String;
    ext_link_fr: Schema.Attribute.String;
    hover_hint_en: Schema.Attribute.String;
    hover_hint_fr: Schema.Attribute.String;
    intranet_link_en: Schema.Attribute.String;
    intranet_link_fr: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::navigation.navigation'
    > &
      Schema.Attribute.Private;
    nav_about_en: Schema.Attribute.String;
    nav_about_fr: Schema.Attribute.String;
    nav_actu_en: Schema.Attribute.String;
    nav_actu_fr: Schema.Attribute.String;
    nav_convention_en: Schema.Attribute.String;
    nav_convention_fr: Schema.Attribute.String;
    nav_defis_en: Schema.Attribute.String;
    nav_defis_fr: Schema.Attribute.String;
    nav_home_en: Schema.Attribute.String;
    nav_home_fr: Schema.Attribute.String;
    nav_ressources_en: Schema.Attribute.String;
    nav_ressources_fr: Schema.Attribute.String;
    nav_results_en: Schema.Attribute.String;
    nav_results_fr: Schema.Attribute.String;
    no_results_en: Schema.Attribute.String;
    no_results_fr: Schema.Attribute.String;
    partner_many_en: Schema.Attribute.String;
    partner_many_fr: Schema.Attribute.String;
    partner_one_en: Schema.Attribute.String;
    partner_one_fr: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    read_more_en: Schema.Attribute.String;
    read_more_fr: Schema.Attribute.String;
    read_more_short_en: Schema.Attribute.String;
    read_more_short_fr: Schema.Attribute.String;
    results_p_en: Schema.Attribute.String;
    results_p_fr: Schema.Attribute.String;
    results_s_en: Schema.Attribute.String;
    results_s_fr: Schema.Attribute.String;
    search_hint_title_en: Schema.Attribute.String;
    search_hint_title_fr: Schema.Attribute.String;
    search_ph_en: Schema.Attribute.String;
    search_ph_fr: Schema.Attribute.String;
    search_tip_en: Schema.Attribute.String;
    search_tip_fr: Schema.Attribute.String;
    try_other_en: Schema.Attribute.String;
    try_other_fr: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiPageAccueilPageAccueil extends Struct.SingleTypeSchema {
  collectionName: 'page_accueil';
  info: {
    description: "Tous les textes de la page d'accueil : hero, intro, d\u00E9fis, barom\u00E8tre, consortium";
    displayName: 'Page Accueil';
    pluralName: 'page-accueils';
    singularName: 'page-accueil';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    agenda_en: Schema.Attribute.String;
    agenda_fr: Schema.Attribute.String;
    baro_btn1_en: Schema.Attribute.String;
    baro_btn1_fr: Schema.Attribute.String;
    baro_btn2_en: Schema.Attribute.String;
    baro_btn2_fr: Schema.Attribute.String;
    baro_chart_en: Schema.Attribute.String;
    baro_chart_fr: Schema.Attribute.String;
    baro_desc_en: Schema.Attribute.RichText;
    baro_desc_fr: Schema.Attribute.RichText;
    baro_label_en: Schema.Attribute.String;
    baro_label_fr: Schema.Attribute.String;
    baro_title_en: Schema.Attribute.String;
    baro_title_fr: Schema.Attribute.String;
    consortium_lbl_en: Schema.Attribute.String;
    consortium_lbl_fr: Schema.Attribute.String;
    consortium_title_en: Schema.Attribute.String;
    consortium_title_fr: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    defi_lbl_en: Schema.Attribute.String;
    defi_lbl_fr: Schema.Attribute.String;
    explore_en: Schema.Attribute.String;
    explore_fr: Schema.Attribute.String;
    hero_btn1_en: Schema.Attribute.String;
    hero_btn1_fr: Schema.Attribute.String;
    hero_btn2_en: Schema.Attribute.String;
    hero_btn2_fr: Schema.Attribute.String;
    hero_more_en: Schema.Attribute.String;
    hero_more_fr: Schema.Attribute.String;
    hero_sub_en: Schema.Attribute.RichText;
    hero_sub_fr: Schema.Attribute.RichText;
    hero_title_en: Schema.Attribute.String;
    hero_title_fr: Schema.Attribute.String;
    intro_h2_en: Schema.Attribute.String;
    intro_h2_fr: Schema.Attribute.String;
    intro_p_en: Schema.Attribute.RichText;
    intro_p_fr: Schema.Attribute.RichText;
    intro_p2_en: Schema.Attribute.RichText;
    intro_p2_fr: Schema.Attribute.RichText;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::page-accueil.page-accueil'
    > &
      Schema.Attribute.Private;
    partners_head_en: Schema.Attribute.String;
    partners_head_fr: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    sect_about_en: Schema.Attribute.String;
    sect_about_fr: Schema.Attribute.String;
    sect_defis_label_en: Schema.Attribute.String;
    sect_defis_label_fr: Schema.Attribute.String;
    sect_defis_sub_en: Schema.Attribute.RichText;
    sect_defis_sub_fr: Schema.Attribute.RichText;
    sect_defis_title_en: Schema.Attribute.String;
    sect_defis_title_fr: Schema.Attribute.String;
    see_all_en: Schema.Attribute.String;
    see_all_fr: Schema.Attribute.String;
    ticker_more_en: Schema.Attribute.String;
    ticker_more_fr: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiPageActualitesPageActualites
  extends Struct.SingleTypeSchema {
  collectionName: 'page_actualites';
  info: {
    description: 'Textes de la page Actualit\u00E9s : hero, newsletter, filtres';
    displayName: 'Page Actualit\u00E9s';
    pluralName: 'page-actualites-list';
    singularName: 'page-actualites';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    actu_hero_h1_en: Schema.Attribute.String;
    actu_hero_h1_fr: Schema.Attribute.String;
    actu_hero_lbl_en: Schema.Attribute.String;
    actu_hero_lbl_fr: Schema.Attribute.String;
    actu_hero_p_en: Schema.Attribute.RichText;
    actu_hero_p_fr: Schema.Attribute.RichText;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    filter_type_en: Schema.Attribute.String;
    filter_type_fr: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::page-actualites.page-actualites'
    > &
      Schema.Attribute.Private;
    newsletter_en: Schema.Attribute.String;
    newsletter_fr: Schema.Attribute.String;
    newsletter_p_en: Schema.Attribute.RichText;
    newsletter_p_fr: Schema.Attribute.RichText;
    newsletter_ph_en: Schema.Attribute.String;
    newsletter_ph_fr: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    subscribe_en: Schema.Attribute.String;
    subscribe_fr: Schema.Attribute.String;
    upcoming_en: Schema.Attribute.String;
    upcoming_fr: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiPageAproposPageApropos extends Struct.SingleTypeSchema {
  collectionName: 'page_apropos';
  info: {
    description: 'Tous les textes de la page \u00C0 Propos : gouvernance, copil, financement';
    displayName: 'Page \u00C0 Propos';
    pluralName: 'page-apropos-list';
    singularName: 'page-apropos';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    about_consortium_en: Schema.Attribute.String;
    about_consortium_fr: Schema.Attribute.String;
    about_coord_en: Schema.Attribute.String;
    about_coord_fr: Schema.Attribute.String;
    about_copil_en: Schema.Attribute.String;
    about_copil_fr: Schema.Attribute.String;
    about_copil_p_en: Schema.Attribute.RichText;
    about_copil_p_fr: Schema.Attribute.RichText;
    about_finance_en: Schema.Attribute.String;
    about_finance_fr: Schema.Attribute.String;
    about_finance_p_en: Schema.Attribute.RichText;
    about_finance_p_fr: Schema.Attribute.RichText;
    about_gov_en: Schema.Attribute.String;
    about_gov_fr: Schema.Attribute.String;
    about_gov_p_en: Schema.Attribute.RichText;
    about_gov_p_fr: Schema.Attribute.RichText;
    about_h1_en: Schema.Attribute.String;
    about_h1_fr: Schema.Attribute.String;
    about_ur_en: Schema.Attribute.String;
    about_ur_fr: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::page-apropos.page-apropos'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiPageDefisPageDefis extends Struct.SingleTypeSchema {
  collectionName: 'page_defis';
  info: {
    description: 'Textes de la page Les 4 D\u00E9fis Scientifiques';
    displayName: 'Page Les D\u00E9fis';
    pluralName: 'page-defis-list';
    singularName: 'page-defis';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    defis_hero_h1_en: Schema.Attribute.String;
    defis_hero_h1_fr: Schema.Attribute.String;
    defis_hero_lbl_en: Schema.Attribute.String;
    defis_hero_lbl_fr: Schema.Attribute.String;
    defis_hero_p_en: Schema.Attribute.RichText;
    defis_hero_p_fr: Schema.Attribute.RichText;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::page-defis.page-defis'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiPageRessourcesPageRessources
  extends Struct.SingleTypeSchema {
  collectionName: 'page_ressources';
  info: {
    description: 'Textes de la page Ressources : publications, HAL, filtres, audiences';
    displayName: 'Page Ressources';
    pluralName: 'page-ressources-list';
    singularName: 'page-ressources';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    aud0_en: Schema.Attribute.String;
    aud0_fr: Schema.Attribute.String;
    aud1_en: Schema.Attribute.String;
    aud1_fr: Schema.Attribute.String;
    aud2_en: Schema.Attribute.String;
    aud2_fr: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    filter_labo_en: Schema.Attribute.String;
    filter_labo_fr: Schema.Attribute.String;
    filter_theme_en: Schema.Attribute.String;
    filter_theme_fr: Schema.Attribute.String;
    hal_btn_en: Schema.Attribute.String;
    hal_btn_fr: Schema.Attribute.String;
    hal_h3_en: Schema.Attribute.String;
    hal_h3_fr: Schema.Attribute.String;
    hal_p_en: Schema.Attribute.RichText;
    hal_p_fr: Schema.Attribute.RichText;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::page-ressources.page-ressources'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    ress_h1_en: Schema.Attribute.String;
    ress_h1_fr: Schema.Attribute.String;
    ress_lbl_en: Schema.Attribute.String;
    ress_lbl_fr: Schema.Attribute.String;
    ress_p_en: Schema.Attribute.RichText;
    ress_p_fr: Schema.Attribute.RichText;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiPageResultatsPageResultats extends Struct.SingleTypeSchema {
  collectionName: 'page_resultats';
  info: {
    description: 'Textes de la page R\u00E9sultats : barom\u00E8tre, entrep\u00F4ts de donn\u00E9es, documentation';
    displayName: 'Page R\u00E9sultats';
    pluralName: 'page-resultats-list';
    singularName: 'page-resultats';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    baro_live_en: Schema.Attribute.String;
    baro_live_fr: Schema.Attribute.String;
    baro_live_p_en: Schema.Attribute.RichText;
    baro_live_p_fr: Schema.Attribute.RichText;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    doc_h3_en: Schema.Attribute.String;
    doc_h3_fr: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::page-resultats.page-resultats'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    repos_h3_en: Schema.Attribute.String;
    repos_h3_fr: Schema.Attribute.String;
    repos_p_en: Schema.Attribute.RichText;
    repos_p_fr: Schema.Attribute.RichText;
    results_h1_en: Schema.Attribute.String;
    results_h1_fr: Schema.Attribute.String;
    results_lbl_en: Schema.Attribute.String;
    results_lbl_fr: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiPartenairePartenaire extends Struct.CollectionTypeSchema {
  collectionName: 'partenaires';
  info: {
    description: 'Logos et liens des \u00E9tablissements partenaires du consortium';
    displayName: 'Partenaire';
    pluralName: 'partenaires';
    singularName: 'partenaire';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    abreviation: Schema.Attribute.String;
    couleur: Schema.Attribute.String & Schema.Attribute.DefaultTo<'#7e2429'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    laboratoire: Schema.Attribute.String;
    lat: Schema.Attribute.Decimal;
    lng: Schema.Attribute.Decimal;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::partenaire.partenaire'
    > &
      Schema.Attribute.Private;
    logo: Schema.Attribute.Media<'images'>;
    national: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    nom: Schema.Attribute.String & Schema.Attribute.Required;
    ordre: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    publishedAt: Schema.Attribute.DateTime;
    region: Schema.Attribute.String;
    role: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    url: Schema.Attribute.String;
  };
}

export interface ApiProjetPhareProjetPhare extends Struct.CollectionTypeSchema {
  collectionName: 'projets_phares';
  info: {
    description: 'Projets phares affich\u00E9s en flip cards sur les pages d\u00E9fis';
    displayName: 'Projet phare';
    pluralName: 'projets-phares';
    singularName: 'projet-phare';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    accroche_en: Schema.Attribute.Text;
    accroche_fr: Schema.Attribute.Text;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    defi: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 4;
          min: 1;
        },
        number
      >;
    description_en: Schema.Attribute.RichText;
    description_fr: Schema.Attribute.RichText;
    image: Schema.Attribute.Media<'images'>;
    lien_label_en: Schema.Attribute.String;
    lien_label_fr: Schema.Attribute.String;
    lien_url: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::projet-phare.projet-phare'
    > &
      Schema.Attribute.Private;
    ordre: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    publishedAt: Schema.Attribute.DateTime;
    titre_en: Schema.Attribute.String;
    titre_fr: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiPublicationPublication extends Struct.CollectionTypeSchema {
  collectionName: 'publications';
  info: {
    description: 'Articles scientifiques, rapports et donn\u00E9es publi\u00E9s par le consortium DemoCIS';
    displayName: 'Publication';
    pluralName: 'publications';
    singularName: 'publication';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    acces_ouvert: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    annee: Schema.Attribute.Integer;
    auteurs: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    defi: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 4;
          min: 1;
        },
        number
      >;
    laboratoire: Schema.Attribute.String;
    lien_doi: Schema.Attribute.String;
    lien_hal: Schema.Attribute.String;
    lien_pdf: Schema.Attribute.Media<'files'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::publication.publication'
    > &
      Schema.Attribute.Private;
    mots_cles: Schema.Attribute.String;
    ordre: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    publishedAt: Schema.Attribute.DateTime;
    resume_en: Schema.Attribute.RichText;
    resume_fr: Schema.Attribute.RichText;
    revue: Schema.Attribute.String;
    titre_en: Schema.Attribute.String;
    titre_fr: Schema.Attribute.String & Schema.Attribute.Required;
    type: Schema.Attribute.Enumeration<
      ['article', 'chapitre', 'rapport', 'these', 'donnees', 'autre']
    > &
      Schema.Attribute.DefaultTo<'article'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiResearcherResearcher extends Struct.CollectionTypeSchema {
  collectionName: 'researchers';
  info: {
    description: 'Membres du consortium DemoCIS';
    displayName: 'Chercheur\u00B7se';
    pluralName: 'researchers';
    singularName: 'researcher';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    bio_en: Schema.Attribute.RichText;
    bio_fr: Schema.Attribute.RichText;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    defi: Schema.Attribute.Integer;
    email: Schema.Attribute.Email;
    first_name: Schema.Attribute.String & Schema.Attribute.Required;
    institution: Schema.Attribute.String;
    is_active: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    last_name: Schema.Attribute.String & Schema.Attribute.Required;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::researcher.researcher'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    sous_defi: Schema.Attribute.String;
    statut: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiSiteSettingSiteSetting extends Struct.SingleTypeSchema {
  collectionName: 'site_settings';
  info: {
    description: 'Logos et image hero \u2014 pour les textes, utiliser les types Page ci-dessus';
    displayName: 'M\u00E9dias du site';
    pluralName: 'site-settings';
    singularName: 'site-setting';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    hero_slides: Schema.Attribute.Component<'shared.hero-slide', true>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::site-setting.site-setting'
    > &
      Schema.Attribute.Private;
    logo_france2030: Schema.Attribute.Media<'images'>;
    logo_principal: Schema.Attribute.Media<'images'>;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiTickerItemTickerItem extends Struct.CollectionTypeSchema {
  collectionName: 'ticker_items';
  info: {
    description: "Messages d\u00E9filants du bandeau d'annonces";
    displayName: 'Ticker (bandeau)';
    pluralName: 'ticker-items';
    singularName: 'ticker-item';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    couleur: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    date_en: Schema.Attribute.String;
    date_fr: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::ticker-item.ticker-item'
    > &
      Schema.Attribute.Private;
    ordre: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    publishedAt: Schema.Attribute.DateTime;
    tag_en: Schema.Attribute.String;
    tag_fr: Schema.Attribute.String;
    titre_en: Schema.Attribute.String;
    titre_fr: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginContentReleasesRelease
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_releases';
  info: {
    displayName: 'Release';
    pluralName: 'releases';
    singularName: 'release';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    actions: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::content-releases.release-action'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::content-releases.release'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    publishedAt: Schema.Attribute.DateTime;
    releasedAt: Schema.Attribute.DateTime;
    scheduledAt: Schema.Attribute.DateTime;
    status: Schema.Attribute.Enumeration<
      ['ready', 'blocked', 'failed', 'done', 'empty']
    > &
      Schema.Attribute.Required;
    timezone: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginContentReleasesReleaseAction
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_release_actions';
  info: {
    displayName: 'Release Action';
    pluralName: 'release-actions';
    singularName: 'release-action';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    contentType: Schema.Attribute.String & Schema.Attribute.Required;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    entryDocumentId: Schema.Attribute.String;
    isEntryValid: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::content-releases.release-action'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    release: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::content-releases.release'
    >;
    type: Schema.Attribute.Enumeration<['publish', 'unpublish']> &
      Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginI18NLocale extends Struct.CollectionTypeSchema {
  collectionName: 'i18n_locale';
  info: {
    collectionName: 'locales';
    description: '';
    displayName: 'Locale';
    pluralName: 'locales';
    singularName: 'locale';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    code: Schema.Attribute.String & Schema.Attribute.Unique;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::i18n.locale'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.SetMinMax<
        {
          max: 50;
          min: 1;
        },
        number
      >;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginReviewWorkflowsWorkflow
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_workflows';
  info: {
    description: '';
    displayName: 'Workflow';
    name: 'Workflow';
    pluralName: 'workflows';
    singularName: 'workflow';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    contentTypes: Schema.Attribute.JSON &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'[]'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::review-workflows.workflow'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    publishedAt: Schema.Attribute.DateTime;
    stageRequiredToPublish: Schema.Attribute.Relation<
      'oneToOne',
      'plugin::review-workflows.workflow-stage'
    >;
    stages: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::review-workflows.workflow-stage'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginReviewWorkflowsWorkflowStage
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_workflows_stages';
  info: {
    description: '';
    displayName: 'Stages';
    name: 'Workflow Stage';
    pluralName: 'workflow-stages';
    singularName: 'workflow-stage';
  };
  options: {
    draftAndPublish: false;
    version: '1.1.0';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    color: Schema.Attribute.String & Schema.Attribute.DefaultTo<'#4945FF'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::review-workflows.workflow-stage'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String;
    permissions: Schema.Attribute.Relation<'manyToMany', 'admin::permission'>;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    workflow: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::review-workflows.workflow'
    >;
  };
}

export interface PluginUploadFile extends Struct.CollectionTypeSchema {
  collectionName: 'files';
  info: {
    description: '';
    displayName: 'File';
    pluralName: 'files';
    singularName: 'file';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    alternativeText: Schema.Attribute.Text;
    caption: Schema.Attribute.Text;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    ext: Schema.Attribute.String;
    focalPoint: Schema.Attribute.JSON;
    folder: Schema.Attribute.Relation<'manyToOne', 'plugin::upload.folder'> &
      Schema.Attribute.Private;
    folderPath: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    formats: Schema.Attribute.JSON;
    hash: Schema.Attribute.String & Schema.Attribute.Required;
    height: Schema.Attribute.Integer;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::upload.file'
    > &
      Schema.Attribute.Private;
    mime: Schema.Attribute.String & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    previewUrl: Schema.Attribute.Text;
    provider: Schema.Attribute.String & Schema.Attribute.Required;
    provider_metadata: Schema.Attribute.JSON;
    publishedAt: Schema.Attribute.DateTime;
    related: Schema.Attribute.Relation<'morphToMany'>;
    size: Schema.Attribute.Decimal & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    url: Schema.Attribute.Text & Schema.Attribute.Required;
    width: Schema.Attribute.Integer;
  };
}

export interface PluginUploadFolder extends Struct.CollectionTypeSchema {
  collectionName: 'upload_folders';
  info: {
    displayName: 'Folder';
    pluralName: 'folders';
    singularName: 'folder';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    children: Schema.Attribute.Relation<'oneToMany', 'plugin::upload.folder'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    files: Schema.Attribute.Relation<'oneToMany', 'plugin::upload.file'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::upload.folder'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    parent: Schema.Attribute.Relation<'manyToOne', 'plugin::upload.folder'>;
    path: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    pathId: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginUsersPermissionsPermission
  extends Struct.CollectionTypeSchema {
  collectionName: 'up_permissions';
  info: {
    description: '';
    displayName: 'Permission';
    name: 'permission';
    pluralName: 'permissions';
    singularName: 'permission';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String & Schema.Attribute.Required;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.permission'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    role: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::users-permissions.role'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginUsersPermissionsRole
  extends Struct.CollectionTypeSchema {
  collectionName: 'up_roles';
  info: {
    description: '';
    displayName: 'Role';
    name: 'role';
    pluralName: 'roles';
    singularName: 'role';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.role'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 3;
      }>;
    permissions: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.permission'
    >;
    publishedAt: Schema.Attribute.DateTime;
    type: Schema.Attribute.String & Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    users: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.user'
    >;
  };
}

export interface PluginUsersPermissionsUser
  extends Struct.CollectionTypeSchema {
  collectionName: 'up_users';
  info: {
    description: '';
    displayName: 'User';
    name: 'user';
    pluralName: 'users';
    singularName: 'user';
  };
  options: {
    draftAndPublish: false;
    timestamps: true;
  };
  attributes: {
    blocked: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    confirmationToken: Schema.Attribute.String & Schema.Attribute.Private;
    confirmed: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    email: Schema.Attribute.Email &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.user'
    > &
      Schema.Attribute.Private;
    password: Schema.Attribute.Password &
      Schema.Attribute.Private &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    provider: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    resetPasswordToken: Schema.Attribute.String & Schema.Attribute.Private;
    role: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::users-permissions.role'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    username: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 3;
      }>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ContentTypeSchemas {
      'admin::api-token': AdminApiToken;
      'admin::api-token-permission': AdminApiTokenPermission;
      'admin::permission': AdminPermission;
      'admin::role': AdminRole;
      'admin::session': AdminSession;
      'admin::transfer-token': AdminTransferToken;
      'admin::transfer-token-permission': AdminTransferTokenPermission;
      'admin::user': AdminUser;
      'api::actualite.actualite': ApiActualiteActualite;
      'api::agenda-item.agenda-item': ApiAgendaItemAgendaItem;
      'api::article.article': ApiArticleArticle;
      'api::chiffres-cles.chiffres-cles': ApiChiffresClesChiffresCles;
      'api::defi.defi': ApiDefiDefi;
      'api::evenement.evenement': ApiEvenementEvenement;
      'api::global.global': ApiGlobalGlobal;
      'api::navigation.navigation': ApiNavigationNavigation;
      'api::page-accueil.page-accueil': ApiPageAccueilPageAccueil;
      'api::page-actualites.page-actualites': ApiPageActualitesPageActualites;
      'api::page-apropos.page-apropos': ApiPageAproposPageApropos;
      'api::page-defis.page-defis': ApiPageDefisPageDefis;
      'api::page-ressources.page-ressources': ApiPageRessourcesPageRessources;
      'api::page-resultats.page-resultats': ApiPageResultatsPageResultats;
      'api::partenaire.partenaire': ApiPartenairePartenaire;
      'api::projet-phare.projet-phare': ApiProjetPhareProjetPhare;
      'api::publication.publication': ApiPublicationPublication;
      'api::researcher.researcher': ApiResearcherResearcher;
      'api::site-setting.site-setting': ApiSiteSettingSiteSetting;
      'api::ticker-item.ticker-item': ApiTickerItemTickerItem;
      'plugin::content-releases.release': PluginContentReleasesRelease;
      'plugin::content-releases.release-action': PluginContentReleasesReleaseAction;
      'plugin::i18n.locale': PluginI18NLocale;
      'plugin::review-workflows.workflow': PluginReviewWorkflowsWorkflow;
      'plugin::review-workflows.workflow-stage': PluginReviewWorkflowsWorkflowStage;
      'plugin::upload.file': PluginUploadFile;
      'plugin::upload.folder': PluginUploadFolder;
      'plugin::users-permissions.permission': PluginUsersPermissionsPermission;
      'plugin::users-permissions.role': PluginUsersPermissionsRole;
      'plugin::users-permissions.user': PluginUsersPermissionsUser;
    }
  }
}
