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
            { text: "Payment lifecycle", link: "/payments/lifecycle" },
            {
              text: "Accept a mobile money payment",
              link: "/payments/accept-mobile-money",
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
            { text: "Money", link: "/payments/money" },
            {
              text: "Crash safety",
              link: "/payments/crash-safety",
              items: [
                {
                  text: "Two-step and redirect rails",
                  link: "/payments/crash-safety-other-rails",
                },
              ],
            },
            {
              text: "The reconciler",
              link: "/payments/reconciler",
              items: [
                {
                  text: "Timers and callbacks",
                  link: "/payments/reconciler-callbacks",
                },
              ],
            },
            { text: "The ledger", link: "/payments/ledger" },
            { text: "Failures", link: "/payments/failures" },
            { text: "Errors", link: "/payments/errors" },
          ],
        },
        {
          text: "Rails",
          items: [
            {
              text: "The provider port",
              link: "/rails/provider-port",
              items: [
                {
                  text: "Capabilities and callbacks",
                  link: "/rails/provider-port-capabilities",
                },
                {
                  text: "Stub rails and new rails",
                  link: "/rails/provider-port-rails",
                },
              ],
            },
            {
              text: "MTN MoMo",
              link: "/rails/mtn-momo",
              items: [
                {
                  text: "Credentials, refunds and the sandbox",
                  link: "/rails/mtn-momo-operations",
                },
              ],
            },
            { text: "Orange Money", link: "/rails/orange-money" },
            {
              text: "Notch Pay",
              link: "/rails/notchpay",
              items: [
                { text: "The push payment", link: "/rails/notchpay-payment" },
                {
                  text: "Configuration and callbacks",
                  link: "/rails/notchpay-callbacks",
                },
              ],
            },
            {
              text: "Account-holder lookup",
              link: "/rails/account-holder-lookup",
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
              items: [
                {
                  text: "The hosted checkout page",
                  link: "/checkout/hosted-page",
                },
              ],
            },
            { text: "Browser checkout", link: "/checkout/browser" },
            { text: "Mobile checkout", link: "/checkout/mobile" },
            {
              text: "Tauri checkout",
              link: "/checkout/tauri",
              items: [
                {
                  text: "The flow and each platform",
                  link: "/checkout/tauri-platforms",
                },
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
            { text: "The merchant dashboard", link: "/dashboard/" },
            {
              text: "Staff sign-in",
              link: "/dashboard/authentication",
              items: [
                {
                  text: "Staff sign-in",
                  link: "/dashboard/authentication-staff",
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
                  text: "Credentials and boot rules",
                  link: "/operate/configuration-credentials",
                },
              ],
            },
            {
              text: "Deployment",
              link: "/operate/deployment",
              items: [
                {
                  text: "Deployment on Kubernetes",
                  link: "/operate/deployment-kubernetes",
                },
              ],
            },
            {
              text: "Runbooks",
              link: "/operate/runbooks",
              items: [
                { text: "Incidents", link: "/operate/runbooks-incidents" },
                {
                  text: "Running it yourself",
                  link: "/operate/runbooks-self-hosted",
                },
              ],
            },
          ],
        },
        {
          text: "For agents",
          items: [{ text: "Agent skills", link: "/skills/" }],
        },
        {
          text: "About these docs",
          items: [
            { text: "How they stay current", link: "/about/parity" },
            {
              text: "Visual charter",
              link: "/about/charter/",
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
