<script setup lang="ts">
import { useTree } from "../nav";

const { prevNext } = useTree();
</script>

<template>
  <nav
    v-if="prevNext.prev || prevNext.next"
    class="vd-prevnext"
    aria-label="Previous and next"
  >
    <a v-if="prevNext.prev" :href="prevNext.prev.link" rel="prev">
      <span>&larr; Previous</span><b>{{ prevNext.prev.text }}</b>
    </a>
    <span v-else />
    <a
      v-if="prevNext.next"
      :href="prevNext.next.link"
      rel="next"
      class="is-next"
    >
      <span>Next &rarr;</span><b>{{ prevNext.next.text }}</b>
    </a>
  </nav>
</template>
