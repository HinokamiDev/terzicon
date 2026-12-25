<!-- An icon that stands alone. -->
<script>
  import { SVG, accessibility, iconLayers } from '../drawings/core.js';

  let { drawing, size = 24, title, selected, badge, half, animate, ...rest } = $props();
  const layers = $derived(iconLayers(drawing, { size, selected, badge, half, animate }));
</script>

<svg {...SVG} width={size} height={size} {...accessibility(title, rest)} {...rest}>
  {#each layers as { name, attributes, paths } (name)}
    {#if name}
      <g class={name} {...attributes}>
        {#each paths as path}<path {...path} />{/each}
      </g>
    {:else}
      {#each paths as path}<path {...path} />{/each}
    {/if}
  {/each}
</svg>
