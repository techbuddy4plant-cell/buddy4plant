/**
 * GST rules for the store.
 * Live plants are sold without GST; everything else (pots, planters, soil,
 * fertilisers, tools, decor, gift hampers) is charged the store GST rate.
 */
export const PLANT_CATEGORY_SLUGS = new Set<string>([
  'plants',
  'indoor-plants',
  'air-purifying',
  'low-maintenance',
  'cacti-succulents',
  'flowering-plants',
  'hanging-plants',
  'pet-friendly',
  'outdoor-shrubs',
  'xl-plants',
  'plant-bundles',
  'low-light-plants',
  'fruit-plants',
]);

export const isPlantCategory = (category?: string | null): boolean =>
  !!category && PLANT_CATEGORY_SLUGS.has(category);
