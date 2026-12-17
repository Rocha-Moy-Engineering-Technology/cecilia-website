# Validation record

Each section records what was checked on the date in its heading and is not updated afterwards; `docs/md/PRODUCT.md` names the current releases.

## December 17, 2026: iPhone linked to the Apple App Store

Following approval and release of Cecilia on the Apple App Store (`https://apps.apple.com/app/id6824284529`, verified HTTP 200 across the United States, Brazil, and Mexico storefronts), replaced the greyed iOS coming-soon badge with an active dark App Store download link matching the Android badge, and removed the unused coming-soon styling from `global.css`. Added `iosAppStore` once in `logic/site.ts`, replaced `iosSoon` with localized `iosAction` labels in English, Spanish, and Brazilian Portuguese, and placed iPhone first in the hero badge row and detailed access options.

The updated Gherkin scenario, Behavior-Driven Development (BDD) steps, unit tests, and browser tests were written first; the unit run failed four cases before the implementation. The full `./sh/validate.sh github-pages` gate passed 88 tests: 59 unit, 2 adapter integration, 8 behavior, 18 browser, and 1 smoke, including accessibility, geometry, and App Store link navigation checks. Desktop and phone captures were reviewed visually across English, Spanish, and Portuguese, and all twelve product captures plus `evidence_gallery/index.html` were refreshed. `npm run test:coverage` measured 100% logic coverage (59 tests in 289ms), and `npx eslint logic state types astro.config.mjs --rule 'complexity:[error,0]' --format json` measured maximum touched-function complexity 2 (overall codebase maximum 3). Publication to Cloudflare Pages awaits commit authorization under the workspace rule requiring committed sources before deploy.

## December 1, 2026: iPhone marked coming soon

The owner asked to keep the web app and Android live and mark iPhone as coming soon, because Apple's TestFlight service is failing for the developer account. The TestFlight invitation was removed from `logic/site.ts`, the iPhone installation steps were removed, and the iOS badge in the hero and the testing section became a same-size greyed block that is not a link, labelled "Coming soon for iOS", "Próximamente para iOS", and "Em breve para iOS". The detailed iPhone option says Cecilia is coming soon to the App Store and points iPhone visitors to the web app. Android now comes first in the hero and the testing section.

The changed unit, browser, and Gherkin tests were written first; the unit run failed four cases before the implementation. The full `./sh/validate.sh github-pages` gate passed 88 tests: 59 unit, 2 adapter integration, 8 behavior, 18 browser, and 1 smoke, including the accessibility (contrast) checks on the greyed badge. Desktop and phone captures were reviewed visually; the longest label, Spanish on a 390px phone, fits. Twelve product captures were refreshed. `npm run test:coverage` measured 100% logic coverage, and `npx eslint logic state types astro.config.mjs --rule 'complexity:[error,0]' --format json` measured maximum touched-function complexity 2.

## November 29, 2026: privacy policy pages

Added a privacy policy at `/en/privacy/`, `/es/privacy/`, and `/pt/privacy/`, requested by the owner for the App Store privacy policy requirement. The text states only the owner-verified facts: effective date, data controller and contact, collected data, purpose, what Cecilia does not do, service providers, security, retention and in-app deletion, rights under Brazil's General Data Protection Law (LGPD), the reused medical disclaimer, and changes. The product footer and the medical disclaimer link to the policy; the sitemap, canonical and alternate-language metadata, and language links cover all three pages. The live site redirects a no-slash locale address to its trailing-slash form with HTTP 308, so the trailing-slash addresses are canonical.

The new Gherkin scenarios and unit tests were written first; the unit run failed on the missing policy module before the implementation. The full `./sh/validate.sh github-pages` gate passed 85 tests: 56 unit, 2 adapter integration, 8 behavior, 18 browser, and 1 smoke. Browser cases check all six policy layouts for accessibility, overflow, metadata, contact links, and visible list markers. Visual review found a missing space after the effective-date label and missing list bullets; both were fixed and covered by browser assertions. `npm run test:coverage` measured 100% logic coverage, and `npx eslint logic state types astro.config.mjs --rule 'complexity:[error,0]' --format json` measured maximum touched-function complexity 3. Eighteen gallery captures were refreshed. This change is not published; the live policy addresses return 404 until the next deploy.

