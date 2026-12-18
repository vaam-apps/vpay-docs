<script setup lang="ts">
// One row of a parameters table: name, type, REQUIRED, where it goes, then
// the words. `depth` indents a nested field.
defineProps<{
  name: string;
  type: string;
  required?: boolean;
  where?: string;
  depth?: number;
}>();
</script>

<template>
  <div class="vd-param" :style="{ paddingLeft: `${(depth ?? 0) * 20}px` }">
    <div class="vd-param__head">
      <span class="vd-param__name">{{ name }}</span>
      <span class="vd-param__type">{{ type }}</span>
      <span v-if="required" class="vd-param__req">REQUIRED</span>
      <span v-if="where" class="vd-param__where">{{ where }}</span>
    </div>
    <div class="vd-param__body"><slot /></div>
  </div>
</template>
