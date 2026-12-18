<script setup lang="ts">
// "Copy as Markdown": the page's own source, fetched from beside it (the
// build copies every page's .md next to its HTML), front matter removed.
import { computed, ref } from "vue";
import { useData, withBase } from "vitepress";
import VdIcon from "./VdIcon.vue";

const { page, theme } = useData();
const state = ref<"idle" | "done" | "failed">("idle");
const tag = computed(() => theme.value.vpayLock.vpay.tag as string);

async function copy() {
  try {
    const res = await fetch(withBase(`/${page.value.relativePath}`));
    if (!res.ok) throw new Error(String(res.status));
    const text = (await res.text())
      .replace(/^---\n[\s\S]*?\n---\n/, "")
      .replace(/<Release\s*\/>/g, `\`${tag.value}\``)
      .trim();
    await navigator.clipboard.writeText(`${text}\n`);
    state.value = "done";
  } catch {
    state.value = "failed";
  }
  setTimeout(() => (state.value = "idle"), 2000);
}
</script>

<template>
  <button type="button" class="vd-copymd" @click="copy">
    <VdIcon :name="state === 'done' ? 'check' : 'copy'" :size="15" />
    {{
      state === "done"
        ? "Copied"
        : state === "failed"
          ? "Not available"
          : "Copy as Markdown"
    }}
  </button>
</template>
