<script setup lang="ts">
// "On this page": the page's h2 and h3, the one in view marked, and the
// agent skills of the page below it. `phone` makes it the sticky dropdown.
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import { onContentUpdated, useData } from "vitepress";
import VdIcon from "./VdIcon.vue";

const props = defineProps<{ phone?: boolean }>();
const { frontmatter, theme } = useData();
const heads = ref<{ id: string; text: string; level: number }[]>([]);
const current = ref("");
const open = ref(false);
const skills = computed<string[]>(() => frontmatter.value.skills ?? []);
const lock = computed(() => theme.value.vpayLock);
const skillUrl = (n: string) =>
  `https://github.com/${lock.value.skills.repository}/tree/${lock.value.skills.ref}/skills/${n}`;

function collect() {
  const nodes = document.querySelectorAll<HTMLElement>(
    ".vd-body h2[id], .vd-body h3[id]",
  );
  heads.value = [...nodes].map((n) => ({
    id: n.id,
    text: (n.textContent ?? "").replace(/[\u200b#]/g, "").trim(),
    level: Number(n.tagName[1]),
  }));
  spy();
}
function spy() {
  let here = heads.value[0]?.id ?? "";
  for (const h of heads.value) {
    const el = document.getElementById(h.id);
    if (el && el.getBoundingClientRect().top <= 120) here = h.id;
  }
  current.value = here;
}
const label = computed(
  () => heads.value.find((h) => h.id === current.value)?.text ?? "",
);
onContentUpdated(collect);
onMounted(() => {
  collect();
  window.addEventListener("scroll", spy, { passive: true });
});
onUnmounted(() => window.removeEventListener("scroll", spy));
watch(open, (v) => {
  if (v)
    setTimeout(() => window.addEventListener("click", close, { once: true }));
});
function close() {
  open.value = false;
}
</script>

<template>
  <div v-if="phone && heads.length" class="vd-toc">
    <button
      type="button"
      class="vd-toc__btn"
      :aria-expanded="open"
      @click.stop="open = !open"
    >
      <span
        ><span class="vd-label">ON THIS PAGE</span><b>{{ label }}</b></span
      >
      <VdIcon
        name="chevron-down"
        :size="14"
        :style="{ transform: open ? 'rotate(180deg)' : 'none' }"
      />
    </button>
    <div v-if="open" class="vd-toc__menu" role="menu" aria-label="On this page">
      <a
        v-for="h in heads"
        :key="h.id"
        :href="`#${h.id}`"
        role="menuitem"
        :aria-current="h.id === current ? 'true' : undefined"
        >{{ h.text }}</a
      >
    </div>
  </div>
  <aside v-else-if="!phone" class="vd-outline" aria-label="On this page">
    <div class="vd-outline__in">
      <template v-if="heads.length">
        <span class="vd-label">ON THIS PAGE</span>
        <div class="vd-outline__list">
          <a
            v-for="h in heads"
            :key="h.id"
            :href="`#${h.id}`"
            :class="{ 'is-sub': h.level === 3 }"
            :aria-current="h.id === current ? 'true' : undefined"
            >{{ h.text }}</a
          >
        </div>
      </template>
      <div v-if="skills.length" class="vd-outline__agents">
        <span class="vd-label">FOR AGENTS</span>
        <a v-for="n in skills" :key="n" :href="skillUrl(n)">{{ n }} skill</a>
      </div>
    </div>
  </aside>
</template>
