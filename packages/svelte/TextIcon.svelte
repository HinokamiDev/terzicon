<!-- An icon next to text. `weight` is the font-weight of that text; the size follows its font size and
     the middle of the icon sits at the middle of a capital letter. -->
<script>
  import { SVG, accessibility, textPaths, textStyle } from '../drawings/core.js';

  let { drawing, weight, title, selected, badge, half, style = '', ...rest } = $props();
  const paths = $derived(textPaths(drawing, { weight, selected, badge, half }));
  const { width, height, verticalAlign, flex } = textStyle;
  const place = `width:${width};height:${height};vertical-align:${verticalAlign};flex:${flex};`;
</script>

<svg {...SVG} {...accessibility(title, rest)} {...rest} style={place + style}>
  {#each paths as path}<path {...path} />{/each}
</svg>
