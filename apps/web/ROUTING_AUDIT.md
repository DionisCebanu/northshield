# NorthShield routing audit and refactor

## Scope and result
Source: uploaded `apps.zip` (not GitHub). Original archive contained 47 named route patterns, a stale `dist` build and only partial dependency caches. The corrected source preserves all 47 existing URL patterns, adds `/transactions`, `/privacy` and `/terms`, and adds a wildcard page. BrowserRouter is retained. No banking backend or actual authentication/device management was added.

## Confirmed source defects and fixes

| Defect | Fix |
| --- | --- |
| AccountDetailsPage and CreditCardDetailsPage create a new filtered array every render; TransactionFilter effect runs on that array and calls parent state setters, producing a render/effect feedback loop. Empty results were also overwritten by render-phase state initialization. | Filtered lists are now derived from memoized transaction inputs and saved filters using a pure function; no effect-to-parent feedback. |
| TransferSuccessPage invokes navigate during render and returns null on direct entry without state. | Declarative Navigate with replace to /transfer. |
| CreditCardPaymentPage completion used /cards/credit/:id, which is unregistered. | Generate /credit-card/:id from registry. |
| Dashboard View all was inert; footer privacy/terms URLs were unregistered. | Transactions list using persisted data; explicit bilingual demo placeholders for legal content (not real legal documents). |
| Each page rendered and remounted its own header/footer; desktop nav nested buttons inside links. | Persistent AppLayout with Outlet, single styled anchor per nav control, route-key error recovery. |
| Transfer menu hover gap and overlay exit timing; persistent mobile menu could remain open on browser navigation. | Explicit click toggle, outside click/Escape, close on location change, pointer events disabled on exit. Notification popovers also close on location change. |
| Missing global-transfer workflow state rendered null until effect redirected; missing record guards created history traps. | Declarative workflow guards with replace; record lookup effects use replace and visible loading text. Bank/visa form routes require matching method. |
| Global transfers were initially loaded in a passive effect; valid saved detail deep links could be rejected before loading. | Shared synchronous storage snapshot. |
| Local storage accepted JSON null/incorrect shape and state setters captured stale state. Multiple hook instances diverged; two balance updates could overwrite one another. | Shared useSyncExternalStore snapshot with synchronous functional writes and basic validation; valid data retained, incompatible data falls back to existing mock defaults without automatic storage deletion. A later explicit write to that key will replace malformed data. Storage errors log warnings. This remains a browser-only demo, not a transactional ledger. |
| TransactionDetailsPage used only seed transactions. | Uses persisted transaction store, so newly generated transaction links resolve. |
| Direct link Back buttons used navigate(-1) without checking app history. | useSafeBack checks history.state.idx and falls back to an appropriate in-app route. |
| Hostinger development scripts install capture-phase handlers that intentionally cancel browser clicks in editor/selection mode. | Horizons plugins and HTML monkey patches are opt-in via NORTHSHIELD_HORIZONS=1; ordinary Vite development does not inject them. This is a plausible navbar-freeze contributor, not a reproduced cause of the exact FastTransfer symptom. |
| No error boundary or unknown-route page. | Root error boundary and page-level error boundary inside shared layout, plus NotFoundPage. |
| Preview path did not match local Vite build output; Apache rewrite existed only in old dist. | Preview uses default dist; public/.htaccess preserves SPA fallback and revalidation for HTML. |
| No-handler demo buttons on Contact Us/Security. | Contact details disclose fictitious contact information; phone call and real device removal remain explicitly disabled because no backend exists. |

## Important decisions
- Transfer menu desktop interaction is click-to-open rather than hover; mobile menu retained.
- Added minimal bilingual transaction/404/legal placeholder pages. Actual privacy/terms text must be supplied by the project owner.
- Existing page content, styles, routes and providers retained. Page wrappers now flex inside persistent layout. Real visual parity and workflow execution are not verified.
- Removed stale build and incomplete node_modules from delivered ZIP. Rebuild with local dependencies. No lockfile was in the supplied apps archive. Use your existing workspace lockfile/package manager where applicable.
- Did not add a global body pointer-events reset: that would break intentional modal interaction blocking. No claim that a Radix overlay caused the exact issue.

## Validation performed in this environment
- 9/9 Node tests pass (`npm run test:routing`), covering route registry, target/redirect regression, malformed storage, shared sequential writes, unavailable storage, empty filters, render-loop removal, global transfer storage initialization and shared layout ownership.
- TypeScript compiler API static parse and reference audit: 184 JS/JSX source/plugin/config files, 631 local import references (one original injected editor import is interpreted relative to served root), 51 route registrations including fallback, 162 navigate/link/back/redirect call sites, 197 explicit non-library Button/button declarations. All checked route references and generated path parameters resolved; no syntax errors. Remaining apparent no-handler controls are Radix PopoverTrigger and CollapsibleTrigger children, which receive handlers from the parent. This is static inventory, not 197 real browser clicks.
- Targeted unresolved identifier / duplicate declaration check passed. This is not a full type check.
- Full build: blocked because the included dependency directory is incomplete, npm install failed with EAI_AGAIN for registry.npmjs.org, and Vite is unavailable.
- Chromium browser test: blocked by ERR_BLOCKED_BY_ADMINISTRATOR when opening the local test server, including original prebuilt bundle. No live visual/browser regression or exact FastTransfer freeze reproduction was possible. The exact intermittent cause is not established.

## Local verification before merging
From the existing repository root, back up the current apps directory and replace it with this archive's apps directory. Keep root workspace files and lockfile. Install using the project's normal root workspace command, or for standalone apps/web use `npm install`. Then in apps/web:

```sh
npm run test:routing
npm run build
npm run dev
```

Test on localhost:3000 in normal and incognito Chrome. Use a development copy of browser data; do not clear existing storage as a first step.

1. Navigate Dashboard -> Transfer menu -> FastTransfer -> Send Money. Click Accounts, Payments, Investing, Credit Products, Profile, Dashboard in turn; repeat after each FastTransfer quick action (Send, Request, Recipients, History). Confirm URL and page content change, body pointer-events returns auto when no modal is open, and no DevTools errors.
2. Open account details and credit-card details. Set a filter that returns no matches, apply, clear and navigate away. Confirm no Maximum update depth warnings, no continuous renders, and the empty result persists until changed.
3. Test every desktop navigation link, mobile bottom nav at 390px width, transfer menu open/close, Escape, outside click, browser Back/Forward with menu open, and notification popovers. Open and close account/card dialogs before navigating.
4. Directly open `/`, `/fasttransfer/send`, `/transfer/success`, `/fasttransfer/global/method`, `/fasttransfer/global/confirm`, `/account/missing`, `/privacy`, `/terms`, `/not-a-route`. Verify dashboard, guarded redirects, not-found/placeholder and recovery views.
5. Test a sample internal transfer in demo data. Verify both balances change, new transaction details open, and balances remain after refresh. Test bill payment, credit card payment completion, LOC and mortgage payment flows; verify the completion link goes to the correct details page.
6. Test edit recipient/payee, history details and saved global transfer detail refresh. Verify back navigation when opening a detail page directly.
7. Test English/French and light/dark mode. Verify header/footer are present once, and mobile navigation does not obscure page actions.
8. Run `npm run build`, then `npm run start`; directly reload nested URLs on preview and deployed Apache host. If using a CDN, purge any stale HTML cache.

If the exact freeze persists, capture DevTools Console, the current URL, `getComputedStyle(document.body).pointerEvents`, and the element under the affected navbar click. Also check for editor/selection data attributes on #root. Do not disable legitimate modal blockers globally.
