<script lang="ts">
  import '@fontsource/lato/latin-400.css';
  import '@fontsource/lato/latin-700.css';
  import '@erwan/tcg-catalog/styles.css';
  import '../theme.css';

  import { base } from '$app/paths';
  import { replaceState } from '$app/navigation';
  import { CatalogLayout } from '@erwan/tcg-catalog';
  import { sovereignCatalog } from '$lib/catalog';
  import type { Snippet } from 'svelte';

  let { children }: { children: Snippet } = $props();
</script>

<CatalogLayout
  config={sovereignCatalog}
  basePath={base}
  onReplaceUrl={(url) => replaceState(url, {})}
>
  {@render children()}

  {#snippet footer()}
    <p>
      This is a non-official, fan-made website. All rights to Sovereign: Fall of Wormwood belong to
      <a href="https://www.fallofwormwood.com/" target="_blank" rel="noopener noreferrer">
        Ixion Gameworks
      </a>.
    </p>
  {/snippet}
</CatalogLayout>
