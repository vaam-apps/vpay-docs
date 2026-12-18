// Navigation helpers for the charter's layouts: the tree in the sidebar and
// the phone sheet, breadcrumbs, previous and next. They read the site's own
// `themeConfig.sidebar` and `themeConfig.nav`, so a page added to the sidebar
// in .vitepress/config.ts is placed everywhere with no other edit.
import { computed, type ComputedRef } from "vue";
import { useData, useRoute } from "vitepress";

export interface Item {
  text: string;
  link?: string;
  items?: Item[];
  activeMatch?: string;
}

/** A path with its extension, `index` and trailing slash removed. */
export function norm(path: string): string {
  const p = path
    .replace(/[?#].*$/, "")
    .replace(/(^|\/)index(\.html|\.md)?$/, "$1")
    .replace(/\.(html|md)$/, "");
  return p.length > 1 ? p.replace(/\/+$/, "") : p || "/";
}

export function isCurrent(route: string, link?: string): boolean {
  return !!link && !/^[a-z]+:/i.test(link) && norm(route) === norm(link);
}

export function hasCurrent(route: string, item: Item): boolean {
  return (
    isCurrent(route, item.link) ||
    !!item.items?.some((child) => hasCurrent(route, child))
  );
}

export function useTree() {
  const { theme } = useData();
  const route = useRoute();
  const groups = computed<Item[]>(() => {
    const sidebar = theme.value.sidebar;
    if (Array.isArray(sidebar)) return sidebar;
    const first = sidebar ? (Object.values(sidebar)[0] as unknown) : [];
    return (Array.isArray(first) ? first : []) as Item[];
  });
  const flat = computed<Item[]>(() => {
    const out: Item[] = [];
    const walk = (items: Item[]) =>
      items.forEach((i) => {
        if (i.link) out.push(i);
        if (i.items) walk(i.items);
      });
    walk(groups.value);
    return out;
  });
  const trail: ComputedRef<Item[]> = computed(() => {
    // The group, then each parent, then the page: the breadcrumb's path.
    const find = (items: Item[], acc: Item[]): Item[] | null => {
      for (const item of items) {
        const here = [...acc, item];
        if (isCurrent(route.path, item.link)) return here;
        const deeper = item.items ? find(item.items, here) : null;
        if (deeper) return deeper;
      }
      return null;
    };
    return find(groups.value, []) ?? [];
  });
  const prevNext = computed(() => {
    const seen = new Set<string>();
    const links = flat.value.filter((i) => {
      const k = norm(i.link!);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
    const i = links.findIndex((l) => isCurrent(route.path, l.link));
    return {
      prev: i > 0 ? links[i - 1] : undefined,
      next: i >= 0 && i < links.length - 1 ? links[i + 1] : undefined,
    };
  });
  return { groups, trail, prevNext, route };
}

/** The top-bar sections, and the one item with a menu (the version). */
export function useNav() {
  const { theme } = useData();
  const route = useRoute();
  const items = computed<Item[]>(() => theme.value.nav ?? []);
  const sections = computed(() => items.value.filter((i) => !i.items));
  const menu = computed(() => items.value.find((i) => i.items));
  const active = (item: Item) =>
    item.activeMatch
      ? new RegExp(item.activeMatch).test(norm(route.path) + "/")
      : isCurrent(route.path, item.link);
  return { sections, menu, active };
}
