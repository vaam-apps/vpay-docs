<script setup lang="ts">
// The head of a docs page: breadcrumbs, the title with "Copy as Markdown",
// the endpoint pill of an API page, the lead, and one meta row (status, the
// vpay release it was checked against, reading time).
import { computed } from "vue";
import { useData } from "vitepress";
import { useTree } from "../nav";
import VdCopyMarkdown from "./VdCopyMarkdown.vue";
import VdEndpoint from "./VdEndpoint.vue";
import VdIcon from "./VdIcon.vue";
import Status from "./Status.vue";

const { page, frontmatter, theme } = useData();
const { trail } = useTree();
const lock = computed(() => theme.value.vpayLock);
const crumbs = computed(() => {
  const t = trail.value;
  if (!t.length) return [];
  const group = t[0]!;
  const first = group.items?.find((i) => i.link)?.link;
  return [
    { text: group.text, link: first },
    ...t.slice(1, -1).map((i) => ({ text: i.text, link: i.link })),
    { text: page.value.title, link: undefined },
  ];
});
const status = computed(() => frontmatter.value.status as string | undefined);
const endpoint = computed(
  () =>
    frontmatter.value.endpoint as { method: string; path: string } | undefined,
);
</script>

<template>
  <header class="vd-head">
    <nav v-if="crumbs.length" class="vd-crumbs" aria-label="Breadcrumb">
      <template v-for="(c, i) in crumbs" :key="i">
        <VdIcon v-if="i" name="chevron-right" :size="12" />
        <a v-if="c.link" :href="c.link">{{ c.text }}</a>
        <span v-else aria-current="page">{{ c.text }}</span>
      </template>
    </nav>
    <div class="vd-head__row">
      <h1>{{ page.title }}</h1>
      <VdCopyMarkdown />
    </div>
    <VdEndpoint v-if="endpoint" v-bind="endpoint" />
    <p v-if="frontmatter.description" class="vd-lead">
      {{ frontmatter.description }}
    </p>
    <div v-if="status || frontmatter.readMinutes" class="vd-meta">
      <Status v-if="status" :s="status as any" />
      <span v-if="status">Checked against vpay {{ lock.vpay.tag }}</span>
      <template v-if="frontmatter.readMinutes">
        <span v-if="status" aria-hidden="true">&middot;</span>
        <span>{{ frontmatter.readMinutes }} min read</span>
      </template>
    </div>
  </header>
</template>
