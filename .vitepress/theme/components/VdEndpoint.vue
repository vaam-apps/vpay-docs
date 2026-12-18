<script setup lang="ts">
// The method pill and path of an API reference page.
defineProps<{ method: string; path: string }>();
</script>

<template>
  <div class="vd-endpoint">
    <span class="vd-method" :data-method="method.toLowerCase()">{{
      method.toUpperCase()
    }}</span
    ><code>{{ path }}</code>
  </div>
</template>
