import { copyFileSync, mkdirSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { defineMd3Config } from "@vaam-apps/vitepress-md3/config";
import { vpayCodeTheme } from "./code-theme";
import { vpayMarkdown, type Lock } from "./markdown";

const lock: Lock = JSON.parse(
  readFileSync(new URL("../vpay.lock.json", import.meta.url), "utf8"),
);

// The site is served at the root of its custom domain, vpay-oss.vaam.store,
// set in the repository's Pages settings. A workflow-deployed Pages site needs
// no CNAME file; GitHub ignores one. Set DOCS_BASE=/vpay-docs/ to preview the
// github.io project path instead. `||`, not `??`: an empty DOCS_BASE means
// the default, never a base of "".
const hostname = "https://vpay-oss.vaam.store";
const base = process.env.DOCS_BASE || "/";

// The vaam-apps house theme, Material 3 (@vaam-apps/vitepress-md3). Every
// colour on the site is generated from `themeConfig.md3`, in light and dark;
// .vitepress/theme/custom.css uses those tokens rather than colours of its own.
export default defineMd3Config({
  srcDir: "docs",
  // docs/architecture/ is the arc42 of this site, for contributors: not published.
  srcExclude: ["architecture/**"],
  base,
  lang: "en",
  title: "vpay",
  description:
    "Human documentation for vpay, a payment orchestrator for Cameroon mobile money rails.",
  cleanUrls: true,
  sitemap: { hostname },
  // The build fails on a link to a page that does not exist. Links into vpay
  // itself are checked by tools/verify-parity.mjs instead, against the tag.
  ignoreDeadLinks: false,
  // The favicon is the logo with a heavier glyph, drawn to read at 16px.
  head: [
    [
      "link",
      { rel: "icon", type: "image/svg+xml", href: `${base}favicon.svg` },
    ],
  ],

  markdown: {
    // One code palette in both modes: a code block is dark on a light page.
    theme: { light: vpayCodeTheme, dark: vpayCodeTheme },
    config: vpayMarkdown(lock),
  },

  // Reading time for the meta row, counted like tools/check-page-length.mjs
  // counts words, code included, at 200 words a minute.
  transformPageData(pageData, { siteConfig }) {
    try {
      const raw = readFileSync(
        join(siteConfig.srcDir, pageData.relativePath),
        "utf8",
      );
      const words = raw.split(/\s+/).filter(Boolean).length;
      pageData.frontmatter.readMinutes = Math.max(1, Math.round(words / 200));
    } catch {
      // A generated page has no file yet in dev; the row just omits the time.
    }
  },

  // "Copy as Markdown" fetches the page's own source from beside it.
  buildEnd(siteConfig) {
    const walk = (dir: string): string[] =>
      readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
        e.isDirectory()
          ? e.name === "public" || e.name === "architecture"
            ? []
            : walk(join(dir, e.name))
          : e.name.endsWith(".md")
            ? [join(dir, e.name)]
            : [],
      );
    for (const file of walk(siteConfig.srcDir)) {
      const to = join(siteConfig.outDir, file.slice(siteConfig.srcDir.length));
      mkdirSync(dirname(to), { recursive: true });
      copyFileSync(file, to);
    }
  },

  // mermaid is the only large dependency, and Mermaid.vue imports it
  // dynamically, so its chunks load only on a page that draws a diagram.
  vite: { build: { chunkSizeWarningLimit: 2500 } },

  themeConfig: {
    md3: {
      style: "expressive",
      // vpay's deep teal for the chrome, with its amber kept as the tertiary
      // accent: the scheme picks the tones, so both stay readable in each mode.
      seed: "#0f766e",
      palettes: { tertiary: "#f59e0b" },
    },
    logo: "/images/logo.svg",
    // Exposed to the theme so every page can say what it was verified against.
    // @ts-expect-error — custom key, read by PageProvenance.vue
    vpayLock: lock,
    // The top bar of the charter: sections, then the version switcher (the one
    // item with a menu). activeMatch decides which section is lit.
    nav: [
      {
        text: "Get started",
        link: "/guide/what-is-vpay",
        activeMatch: "/guide/",
      },
      {
        text: "Payments",
        link: "/payments/lifecycle",
        activeMatch: "/(payments|rails)/",
      },
      { text: "API reference", link: "/api/", activeMatch: "/api/" },
      {
        text: "SDKs",
        link: "/sdks/",
        activeMatch: "/(sdks|checkout)/",
      },
      {
        text: "Operate",
        link: "/operate/configuration",
        activeMatch: "/(operate|dashboard)/",
      },
      { text: "Agent skills", link: "/skills/", activeMatch: "/skills/" },
      {
        text: lock.vpay.tag,
        items: [
          { text: "Release notes", link: "/releases/" },
          { text: "How these docs stay current", link: "/about/parity" },
          { text: "Visual charter", link: "/about/charter/" },
          {
            text: `vpay ${lock.vpay.tag} on GitHub`,
            link: `https://github.com/${lock.vpay.repository}/tree/${lock.vpay.tag}`,
          },
        ],
      },
    ],

    sidebar: {
      "/": [
        {
          text: "Guide",
          items: [
            {
              text: "What is vpay?",
              link: "/guide/what-is-vpay",
              collapsed: true,
              items: [
                { text: "Who it is for", link: "/guide/what-is-vpay-readers" },
                { text: "Two rules", link: "/guide/what-is-vpay-rules" },
                { text: "Two rails", link: "/guide/what-is-vpay-rails" },
                {
                  text: "Notch Pay in the journey",
                  link: "/guide/what-is-vpay-notchpay",
                },
                {
                  text: "Routing by network",
                  link: "/guide/what-is-vpay-routing",
                },
                {
                  text: "A Stripe-shaped API",
                  link: "/guide/what-is-vpay-api",
                },
                { text: "Signed /v1", link: "/guide/what-is-vpay-signed" },
                { text: "The system", link: "/guide/what-is-vpay-system" },
                { text: "Surfaces", link: "/guide/what-is-vpay-surfaces" },
                {
                  text: "The repository",
                  link: "/guide/what-is-vpay-repository",
                },
                { text: "SDKs and plugins", link: "/guide/what-is-vpay-sdks" },
                { text: "Status", link: "/guide/what-is-vpay-status" },
                {
                  text: "Notch Pay status",
                  link: "/guide/what-is-vpay-status-notchpay",
                },
              ],
            },
            { text: "What vpay does", link: "/guide/highlights" },
            { text: "Where to start", link: "/guide/start-here" },
            {
              text: "What works today",
              link: "/guide/status",
              collapsed: true,
              items: [
                { text: "Backend and data", link: "/guide/status-backend" },
                {
                  text: "MTN and Orange adapters",
                  link: "/guide/status-adapters",
                },
                { text: "Notch Pay adapter", link: "/guide/status-notchpay" },
                {
                  text: "Frontend and infrastructure",
                  link: "/guide/status-frontend",
                },
                { text: "SDKs and plugins", link: "/guide/status-sdks" },
                { text: "What partial means", link: "/guide/status-partial" },
                {
                  text: "Dashboard and MCP",
                  link: "/guide/status-dashboard-mcp",
                },
                {
                  text: "NotImplemented",
                  link: "/guide/status-notimplemented",
                },
                {
                  text: "A short list",
                  link: "/guide/status-notimplemented-more",
                },
                { text: "This release", link: "/guide/status-release" },
                {
                  text: "Routing and callbacks",
                  link: "/guide/status-release-routing",
                },
                {
                  text: "Sandbox evidence",
                  link: "/guide/status-evidence",
                  collapsed: true,
                  items: [
                    { text: "MTN sandbox", link: "/guide/status-evidence-mtn" },
                    {
                      text: "Notch Pay, 21 Oct",
                      link: "/guide/status-evidence-notchpay",
                    },
                    {
                      text: "Notch Pay, 22 Oct",
                      link: "/guide/status-evidence-notchpay-22",
                    },
                    {
                      text: "Notch Pay, 23 and 24 Oct",
                      link: "/guide/status-evidence-notchpay-23",
                    },
                    { text: "Limits", link: "/guide/status-evidence-limits" },
                    { text: "By rail", link: "/guide/status-evidence-rails" },
                    { text: "MVP conditions", link: "/guide/status-mvp" },
                    {
                      text: "MVP conditions 5 to 8",
                      link: "/guide/status-mvp-more",
                    },
                  ],
                },
              ],
            },
            {
              text: "Core concepts",
              link: "/guide/concepts",
              collapsed: true,
              items: [
                {
                  text: "PaymentIntent and Charge",
                  link: "/guide/concepts-payment-intent",
                },
                { text: "Money and rails", link: "/guide/concepts-rails" },
                { text: "Capabilities", link: "/guide/concepts-capabilities" },
                {
                  text: "Payment-method types",
                  link: "/guide/concepts-method-types",
                },
                {
                  text: "Callbacks are hints",
                  link: "/guide/concepts-callbacks",
                },
                { text: "Crash safety", link: "/guide/concepts-crash-safety" },
                {
                  text: "The attempt row",
                  link: "/guide/concepts-attempt-row",
                },
                {
                  text: "Idempotency and webhooks",
                  link: "/guide/concepts-webhooks",
                },
                { text: "The reconciler", link: "/guide/concepts-reconciler" },
              ],
            },
            {
              text: "Run it locally",
              link: "/guide/quickstart",
              collapsed: true,
              items: [
                { text: "Install", link: "/guide/quickstart-install" },
                { text: "The demo", link: "/guide/quickstart-demo" },
                { text: "Services", link: "/guide/quickstart-services" },
                { text: "Walkthrough", link: "/guide/quickstart-walkthrough" },
                { text: "Six payments", link: "/guide/quickstart-payments" },
                { text: "What it proves", link: "/guide/quickstart-proves" },
                { text: "After the demo", link: "/guide/quickstart-after" },
                { text: "Problems", link: "/guide/quickstart-problems" },
                {
                  text: "Test and build problems",
                  link: "/guide/quickstart-problems-tests",
                },
                {
                  text: "Run the binaries",
                  link: "/guide/quickstart-binaries",
                },
                { text: "Server flags", link: "/guide/quickstart-flags" },
                { text: "Run the tests", link: "/guide/quickstart-tests" },
                {
                  text: "What ci leaves out",
                  link: "/guide/quickstart-tests-extra",
                },
                {
                  text: "What the demo has shown",
                  link: "/guide/quickstart-status",
                },
              ],
            },
            {
              text: "Architecture decisions",
              link: "/guide/decisions",
              collapsed: true,
              items: [
                {
                  text: "Port and configuration",
                  link: "/guide/decisions-port",
                },
                {
                  text: "Surfaces and agents",
                  link: "/guide/decisions-surfaces",
                },
                { text: "Routing", link: "/guide/decisions-routing" },
                {
                  text: "Server-side status key",
                  link: "/guide/decisions-notchpay",
                },
                { text: "Two-step submit", link: "/guide/decisions-two-step" },
                { text: "TLS and replay", link: "/guide/decisions-privacy" },
                { text: "Inventories", link: "/guide/decisions-inventories" },
                { text: "OpenID Provider", link: "/guide/decisions-oidc" },
                { text: "Staff sign-in", link: "/guide/decisions-staff" },
                { text: "Signed messages", link: "/guide/decisions-signed" },
                {
                  text: "Authentication methods",
                  link: "/guide/decisions-auth-methods",
                },
                { text: "Customers", link: "/guide/decisions-customers" },
                {
                  text: "Build and operations",
                  link: "/guide/decisions-operations",
                },
                { text: "Dashboard", link: "/guide/decisions-dashboard" },
                { text: "Checkout plugins", link: "/guide/decisions-checkout" },
                { text: "Standards", link: "/guide/decisions-standards" },
                { text: "Supersession", link: "/guide/decisions-supersession" },
                {
                  text: "Supersession in auth",
                  link: "/guide/decisions-supersession-auth",
                },
                { text: "Not built", link: "/guide/decisions-unbuilt" },
              ],
            },
          ],
        },
        {
          text: "Payments",
          items: [
            {
              text: "Payment lifecycle",
              link: "/payments/lifecycle",
              collapsed: true,
              items: [
                { text: "Two flow shapes", link: "/payments/lifecycle-flows" },
                {
                  text: "PaymentIntent states",
                  link: "/payments/lifecycle-states",
                },
                {
                  text: "The rules behind the transitions",
                  link: "/payments/lifecycle-rules",
                },
                {
                  text: "A redirect intent settles from requires_action",
                  link: "/payments/lifecycle-redirect-state",
                },
                {
                  text: "One charge per intent",
                  link: "/payments/lifecycle-one-charge",
                },
                {
                  text: "Which rail a confirm reaches",
                  link: "/payments/lifecycle-routing",
                },
                {
                  text: "Create, confirm, settle on a push rail",
                  link: "/payments/lifecycle-push",
                },
                {
                  text: "Create, confirm, settle on a redirect rail",
                  link: "/payments/lifecycle-redirect",
                },
                {
                  text: "What confirm can answer",
                  link: "/payments/lifecycle-confirm",
                },
                {
                  text: "What each status means to a merchant",
                  link: "/payments/lifecycle-statuses",
                },
                {
                  text: "What can go wrong in the lifecycle",
                  link: "/payments/lifecycle-problems",
                },
                {
                  text: "Where the lifecycle sequences have run",
                  link: "/payments/lifecycle-evidence",
                },
                {
                  text: "Payment lifecycle status in this release",
                  link: "/payments/lifecycle-status",
                },
              ],
            },
            {
              text: "Accept a mobile money payment",
              link: "/payments/accept-mobile-money",
              collapsed: true,
              items: [
                {
                  text: "Wait for the result",
                  link: "/payments/accept-mobile-money-result",
                },
                {
                  text: "Show the result in a Flutter app",
                  link: "/payments/accept-mobile-money-flutter",
                },
              ],
            },
            {
              text: "Money",
              link: "/payments/money",
              collapsed: true,
              items: [
                {
                  text: "The single conversion point",
                  link: "/payments/money-conversion",
                },
                { text: "Notch Pay amounts", link: "/payments/money-notchpay" },
                { text: "Why EUR appears at all", link: "/payments/money-eur" },
                {
                  text: "The Money invariants",
                  link: "/payments/money-invariants",
                },
                {
                  text: "Money status in this release",
                  link: "/payments/money-status",
                },
              ],
            },
            {
              text: "Crash safety",
              link: "/payments/crash-safety",
              collapsed: true,
              items: [
                {
                  text: "Push rails persist the reference before submit",
                  link: "/payments/crash-safety-push",
                },
                {
                  text: "The job, the clock and the retry rule",
                  link: "/payments/crash-safety-job",
                },
                {
                  text: "Recovering a submitting charge",
                  link: "/payments/crash-safety-recovery",
                },
                {
                  text: "Crash safety and one charge per intent",
                  link: "/payments/crash-safety-one-charge",
                },
                {
                  text: "Two-step push rails",
                  link: "/payments/crash-safety-two-step",
                },
                {
                  text: "Redirect rails persist the token before redirect",
                  link: "/payments/crash-safety-redirect",
                },
                {
                  text: "How crash safety is tested",
                  link: "/payments/crash-safety-tests",
                },
                {
                  text: "Crash safety status in this release",
                  link: "/payments/crash-safety-status",
                },
                {
                  text: "The order on an accepted and a declined submit",
                  link: "/payments/crash-safety-decline-order",
                },
                {
                  text: "Real SIGKILL tests",
                  link: "/payments/crash-safety-kill",
                },
                {
                  text: "Why Orange is integrable",
                  link: "/payments/crash-safety-redirect-why",
                },
                {
                  text: "The retry rule",
                  link: "/payments/crash-safety-retry",
                },
                {
                  text: "How recovery reads the rows",
                  link: "/payments/crash-safety-rows",
                },
                {
                  text: "Declined resubmits and status reads",
                  link: "/payments/crash-safety-rows-more",
                },
                {
                  text: "Crash safety status: kills and real rails",
                  link: "/payments/crash-safety-status-kill",
                },
                {
                  text: "Two-step evidence",
                  link: "/payments/crash-safety-two-step-evidence",
                },
                {
                  text: "The 409 and the lost prompt answer",
                  link: "/payments/crash-safety-two-step-lost",
                },
                {
                  text: "What the probe measured at Notch Pay",
                  link: "/payments/crash-safety-two-step-probe",
                },
                {
                  text: "The submit row proves nobody was prompted",
                  link: "/payments/crash-safety-two-step-proof",
                },
                {
                  text: "Two-step recovery",
                  link: "/payments/crash-safety-two-step-recovery",
                },
              ],
            },
            {
              text: "Reconciler",
              link: "/payments/reconciler",
              collapsed: true,
              items: [
                { text: "The job queue", link: "/payments/reconciler-queue" },
                {
                  text: "The poll ladder",
                  link: "/payments/reconciler-ladder",
                },
                {
                  text: "Answers the adapter cannot read",
                  link: "/payments/reconciler-answers",
                },
                {
                  text: "An answer only a person can settle",
                  link: "/payments/reconciler-needs-reconciliation",
                },
                {
                  text: "Leases and crash recovery",
                  link: "/payments/reconciler-leases",
                },
                {
                  text: "SIGTERM and the drain",
                  link: "/payments/reconciler-drain",
                },
                {
                  text: "Timers assert nothing",
                  link: "/payments/reconciler-timers",
                },
                {
                  text: "The prompt-expiry rung is not built",
                  link: "/payments/reconciler-prompt-expiry",
                },
                {
                  text: "What the worker does not do",
                  link: "/payments/reconciler-limits",
                },
                {
                  text: "Callbacks are hints",
                  link: "/payments/reconciler-callbacks",
                },
                {
                  text: "Callback signature checks",
                  link: "/payments/reconciler-callbacks-verify",
                },
                {
                  text: "Callback verdicts",
                  link: "/payments/reconciler-callbacks-verdicts",
                },
                {
                  text: "Where a rail sends its callbacks",
                  link: "/payments/reconciler-callbacks-register",
                },
                {
                  text: "Notch Pay registers no callback by default",
                  link: "/payments/reconciler-callbacks-default",
                },
                {
                  text: "Callbacks that never arrive, and open questions",
                  link: "/payments/reconciler-callbacks-open",
                },
                {
                  text: "Reconciler worker status",
                  link: "/payments/reconciler-status",
                },
                {
                  text: "Reconciler callbacks status",
                  link: "/payments/reconciler-status-callbacks",
                },
              ],
            },
            {
              text: "Ledger",
              link: "/payments/ledger",
              collapsed: true,
              items: [
                {
                  text: "Ledger accounts and the sign convention",
                  link: "/payments/ledger-accounts",
                },
                {
                  text: "What a settled charge posts",
                  link: "/payments/ledger-posting",
                },
                {
                  text: "When ledger entries post",
                  link: "/payments/ledger-timing",
                },
                {
                  text: "Refunds and the ledger",
                  link: "/payments/ledger-refunds",
                },
                { text: "Ledger guards", link: "/payments/ledger-guards" },
                {
                  text: "Ledger invariants",
                  link: "/payments/ledger-invariants",
                },
                {
                  text: "Ledger status in this release",
                  link: "/payments/ledger-status",
                },
              ],
            },
            {
              text: "Failure codes",
              link: "/payments/failures",
              collapsed: true,
              items: [
                {
                  text: "How a rail's answer becomes a code",
                  link: "/payments/failures-mapping",
                },
                {
                  text: "Which rail can produce which code",
                  link: "/payments/failures-by-rail",
                },
                {
                  text: "Failure codes status in this release",
                  link: "/payments/failures-status",
                },
                {
                  text: "Which rail can produce which code, continued",
                  link: "/payments/failures-by-rail-more",
                },
                {
                  text: "Why Notch Pay can say so little",
                  link: "/payments/failures-notchpay",
                },
                {
                  text: "Why Orange can say so little",
                  link: "/payments/failures-orange",
                },
                {
                  text: "When Notch Pay yields provider_unavailable",
                  link: "/payments/failures-provider-unavailable",
                },
                {
                  text: "The sandbox sessions behind the failure codes",
                  link: "/payments/failures-sessions",
                },
                {
                  text: "Notch Pay failure mapping status",
                  link: "/payments/failures-status-notchpay",
                },
                {
                  text: "The wrong-network refusal",
                  link: "/payments/failures-wrong-network",
                },
              ],
            },
            {
              text: "Errors",
              link: "/payments/errors",
              collapsed: true,
              items: [
                {
                  text: "The error envelope",
                  link: "/payments/errors-envelope",
                },
                {
                  text: "The Category table",
                  link: "/payments/errors-category",
                },
                {
                  text: "Codes beyond the default",
                  link: "/payments/errors-codes",
                },
                {
                  text: "How an error is classified, once",
                  link: "/payments/errors-classified",
                },
                {
                  text: "Leaf classifications worth knowing",
                  link: "/payments/errors-leaves",
                },
                {
                  text: "What can go wrong with error handling",
                  link: "/payments/errors-problems",
                },
                {
                  text: "Errors status in this release",
                  link: "/payments/errors-status",
                },
                {
                  text: "The Category table: pace, rail and system errors",
                  link: "/payments/errors-category-system",
                },
                {
                  text: "How startup classifies an error",
                  link: "/payments/errors-startup",
                },
              ],
            },
          ],
        },
        {
          text: "Rails",
          items: [
            {
              text: "The provider port",
              link: "/rails/provider-port",
              collapsed: true,
              items: [
                {
                  text: "The shape of the port",
                  link: "/rails/provider-port-shape",
                },
                {
                  text: "The port's operations, charge calls",
                  link: "/rails/provider-port-operations",
                },
                {
                  text: "The provider port: capabilities",
                  link: "/rails/provider-port-capabilities",
                },
                {
                  text: "Callbacks are hints to the port",
                  link: "/rails/provider-port-callbacks",
                },
                {
                  text: "Stub rails and new rails",
                  link: "/rails/provider-port-rails",
                },
                {
                  text: "The shared conformance suite",
                  link: "/rails/provider-port-conformance",
                },
                { text: "Adding a rail", link: "/rails/provider-port-adding" },
                {
                  text: "What can go wrong with a rail",
                  link: "/rails/provider-port-problems",
                },
                {
                  text: "Provider port status in this release",
                  link: "/rails/provider-port-status",
                },
                {
                  text: "The callback route has no rate limit",
                  link: "/rails/provider-port-callbacks-rate-limit",
                },
                {
                  text: "What a missed callback costs",
                  link: "/rails/provider-port-callbacks-retry",
                },
                {
                  text: "What the callback route answers",
                  link: "/rails/provider-port-callbacks-route",
                },
                {
                  text: "The Notch Pay signature check",
                  link: "/rails/provider-port-callbacks-verify",
                },
                {
                  text: "Capabilities, continued",
                  link: "/rails/provider-port-capabilities-more",
                },
                {
                  text: "Notch Pay's capability firsts",
                  link: "/rails/provider-port-capabilities-notchpay",
                },
                {
                  text: "The port's declarations",
                  link: "/rails/provider-port-declarations",
                },
                {
                  text: "The method type on a charge",
                  link: "/rails/provider-port-method-type",
                },
                {
                  text: "NeedsReconciliation at the port",
                  link: "/rails/provider-port-needs-reconciliation",
                },
                {
                  text: "The port's operations, callbacks and refunds",
                  link: "/rails/provider-port-operations-more",
                },
                {
                  text: "The port's operations, registration and declarations",
                  link: "/rails/provider-port-operations-rest",
                },
                {
                  text: "The path_segment helper",
                  link: "/rails/provider-port-path",
                },
                {
                  text: "prepare, the first of two calls",
                  link: "/rails/provider-port-prepare",
                },
                {
                  text: "Provider port status, the last parts",
                  link: "/rails/provider-port-status-more",
                },
                {
                  text: "Provider port parts still unproven",
                  link: "/rails/provider-port-status-unproven",
                },
                {
                  text: "Unsupported and NotImplemented",
                  link: "/rails/provider-port-unsupported",
                },
              ],
            },
            {
              text: "MTN MoMo",
              link: "/rails/mtn-momo",
              collapsed: true,
              items: [
                {
                  text: "Why MTN is a safe push rail",
                  link: "/rails/mtn-momo-safe",
                },
                { text: "The MTN push charge", link: "/rails/mtn-momo-charge" },
                { text: "The MTN callback", link: "/rails/mtn-momo-callback" },
                {
                  text: "MTN failure mapping",
                  link: "/rails/mtn-momo-failures",
                },
                {
                  text: "MTN credentials and tokens",
                  link: "/rails/mtn-momo-credentials",
                },
                {
                  text: "MTN refunds via Disbursements",
                  link: "/rails/mtn-momo-operations",
                },
                {
                  text: "The MTN sandbox testing of 2026-09-15",
                  link: "/rails/mtn-momo-sandbox",
                },
                {
                  text: "MTN MoMo status in this release",
                  link: "/rails/mtn-momo-status",
                },
                {
                  text: "Which HTTP method MTN sends the callback with",
                  link: "/rails/mtn-momo-callback-method",
                },
                {
                  text: "MTN sandbox and production values",
                  link: "/rails/mtn-momo-environments",
                },
                {
                  text: "MTN logical errors and what can go wrong",
                  link: "/rails/mtn-momo-problems",
                },
                {
                  text: "MTN refunds have never been called",
                  link: "/rails/mtn-momo-refunds-never-called",
                },
                {
                  text: "What a first real Disbursements call would confirm",
                  link: "/rails/mtn-momo-refunds-unconfirmed",
                },
                {
                  text: "What the MTN sandbox proved",
                  link: "/rails/mtn-momo-sandbox-proven",
                },
                {
                  text: "Reproducing the MTN sandbox testing",
                  link: "/rails/mtn-momo-sandbox-reproduce",
                },
                {
                  text: "MTN MoMo status, the last parts",
                  link: "/rails/mtn-momo-status-more",
                },
                {
                  text: "The MTN token grant and cache",
                  link: "/rails/mtn-momo-token",
                },
              ],
            },
            {
              text: "Orange Money",
              link: "/rails/orange-money",
              collapsed: true,
              items: [
                {
                  text: "Why a redirect rail is still safe",
                  link: "/rails/orange-money-safe",
                },
                {
                  text: "The Orange redirect payment",
                  link: "/rails/orange-money-redirect",
                },
                {
                  text: "Orange in routing by method type",
                  link: "/rails/orange-money-routing",
                },
                {
                  text: "The three Orange calls",
                  link: "/rails/orange-money-calls",
                },
                {
                  text: "Things worth knowing about the Orange calls",
                  link: "/rails/orange-money-calls-notes",
                },
                {
                  text: "Orange status mapping",
                  link: "/rails/orange-money-status-mapping",
                },
                {
                  text: "The Orange payer window",
                  link: "/rails/orange-money-payer-window",
                },
                {
                  text: "What the Orange rail cannot say",
                  link: "/rails/orange-money-failures",
                },
                {
                  text: "Orange refunds are NotImplemented",
                  link: "/rails/orange-money-refunds",
                },
                {
                  text: "What is unverified about Orange",
                  link: "/rails/orange-money-unverified",
                },
                {
                  text: "Open questions about Orange's notification",
                  link: "/rails/orange-money-callback-questions",
                },
                {
                  text: "Orange Money status in this release",
                  link: "/rails/orange-money-status",
                },
                {
                  text: "A charge that lost its pay_token",
                  link: "/rails/orange-money-lost-pay-token",
                },
                {
                  text: "The Orange notif_token comparison and issue 331",
                  link: "/rails/orange-money-notif-token",
                },
                {
                  text: "Does the Orange notification carry order_id",
                  link: "/rails/orange-money-order-id",
                },
                {
                  text: "The return is not the outcome",
                  link: "/rails/orange-money-return",
                },
              ],
            },
            {
              text: "Notch Pay",
              link: "/rails/notchpay",
              collapsed: true,
              items: [
                {
                  text: "What the Notch Pay sandbox runs covered",
                  link: "/rails/notchpay-sandbox",
                },
                {
                  text: "What Notch Pay has not proven",
                  link: "/rails/notchpay-not-proven",
                },
                {
                  text: "Notch Pay is admitted under ADR-0031",
                  link: "/rails/notchpay-adr-0031",
                },
                {
                  text: "The Notch Pay production risk",
                  link: "/rails/notchpay-risk",
                },
                {
                  text: "The Notch Pay push payment",
                  link: "/rails/notchpay-payment",
                },
                {
                  text: "The Notch Pay channel follows the payer's network",
                  link: "/rails/notchpay-channel",
                },
                {
                  text: "The Notch Pay status read",
                  link: "/rails/notchpay-read",
                },
                {
                  text: "Notch Pay status mapping",
                  link: "/rails/notchpay-status-mapping",
                },
                {
                  text: "Notch Pay configuration",
                  link: "/rails/notchpay-callbacks-config",
                },
                {
                  text: "Notch Pay callbacks",
                  link: "/rails/notchpay-callbacks",
                },
                {
                  text: "Notch Pay refunds are NotImplemented",
                  link: "/rails/notchpay-refunds",
                },
                {
                  text: "Notch Pay status in this release",
                  link: "/rails/notchpay-status",
                },
                {
                  text: "ADR-0031 conditions three to six",
                  link: "/rails/notchpay-adr-0031-more",
                },
                {
                  text: "Why Notch Pay callbacks default to off",
                  link: "/rails/notchpay-callbacks-default",
                },
                {
                  text: "Notch Pay callback register modes",
                  link: "/rails/notchpay-callbacks-modes",
                },
                {
                  text: "Notch Pay callbacks are optional",
                  link: "/rails/notchpay-callbacks-optional",
                },
                {
                  text: "The Notch Pay sandbox callback profile",
                  link: "/rails/notchpay-callbacks-sandbox",
                },
                {
                  text: "Notch Pay accounts and legal entities",
                  link: "/rails/notchpay-config-accounts",
                },
                {
                  text: "Notch Pay signing-secret boot rules",
                  link: "/rails/notchpay-config-secret",
                },
                {
                  text: "The Notch Pay crash window",
                  link: "/rails/notchpay-crash-window",
                },
                {
                  text: "Charges left by the one-call build",
                  link: "/rails/notchpay-crash-window-old",
                },
                {
                  text: "What the probe measured about the two-step split",
                  link: "/rails/notchpay-crash-window-probe",
                },
                {
                  text: "Notch Pay names the event under event",
                  link: "/rails/notchpay-event-key",
                },
                {
                  text: "Notch Pay request headers and Malformed answers",
                  link: "/rails/notchpay-payment-headers",
                },
                {
                  text: "What else an operator takes on with Notch Pay",
                  link: "/rails/notchpay-risk-more",
                },
                {
                  text: "Notch Pay in the stacks",
                  link: "/rails/notchpay-sandbox-stubs",
                },
                {
                  text: "A short collection is never a success",
                  link: "/rails/notchpay-short-collection",
                },
                {
                  text: "Notch Pay webhook signatures",
                  link: "/rails/notchpay-signatures",
                },
                {
                  text: "Notch Pay verdict answers and counters",
                  link: "/rails/notchpay-signatures-counters",
                },
                {
                  text: "Notch Pay signatures verified offline",
                  link: "/rails/notchpay-signatures-offline",
                },
                {
                  text: "Notch Pay callback status",
                  link: "/rails/notchpay-status-callbacks",
                },
                {
                  text: "Notch Pay boot rules and signature check status",
                  link: "/rails/notchpay-status-callbacks-more",
                },
                {
                  text: "Notch Pay outcome numbers run through vpay",
                  link: "/rails/notchpay-status-mapping-runs",
                },
                {
                  text: "Notch Pay status, the rest",
                  link: "/rails/notchpay-status-more",
                },
                {
                  text: "The Notch Pay sandbox runs",
                  link: "/rails/notchpay-status-runs",
                },
                {
                  text: "Notch Pay parts not yet met",
                  link: "/rails/notchpay-status-unproven",
                },
                {
                  text: "A wrong-network number is invalid_payer",
                  link: "/rails/notchpay-wrong-network",
                },
              ],
            },
            {
              text: "Account-holder lookup",
              link: "/rails/account-holder-lookup",
              collapsed: true,
              items: [
                {
                  text: "What an account-holder lookup does",
                  link: "/rails/account-holder-lookup-flow",
                },
                {
                  text: "The account-holder wire",
                  link: "/rails/account-holder-lookup-wire",
                },
                {
                  text: "Three answers, never two",
                  link: "/rails/account-holder-lookup-answers",
                },
                {
                  text: "Account-holder lookup privacy",
                  link: "/rails/account-holder-lookup-privacy",
                },
                {
                  text: "Refunds ask the same question",
                  link: "/rails/account-holder-lookup-refunds",
                },
                {
                  text: "Capability, not provider code",
                  link: "/rails/account-holder-lookup-capability",
                },
                {
                  text: "Account-holder lookup metrics",
                  link: "/rails/account-holder-lookup-metrics",
                },
                {
                  text: "What can go wrong with account-holder lookup",
                  link: "/rails/account-holder-lookup-problems",
                },
                {
                  text: "Account-holder lookup status in this release",
                  link: "/rails/account-holder-lookup-status",
                },
                {
                  text: "Account-holder lookup: rate limit, audit and scope are not built",
                  link: "/rails/account-holder-lookup-not-built",
                },
              ],
            },
          ],
        },
        {
          text: "Merchant API",
          items: [
            {
              text: "Overview",
              link: "/api/",
              items: [
                {
                  text: "Surfaces and credentials",
                  link: "/api/surfaces",
                  items: [
                    {
                      text: "What is mounted when",
                      link: "/api/surfaces-mounting",
                    },
                  ],
                },
                {
                  text: "Routes on /v1",
                  link: "/api/routes",
                  items: [
                    {
                      text: "How the table is kept",
                      link: "/api/routes-contract",
                    },
                  ],
                },
                { text: "Resource map", link: "/api/resource-map" },
                { text: "Filtering by customer", link: "/api/list-filters" },
                { text: "Scopes", link: "/api/scopes" },
                { text: "Bodies and errors", link: "/api/bodies-and-errors" },
                {
                  text: "Status",
                  link: "/api/status",
                  items: [
                    { text: "Status detail", link: "/api/status-detail" },
                  ],
                },
              ],
            },
            {
              text: "Payment methods, idempotency and refunds",
              link: "/api/requests",
              items: [
                {
                  text: "Payment-method types",
                  link: "/api/payment-method-types",
                  items: [
                    { text: "What to know", link: "/api/routing-caveats" },
                    { text: "The outcome", link: "/api/routing-outcome" },
                    {
                      text: "Refunds by type, SDKs",
                      link: "/api/routing-refunds",
                    },
                  ],
                },
                {
                  text: "Idempotency-Key",
                  link: "/api/idempotency",
                  items: [
                    {
                      text: "A confirm that timed out",
                      link: "/api/idempotency-retry",
                    },
                    {
                      text: "Declines and reconciliation",
                      link: "/api/idempotency-declines",
                    },
                  ],
                },
                {
                  text: "Refunds",
                  link: "/api/refunds",
                  items: [
                    {
                      text: "Destination and cancel",
                      link: "/api/refunds-destination",
                    },
                  ],
                },
              ],
            },
            {
              text: "Signed requests",
              link: "/api/signed-requests",
              items: [
                { text: "One call", link: "/api/signed-call" },
                {
                  text: "What a signature binds",
                  link: "/api/signed-binding",
                  items: [
                    {
                      text: "What an answer binds",
                      link: "/api/signed-answer",
                    },
                  ],
                },
                { text: "The keys", link: "/api/signed-keys" },
                { text: "Rotation", link: "/api/signed-rotation" },
                {
                  text: "What a refusal looks like",
                  link: "/api/signed-refusals",
                  items: [
                    {
                      text: "Refusals in the SDKs",
                      link: "/api/signed-refusals-sdk",
                    },
                  ],
                },
                { text: "The replay cache", link: "/api/signed-replay" },
                {
                  text: "A token beside the signature",
                  link: "/api/signed-token",
                  items: [
                    {
                      text: "Rules for a token caller",
                      link: "/api/signed-token-rules",
                    },
                  ],
                },
                {
                  text: "Status",
                  link: "/api/signed-status",
                  items: [
                    {
                      text: "Status detail",
                      link: "/api/signed-status-detail",
                    },
                  ],
                },
              ],
            },
            {
              text: "Confirm a PaymentIntent",
              link: "/api/payment-intents-confirm",
              items: [
                {
                  text: "Parameters",
                  link: "/api/payment-intents-confirm-parameters",
                },
                {
                  text: "Returns and errors",
                  link: "/api/payment-intents-confirm-errors",
                },
              ],
            },
            {
              text: "Authentication",
              link: "/api/authentication",
              items: [
                {
                  text: "Which ways in",
                  link: "/api/auth-methods",
                  items: [
                    { text: "What boot refuses", link: "/api/auth-boot" },
                  ],
                },
                {
                  text: "Why no sk_live keys",
                  link: "/api/auth-no-keys",
                  items: [{ text: "What it costs", link: "/api/auth-costs" }],
                },
                { text: "Discovery and JWKS", link: "/api/auth-discovery" },
                { text: "What can go wrong", link: "/api/auth-failures" },
                { text: "Known limitations", link: "/api/auth-limitations" },
                { text: "Status", link: "/api/auth-status" },
                {
                  text: "The token handshake",
                  link: "/api/authentication-handshake",
                  items: [
                    {
                      text: "The client assertion",
                      link: "/api/handshake-assertion",
                    },
                    { text: "The audience", link: "/api/handshake-audience" },
                    { text: "The jti sweep", link: "/api/handshake-jti" },
                    {
                      text: "The token request",
                      link: "/api/handshake-request",
                    },
                    { text: "Using the token", link: "/api/handshake-use" },
                    { text: "Scopes", link: "/api/handshake-scopes" },
                  ],
                },
              ],
            },
            {
              text: "Webhooks",
              link: "/api/webhooks",
              items: [
                {
                  text: "Event types",
                  link: "/api/webhooks-events",
                  items: [
                    {
                      text: "Billing events",
                      link: "/api/webhooks-events-billing",
                    },
                  ],
                },
                { text: "Event shapes", link: "/api/webhooks-shapes" },
                { text: "The outbox", link: "/api/webhooks-outbox" },
                {
                  text: "Signing",
                  link: "/api/webhooks-signing",
                  items: [{ text: "Verifying", link: "/api/webhooks-verify" }],
                },
                {
                  text: "Delivery and retries",
                  link: "/api/webhooks-delivery",
                  items: [
                    {
                      text: "When delivery fails",
                      link: "/api/webhooks-delivery-failures",
                    },
                  ],
                },
                { text: "The egress guard", link: "/api/webhooks-egress" },
                {
                  text: "Endpoints and secrets",
                  link: "/api/webhooks-endpoints",
                  items: [{ text: "Other keys", link: "/api/webhooks-keys" }],
                },
                { text: "Receiver rules", link: "/api/webhooks-receiver" },
                { text: "Status", link: "/api/webhooks-status" },
              ],
            },
            {
              text: "Customers",
              link: "/api/customers",
              items: [
                { text: "The fields", link: "/api/customers-fields" },
                { text: "Address and GPS", link: "/api/customers-address" },
                {
                  text: "The routes",
                  link: "/api/customers-routes",
                  items: [{ text: "Tenancy", link: "/api/customers-tenancy" }],
                },
                {
                  text: "Erasure",
                  link: "/api/customers-erasure",
                  items: [
                    {
                      text: "Every copy",
                      link: "/api/customers-erasure-copies",
                      items: [
                        {
                          text: "Through a session",
                          link: "/api/customers-erasure-session",
                        },
                      ],
                    },
                  ],
                },
                {
                  text: "Retention and events",
                  link: "/api/customers-retention",
                },
                { text: "Status", link: "/api/customers-status" },
              ],
            },
            {
              text: "Invoices",
              link: "/api/invoices",
              items: [
                { text: "The object", link: "/api/invoices-object" },
                { text: "Lines", link: "/api/invoices-lines" },
                { text: "The state machine", link: "/api/invoices-states" },
                { text: "Numbers", link: "/api/invoices-numbers" },
                {
                  text: "Paying",
                  link: "/api/invoices-pay",
                  items: [
                    {
                      text: "The rules of pay",
                      link: "/api/invoices-pay-rules",
                    },
                  ],
                },
                {
                  text: "Paid out of band",
                  link: "/api/invoices-out-of-band",
                  items: [
                    {
                      text: "The limits",
                      link: "/api/invoices-out-of-band-limits",
                    },
                  ],
                },
                { text: "Refunds and events", link: "/api/invoices-events" },
                { text: "The surface", link: "/api/invoices-surface" },
                { text: "Not built", link: "/api/invoices-not-built" },
                { text: "Status", link: "/api/invoices-status" },
              ],
            },
            {
              text: "Stripe compatibility",
              link: "/api/stripe-compat",
              items: [
                { text: "The client", link: "/api/stripe-compat-client" },
                {
                  text: "How a refusal arrives",
                  link: "/api/stripe-compat-refusals",
                },
                {
                  text: "What carries over",
                  link: "/api/stripe-compat-carries",
                },
                {
                  text: "Error classes",
                  link: "/api/stripe-compat-errors",
                  items: [
                    { text: "Retries", link: "/api/stripe-compat-retries" },
                  ],
                },
                {
                  text: "Divergences",
                  link: "/api/stripe-compat-diverge",
                  items: [
                    {
                      text: "Credentials and limits",
                      link: "/api/stripe-compat-diverge-edges",
                    },
                    {
                      text: "Intents",
                      link: "/api/stripe-compat-diverge-intents",
                    },
                    {
                      text: "The object",
                      link: "/api/stripe-compat-diverge-object",
                    },
                    {
                      text: "Money and refunds",
                      link: "/api/stripe-compat-diverge-money",
                    },
                  ],
                },
                {
                  text: "What the suite proves",
                  link: "/api/stripe-compat-suite",
                  items: [
                    { text: "Not proven", link: "/api/stripe-compat-unproven" },
                  ],
                },
                { text: "Status", link: "/api/stripe-compat-status" },
                { text: "Go deeper", link: "/api/stripe-compat-more" },
              ],
            },
            {
              text: "MCP for agents",
              link: "/api/mcp",
              items: [
                { text: "Turning it on", link: "/api/mcp-enable" },
                { text: "One tool call", link: "/api/mcp-call" },
                {
                  text: "What every call obeys",
                  link: "/api/mcp-rules",
                  items: [
                    { text: "Refusals and output", link: "/api/mcp-output" },
                  ],
                },
                { text: "The nine tools", link: "/api/mcp-tools" },
                { text: "What can go wrong", link: "/api/mcp-risks" },
                { text: "Status", link: "/api/mcp-status" },
              ],
            },
          ],
        },
        {
          text: "Checkout",
          items: [
            {
              text: "Hosted checkout",
              link: "/checkout/hosted",
              collapsed: true,
              items: [
                {
                  text: "The rule hosted checkout rests on",
                  link: "/checkout/hosted-rule",
                },
                {
                  text: "Hosted and embedded modes",
                  link: "/checkout/hosted-modes",
                },
                {
                  text: "The checkout session object",
                  link: "/checkout/hosted-session",
                },
                {
                  text: "Checkout session routes",
                  link: "/checkout/hosted-routes",
                },
                {
                  text: "Checkout session lifecycle",
                  link: "/checkout/hosted-lifecycle",
                },
                {
                  text: "Configuring the hosted page",
                  link: "/checkout/hosted-config",
                },
                {
                  text: "The hosted checkout page",
                  link: "/checkout/hosted-page",
                },
                {
                  text: "What can go wrong with hosted checkout",
                  link: "/checkout/hosted-problems",
                },
                {
                  text: "Hosted checkout status in this release",
                  link: "/checkout/hosted-status",
                },
                {
                  text: "A closed session refuses the confirm",
                  link: "/checkout/hosted-lifecycle-confirm",
                },
                {
                  text: "Two credentials, and why",
                  link: "/checkout/hosted-page-credentials",
                },
                {
                  text: "Embedded mode messages",
                  link: "/checkout/hosted-page-embedded",
                },
                {
                  text: "The payer's journey",
                  link: "/checkout/hosted-page-journey",
                },
                {
                  text: "The two locks on framing",
                  link: "/checkout/hosted-page-locks",
                },
                {
                  text: "Properties of the checkout page",
                  link: "/checkout/hosted-page-properties",
                },
                {
                  text: "The return page is not the outcome",
                  link: "/checkout/hosted-page-return",
                },
                {
                  text: "The checkout screens, part one",
                  link: "/checkout/hosted-page-screens",
                },
                {
                  text: "The checkout screens, the hand-off",
                  link: "/checkout/hosted-page-screens-handoff",
                },
                {
                  text: "The checkout screens, part two",
                  link: "/checkout/hosted-page-screens-more",
                },
                {
                  text: "What the checkout screenshots are",
                  link: "/checkout/hosted-page-screens-note",
                },
                {
                  text: "What the checkout page shows",
                  link: "/checkout/hosted-page-states",
                },
                {
                  text: "Browser checkout session routes",
                  link: "/checkout/hosted-routes-browser",
                },
                {
                  text: "Hosted checkout status, the rest",
                  link: "/checkout/hosted-status-more",
                },
              ],
            },
            {
              text: "Browser checkout",
              link: "/checkout/browser",
              collapsed: true,
              items: [
                {
                  text: "The browser credential model",
                  link: "/checkout/browser-credentials",
                },
                {
                  text: "The browser checkout routes",
                  link: "/checkout/browser-routes",
                },
                {
                  text: "A direct browser integration",
                  link: "/checkout/browser-integration",
                },
                {
                  text: "What the vpay Stripe.js package offers",
                  link: "/checkout/browser-package",
                },
                {
                  text: "Browser checkout on redirect rails",
                  link: "/checkout/browser-redirect",
                },
                {
                  text: "Embedded checkout in a browser integration",
                  link: "/checkout/browser-embedded",
                },
                { text: "The checkout popup", link: "/checkout/browser-popup" },
                {
                  text: "What can go wrong with browser checkout",
                  link: "/checkout/browser-problems",
                },
                {
                  text: "Browser checkout status in this release",
                  link: "/checkout/browser-status",
                },
                {
                  text: "The intent says which rail took the payment",
                  link: "/checkout/browser-package-details",
                },
                {
                  text: "No Idempotency-Key, and CORS on this nest only",
                  link: "/checkout/browser-routes-notes",
                },
                {
                  text: "A client_secret that is not vpay's is refused",
                  link: "/checkout/browser-secret-check",
                },
                {
                  text: "Browser checkout status, the rest",
                  link: "/checkout/browser-status-more",
                },
              ],
            },
            {
              text: "Mobile checkout",
              link: "/checkout/mobile",
              items: [
                { text: "The two rules", link: "/checkout/mobile-rules" },
                { text: "Using it", link: "/checkout/mobile-using" },
                { text: "The five results", link: "/checkout/mobile-results" },
                {
                  text: "What happens, in order",
                  link: "/checkout/mobile-flow",
                },
                {
                  text: "Resolving the outcome",
                  link: "/checkout/mobile-flow-more",
                },
                {
                  text: "Why a browser, never a WebView",
                  link: "/checkout/mobile-webview",
                },
                {
                  text: "App Store and Play policy",
                  link: "/checkout/mobile-policy",
                },
                {
                  text: "What can go wrong",
                  link: "/checkout/mobile-problems",
                },
                {
                  text: "Status in this release",
                  link: "/checkout/mobile-status",
                },
                {
                  text: "Status, the other platforms",
                  link: "/checkout/mobile-status-more",
                },
                { text: "Go deeper", link: "/checkout/mobile-deeper" },
              ],
            },
            {
              text: "Tauri checkout",
              link: "/checkout/tauri",
              items: [
                { text: "What it is made of", link: "/checkout/tauri-pieces" },
                {
                  text: "The hosts decide nothing",
                  link: "/checkout/tauri-hosts-rule",
                },
                { text: "The two rules", link: "/checkout/tauri-rules" },
                { text: "Using it", link: "/checkout/tauri-using" },
                { text: "The five results", link: "/checkout/tauri-results" },
                { text: "Adding the crate", link: "/checkout/tauri-install" },
                {
                  text: "Relation to Flutter",
                  link: "/checkout/tauri-compare",
                },
                {
                  text: "The flow and each platform",
                  link: "/checkout/tauri-platforms",
                  items: [
                    {
                      text: "What happens, in order",
                      link: "/checkout/tauri-flow",
                    },
                    { text: "Per platform", link: "/checkout/tauri-hosts" },
                    {
                      text: "Android, iOS and desktop",
                      link: "/checkout/tauri-hosts-notes",
                    },
                    {
                      text: "What can go wrong",
                      link: "/checkout/tauri-problems",
                    },
                    {
                      text: "What can go wrong, the rest",
                      link: "/checkout/tauri-problems-more",
                    },
                  ],
                },
                {
                  text: "Status in this release",
                  link: "/checkout/tauri-status",
                },
                {
                  text: "Status, the other parts",
                  link: "/checkout/tauri-status-more",
                },
                {
                  text: "Status, what has never run",
                  link: "/checkout/tauri-status-last",
                },
                { text: "Go deeper", link: "/checkout/tauri-deeper" },
              ],
            },
          ],
        },
        {
          text: "SDKs",
          items: [
            {
              text: "Overview",
              link: "/sdks/",
              items: [
                {
                  text: "The family",
                  link: "/sdks/family",
                  items: [
                    {
                      text: "Compat suite and Tauri",
                      link: "/sdks/family-notes",
                    },
                  ],
                },
                { text: "Which one", link: "/sdks/which" },
                { text: "The parity rule", link: "/sdks/parity-rule" },
                {
                  text: "The matrix",
                  link: "/sdks/matrix",
                  items: [
                    { text: "Resources", link: "/sdks/matrix-resources" },
                    {
                      text: "Refusals and secrets",
                      link: "/sdks/matrix-diagnostics",
                    },
                  ],
                },
                { text: "Live evidence", link: "/sdks/live-evidence" },
                { text: "Routing by type", link: "/sdks/routing-support" },
                {
                  text: "Status",
                  link: "/sdks/status",
                  items: [{ text: "Two gaps", link: "/sdks/status-gaps" }],
                },
              ],
            },
            {
              text: "Node.js",
              link: "/sdks/nodejs",
              items: [
                { text: "Install", link: "/sdks/nodejs-install" },
                { text: "What it does", link: "/sdks/nodejs-sealing" },
                { text: "Usage", link: "/sdks/nodejs-usage" },
                { text: "Payment-method types", link: "/sdks/nodejs-types" },
                { text: "Additions", link: "/sdks/nodejs-additions" },
                { text: "The client_secret", link: "/sdks/nodejs-secret" },
                { text: "Configuration", link: "/sdks/nodejs-config" },
                {
                  text: "Errors",
                  link: "/sdks/nodejs-errors",
                  items: [
                    {
                      text: "Invalid params",
                      link: "/sdks/nodejs-invalid-params",
                      items: [
                        {
                          text: "Not a TypeError",
                          link: "/sdks/nodejs-not-typeerror",
                        },
                      ],
                    },
                  ],
                },
                { text: "Webhooks", link: "/sdks/nodejs-webhooks" },
                { text: "Official Stripe SDK", link: "/sdks/nodejs-stripe" },
                {
                  text: "Its tests",
                  link: "/sdks/nodejs-tests",
                  items: [
                    {
                      text: "Examples and sandbox",
                      link: "/sdks/nodejs-tests-sandbox",
                    },
                  ],
                },
                {
                  text: "Status",
                  link: "/sdks/nodejs-status",
                  items: [
                    {
                      text: "By version",
                      link: "/sdks/nodejs-status-versions",
                    },
                  ],
                },
              ],
            },
            {
              text: "Rust",
              link: "/sdks/rust",
              items: [
                { text: "Install", link: "/sdks/rust-install" },
                {
                  text: "What it does",
                  link: "/sdks/rust-sealing",
                  items: [{ text: "The key", link: "/sdks/rust-key" }],
                },
                { text: "Usage", link: "/sdks/rust-usage" },
                { text: "Payment-method types", link: "/sdks/rust-types" },
                { text: "Resources", link: "/sdks/rust-resources" },
                {
                  text: "Errors",
                  link: "/sdks/rust-errors",
                  items: [
                    { text: "The id refusal", link: "/sdks/rust-errors-id" },
                  ],
                },
                { text: "Webhooks", link: "/sdks/rust-webhooks" },
                {
                  text: "The demo",
                  link: "/sdks/rust-demo",
                  items: [
                    {
                      text: "Its six payments",
                      link: "/sdks/rust-demo-outcomes",
                    },
                  ],
                },
                { text: "Its tests", link: "/sdks/rust-tests" },
                {
                  text: "Status",
                  link: "/sdks/rust-status",
                  items: [
                    { text: "Not built", link: "/sdks/rust-status-gaps" },
                  ],
                },
              ],
            },
            {
              text: "Flutter",
              link: "/sdks/flutter",
              items: [
                { text: "Poll, never trust a URL", link: "/sdks/flutter-poll" },
                {
                  text: "Opening a checkout",
                  link: "/sdks/flutter-open",
                  items: [
                    {
                      text: "Browser surfaces",
                      link: "/sdks/flutter-surfaces",
                    },
                  ],
                },
                {
                  text: "The five outcomes",
                  link: "/sdks/flutter-results",
                  items: [
                    {
                      text: "How a result is reached",
                      link: "/sdks/flutter-states",
                    },
                  ],
                },
                {
                  text: "Credentials",
                  link: "/sdks/flutter-credentials",
                  items: [
                    {
                      text: "Malformed secrets",
                      link: "/sdks/flutter-secrets",
                    },
                  ],
                },
                { text: "Store policy", link: "/sdks/flutter-policy" },
                {
                  text: "Status",
                  link: "/sdks/flutter-status",
                  items: [
                    { text: "Not built", link: "/sdks/flutter-status-gaps" },
                  ],
                },
                { text: "Go deeper", link: "/sdks/flutter-more" },
              ],
            },
            {
              text: "Stripe-compatible SDKs",
              link: "/sdks/stripe",
              items: [
                {
                  text: "The browser client",
                  link: "/sdks/stripe-js",
                  items: [
                    { text: "Using it", link: "/sdks/stripe-js-usage" },
                    {
                      text: "Compatibility",
                      link: "/sdks/stripe-js-compat",
                      items: [
                        {
                          text: "Checkout and redirects",
                          link: "/sdks/stripe-js-checkout",
                          items: [
                            {
                              text: "The return trip",
                              link: "/sdks/stripe-js-return",
                            },
                          ],
                        },
                      ],
                    },
                    {
                      text: "Errors",
                      link: "/sdks/stripe-js-errors",
                      items: [
                        {
                          text: "Refused secrets",
                          link: "/sdks/stripe-js-secrets",
                        },
                      ],
                    },
                  ],
                },
                {
                  text: "The compat suite",
                  link: "/sdks/stripe-suite",
                  items: [
                    { text: "Its files", link: "/sdks/stripe-suite-files" },
                  ],
                },
                { text: "What can go wrong", link: "/sdks/stripe-risks" },
                {
                  text: "Status",
                  link: "/sdks/stripe-status",
                  items: [{ text: "Go deeper", link: "/sdks/stripe-more" }],
                },
              ],
            },
          ],
        },
        {
          text: "Dashboard",
          items: [
            {
              text: "The merchant dashboard",
              link: "/dashboard/",
              items: [
                { text: "The boundary", link: "/dashboard/boundary" },
                {
                  text: "Between a request and a row",
                  link: "/dashboard/boundary-chain",
                },
                { text: "What /dash/v1 serves", link: "/dashboard/routes" },
                { text: "The application today", link: "/dashboard/app" },
                {
                  text: "Its rules and configuration",
                  link: "/dashboard/app-details",
                },
                {
                  text: "The rules VP-6b's pages inherit",
                  link: "/dashboard/vp6b-rules",
                },
                { text: "What it cannot do", link: "/dashboard/limits" },
                { text: "Deployment traps", link: "/dashboard/traps" },
                { text: "Status in this release", link: "/dashboard/status" },
                { text: "Status, the rest", link: "/dashboard/status-more" },
                { text: "Go deeper", link: "/dashboard/deeper" },
              ],
            },
            {
              text: "Staff sign-in",
              link: "/dashboard/authentication",
              items: [
                {
                  text: "The two doors",
                  link: "/dashboard/authentication-two-doors",
                },
                {
                  text: "What the application can do",
                  link: "/dashboard/authentication-app",
                },
                {
                  text: "Which door a deployment has",
                  link: "/dashboard/authentication-doors",
                },
                {
                  text: "The boot rules",
                  link: "/dashboard/authentication-doors-rules",
                },
                {
                  text: "The console key",
                  link: "/dashboard/authentication-key",
                },
                {
                  text: "Pairing a key",
                  link: "/dashboard/authentication-pairing",
                },
                {
                  text: "Key lifetime and revocation",
                  link: "/dashboard/authentication-pairing-rules",
                },
                {
                  text: "One signed request",
                  link: "/dashboard/authentication-signed",
                },
                {
                  text: "Upgrading from v0.15.0",
                  link: "/dashboard/authentication-upgrade",
                },
                {
                  text: "The rest of the upgrade",
                  link: "/dashboard/authentication-upgrade-more",
                },
                {
                  text: "Status in this release",
                  link: "/dashboard/authentication-status",
                },
                {
                  text: "Status, the rest",
                  link: "/dashboard/authentication-status-more",
                },
                { text: "Go deeper", link: "/dashboard/authentication-deeper" },
                {
                  text: "Staff sign-in",
                  link: "/dashboard/authentication-staff",
                  items: [
                    {
                      text: "Step by step",
                      link: "/dashboard/authentication-staff-login",
                    },
                    {
                      text: "The password",
                      link: "/dashboard/authentication-staff-password",
                    },
                    {
                      text: "The code grant and the token",
                      link: "/dashboard/authentication-staff-token",
                    },
                    {
                      text: "The session",
                      link: "/dashboard/authentication-staff-session",
                    },
                    {
                      text: "The cookie",
                      link: "/dashboard/authentication-staff-cookie",
                    },
                    {
                      text: "Refusals and rate limits",
                      link: "/dashboard/authentication-staff-limits",
                    },
                    {
                      text: "Single sign-on",
                      link: "/dashboard/authentication-staff-sso",
                    },
                    {
                      text: "Single sign-on in the application",
                      link: "/dashboard/authentication-staff-sso-app",
                    },
                    {
                      text: "Recovering a member, and admins",
                      link: "/dashboard/authentication-staff-members",
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          text: "Operate",
          items: [
            {
              text: "Configuration",
              link: "/operate/configuration",
              items: [
                {
                  text: "Two layers: flags, then the file",
                  link: "/operate/configuration-layers",
                },
                {
                  text: "The envelope key flags",
                  link: "/operate/configuration-envelope",
                },
                {
                  text: "A profile selects a file, never a code path",
                  link: "/operate/configuration-profile",
                },
                {
                  text: "The four shipped files",
                  link: "/operate/configuration-files",
                },
                {
                  text: "How a configuration is resolved at boot",
                  link: "/operate/configuration-boot",
                },
                {
                  text: "Boot rules: placeholders and reconcile",
                  link: "/operate/configuration-boot-rules",
                },
                {
                  text: "The checkout page reads its own files",
                  link: "/operate/configuration-checkout",
                },
                {
                  text: "What can go wrong",
                  link: "/operate/configuration-problems",
                },
                {
                  text: "Status in this release",
                  link: "/operate/configuration-status",
                },
                {
                  text: "Status, the rest",
                  link: "/operate/configuration-status-more",
                },
                { text: "Go deeper", link: "/operate/configuration-deeper" },
                {
                  text: "Credentials and boot rules",
                  link: "/operate/configuration-credentials",
                  items: [
                    {
                      text: "Rail credentials",
                      link: "/operate/configuration-rail-credentials",
                    },
                    {
                      text: "Required keys per rail",
                      link: "/operate/configuration-required-keys",
                    },
                    {
                      text: "Callbacks: registration and signatures",
                      link: "/operate/configuration-callbacks",
                    },
                    {
                      text: "Callback signatures",
                      link: "/operate/configuration-callbacks-secret",
                    },
                    {
                      text: "Routing weights",
                      link: "/operate/configuration-routing",
                    },
                    {
                      text: "Which ways in: auth:",
                      link: "/operate/configuration-auth",
                    },
                    {
                      text: "Permitted is not served",
                      link: "/operate/configuration-auth-served",
                    },
                    {
                      text: "The console: dashboard: and service_clients:",
                      link: "/operate/configuration-console",
                    },
                    {
                      text: "Upgrading a v0.15.0 configuration",
                      link: "/operate/configuration-console-upgrade",
                    },
                    {
                      text: "Rules that refuse to boot",
                      link: "/operate/configuration-refusals",
                    },
                    {
                      text: "Refusals: checkout and workers",
                      link: "/operate/configuration-refusals-checkout",
                    },
                    {
                      text: "Refusals: callbacks",
                      link: "/operate/configuration-refusals-callbacks",
                    },
                    {
                      text: "Refusals: routing and keys",
                      link: "/operate/configuration-refusals-keys",
                    },
                    {
                      text: "Refusals: auth and the console",
                      link: "/operate/configuration-refusals-auth",
                    },
                  ],
                },
              ],
            },
            {
              text: "Deployment",
              link: "/operate/deployment",
              items: [
                { text: "What ships", link: "/operate/deployment-images" },
                {
                  text: "The worker, and the Node images",
                  link: "/operate/deployment-worker",
                },
                {
                  text: "Local and CI: compose",
                  link: "/operate/deployment-compose",
                },
                {
                  text: "The release pipeline",
                  link: "/operate/deployment-release",
                },
                {
                  text: "What the pipeline has done",
                  link: "/operate/deployment-release-done",
                },
                {
                  text: "What can go wrong",
                  link: "/operate/deployment-problems",
                },
                {
                  text: "Status in this release",
                  link: "/operate/deployment-status",
                },
                {
                  text: "Status, the rest",
                  link: "/operate/deployment-status-more",
                },
                { text: "Go deeper", link: "/operate/deployment-deeper" },
                {
                  text: "Deployment on Kubernetes",
                  link: "/operate/deployment-kubernetes",
                  items: [
                    {
                      text: "The shape of a Kubernetes deployment",
                      link: "/operate/deployment-kubernetes-shape",
                    },
                    {
                      text: "As a dependency of another chart",
                      link: "/operate/deployment-kubernetes-subchart",
                    },
                    {
                      text: "The console and the staff sign-in",
                      link: "/operate/deployment-kubernetes-console",
                    },
                    {
                      text: "Staff single sign-on",
                      link: "/operate/deployment-kubernetes-sso",
                    },
                    {
                      text: "Single sign-on: egress and the button",
                      link: "/operate/deployment-kubernetes-sso-egress",
                    },
                    {
                      text: "What must exist before a pod can start",
                      link: "/operate/deployment-kubernetes-needed",
                    },
                    {
                      text: "A Notch Pay overlay adds three keys",
                      link: "/operate/deployment-kubernetes-notchpay",
                    },
                    {
                      text: "Boot, and migrations",
                      link: "/operate/deployment-kubernetes-boot",
                    },
                    {
                      text: "Probes, ports and shutdown",
                      link: "/operate/deployment-kubernetes-probes",
                    },
                    {
                      text: "Alerts",
                      link: "/operate/deployment-kubernetes-alerts",
                    },
                    {
                      text: "Fifteen metrics",
                      link: "/operate/deployment-kubernetes-metrics",
                    },
                  ],
                },
              ],
            },
            {
              text: "Runbooks",
              link: "/operate/runbooks",
              items: [
                {
                  text: "Which runbook do I need?",
                  link: "/operate/runbooks-which",
                },
                {
                  text: "The evidence behind the runbooks",
                  link: "/operate/runbooks-evidence",
                },
                { text: "Release", link: "/operate/runbooks-release" },
                {
                  text: "Release evidence",
                  link: "/operate/runbooks-release-evidence",
                },
                {
                  text: "Deploy and rollback",
                  link: "/operate/runbooks-deploy",
                },
                {
                  text: "Deploying the v0.16.0 changes",
                  link: "/operate/runbooks-deploy-upgrade",
                },
                {
                  text: "Rotate the signing key",
                  link: "/operate/runbooks-signing-key",
                },
                {
                  text: "Rotate rail credentials",
                  link: "/operate/runbooks-rail-credentials",
                },
                {
                  text: "Status in this release",
                  link: "/operate/runbooks-status",
                },
                {
                  text: "Status, the rest, and go deeper",
                  link: "/operate/runbooks-status-more",
                },
                {
                  text: "Incidents",
                  link: "/operate/runbooks-incidents",
                  items: [
                    {
                      text: "Unresolved charges",
                      link: "/operate/runbooks-unresolved",
                    },
                    {
                      text: "Reading the timeline",
                      link: "/operate/runbooks-unresolved-more",
                    },
                    {
                      text: "Provider error rate",
                      link: "/operate/runbooks-provider-error",
                    },
                    {
                      text: "Worker queue",
                      link: "/operate/runbooks-worker-queue",
                    },
                    {
                      text: "Callback endpoints",
                      link: "/operate/runbooks-callbacks",
                    },
                    {
                      text: "Fixing a callback endpoint",
                      link: "/operate/runbooks-callbacks-fix",
                    },
                    {
                      text: "Limits and evidence",
                      link: "/operate/runbooks-callbacks-evidence",
                    },
                    {
                      text: "Webhook delivery failures",
                      link: "/operate/runbooks-webhooks",
                    },
                    {
                      text: "Migrations",
                      link: "/operate/runbooks-migrations",
                    },
                    {
                      text: "Restore from backup",
                      link: "/operate/runbooks-restore",
                    },
                  ],
                },
                {
                  text: "Running it yourself",
                  link: "/operate/runbooks-self-hosted",
                  items: [
                    { text: "Demo", link: "/operate/runbooks-demo" },
                    {
                      text: "The demo, continued",
                      link: "/operate/runbooks-demo-more",
                    },
                    { text: "Checkout", link: "/operate/runbooks-checkout" },
                    {
                      text: "Live sandbox test",
                      link: "/operate/runbooks-live-sandbox",
                    },
                    {
                      text: "Test Notch Pay against its sandbox",
                      link: "/operate/runbooks-notchpay-sandbox",
                    },
                    {
                      text: "Part B",
                      link: "/operate/runbooks-notchpay-part-b",
                    },
                    {
                      text: "Endpoints, and A8",
                      link: "/operate/runbooks-notchpay-endpoints",
                    },
                    {
                      text: "Test keys, and TLS",
                      link: "/operate/runbooks-notchpay-keys",
                    },
                    {
                      text: "Evidence: the first runs",
                      link: "/operate/runbooks-notchpay-evidence",
                    },
                    {
                      text: "Evidence: B3b, A6 and A7",
                      link: "/operate/runbooks-notchpay-evidence-b3b",
                    },
                    {
                      text: "Evidence: A8 and what is not run",
                      link: "/operate/runbooks-notchpay-evidence-more",
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          text: "For agents",
          items: [
            {
              text: "Agent skills",
              link: "/skills/",
              collapsed: true,
              items: [
                { text: "Three audiences, three tiers", link: "/skills/tiers" },
                { text: "The parity rule", link: "/skills/parity" },
                { text: "Every skill", link: "/skills/every-skill" },
                { text: "Which skill by task", link: "/skills/by-task" },
                {
                  text: "Installing more than one skill",
                  link: "/skills/install",
                },
              ],
            },
          ],
        },
        {
          text: "About these docs",
          items: [
            {
              text: "How these docs stay current",
              link: "/about/parity",
              collapsed: true,
              items: [
                { text: "The release loop", link: "/about/parity-loop" },
                {
                  text: "What the check refuses",
                  link: "/about/parity-refuses",
                },
                { text: "A real parity run", link: "/about/parity-dry-run" },
                {
                  text: "When a bump is merged unsigned",
                  link: "/about/parity-unsigned",
                },
                {
                  text: "How a page declares what it covers",
                  link: "/about/parity-declare",
                },
                {
                  text: "What the parity check cannot see",
                  link: "/about/parity-blind",
                },
                {
                  text: "Run the parity check yourself",
                  link: "/about/parity-run",
                },
                { text: "Who opens the parity PR", link: "/about/parity-bot" },
                {
                  text: "Unsigned bumps from v0.10 to v0.12",
                  link: "/about/parity-unsigned-later",
                },
              ],
            },
            {
              text: "Visual charter",
              link: "/about/charter/",
              collapsed: true,
              items: [
                { text: "Tokens", link: "/about/charter/tokens" },
                { text: "Layouts", link: "/about/charter/layouts" },
                { text: "Components", link: "/about/charter/components" },
                { text: "Rules", link: "/about/charter/rules" },
              ],
            },
            { text: "Release notes", link: "/releases/" },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: "github", link: `https://github.com/${lock.vpay.repository}` },
    ],
    editLink: {
      pattern: "https://github.com/vaam-apps/vpay-docs/edit/main/docs/:path",
      text: "Edit this page",
    },
    search: {
      provider: "local",
      options: {
        translations: {
          button: {
            buttonText: "Search the docs",
            buttonAriaLabel: "Search the docs",
          },
        },
      },
    },
    outline: [2, 3],
    footer: {
      message: `Verified against vpay ${lock.vpay.tag} (${lock.vpay.tagDate}). vpay is in live testing, not generally available.`,
      copyright: "vaam-apps",
    },
  },
});
