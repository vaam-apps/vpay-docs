// The code palette of the visual charter (docs/about/charter/tokens). One
// theme for both modes: a code block is dark on a light page too, so a
// reader's eye finds it. Values are the boards' own.
const text = "#E6E9ED";
const keyword = "#FF9B73";
const string = "#8FD19E";
const comment = "#8F98A3";
const number = "#E9C46A";

export const vpayCodeTheme = {
  name: "vpay-datasheet",
  type: "dark" as const,
  colors: { "editor.background": "#14171B", "editor.foreground": text },
  settings: [
    { settings: { foreground: text, background: "#14171B" } },
    {
      scope: ["comment", "punctuation.definition.comment"],
      settings: { foreground: comment },
    },
    {
      scope: [
        "keyword",
        "storage",
        "storage.type",
        "storage.modifier",
        "constant.language",
        "variable.language",
        "entity.name.tag",
        "support.function.builtin",
      ],
      settings: { foreground: keyword },
    },
    {
      scope: [
        "string",
        "punctuation.definition.string",
        "support.type.property-name",
        "meta.object-literal.key string",
      ],
      settings: { foreground: string },
    },
    {
      scope: ["constant.numeric", "constant.character.escape"],
      settings: { foreground: number },
    },
  ],
};
