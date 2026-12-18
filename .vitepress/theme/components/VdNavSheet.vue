<script setup lang="ts">
// The phone's menu: the whole nav as a bottom sheet. Search first, then the
// sections as pills, then the tree, then the version and GitHub.
import { nextTick, ref, watch } from "vue";
import { useData } from "vitepress";
import { useNav } from "../nav";
import VdIcon from "./VdIcon.vue";
import VdTree from "./VdTree.vue";

const props = defineProps<{ open: boolean }>();
const emit = defineEmits<{ (e: "close"): void }>();
const { sections, menu, active } = useNav();
const { theme } = useData();
const sheet = ref<HTMLElement>();
const github = () =>
  theme.value.socialLinks?.find((s: { icon: unknown }) => s.icon === "github")
    ?.link as string | undefined;

function search() {
  emit("close");
  nextTick(() =>
    document.querySelector<HTMLButtonElement>(".vd-search button")?.click(),
  );
}
watch(
  () => props.open,
  (v) => {
    if (typeof document === "undefined") return;
    document.documentElement.classList.toggle("vd-lock", v);
    if (v) nextTick(() => sheet.value?.focus());
  },
);
</script>

<template>
  <div v-if="open" class="vd-sheet-wrap" @keydown.esc="emit('close')">
    <div class="vd-scrim" aria-hidden="true" @click="emit('close')" />
    <section
      ref="sheet"
      class="vd-sheet"
      role="dialog"
      aria-modal="true"
      aria-label="Docs menu"
      tabindex="-1"
    >
      <div class="vd-sheet__grip"><span /></div>
      <div class="vd-sheet__top">
        <button type="button" class="vd-sheet__search" @click="search">
          <VdIcon name="search" :size="16" /> Search the docs
        </button>
        <button
          type="button"
          class="vd-iconbtn"
          aria-label="Close the menu"
          @click="emit('close')"
        >
          <VdIcon name="close" :size="20" />
        </button>
      </div>
      <nav class="vd-sheet__pills" aria-label="Sections">
        <a
          v-for="s in sections"
          :key="s.text"
          :href="s.link"
          :aria-current="active(s) ? 'page' : undefined"
          >{{ s.text }}</a
        >
      </nav>
      <div class="vd-sheet__tree"><VdTree /></div>
      <div class="vd-sheet__foot">
        <a v-if="menu" :href="menu.items?.[0]?.link" class="vd-mono"
          >{{ menu.text }} <VdIcon name="chevron-right" :size="12"
        /></a>
        <a v-if="github()" :href="github()" class="vd-mono">GitHub</a>
      </div>
    </section>
  </div>
</template>
