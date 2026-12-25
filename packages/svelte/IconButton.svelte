<!-- A button with an icon only. It always has a name: `label`, or else the name of the icon. -->
<script>
  import { buttonLabel } from '../drawings/core.js';

  let { icon: Icon, label, lang, size, selected, badge, animate = true, ...rest } = $props();
</script>

<button
  type="button"
  aria-label={buttonLabel(Icon, label, lang)}
  aria-pressed={selected === undefined ? undefined : !!selected}
  {...rest}
>
  <Icon {size} {selected} {badge} {animate} />
</button>
