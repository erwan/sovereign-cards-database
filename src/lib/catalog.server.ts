import type { CatalogCard, CatalogFaction } from '@erwan/tcg-catalog';
import { createCatalogLoaders, folderToDisplayName } from '@erwan/tcg-catalog/server';
import { sovereignCatalog } from './catalog';
import { DeckSchema } from './schema';

const deckModules = import.meta.glob('../content/decks/*.json');

export async function loadFactions(): Promise<CatalogFaction[]> {
  const factions: CatalogFaction[] = [];

  for (const [path, resolver] of Object.entries(deckModules)) {
    const slug = path.split('/').pop()!.replace(/\.json$/, '');
    const mod = (await resolver()) as { default: unknown };
    const parsed = DeckSchema.parse(mod.default);
    const name = parsed.name?.trim() || folderToDisplayName(slug);

    const cards: CatalogCard[] = parsed.cards.map((entry) => {
      const stats: Record<string, number> = {};
      if (entry.health !== undefined) stats.health = entry.health;
      if (entry.attack !== undefined) stats.attack = entry.attack;
      if (entry.armor !== undefined) stats.armor = entry.armor;

      return {
        id: `${slug}:${entry.image}`,
        name: entry.name,
        type: entry.type,
        subtypes: entry.type_secondary,
        factionSlug: slug,
        factionName: name,
        cost: entry.cost,
        stats: Object.keys(stats).length > 0 ? stats : undefined,
        effect: entry.card_effect,
        image: `/cards/${slug}/${entry.image}`,
      };
    });

    factions.push({
      slug,
      name,
      description: parsed.description,
      coverImage: `/cards/${slug}/cover.jpg`,
      headerImage: `/cards/${slug}/leader.jpg`,
      cards,
    });
  }

  factions.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }));
  return factions;
}

export const catalogLoaders = createCatalogLoaders({
  config: sovereignCatalog,
  loadFactions,
});
