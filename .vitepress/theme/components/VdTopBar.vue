<script setup lang="ts">
// The top bar: logo, sections, search with its ⌘K hint, the version switcher,
// GitHub and the light/dark switch. On a phone it shrinks to the logo, a
// search button and the menu button that opens the nav sheet.
import { inject, ref } from "vue";
import { useData } from "vitepress";
import { VPNavBarSearch } from "vitepress/theme";
import { useNav } from "../nav";
import VdIcon from "./VdIcon.vue";

const props = defineProps<{ menuOpen: boolean }>();
const emit = defineEmits<{ (e: "menu"): void }>();
const { sections, menu, active } = useNav();
const { theme, isDark, site } = useData();
const toggleAppearance = inject("toggle-appearance", () => {
  isDark.value = !isDark.value;
});
const versionOpen = ref(false);
const github = () =>
  theme.value.socialLinks?.find((s: { icon: unknown }) => s.icon === "github")
    ?.link as string | undefined;
</script>

<template>
  <header class="vd-top">
    <div class="vd-top__in">
      <a class="vd-logo" :href="site.base">
        vpay<span class="vd-logo__tag">DOCS</span>
      </a>
      <nav class="vd-top__nav" aria-label="Sections">
        <a
          v-for="s in sections"
          :key="s.text"
          :href="s.link"
          :aria-current="active(s) ? 'page' : undefined"
          >{{ s.text }}</a
        >
      </nav>
      <div class="vd-top__fill" />
      <div class="vd-search"><VPNavBarSearch /></div>
      <div v-if="menu" class="vd-version">
        <button
          type="button"
          class="vd-version__btn"
          :aria-expanded="versionOpen"
          aria-haspopup="menu"
          :aria-label="`Version, ${menu.text}`"
          @click="versionOpen = !versionOpen"
          @blur="versionOpen = false"
        >
          {{ menu.text }} <VdIcon name="chevron-down" :size="12" />
        </button>
        <div v-if="versionOpen" class="vd-version__menu" role="menu">
          <a
            v-for="i in menu.items"
            :key="i.text"
            :href="i.link"
            role="menuitem"
            @mousedown.prevent
            >{{ i.text }}</a
          >
        </div>
      </div>
      <a
        v-if="github()"
        class="vd-iconbtn vd-top__gh"
        :href="github()"
        aria-label="vpay on GitHub"
        ><VdIcon name="github" :size="18"
      /></a>
      <button
        type="button"
        class="vd-iconbtn"
        :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
        :aria-pressed="isDark"
        @click="toggleAppearance"
      >
        <VdIcon :name="isDark ? 'sun' : 'moon'" :size="18" />
      </button>
      <button
        type="button"
        class="vd-iconbtn vd-top__menu"
        aria-label="Menu"
        :aria-expanded="props.menuOpen"
        :class="{ 'is-open': props.menuOpen }"
        @click="emit('menu')"
      >
        <VdIcon :name="props.menuOpen ? 'close' : 'menu'" :size="22" />
      </button>
    </div>
  </header>
</template>
