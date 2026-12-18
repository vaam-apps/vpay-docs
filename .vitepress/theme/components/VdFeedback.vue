<script setup lang="ts">
// "Was this page helpful?" and "Edit this page". Nothing is sent anywhere:
// Yes only thanks the reader, and No opens a prefilled GitHub issue.
import { computed, ref, watch } from "vue";
import { useData } from "vitepress";

const { page, theme } = useData();
const answered = ref(false);
watch(
  () => page.value.relativePath,
  () => (answered.value = false),
);
const edit = computed(() => {
  const e = theme.value.editLink;
  return e ? e.pattern.replace(/:path/g, page.value.filePath) : "";
});
const issue = computed(() => {
  const title = encodeURIComponent(`Docs feedback: ${page.value.title}`);
  const body = encodeURIComponent(
    `Page: ${page.value.relativePath}\n\nWhat was missing or wrong:\n`,
  );
  return `https://github.com/vaam-apps/vpay-docs/issues/new?title=${title}&body=${body}`;
});
</script>

<template>
  <div class="vd-feedback">
    <div class="vd-feedback__ask">
      <template v-if="!answered">
        Was this page helpful?
        <button type="button" @click="answered = true">Yes</button>
        <a :href="issue" target="_blank" rel="noreferrer">No</a>
      </template>
      <template v-else>Thanks. Nothing was sent.</template>
    </div>
    <a v-if="edit" :href="edit" target="_blank" rel="noreferrer"
      >{{ theme.editLink?.text ?? "Edit this page" }} on GitHub</a
    >
  </div>
</template>
