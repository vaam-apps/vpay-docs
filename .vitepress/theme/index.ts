// The vaam-apps house theme (Material 3), extended with vpay's own: the
// charter's layouts and components (docs/about/charter), built as Vue
// components over the base theme's data (routing, search, the sidebar and nav
// config). `Layout` is replaced whole; everything else is the base theme's.
import "@fontsource/darker-grotesque/latin-700.css";
import "@fontsource/darker-grotesque/latin-800.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "@fontsource/ibm-plex-sans/latin-400.css";
import "@fontsource/ibm-plex-sans/latin-500.css";
import "@fontsource/ibm-plex-sans/latin-600.css";
import Md3Theme from "@vaam-apps/vitepress-md3";
import type { Theme } from "vitepress";
import Layout from "./Layout.vue";
import Mermaid from "./components/Mermaid.vue";
import Release from "./components/Release.vue";
import SkillTable from "./components/SkillTable.vue";
import Status from "./components/Status.vue";
import VdEndpoint from "./components/VdEndpoint.vue";
import VdExamples from "./components/VdExamples.vue";
import VdParam from "./components/VdParam.vue";
import "./custom.css";
import "./charter.css";

export default {
  extends: Md3Theme,
  Layout,
  enhanceApp({ app }) {
    app.component("Mermaid", Mermaid);
    app.component("Status", Status);
    app.component("SkillTable", SkillTable);
    app.component("Release", Release);
    app.component("VdEndpoint", VdEndpoint);
    app.component("VdExamples", VdExamples);
    app.component("VdParam", VdParam);
  },
} satisfies Theme;
