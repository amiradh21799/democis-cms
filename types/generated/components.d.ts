import type { Schema, Struct } from '@strapi/strapi';

export interface SharedActionBilingue extends Struct.ComponentSchema {
  collectionName: 'components_shared_action_bilingues';
  info: {
    displayName: 'Action bilingue';
    icon: 'list';
  };
  attributes: {
    texte_en: Schema.Attribute.String;
    texte_fr: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedEncartBilingue extends Struct.ComponentSchema {
  collectionName: 'components_shared_encart_bilingues';
  info: {
    displayName: 'Encart bilingue';
    icon: 'information';
  };
  attributes: {
    texte_en: Schema.Attribute.Text;
    texte_fr: Schema.Attribute.Text;
    titre_en: Schema.Attribute.String;
    titre_fr: Schema.Attribute.String;
  };
}

export interface SharedHeroSlide extends Struct.ComponentSchema {
  collectionName: 'components_shared_hero_slides';
  info: {
    displayName: 'Slide hero';
    icon: 'picture';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    legende_en: Schema.Attribute.String;
    legende_fr: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'shared.action-bilingue': SharedActionBilingue;
      'shared.encart-bilingue': SharedEncartBilingue;
      'shared.hero-slide': SharedHeroSlide;
    }
  }
}
