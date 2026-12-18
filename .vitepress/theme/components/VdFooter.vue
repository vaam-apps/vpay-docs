<script setup lang="ts">
import { useData, withBase } from "vitepress";

const { theme } = useData();
</script>

<template>
  <footer class="vd-foot">
    <div class="vd-foot__in">
      <span class="vd-mono">VPAY &middot; APACHE-2.0</span>
      <span class="vd-foot__msg">{{ theme.footer?.message }}</span>
      <span class="vd-top__fill" />
      <a :href="withBase('/releases/')">Releases</a>
      <a :href="withBase('/sdks/')">SDK parity</a>
      <a href="https://github.com/vaam-apps/vpay-docs/blob/main/CONTRIBUTING.md"
        >Contributing</a
      >
    </div>
  </footer>
</template>