## November 10, 2026: professional platform download badges

Replaced the large plum native buttons with matching compact dark badges, translated download labels, and local Apple/Android icons. One shared component renders the hero and detailed testing controls; invitation destinations and installation instructions are preserved. Font Awesome Free 7.3.1 vector attribution comments are retained.

The complete website gate passed all 43 tests, including icon loading, equal geometry, accessible labels, no overflow, keyboard navigation, and existing TestFlight/Firebase navigation. Additional browser checks at 320×640 confirmed that both badges and their labels fit side by side within the opening viewport in all three languages. Desktop and phone renders were visually reviewed. Production publication succeeded at https://1cf5f197.mariacecilia-4i7.pages.dev, and all 49 public files matched the validated output. Live checks passed all six locale/viewport combinations. Coverage remains 100% via npm run test:coverage, and the documented zero-threshold ESLint command measures maximum touched-component complexity 3.

## November 10, 2026: native downloads in the opening viewport and CLI publication

The opening section now offers both iPhone TestFlight and Android Firebase invitations, with direct web access as a secondary link. All three languages explain installation, including returning to the same invitation after installing TestFlight. The detailed section offers all three platforms. The earlier pending open-test navigation change is now published too.

The full `./sh/validate.sh github-pages` gate passed 43 tests: 25 unit, 2 adapter integration, 4 behavior, 11 browser, and 1 smoke. Browser cases prove both native buttons fit the initial 1440×960 and 390×740 viewports in every language; twelve gallery captures were refreshed. `npm run test:coverage` measured 100% logic coverage, and `npx eslint logic state types astro.config.mjs --rule 'complexity:[error,0]' --format json` measured maximum touched-component complexity 3.

Production publication succeeded through `npm run deploy` using pinned Wrangler 4.160.0. Cloudflare confirmed deployment `887f383e-22aa-4df3-9b58-e1fc7729c32b` as the canonical successful deployment for mariacecilia.app. A real browser matched all 47 public file hashes to validated dist/, opened the real iPhone invitation, expanded a frequently asked question, and confirmed no overflow or analytics. The public Android link still targets only Cecilia Android. Wrangler authentication uses the approved limited account/user read and Pages write permissions, stored in macOS Keychain.

The user requested preferring `cf` when it supports the same upload. Cloudflare's own `cf pages deploy` implementation explicitly rejects existing Pages projects and directs them to `wrangler pages deploy`, so the existing Pages project retains Wrangler. No hosting migration was performed.

## October 18, 2026: unmistakable open-test navigation

The header’s testing invitation now reads “Join the open test” / “Participe do teste aberto” / “Participa en la prueba abierta”. It is emphasized in plum and bold, retaining the existing testing-section anchor. The destination heading and introduction explicitly invite participation in Cecilia’s open test and explain the web/Android choices. Existing actual platform destinations, women-centered positioning and poster introduction remain intact. Product/design guidance and Service Documentation distinguish this explicit website action from the poster’s product-introduction heading.

The changed production content consists of constants and declarative CSS; `npx eslint logic/content/en.ts logic/content/pt.ts logic/content/es.ts --rule 'complexity:[error,0]' --format json` reports zero executable functions, so no touched-function complexity score applies.

The complete `./sh/validate.sh github-pages` gate passed all 41 tests (24 unit, 2 integration, 4 behavior, 10 browser, 1 smoke), with 100% production-logic coverage (652ms). Direct local browser checks passed the exact labels, bold emphasis, navigation to the visible testing heading, Android destination and absence of overflow in all three languages at 1440px and 390px. Desktop English and mobile Spanish previews were visually inspected; all twelve evidence-gallery captures were refreshed. No additional component improvements were identified.

