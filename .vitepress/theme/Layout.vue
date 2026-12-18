<script setup lang="ts">
// The charter's layout, in place of the base theme's. It picks one of four
// arrangements from the page's front matter and nothing else:
//   layout: home   the Datasheet home page
//   layout: api    prose left, sticky Request/Response right
//   (default)      nav tree, the page, "on this page"
//   layout: false  the page alone
import { computed, ref, watch } from "vue";
import { Content, useData, useRoute } from "vitepress";
import NotFound from "vitepress/dist/client/theme-default/NotFound.vue";
import VdDocHeader from "./components/VdDocHeader.vue";
import VdFeedback from "./components/VdFeedback.vue";
import VdFooter from "./components/VdFooter.vue";
import VdHome from "./components/VdHome.vue";
import VdNavSheet from "./components/VdNavSheet.vue";
import VdOutline from "./components/VdOutline.vue";
import VdPrevNext from "./components/VdPrevNext.vue";
import VdTopBar from "./components/VdTopBar.vue";
import VdTree from "./components/VdTree.vue";
import PageProvenance from "./components/PageProvenance.vue";

const { frontmatter, page } = useData();
const route = useRoute();
const sheet = ref(false);
watch(
  () => route.path,
  () => (sheet.value = false),
);
const kind = computed(() =>
  page.value.isNotFound
    ? "missing"
    : frontmatter.value.layout === "home"
      ? "home"
      : frontmatter.value.layout === "api"
        ? "api"
        : "doc",
);
</script>

<template>
  <Content v-if="frontmatter.layout === false" />
  <div v-else class="vd" :class="`vd--${kind}`">
    <a class="vd-skip" href="#vd-main">Skip to content</a>
    <VdTopBar :menu-open="sheet" @menu="sheet = !sheet" />
    <VdHome v-if="kind === 'home'" id="vd-main" />
    <template v-else>
      <VdOutline phone />
      <div class="vd-cols">
        <aside class="vd-side" aria-label="Docs navigation">
          <VdTree />
        </aside>
        <main id="vd-main" class="vd-main">
          <NotFound v-if="kind === 'missing'" />
          <article v-else :class="{ 'vd-numbered': frontmatter.steps }">
            <VdDocHeader />
            <div class="vd-body"><Content /></div>
            <VdPrevNext />
            <VdFeedback />
            <PageProvenance />
          </article>
        </main>
        <VdOutline v-if="kind === 'doc'" />
      </div>
    </template>
    <VdFooter />
    <VdNavSheet :open="sheet" @close="sheet = false" />
  </div>
</template>
