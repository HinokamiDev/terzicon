export interface Label {
  en: string;
  tr: string;
}

/** The data of one icon. Components and `define` of the web component take it. */
export interface Drawing {
  name: string;
  component: string;
  label: Label;
  /** State, then size or font-weight, then paths: a color role and the outline. */
  states: Record<string, Record<string, [role: string, d: string][]>>;
}