Publication is pending: Chrome DevTools upload rejects the agent-root ZIP because it falls outside the tool server’s configured workspace roots; Playwright is unresponsive and native upload controls do not open a chooser. The validated 47-file upload is prepared at agent-root `tmp/cecilia-website-open-test-nav.zip`, with Cloudflare’s existing Production upload form open. This change has not been published or live-verified.

## October 18, 2026: women as the central marketing theme

The website now defines Cecilia prominently as an app for women in the hero, search/social titles, introduction, audience FAQ question and footer in English, Portuguese and Spanish. The existing cycle/plans headline, canonical audience sentences, real app screens, equal goal explanations, safety copy and access paths are preserved. Production is published. Live verification passed all six language/viewport combinations, including exact hero definition, page/social title, intro/footer wording, audience question, keyboard navigation/FAQ and no overflow/errors/analytics. All 47 hosted files match validated dist byte for byte. PRODUCT.md, SURFACE.md and DESIGN.md record the women-centered direction for future marketing.

The new BDD step was written first and failed in all three locales on the missing definition; the language-switch case remained green. The complete `./sh/validate.sh github-pages` gate passed all 41 tests, including the women-definition BDD step in all three languages and six desktop/mobile accessibility runs. The completed component passed the Impeccable detector with no findings. `npm run test:coverage` measured 100% production-logic line/statement/branch/function coverage (620ms); `npx eslint logic state types astro.config.mjs --rule 'complexity:[error,0]' --format json` measured a maximum of 3 in the touched component (diagnostic deliberately exits 1).

Every poster size now leads the audience block with “Um aplicativo para mulheres.” in bold plum type. The exact two-goal audience and website/open-test invitation remain. Native dimensions, 14 QR decodes, A3 PNG dimensions/QR and ZIP integrity/byte equality passed; pixels outside the positioning block are unchanged. Master and all-size montage were visually inspected. PDF titles and subjects also carry the women-centered positioning.

## October 18, 2026: explicit audience of women in all languages

The latest user direction makes the audience explicit in every language: English “For women trying to conceive and women seeking family planning.”; Portuguese “Para mulheres que querem engravidar e mulheres que buscam planejamento familiar.”; Spanish “Para mujeres que quieren concebir y mujeres que buscan planificación familiar.” Applied to hero text, metadata and corresponding FAQ descriptions. Product guidance records Cecilia as an app for women; app goal labels and forecast/safety information remain intact.

The final `./sh/validate.sh github-pages` gate passed all 41 tests. Production is published: all six live locale/viewport combinations passed exact hero, metadata and FAQ text, image loading, FAQ interaction, no overflow and no injected analytics. All 47 hosted files match validated dist byte for byte. The previous ad-hoc FAQ mismatch was superseded by successful full final DOM text readback.

The Portuguese poster audience uses the same wording, balanced over two lines. Master, six native print PDFs, A3 PNG, print instructions and ZIP were regenerated. Exact audience and unchanged website/open-test invitation, native page sizes, 14 PDF QR decodes, A3 PNG dimensions/QR and ZIP integrity/byte equality passed. Only the audience region changed visually; master and all-size montage were reviewed.

`npm run test:coverage` measured 100% lines/statements/branches/functions (367ms). `npx eslint logic/content/en.ts logic/content/pt.ts logic/content/es.ts --rule 'complexity:[error,0]' --format json` reports no functions: all three edited production files hold only constant content, so no touched-function complexity score applies.

## October 18, 2026: English family-planning terminology

The English audience sentence now reads “For people trying to conceive and people seeking family planning.” The same term replaces “people planning their families” in metadata and the matching FAQ description. English root and localized static output both contain the corrected wording. Other languages, app goal labels and poster artifacts are unchanged.

`npm run test:coverage` measured 100% of production logic lines/statements/branches/functions (270ms). `npx eslint logic/content/en.ts --rule 'complexity:[error,0]' --format json` returned no messages: the edited file contains zero executable functions, so no touched-function complexity score applies.

