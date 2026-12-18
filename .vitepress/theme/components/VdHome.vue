<script setup lang="ts">
// The home page, the one place the Datasheet look lives: a spec-sheet panel,
// four roads, one figure and the status table. Every word comes from the
// page's front matter (`datasheet:`), so the page stays editable as text.
import { computed } from "vue";
import { Content, useData } from "vitepress";
import VdIcon from "./VdIcon.vue";

interface Sheet {
  label: string;
  state: string;
  sheet: string;
  name: string;
  lead: string;
  actions: { text: string; link: string }[];
  command: string;
  stats: { value: string; label: string }[];
  roads: { kicker: string; title: string; text: string; link: string }[];
  figure: {
    label: string;
    title: string;
    steps: { who: string; text: string; hot?: boolean }[];
    note: string;
  };
  status: {
    title: string;
    text: string;
    link: { text: string; link: string };
    rows: {
      rail: string;
      sandbox: string;
      proven?: boolean;
      production: string;
    }[];
  };
}
const { frontmatter } = useData();
const d = computed(() => frontmatter.value.datasheet as Sheet);
const n = (i: number) => String(i + 1).padStart(2, "0");
</script>

<template>
  <main class="vd-home">
    <section class="vd-panel" aria-label="vpay at a glance">
      <div class="vd-panel__bar">
        <span class="vd-panel__strong">{{ d.label }}</span>
        <span><i class="vd-dot" />{{ d.state }}</span>
        <span>{{ d.sheet }}</span>
      </div>
      <div class="vd-panel__body">
        <div class="vd-panel__main">
          <h1 class="vd-display">{{ d.name }}</h1>
          <p class="vd-panel__lead">{{ d.lead }}</p>
          <div class="vd-actions">
            <a
              v-for="(a, i) in d.actions"
              :key="a.text"
              :href="a.link"
              :class="i ? 'vd-btn' : 'vd-btn vd-btn--primary'"
              >{{ a.text }}<VdIcon v-if="!i" name="arrow" :size="16"
            /></a>
          </div>
          <code class="vd-cmd"><span>$</span> {{ d.command }}</code>
        </div>
        <dl class="vd-stats">
          <div
            v-for="(s, i) in d.stats"
            :key="s.label"
            :class="{ 'is-hot': !i }"
          >
            <dd>{{ s.value }}</dd>
            <dt>
              <span class="vd-stats__n">{{ n(i) }}</span
              ><br />{{ s.label }}
            </dt>
          </div>
        </dl>
      </div>
    </section>

    <section aria-labelledby="vd-roads">
      <h2 id="vd-roads" class="vd-label vd-label--lg">PICK A ROAD</h2>
      <div class="vd-roads">
        <a v-for="r in d.roads" :key="r.title" :href="r.link">
          <span class="vd-kicker"
            ><span>{{ r.kicker.split(" · ")[0] }}</span
            ><span class="vd-kicker__l">
              · {{ r.kicker.split(" · ")[1] }}</span
            ></span
          >
          <span class="vd-roads__title">{{ r.title }}</span>
          <span class="vd-roads__text">{{ r.text }}</span>
          <span class="vd-roads__go" aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </section>

    <figure class="vd-panel vd-fig">
      <div class="vd-panel__bar">
        <span class="vd-kicker">{{ d.figure.label }}</span>
        <span>{{ d.figure.title }}</span>
      </div>
      <div class="vd-fig__body">
        <p class="vd-fig__head">Write first. Network second.</p>
        <ol class="vd-steps-row">
          <li
            v-for="(s, i) in d.figure.steps"
            :key="s.text"
            :class="{ 'is-hot': s.hot }"
          >
            <span class="vd-kicker">{{ n(i) }} {{ s.who }}</span>
            <b>{{ s.text }}</b>
          </li>
        </ol>
        <p class="vd-fig__note">{{ d.figure.note }}</p>
      </div>
    </figure>

    <section class="vd-works" aria-labelledby="vd-works">
      <div class="vd-works__intro">
        <h2 id="vd-works" class="vd-display vd-display--md">
          {{ d.status.title }}
        </h2>
        <p>{{ d.status.text }}</p>
        <a :href="d.status.link.link">{{ d.status.link.text }} &rarr;</a>
      </div>
      <table class="vd-works__table">
        <thead>
          <tr>
            <th>RAIL</th>
            <th>SANDBOX</th>
            <th>PRODUCTION</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="r in d.status.rows" :key="r.rail">
            <td>{{ r.rail }}</td>
            <td :class="{ 'is-no': !r.proven }">
              <i>{{ r.proven ? "●" : "○" }}</i> {{ r.sandbox }}
            </td>
            <td class="is-no"><i>○</i> {{ r.production }}</td>
          </tr>
        </tbody>
      </table>
    </section>

    <div class="vd-body vd-home__body"><Content /></div>
  </main>
</template>
