<script setup lang="ts">
// The nav tree: every group of the sidebar at once, group names as mono
// labels, a parent's children folded until the page is inside them. One
// component serves the sidebar and the phone sheet.
import { reactive } from "vue";
import { hasCurrent, isCurrent, useTree, type Item } from "../nav";
import VdIcon from "./VdIcon.vue";

const { groups, route } = useTree();
const toggled = reactive<Record<string, boolean>>({});
const open = (item: Item) => toggled[item.text] ?? hasCurrent(route.path, item);
const toggle = (item: Item) => (toggled[item.text] = !open(item));
</script>

<template>
  <nav class="vd-tree" aria-label="Docs">
    <div v-for="g in groups" :key="g.text" class="vd-tree__group">
      <span class="vd-tree__label">{{ g.text }}</span>
      <template v-for="i in g.items" :key="i.text">
        <div v-if="i.items?.length" class="vd-tree__parent">
          <div class="vd-tree__row">
            <a
              :href="i.link"
              :aria-current="isCurrent(route.path, i.link) ? 'page' : undefined"
              >{{ i.text }}</a
            >
            <button
              type="button"
              class="vd-tree__fold"
              :aria-expanded="open(i)"
              :aria-label="`${open(i) ? 'Fold' : 'Unfold'} ${i.text}`"
              @click="toggle(i)"
            >
              <VdIcon name="chevron-down" :size="12" />
            </button>
          </div>
          <div v-if="open(i)" class="vd-tree__kids">
            <a
              v-for="c in i.items"
              :key="c.text"
              :href="c.link"
              :aria-current="isCurrent(route.path, c.link) ? 'page' : undefined"
              >{{ c.text }}</a
            >
          </div>
        </div>
        <a
          v-else
          :href="i.link"
          :aria-current="isCurrent(route.path, i.link) ? 'page' : undefined"
          >{{ i.text }}</a
        >
      </template>
    </div>
  </nav>
</template>