## October 18, 2026: public Android self-enrollment

Android release 1.1.0 (1) was uploaded that day. The public app-only invitation is https://appdistribution.firebase.dev/i/650e791b9c851d73, without a group or domain restriction. Signed-out verification opens Google sign-in; signed-in verification shows one Cecilia Android app (app.mariacecilia.cecilia) and a self-enrollment form. No enrollment or email submission was performed. An initial shared-group invitation exposed the legacy iOS build, so it was replaced before publication; no pre-existing invitation was changed.

The final `./sh/validate.sh github-pages` gate passed 41 tests: 24 unit, 2 adapter integration, 4 behavior, 10 browser and 1 smoke. The measured coverage run took 566 milliseconds. Production publication succeeded. Live browser checks passed en/es/pt at 1440px and 390px, and the actual Android action reached the Android-only enrollment form. All 47 hosted files match the validated build byte for byte. All three website languages now have an Android test action and Firebase/Google-account guidance, alongside existing web access and the iOS coming-soon notice. Posters remain website-only and unchanged. `npm run test:coverage` measures 100% of production logic lines/statements/branches/functions. `npx eslint logic state types astro.config.mjs --rule 'complexity:[error,0]' --format json` measures a maximum of 3 in the touched component (diagnostic deliberately exits 1). The completed UI detector returned no findings. Desktop, phone and intermediate testing-options renders were visually checked with no overflow.

## October 18, 2026: friendly invitation to discover Cecilia and the open test

The final poster invitation reads: “Escaneie o QR code e visite nosso site para conhecer melhor a Cecilia e saber como participar do teste aberto.” It communicates both website purposes without describing distribution channels or installation steps. Updated all seven PDFs, the A3 PNG, print instructions, and ZIP. Exact wording, native dimensions, 14 PDF QR decodes, PNG dimensions/QR and ZIP integrity/byte equality pass; surrounding rendered pixels are unchanged. Master and all-size montage were visually reviewed. Website source and deployment remain unchanged.

## October 18, 2026: poster correction

The user clarified that posters should only introduce the website. Removed the test-version badge, platform availability and distribution/install instructions from the master, every print size, and printing notes; the invitation now says “Escaneie o QR code e conheça a Cecilia no site.” The safety wording remains. The website was not changed.

All seven PDFs passed website-only text checks, exact native page dimensions, and QR decoding at both 720px and 1200px. The A3 PNG passed 3508×4961 dimensions and QR decoding; all ZIP entries match the corrected PDFs/instructions. Rendered pixels outside the badge, invitation paragraph and footer regions are unchanged. All sizes were visually reviewed. No software source changed; artifact checks replace unrelated software-suite reruns for this correction.

## October 18, 2026: web-first testing invitation

The website now opens the deployed web app directly, states that iOS testing is coming soon, and explains that the Firebase Android invitation is being prepared. The user confirmed Android setup remains in progress. No TestFlight link or installation instruction remains in shipping copy.

- `./sh/validate.sh github-pages` passed: 23 unit, 2 adapter integration, 4 behavior, 9 browser, and 1 smoke test (39 total).
- `npm run test:coverage`: 100% lines, statements, branches, and functions. The full unit run took 606 milliseconds, including coverage instrumentation.
- `npx eslint logic state types astro.config.mjs --rule 'complexity:[error,0]' --format json`: highest measured complexity in the touched component is 3; the diagnostic deliberately exits 1, while the enforcing lint gate passed.
- All three languages passed 1440px/390px accessibility, keyboard, overflow, asset, and runtime checks. Twelve refreshed closed/expanded FAQ screenshots live in the evidence gallery.
- The completed product component passed the Impeccable detector with no findings. Existing cream/plum identity, real app screenshots, goals, and safety wording were preserved.
- Poster master, six native print PDFs, A3 PNG, instructions, and ZIP were updated. Seven page sizes, 14 PDF QR decodes at 720px/1200px, A3 PNG dimensions/QR, and ZIP integrity/byte equality passed; all print variants were visually reviewed. The QR still opens https://mariacecilia.app/.

