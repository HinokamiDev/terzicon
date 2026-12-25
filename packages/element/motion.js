// CSS for `animate`: the fill grows from the middle when an icon is selected. terzicon.css has it for
// the components, and the web component takes it into its shadow root.
export const motion = `.terzicon-under {
  transition: opacity 0s;
}
.terzicon-under[data-selected='true'] {
  transition: opacity 0.08s 0.16s;
}
.terzicon-fill {
  opacity: 1;
  transform-box: view-box;
  transform-origin: center;
  transform: scale(0);
  transition: transform 0.32s cubic-bezier(0.3, 1.4, 0.5, 1);
}
.terzicon-fill[data-selected='true'] {
  transform: scale(1);
}
@media (prefers-reduced-motion: reduce) {
  .terzicon-fill,
  .terzicon-under[data-selected] {
    transition: none;
  }
}
`;