Production publication succeeded on October 18, 2026 at https://8cf55b02.mariacecilia-4i7.pages.dev, serving https://mariacecilia.app/. All 47 hosted files matched the validated build byte for byte. Live browser checks passed all three languages at desktop/mobile sizes, keyboard navigation, expandable questions, image loading, availability notices, the actual web-app action, and absence of injected analytics. Missing paths return 404; the www redirect preserves path and query.

The dated record below describes earlier checks and publication history.

## Historical record

Verified on October 12, 2026, using the current local production build.

## Results

- Root workspace validation entry point `./sh/validate.sh github-pages` passed the complete gate independently of the API/database.
- Website: 31 tests passed — 15 unit, 2 adapter integration, 4 Gherkin behavior, 9 browser, and 1 smoke.
- Context tooling: all 18 unit tests passed. The changed lifecycle declaration has measured 100% line coverage.
- Website production logic: measured 100% line, branch, function, and statement coverage; the complete unit suite took 229 milliseconds on the recorded final product run.
- Highest measured website function cyclomatic complexity: 3; the source lint gate enforces at most 6. The changed Python lifecycle declaration defines no functions; its lint complexity gate passes.
- Formatting, ESLint, Astro type checking, static build, Gherkin ownership/parity, and dependency audit passed. npm audit reports zero vulnerabilities.
- All three locales passed desktop 1440px and mobile 390px accessibility, keyboard, no-overflow, asset loading, and browser-runtime checks. Twelve full-page closed/expanded FAQ captures are indexed in evidence_gallery/index.html.
- Independent design review matched the user-pinned product plan and six layouts. Its sole FAQ focus/answer overlap finding was fixed; the same reviewer reopened all six recaptures and scored that fix resolved/ship. No broader QUALITY BAR or comp comparison is claimed.
- Raster provenance scan: 10 shipping rasters, zero missing origins. App screen content uses illustrative data.

## Reproduction

From the agent root:

```sh
./sh/validate.sh github-pages
.scripts/gherkin.py check module/cecilia-website
```

From this project:

```sh
npm run test:coverage
npx eslint logic state types astro.config.mjs --rule 'complexity:[error,0]' --format json
npm audit
```

The zero-threshold diagnostic intentionally exits 1 to report each function's measured score; the highest score is 3. Normal `npm run lint` is the enforcing pass/fail gate.

From agent_context/agent_tools/code/python:

```sh
timeout 60s uv run --group dev pytest --cov=context_supervised_hooks.spec --cov-report=term-missing --cov-fail-under=100 -q
```

## Publication status

Verified live on October 12, 2026. Revision `5167b70d27503f06de6edbd445bed4da5b73be1d` completed both build and deploy successfully in [GitHub Actions](https://github.com/Rocha-Moy-Engineering-Technology/cecilia-website/actions/runs/38274362335). The [public website](https://rocha-moy-engineering-technology.github.io/cecilia-website/), all three localized pages, and localized example images return HTTP 200. Each language includes the updated TestFlight installation guidance and the approved invitation link. GitHub Pages uses workflow builds and enforces HTTPS.

## TestFlight instruction follow-up

The helper under the primary beta action and numbered steps now explain: install TestFlight if needed, return to this page, and tap the invitation again to install Cecilia. English, Spanish, and Brazilian Portuguese were updated without changing the invitation or page structure. Root validation passed all 31 tests; twelve captures were refreshed. The initial direct test invocation omitted ASTRO_SCREENSHOT_DIR; the canonical root dispatcher supplied it and the complete rerun passed. The corrected Pages workflow also passed actionlint using `go run github.com/rhysd/actionlint/cmd/actionlint@latest .github/workflows/pages.yml`.

## Review conclusion

No additional improvements identified for the code touched in this task. Website documentation is up-to-date with the changes made. The pre-existing app deployment-note discrepancy is recorded separately in the workspace task and was not modified.
