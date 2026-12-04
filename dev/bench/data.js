window.BENCHMARK_DATA = {
  "lastUpdate": 1796360524351,
  "repoUrl": "https://github.com/AntoC-dev/Recipedia",
  "entries": {
    "Screen FPS": [
      {
        "commit": {
          "author": {
            "name": "semantic-release-bot",
            "username": "semantic-release-bot",
            "email": "semantic-release-bot@martynus.net"
          },
          "committer": {
            "name": "semantic-release-bot",
            "username": "semantic-release-bot",
            "email": "semantic-release-bot@martynus.net"
          },
          "id": "46357cfc28fdf3ce712dde6242bdb0b467aac6f7",
          "message": "chore(release): 2.46.1 [skip ci]\n\n## [2.46.1](https://github.com/AntoC-dev/Recipedia/compare/v2.46.0...v2.46.1) (2026-07-23)\n\n### Bug Fixes\n\n* **#305:** satisfy strict types in shopping reset tests ([4fc79d4](https://github.com/AntoC-dev/Recipedia/commit/4fc79d46f596e97c6dbdcf3c40d2d6fac8035c4b)), closes [#305](https://github.com/AntoC-dev/Recipedia/issues/305)\n* reset purchased items after final cook ([ca3b589](https://github.com/AntoC-dev/Recipedia/commit/ca3b58964d89e4910f700ccbdcc892d6dc6b5fdc))\n* reset purchased items after final cook ([#390](https://github.com/AntoC-dev/Recipedia/issues/390)) ([9877632](https://github.com/AntoC-dev/Recipedia/commit/98776322f9208d25a6752f54d5bd9b4dd58b134e))",
          "timestamp": "2026-07-23T17:47:33Z",
          "url": "https://github.com/AntoC-dev/Recipedia/commit/46357cfc28fdf3ce712dde6242bdb0b467aac6f7"
        },
        "date": 1784835717807,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "00_seed",
            "value": 59.3,
            "unit": "fps"
          },
          {
            "name": "01_app_start",
            "value": 59.5,
            "unit": "fps"
          },
          {
            "name": "02_home",
            "value": 59.2,
            "unit": "fps"
          },
          {
            "name": "03_search",
            "value": 58.5,
            "unit": "fps"
          },
          {
            "name": "04_recipe_view",
            "value": 58.7,
            "unit": "fps"
          },
          {
            "name": "05_shopping",
            "value": 58.7,
            "unit": "fps"
          },
          {
            "name": "06_parameters",
            "value": 55.2,
            "unit": "fps"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "AntoC",
            "username": "AntoC-dev",
            "email": "129602681+AntoC-dev@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7c73b43d6107bdc6507907c144427325061706a9",
          "message": "test(e2e): close E2E coverage gaps — smoke, seasonality, Menu (#493)\n\nResolves #323 — the identified E2E coverage gaps.\n\n## What\n- **Smoke suite** (`smoke.yaml`, both platforms): launch → all 5 tabs\n(incl. Menu) → view a recipe → search. Shallow, id-based,\ndataset-agnostic. Runs on a **production-dataset** release build, in\nparallel with the main matrix for fast fail-fast feedback.\n- **Production-maestro EAS profile**: extends `maestro` (installable APK\n/ iOS simulator, Release opts) but seeds the production dataset —\nvalidates the real seed data under release optimizations, the one gap\nthe test-dataset builds can't cover. `resolveIosBundleId` reuses the\nexisting dataset + animations env vars (no new flag) to keep the shared\n`com.recipedia` id so Maestro can launch it on iOS.\n- **Ingredient seasonality**: positive case — an all-year ingredient\nkeeps its recipe visible under the season filter (deterministic\ncomplement to the existing negative case). Adds a reusable\n`selectAllSeasons` flow; leaves shared `addNewIngredient` untouched.\n- **Menu tab**: fixes `# TODO Menu` — the shared bottom-tabs assert\n(en/fr) and app-init nav now cover all 5 tabs.\n- **Visual testing**: evaluated per the issue → **defer** (see\n`VISUAL_TESTING_EVALUATION.md`); baseline matrix + season/date\nnon-determinism make screenshot regression a flakiness sink.\n\n## Commits\n- `test(e2e): cover Menu tab in bottom-tabs navigation`\n- `build(eas): add production-maestro profile for prod-dataset E2E`\n- `test(e2e): add production smoke suite`\n- `test(e2e): cover seasonal recipe stays visible under filter`\n- `docs(e2e): evaluate Maestro visual testing`\n\n## Validation\n- Smoke flows ran green on Android emulator (pre-refactor); the\nreused/simplified pieces are CI-proven.\n- `app.config` gate unit-tested (TDD, 6/6). All YAML/JSON parse clean.\n- Not live-validated: production-maestro CI path (needs a prod-dataset\nbuild) and the dataset-agnostic search rewrite.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
          "timestamp": "2026-07-29T17:54:51Z",
          "url": "https://github.com/AntoC-dev/Recipedia/commit/7c73b43d6107bdc6507907c144427325061706a9"
        },
        "date": 1785395369727,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "00_seed",
            "value": 59.3,
            "unit": "fps"
          },
          {
            "name": "01_app_start",
            "value": 59.5,
            "unit": "fps"
          },
          {
            "name": "02_home",
            "value": 59.2,
            "unit": "fps"
          },
          {
            "name": "03_search",
            "value": 58.5,
            "unit": "fps"
          },
          {
            "name": "04_recipe_view",
            "value": 58.6,
            "unit": "fps"
          },
          {
            "name": "05_shopping",
            "value": 58.7,
            "unit": "fps"
          },
          {
            "name": "06_parameters",
            "value": 54.9,
            "unit": "fps"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "AntoC",
            "username": "AntoC-dev",
            "email": "129602681+AntoC-dev@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "112abb4132f3ce9fc856bc7a805002054e676691",
          "message": "ci(dependabot): group Expo patches, drop dead reviewers config, ignore gradle/actions majors (#515)\n\n## Context\n\nFollow-up to the audit of the open Dependabot PRs. **No application\ndependency is changed** — `dependabot.yml` only.\n\n## Changes\n\n### 1. Expo runtime family → a single `expo-sdk` group, patch-only\n\nThe `Expo Configuration Check` (expo-doctor) is red on `main` because\nsome `expo*` packages lag behind the patch versions pinned by SDK 56.\n\n`expo` / `expo-*` / `@expo/*` are now grouped into **one weekly PR**\n(`update-types: patch`) instead of independent bumps. One lockfile\nresolution, so the family **can no longer land desynchronised** —\nprecisely the failure mode that broke the E2E suite. Minor/major stay\nmanual (SDK upgrade via `expo install`).\n\n### 2. `react` / `react-dom` → fully ignored\n\nThe config already blocked `react`/`react-dom` on minor/major but **let\npatches through**. Result: #508 bumped `react` `19.2.3 → 19.2.8`\n**without** co-bumping `react-dom` (left at `19.2.3`).\n\nThey are now **fully ignored** (all update types, patch included).\nUnlike the tilde-ranged `expo-*` packages, the SDK pins them to an\n**exact** version, so a lone Dependabot patch puts them ahead of the SDK\nversion map and fails expo-doctor. They move via `expo install` only. →\n**supersedes #508** (to close).\n\n### 3. `gradle/actions` → majors ignored (staying on v5)\n\nv6 moved \"enhanced\" caching into a **proprietary** component (free for\npublic repos, but no longer MIT) and dropped configuration-cache\nsupport. v5 covers the Android build. v5.x patch/minor bumps still flow\nthrough. → **supersedes #510** (to close).\n\n### 4. `reviewers` removed — it was dead config\n\nTwo compounding bugs, both verified against the last 6 Dependabot PRs\n(**zero reviewers requested on every one**):\n\n- GitHub **retired the `reviewers` option** on 2025-08-08 in favour of\nCODEOWNERS\n([changelog](https://github.blog/changelog/2025-08-08-dependabot-reviewers-configuration-option-is-replaced-by-code-owners/)).\n- The configured value, `AntoC`, resolves to GitHub account `antoc` (id\n4174576) — **an unrelated third party**, not the maintainer `AntoC-dev`.\n\n### 5. Labels — fixed on the repo side, not in the YAML\n\nThe declared labels (`automated`, `ci`, `github-actions`) were\n**silently dropped**: Dependabot only applies labels that **already\nexist**. #510 landed with no labels at all, #511–514 with only\n`released`.\n\nAll three labels have been **created in the repository**. The config\nitself was correct and is unchanged.\n\n## What was dropped\n\nEarlier revisions of this PR added a second npm entry (a Friday Expo\nlane) plus an auto-merge workflow. Both are removed:\n\n- **The second npm entry was invalid.** Dependabot requires a unique\n`package-ecosystem` + `directory` + `target-branch` triple; two npm\nentries on `/` make it **reject the whole file**, breaking *all*\nupdates, not just the new one. The `expo-sdk` group achieves the same\nresult inside the existing entry.\n- **Auto-merge is dropped** (decision: CI gets reviewed before merging).\nIt would have required status checks on the `main` ruleset anyway —\nthere are none today, so `--auto` would have merged on approval\n**without waiting for CI**.\n\n## Verification\n\n- `dependabot.yml`: valid YAML, 2 entries (npm Monday / github-actions\nMonday).\n- Labels `automated`, `ci`, `github-actions`, `dependencies`: present in\nthe repo.\n- After merge: the next Dependabot PR should carry its labels, and Expo\npatches should arrive as a single grouped PR.\n\n## Open question\n\nCODEOWNERS is the official replacement for `reviewers`, but the `main`\nruleset has `require_code_owner_review: true` — currently inert with no\nsuch file. Adding one would **activate** that rule: with a single\nmaintainer, you cannot approve your own PRs, so every PR would need an\nadmin bypass. Not added here.\n\n---\n_Generated by [Claude\nCode](https://claude.ai/code/session_0131d8MCxJzMriSL9naXkyWd)_",
          "timestamp": "2026-08-05T17:32:39Z",
          "url": "https://github.com/AntoC-dev/Recipedia/commit/112abb4132f3ce9fc856bc7a805002054e676691"
        },
        "date": 1786001056387,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "00_seed",
            "value": 59.3,
            "unit": "fps"
          },
          {
            "name": "01_app_start",
            "value": 59.6,
            "unit": "fps"
          },
          {
            "name": "02_home",
            "value": 59.3,
            "unit": "fps"
          },
          {
            "name": "03_search",
            "value": 59,
            "unit": "fps"
          },
          {
            "name": "04_recipe_view",
            "value": 59,
            "unit": "fps"
          },
          {
            "name": "05_shopping",
            "value": 58.9,
            "unit": "fps"
          },
          {
            "name": "06_parameters",
            "value": 54.6,
            "unit": "fps"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "semantic-release-bot",
            "username": "semantic-release-bot",
            "email": "semantic-release-bot@martynus.net"
          },
          "committer": {
            "name": "semantic-release-bot",
            "username": "semantic-release-bot",
            "email": "semantic-release-bot@martynus.net"
          },
          "id": "de820318d985783f703877f4befd36508e648478",
          "message": "chore(release): 2.50.0 [skip ci]\n\n## [2.50.0](https://github.com/AntoC-dev/Recipedia/compare/v2.49.1...v2.50.0) (2026-08-13)\n\n### Features\n\n* **navigation:** adopt react-navigation v7 behavior APIs ([#499](https://github.com/AntoC-dev/Recipedia/issues/499)) ([#528](https://github.com/AntoC-dev/Recipedia/issues/528)) ([d2abd26](https://github.com/AntoC-dev/Recipedia/commit/d2abd2693f1860f8071790b7ed7d4e936a11516c))\n* **navigation:** enable Android predictive back gesture ([df09ed4](https://github.com/AntoC-dev/Recipedia/commit/df09ed4dcb4759b71951658bf33090b694aa3a1b))\n* **navigation:** freeze inactive screens ([7935189](https://github.com/AntoC-dev/Recipedia/commit/79351897c60a532865d1a3c6dd24d8978e8498dc))\n* **navigation:** preload the Search tab from Home ([bf1cc9b](https://github.com/AntoC-dev/Recipedia/commit/bf1cc9b0af92e2d2f24d3ef44ca0b24d60206d08))\n* **recipe:** confirm before discarding unsaved form changes ([b3583bf](https://github.com/AntoC-dev/Recipedia/commit/b3583bf8c8c539b6f4a6a436942876c5b642a838))\n\n### Bug Fixes\n\n* **tests:** make the CommonActions.reset mock match the real action ([30212a3](https://github.com/AntoC-dev/Recipedia/commit/30212a3ce66498df03bde20f537a26bab96dc71b))",
          "timestamp": "2026-08-13T05:32:53Z",
          "url": "https://github.com/AntoC-dev/Recipedia/commit/de820318d985783f703877f4befd36508e648478"
        },
        "date": 1786601996550,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "00_seed",
            "value": 59.3,
            "unit": "fps"
          },
          {
            "name": "01_app_start",
            "value": 59.5,
            "unit": "fps"
          },
          {
            "name": "02_home",
            "value": 59.3,
            "unit": "fps"
          },
          {
            "name": "03_search",
            "value": 59.1,
            "unit": "fps"
          },
          {
            "name": "04_recipe_view",
            "value": 58.9,
            "unit": "fps"
          },
          {
            "name": "05_shopping",
            "value": 59.1,
            "unit": "fps"
          },
          {
            "name": "06_parameters",
            "value": 55.2,
            "unit": "fps"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "semantic-release-bot",
            "username": "semantic-release-bot",
            "email": "semantic-release-bot@martynus.net"
          },
          "committer": {
            "name": "semantic-release-bot",
            "username": "semantic-release-bot",
            "email": "semantic-release-bot@martynus.net"
          },
          "id": "993d609e635bdbedc7e1d8e97493c935eff9761d",
          "message": "chore(release): 2.52.2 [skip ci]\n\n## [2.52.2](https://github.com/AntoC-dev/Recipedia/compare/v2.52.1...v2.52.2) (2026-08-20)\n\n### Bug Fixes\n\n* **search:** stop mounting a display:none node in the search bar ([ecf35ea](https://github.com/AntoC-dev/Recipedia/commit/ecf35eaac33f2be0c5569d01c42507fe77ee4f74)), closes [#548](https://github.com/AntoC-dev/Recipedia/issues/548)\n* **search:** stop mounting a display:none node in the search bar ([#550](https://github.com/AntoC-dev/Recipedia/issues/550)) ([b7bf2b2](https://github.com/AntoC-dev/Recipedia/commit/b7bf2b2d8e778e9691802f9a99941fbbed17e248)), closes [#548](https://github.com/AntoC-dev/Recipedia/issues/548) [#548](https://github.com/AntoC-dev/Recipedia/issues/548)",
          "timestamp": "2026-08-20T05:25:46Z",
          "url": "https://github.com/AntoC-dev/Recipedia/commit/993d609e635bdbedc7e1d8e97493c935eff9761d"
        },
        "date": 1787203978677,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "00_seed",
            "value": 59.8,
            "unit": "fps"
          },
          {
            "name": "01_app_start",
            "value": 59.8,
            "unit": "fps"
          },
          {
            "name": "02_home",
            "value": 59.4,
            "unit": "fps"
          },
          {
            "name": "03_search",
            "value": 59.4,
            "unit": "fps"
          },
          {
            "name": "04_recipe_view",
            "value": 59.4,
            "unit": "fps"
          },
          {
            "name": "05_shopping",
            "value": 59.5,
            "unit": "fps"
          },
          {
            "name": "06_parameters",
            "value": 57.2,
            "unit": "fps"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "semantic-release-bot",
            "username": "semantic-release-bot",
            "email": "semantic-release-bot@martynus.net"
          },
          "committer": {
            "name": "semantic-release-bot",
            "username": "semantic-release-bot",
            "email": "semantic-release-bot@martynus.net"
          },
          "id": "09f81a751266cffa21ef84f6af7b4740e273c12b",
          "message": "chore(release): 2.52.6 [skip ci]\n\n## [2.52.6](https://github.com/AntoC-dev/Recipedia/compare/v2.52.5...v2.52.6) (2026-08-26)\n\n### Bug Fixes\n\n* **ci:** keep E2E credentials out of uploaded Maestro artifacts ([ee158a8](https://github.com/AntoC-dev/Recipedia/commit/ee158a807e2931ef923adf45752d55da2eb3bb06)), closes [#568](https://github.com/AntoC-dev/Recipedia/issues/568)\n* **ci:** keep E2E credentials out of uploaded Maestro artifacts ([#571](https://github.com/AntoC-dev/Recipedia/issues/571)) ([e8f49e3](https://github.com/AntoC-dev/Recipedia/commit/e8f49e3b6e0ea915085bb880895cd0f8893c6665))\n* **e2e:** label the Quitoque credential inputs ([579079e](https://github.com/AntoC-dev/Recipedia/commit/579079ea66a46062ed97a4473bae885a4747d4d2)), closes [#568](https://github.com/AntoC-dev/Recipedia/issues/568)",
          "timestamp": "2026-08-26T16:44:38Z",
          "url": "https://github.com/AntoC-dev/Recipedia/commit/09f81a751266cffa21ef84f6af7b4740e273c12b"
        },
        "date": 1787840827363,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "00_seed",
            "value": 59.8,
            "unit": "fps"
          },
          {
            "name": "01_app_start",
            "value": 59.9,
            "unit": "fps"
          },
          {
            "name": "02_home",
            "value": 59.5,
            "unit": "fps"
          },
          {
            "name": "03_search",
            "value": 59.5,
            "unit": "fps"
          },
          {
            "name": "04_recipe_view",
            "value": 59.4,
            "unit": "fps"
          },
          {
            "name": "05_shopping",
            "value": 59.6,
            "unit": "fps"
          },
          {
            "name": "06_parameters",
            "value": 57.4,
            "unit": "fps"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "semantic-release-bot",
            "username": "semantic-release-bot",
            "email": "semantic-release-bot@martynus.net"
          },
          "committer": {
            "name": "semantic-release-bot",
            "username": "semantic-release-bot",
            "email": "semantic-release-bot@martynus.net"
          },
          "id": "801eb832c4a4c9d3a1625a1229a8f7b5b39856a5",
          "message": "chore(release): 2.52.7 [skip ci]\n\n## [2.52.7](https://github.com/AntoC-dev/Recipedia/compare/v2.52.6...v2.52.7) (2026-08-27)\n\n### Bug Fixes\n\n* **app:** stop iOS scroll momentum in automation builds ([3005325](https://github.com/AntoC-dev/Recipedia/commit/3005325ad67b783fdbb01c05f55550d7b1b3d54b))\n* **e2e:** adapt flows to the iOS 26 hierarchy and timings ([74e899a](https://github.com/AntoC-dev/Recipedia/commit/74e899af1efb63ffff38fc5a9d52c149aada7318))\n* **e2e:** dismiss the iOS Keychain save-password prompt ([2ff37b7](https://github.com/AntoC-dev/Recipedia/commit/2ff37b7080e0a95de6fd3875f599d01ddfdaba98))\n* **e2e:** keep the nutrition button clear of the bottom action bar ([53a66d0](https://github.com/AntoC-dev/Recipedia/commit/53a66d0f14d60aef80f92c7723f1461eb9da05f0))\n* **ocr:** read servings and time from the same recipe card line ([94e69c4](https://github.com/AntoC-dev/Recipedia/commit/94e69c4ecee03b2511f9d592a82148f2a86bb230))\n* **recipe:** surface save failures instead of swallowing them ([65a2616](https://github.com/AntoC-dev/Recipedia/commit/65a26160578179dadfe119195142745f4d5cb471))\n* **scripts:** boot the simulator CI actually uses ([29b91f0](https://github.com/AntoC-dev/Recipedia/commit/29b91f081138bbdaaf3a32bd58544256c32eaad9))",
          "timestamp": "2026-08-27T16:27:34Z",
          "url": "https://github.com/AntoC-dev/Recipedia/commit/801eb832c4a4c9d3a1625a1229a8f7b5b39856a5"
        },
        "date": 1788425983612,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "00_seed",
            "value": 59.7,
            "unit": "fps"
          },
          {
            "name": "01_app_start",
            "value": 59.8,
            "unit": "fps"
          },
          {
            "name": "02_home",
            "value": 59.6,
            "unit": "fps"
          },
          {
            "name": "03_search",
            "value": 59.5,
            "unit": "fps"
          },
          {
            "name": "04_recipe_view",
            "value": 59.4,
            "unit": "fps"
          },
          {
            "name": "05_shopping",
            "value": 59.4,
            "unit": "fps"
          },
          {
            "name": "06_parameters",
            "value": 55.8,
            "unit": "fps"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "semantic-release-bot",
            "username": "semantic-release-bot",
            "email": "semantic-release-bot@martynus.net"
          },
          "committer": {
            "name": "semantic-release-bot",
            "username": "semantic-release-bot",
            "email": "semantic-release-bot@martynus.net"
          },
          "id": "19d3eacf48d7b3aa4b085b4039e972ec79ad6243",
          "message": "chore(release): 2.52.8 [skip ci]\n\n## [2.52.8](https://github.com/AntoC-dev/Recipedia/compare/v2.52.7...v2.52.8) (2026-10-07)\n\n### Bug Fixes\n\n* Default similarity onConfirm should be a no-op ([334c8da](https://github.com/AntoC-dev/Recipedia/commit/334c8da09c1bc681bf41674bdecbcd9b4b8fc4f9)), closes [#349](https://github.com/AntoC-dev/Recipedia/issues/349)\n* Default similarity onConfirm should be a no-op ([#567](https://github.com/AntoC-dev/Recipedia/issues/567)) ([44a6ffc](https://github.com/AntoC-dev/Recipedia/commit/44a6ffcbac3b2a842e445df41c80b8fd5afaa15e)), closes [#349](https://github.com/AntoC-dev/Recipedia/issues/349)",
          "timestamp": "2026-10-07T04:55:19Z",
          "url": "https://github.com/AntoC-dev/Recipedia/commit/19d3eacf48d7b3aa4b085b4039e972ec79ad6243"
        },
        "date": 1791456468495,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "00_seed",
            "value": 59.8,
            "unit": "fps"
          },
          {
            "name": "01_app_start",
            "value": 59.8,
            "unit": "fps"
          },
          {
            "name": "02_home",
            "value": 59.6,
            "unit": "fps"
          },
          {
            "name": "03_search",
            "value": 59.5,
            "unit": "fps"
          },
          {
            "name": "04_recipe_view",
            "value": 59.4,
            "unit": "fps"
          },
          {
            "name": "05_shopping",
            "value": 59.4,
            "unit": "fps"
          },
          {
            "name": "06_parameters",
            "value": 56.6,
            "unit": "fps"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "semantic-release-bot",
            "username": "semantic-release-bot",
            "email": "semantic-release-bot@martynus.net"
          },
          "committer": {
            "name": "semantic-release-bot",
            "username": "semantic-release-bot",
            "email": "semantic-release-bot@martynus.net"
          },
          "id": "657f52fed9a726e46a63bc946fac09c88575e4d2",
          "message": "chore(release): 2.53.6 [skip ci]\n\n## [2.53.6](https://github.com/AntoC-dev/Recipedia/compare/v2.53.5...v2.53.6) (2026-10-15)\n\n### Bug Fixes\n\n* **dropdown:** keep the list above the keyboard and mount only visible rows ([10d8cd5](https://github.com/AntoC-dev/Recipedia/commit/10d8cd5f9408ea3964360c7ae7abf132853c01b7)), closes [#540](https://github.com/AntoC-dev/Recipedia/issues/540) [#620](https://github.com/AntoC-dev/Recipedia/issues/620)\n* **recipe-form:** update an ingredient row in place instead of replacing it ([017f0b7](https://github.com/AntoC-dev/Recipedia/commit/017f0b737638a3f32b09a8d645182cbc90533e63)), closes [#540](https://github.com/AntoC-dev/Recipedia/issues/540)",
          "timestamp": "2026-10-15T04:49:46Z",
          "url": "https://github.com/AntoC-dev/Recipedia/commit/657f52fed9a726e46a63bc946fac09c88575e4d2"
        },
        "date": 1792054981716,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "00_seed",
            "value": 59.8,
            "unit": "fps"
          },
          {
            "name": "01_app_start",
            "value": 59.8,
            "unit": "fps"
          },
          {
            "name": "02_home",
            "value": 59.5,
            "unit": "fps"
          },
          {
            "name": "03_search",
            "value": 59.5,
            "unit": "fps"
          },
          {
            "name": "04_recipe_view",
            "value": 59.4,
            "unit": "fps"
          },
          {
            "name": "05_shopping",
            "value": 59.4,
            "unit": "fps"
          },
          {
            "name": "06_parameters",
            "value": 56.5,
            "unit": "fps"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "AntoC",
            "username": "AntoC-dev",
            "email": "129602681+AntoC-dev@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c40ac8be71e08fb5eb47860df4ff963104da6db5",
          "message": "ci(e2e): filter iOS simulator syslogs with perl instead of grep (#662)\n\n## Summary\n\nThe \"Collect iOS app log file\" step spends minutes filtering each flow's\nMaestro `device-simulator.log` with `grep -aE` on the process allowlist\n(~3.5 min for recipe-create on main run 39378643004, 95 s for flow 1\nalone).\n\nBSD grep is slow on this alternation. Switched to `perl -ni` with the\nsame regex.\n\nBenchmark on a 1 GB syslog built from a real CI `device-simulator.log`:\n\n| Tool | Time | Output |\n| --- | --- | --- |\n| BSD `grep -aE` (current) | 20.6 s | reference |\n| `awk` hash lookup | 22.4 s | identical |\n| BSD `grep -aF -f` | 84 s | identical |\n| `perl -ne` | 3.8 s | identical |\n\n## Changes\n\n- `.github/scripts/collect-ios-logs.sh`: filter with `perl -ni` in\nplace; drops the temp file + `mv`.\n- `.github/scripts/collect-ios-logs.test.mjs`: locks the kept/dropped\nset (allowlisted processes, lookalike names, missing pid, binary bytes).\nPassed against the old script before the switch.\n\n## Validation\n\nCompare the `📋 Filtered …` timestamps in the \"Collect iOS app log file\"\nstep against previous main / PR runs.\n\nNot in scope: dropping syslogs of passed flows, or trimming\nSpringBoard/testmanagerd volume (they still make up most of the 120 MB\nkept for recipe-create flow 1).\n\nCloses #603\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
          "timestamp": "2026-10-21T17:28:13Z",
          "url": "https://github.com/AntoC-dev/Recipedia/commit/c40ac8be71e08fb5eb47860df4ff963104da6db5"
        },
        "date": 1792660148246,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "00_seed",
            "value": 59.8,
            "unit": "fps"
          },
          {
            "name": "01_app_start",
            "value": 59.9,
            "unit": "fps"
          },
          {
            "name": "02_home",
            "value": 59.6,
            "unit": "fps"
          },
          {
            "name": "03_search",
            "value": 59.6,
            "unit": "fps"
          },
          {
            "name": "04_recipe_view",
            "value": 59.6,
            "unit": "fps"
          },
          {
            "name": "05_shopping",
            "value": 59.6,
            "unit": "fps"
          },
          {
            "name": "06_parameters",
            "value": 57.1,
            "unit": "fps"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "AntoC",
            "username": "AntoC-dev",
            "email": "129602681+AntoC-dev@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3ceb04a4f2d7c4c4f6c03bfb92da35a3e766df70",
          "message": "refactor(e2e): trim per-flow setup and idle waits (#661)\n\nCloses #599\n\nPer-flow setup and idle waits took ~33% of E2E flow time. This PR trims\nthem without dropping coverage, on iOS and Android alike.\n\n## Changes\n- **Setup** (`setupTest`): no warmups (`warmupScreens`,\n`warmupKeyboard`), no FAB-mount animation wait, no init-error dialog\ncheck (never fired in any run), no settle wait after the Skip tap. An\noptional 60 s Welcome pre-wait absorbs driver errors on slow simulators.\n- **Performance setup**: `setupPerformanceTest` deleted; performance\nflows call `setupTest` directly, so they follow E2E.\n- **ANR handling removed** (`handleAnr`, `navigateTabWithAnr`): CI sets\n`hide_error_dialogs` and force-stops the Pixel Launcher, since the\nsetting only blocks new dialogs and a launcher ANR raised during boot\nwould otherwise stay on screen. `E2E_TESTING.md` documents the same\ncommands for local emulators.\n- **Bare `waitForAnimationToEnd`** dropped after asserts and scrolls.\nKept after taps, text input, erase and swipes, which can still be\nanimating.\n- **`waitForKeyboard`**: Android animation wait gated to Android.\n- **Toolbar Next/Previous**: focus-settle wait capped at 2 s.\n- **`fab/expand`**: tap wrapped in a single retry (a tap during the\nmount animation is ignored), confirmed by waiting for `ReduceButton`.\n- **`recipe-edit/4_edit_cancel`**: scroll timeout 20 min → 2 min.\n\n## Results (summed E2E job time vs main run 40280545671)\n| | main | run 40392056333 | run 40579314158 (final) |\n|---|---|---|---|\n| Android | 631 min | 434 min (−31%) | 427 min (−32%) |\n| iOS | 1285 min | 1065 min (−17%) | 1092 min (−15%) |\n\nJob times include CI retries of flaky flows, so per-run numbers vary by\na few percent.\n\nThe only failure in the final run (Android `settings` language switch)\nfails on main too. Main's flaky flows and the intermittent\n`duplicates-tag` 3 app bug are tracked in #685.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
          "timestamp": "2026-10-29T05:52:26Z",
          "url": "https://github.com/AntoC-dev/Recipedia/commit/3ceb04a4f2d7c4c4f6c03bfb92da35a3e766df70"
        },
        "date": 1793268151805,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "00_seed",
            "value": 59.8,
            "unit": "fps"
          },
          {
            "name": "01_app_start",
            "value": 59.9,
            "unit": "fps"
          },
          {
            "name": "02_home",
            "value": 59.7,
            "unit": "fps"
          },
          {
            "name": "03_search",
            "value": 59.7,
            "unit": "fps"
          },
          {
            "name": "04_recipe_view",
            "value": 59.5,
            "unit": "fps"
          },
          {
            "name": "05_shopping",
            "value": 59.6,
            "unit": "fps"
          },
          {
            "name": "06_parameters",
            "value": 57.8,
            "unit": "fps"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "semantic-release-bot",
            "username": "semantic-release-bot",
            "email": "semantic-release-bot@martynus.net"
          },
          "committer": {
            "name": "semantic-release-bot",
            "username": "semantic-release-bot",
            "email": "semantic-release-bot@martynus.net"
          },
          "id": "882c95b6fe35d6edb36d10809092bdb734a8387d",
          "message": "chore(release): 2.55.1 [skip ci]\n\n## [2.55.1](https://github.com/AntoC-dev/Recipedia/compare/v2.55.0...v2.55.1) (2026-11-04)\n\n### Bug Fixes\n\n* **perf:** ignore render-count growth when counts vary between runs ([832d409](https://github.com/AntoC-dev/Recipedia/commit/832d409898b2ed60b113181cb883932d78a6a7fa)), closes [#691](https://github.com/AntoC-dev/Recipedia/issues/691)\n* **perf:** make Reassure render counts deterministic under RNTL 14 ([#696](https://github.com/AntoC-dev/Recipedia/issues/696)) ([4173a0a](https://github.com/AntoC-dev/Recipedia/commit/4173a0a291a6d47f730fc7da400cae187eb217da)), closes [#691](https://github.com/AntoC-dev/Recipedia/issues/691)",
          "timestamp": "2026-11-04T19:56:40Z",
          "url": "https://github.com/AntoC-dev/Recipedia/commit/882c95b6fe35d6edb36d10809092bdb734a8387d"
        },
        "date": 1793876512130,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "00_seed",
            "value": 59.6,
            "unit": "fps"
          },
          {
            "name": "01_app_start",
            "value": 59.8,
            "unit": "fps"
          },
          {
            "name": "02_home",
            "value": 59.5,
            "unit": "fps"
          },
          {
            "name": "03_search",
            "value": 59.5,
            "unit": "fps"
          },
          {
            "name": "04_recipe_view",
            "value": 59.4,
            "unit": "fps"
          },
          {
            "name": "05_shopping",
            "value": 59.4,
            "unit": "fps"
          },
          {
            "name": "06_parameters",
            "value": 56.4,
            "unit": "fps"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "AntoC",
            "username": "AntoC-dev",
            "email": "129602681+AntoC-dev@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "13a41be32e631fc9a2400192a7830d8d112fc5f7",
          "message": "chore(deps-dev): bump reassure from 1.6.0 to 1.6.1 in the testing group across 1 directory (#705)\n\nBumps the testing group with 1 update in the / directory:\n[reassure](https://github.com/callstack/reassure).\n\nUpdates `reassure` from 1.6.0 to 1.6.1\n<details>\n<summary>Release notes</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/callstack/reassure/releases\">reassure's\nreleases</a>.</em></p>\n<blockquote>\n<h2>v1.6.1</h2>\n<h2>What's Changed</h2>\n<ul>\n<li>chore: bump simple-git to v4 by <a\nhref=\"https://github.com/blimpich\"><code>@​blimpich</code></a> in <a\nhref=\"https://redirect.github.com/callstack/reassure/pull/594\">callstack/reassure#594</a></li>\n<li>chore: upgrade deps 2026-10-21 by <a\nhref=\"https://github.com/mdjastrzebski\"><code>@​mdjastrzebski</code></a>\nin <a\nhref=\"https://redirect.github.com/callstack/reassure/pull/595\">callstack/reassure#595</a></li>\n</ul>\n<h2>New Contributors</h2>\n<ul>\n<li><a href=\"https://github.com/blimpich\"><code>@​blimpich</code></a>\nmade their first contribution in <a\nhref=\"https://redirect.github.com/callstack/reassure/pull/594\">callstack/reassure#594</a></li>\n</ul>\n<p><strong>Full Changelog</strong>: <a\nhref=\"https://github.com/callstack/reassure/compare/reassure@1.6.0...reassure@1.6.1\">https://github.com/callstack/reassure/compare/reassure@1.6.0...reassure@1.6.1</a></p>\n</blockquote>\n</details>\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a\nhref=\"https://github.com/callstack/reassure/commit/201d313a0981684cd978de301e138a0064d71268\"><code>201d313</code></a>\nchore: v1.6.1</li>\n<li><a\nhref=\"https://github.com/callstack/reassure/commit/72e7beb0389b6f6f0c88e1a6bbfed341ce7ff6c2\"><code>72e7beb</code></a>\nchore: upgrade deps 2026-10-21 (<a\nhref=\"https://redirect.github.com/callstack/reassure/issues/595\">#595</a>)</li>\n<li><a\nhref=\"https://github.com/callstack/reassure/commit/509b83f0a579c73dda6e6cecadf02cc0d91190c2\"><code>509b83f</code></a>\nchore: bump simple-git to v4 (<a\nhref=\"https://redirect.github.com/callstack/reassure/issues/594\">#594</a>)</li>\n<li>See full diff in <a\nhref=\"https://github.com/callstack/reassure/compare/reassure@1.6.0...reassure@1.6.1\">compare\nview</a></li>\n</ul>\n</details>\n<br />",
          "timestamp": "2026-11-10T18:27:22Z",
          "url": "https://github.com/AntoC-dev/Recipedia/commit/13a41be32e631fc9a2400192a7830d8d112fc5f7"
        },
        "date": 1794482653098,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "00_seed",
            "value": 59.6,
            "unit": "fps"
          },
          {
            "name": "01_app_start",
            "value": 59.8,
            "unit": "fps"
          },
          {
            "name": "02_home",
            "value": 59.5,
            "unit": "fps"
          },
          {
            "name": "03_search",
            "value": 59.5,
            "unit": "fps"
          },
          {
            "name": "04_recipe_view",
            "value": 59.5,
            "unit": "fps"
          },
          {
            "name": "05_shopping",
            "value": 59.5,
            "unit": "fps"
          },
          {
            "name": "06_parameters",
            "value": 56.4,
            "unit": "fps"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "semantic-release-bot",
            "username": "semantic-release-bot",
            "email": "semantic-release-bot@martynus.net"
          },
          "committer": {
            "name": "semantic-release-bot",
            "username": "semantic-release-bot",
            "email": "semantic-release-bot@martynus.net"
          },
          "id": "c9c110728fc3ae27efe149d744ac02a697f04ff2",
          "message": "chore(release): 2.60.0 [skip ci]\n\n## [2.60.0](https://github.com/AntoC-dev/Recipedia/compare/v2.59.1...v2.60.0) (2026-11-19)\n\n### Features\n\n* **recipe:** reorder preparation steps with up/down buttons ([ed01d12](https://github.com/AntoC-dev/Recipedia/commit/ed01d1273bd40d17e05e1760a160c597964f2dec)), closes [#680](https://github.com/AntoC-dev/Recipedia/issues/680)\n* **recipe:** reorder preparation steps with up/down buttons ([#745](https://github.com/AntoC-dev/Recipedia/issues/745)) ([aa96754](https://github.com/AntoC-dev/Recipedia/commit/aa96754171d205429bde7e4ac662dbfd53eaeb8b)), closes [#680](https://github.com/AntoC-dev/Recipedia/issues/680)",
          "timestamp": "2026-11-19T06:41:57Z",
          "url": "https://github.com/AntoC-dev/Recipedia/commit/c9c110728fc3ae27efe149d744ac02a697f04ff2"
        },
        "date": 1795089288546,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "00_seed",
            "value": 59.6,
            "unit": "fps"
          },
          {
            "name": "01_app_start",
            "value": 59.6,
            "unit": "fps"
          },
          {
            "name": "02_home",
            "value": 59.5,
            "unit": "fps"
          },
          {
            "name": "03_search",
            "value": 59.4,
            "unit": "fps"
          },
          {
            "name": "04_recipe_view",
            "value": 59.3,
            "unit": "fps"
          },
          {
            "name": "05_shopping",
            "value": 59.3,
            "unit": "fps"
          },
          {
            "name": "06_parameters",
            "value": 56.7,
            "unit": "fps"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "AntoC",
            "username": "AntoC-dev",
            "email": "129602681+AntoC-dev@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c02455d2a8fb82f1f1a29e754b7c1c16cbdafa25",
          "message": "chore(deps-dev): bump pyodide from 314.0.7 to 314.0.8 (#728)\n\nBumps [pyodide](https://github.com/pyodide/pyodide) from 314.0.7 to\n314.0.8.\n<details>\n<summary>Release notes</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/pyodide/pyodide/releases\">pyodide's\nreleases</a>.</em></p>\n<blockquote>\n<h2>314.0.8</h2>\n<p>See changes at <a\nhref=\"https://pyodide.org/en/stable/project/changelog.html#version-314-0-8\">https://pyodide.org/en/stable/project/changelog.html#version-314-0-8</a></p>\n</blockquote>\n</details>\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a\nhref=\"https://github.com/pyodide/pyodide/commit/f37a18559ae11c5f371beb1c9462a13a663fc461\"><code>f37a185</code></a>\nPyodide v314.0.8</li>\n<li><a\nhref=\"https://github.com/pyodide/pyodide/commit/d72563f06cbabf38cad06145f6b93fd969ccb83e\"><code>d72563f</code></a>\nMerge pull request <a\nhref=\"https://redirect.github.com/pyodide/pyodide/issues/6553\">#6553</a>\nfrom hoodmane/backports-for-314.0.8</li>\n<li><a\nhref=\"https://github.com/pyodide/pyodide/commit/939fc19200cefbb2dd6c0812cb440bd3a9876059\"><code>939fc19</code></a>\nBLD ship python pkgconfig files in xbuildenv (<a\nhref=\"https://redirect.github.com/pyodide/pyodide/issues/6556\">#6556</a>)</li>\n<li><a\nhref=\"https://github.com/pyodide/pyodide/commit/38c97720eb1794335e2afe814ac02dedf3259809\"><code>38c9772</code></a>\nFix wrong toJs result on nested list and dict conversion (<a\nhref=\"https://redirect.github.com/pyodide/pyodide/issues/6550\">#6550</a>)</li>\n<li><a\nhref=\"https://github.com/pyodide/pyodide/commit/5f532dc021f3ae1735b966ea839ef1346eb02410\"><code>5f532dc</code></a>\nDrop wasm-gc guard for Safari (<a\nhref=\"https://redirect.github.com/pyodide/pyodide/issues/6552\">#6552</a>)</li>\n<li><a\nhref=\"https://github.com/pyodide/pyodide/commit/0c92e0d1b0f64c9a85606ca5640afb9e2bc16579\"><code>0c92e0d</code></a>\nDo not overwrite current running loop when new event loop is created (<a\nhref=\"https://redirect.github.com/pyodide/pyodide/issues/6342\">#6342</a>)</li>\n<li><a\nhref=\"https://github.com/pyodide/pyodide/commit/821819c119a04fbfbf1926089e5f1ec7ba3df76a\"><code>821819c</code></a>\nFix getBuffer for buffers above 2GB of Wasm heap (<a\nhref=\"https://redirect.github.com/pyodide/pyodide/issues/6546\">#6546</a>)</li>\n<li><a\nhref=\"https://github.com/pyodide/pyodide/commit/3d073c7fe3995eaa89f71599e5040bac2fc14c54\"><code>3d073c7</code></a>\nCI Use ubuntu 24.04 (<a\nhref=\"https://redirect.github.com/pyodide/pyodide/issues/6548\">#6548</a>)</li>\n<li><a\nhref=\"https://github.com/pyodide/pyodide/commit/7ac19f99117dbb980d7e3a732c45088ff1b3905d\"><code>7ac19f9</code></a>\nFix webloop not supporting custom task factory (<a\nhref=\"https://redirect.github.com/pyodide/pyodide/issues/6525\">#6525</a>)</li>\n<li><a\nhref=\"https://github.com/pyodide/pyodide/commit/54bc3f122fa5cf6cc84ba0b68f01a2d1a59ae518\"><code>54bc3f1</code></a>\nFix lost exception in destroy_proxy when debug mode is on (<a\nhref=\"https://redirect.github.com/pyodide/pyodide/issues/6524\">#6524</a>)</li>\n<li>Additional commits viewable in <a\nhref=\"https://github.com/pyodide/pyodide/compare/314.0.7...314.0.8\">compare\nview</a></li>\n</ul>\n</details>\n<br />",
          "timestamp": "2026-11-26T06:06:13Z",
          "url": "https://github.com/AntoC-dev/Recipedia/commit/c02455d2a8fb82f1f1a29e754b7c1c16cbdafa25"
        },
        "date": 1795696322175,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "00_seed",
            "value": 58.9,
            "unit": "fps"
          },
          {
            "name": "01_app_start",
            "value": 59.1,
            "unit": "fps"
          },
          {
            "name": "02_home",
            "value": 58.9,
            "unit": "fps"
          },
          {
            "name": "03_search",
            "value": 59.2,
            "unit": "fps"
          },
          {
            "name": "04_recipe_view",
            "value": 58.7,
            "unit": "fps"
          },
          {
            "name": "05_shopping",
            "value": 58.5,
            "unit": "fps"
          },
          {
            "name": "06_parameters",
            "value": 50.3,
            "unit": "fps"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "semantic-release-bot",
            "username": "semantic-release-bot",
            "email": "semantic-release-bot@martynus.net"
          },
          "committer": {
            "name": "semantic-release-bot",
            "username": "semantic-release-bot",
            "email": "semantic-release-bot@martynus.net"
          },
          "id": "b9e1fe5ea2856145ef4a024c3e6481cf59dd5e92",
          "message": "chore(release): 2.62.1 [skip ci]\n\n## [2.62.1](https://github.com/AntoC-dev/Recipedia/compare/v2.62.0...v2.62.1) (2026-12-03)\n\n### Bug Fixes\n\n* **scraper:** return auth hosts on Android instead of an ImportError ([4e290a4](https://github.com/AntoC-dev/Recipedia/commit/4e290a454ee9784ff54e786e4bde87e7f2c16381))",
          "timestamp": "2026-12-03T17:53:00Z",
          "url": "https://github.com/AntoC-dev/Recipedia/commit/b9e1fe5ea2856145ef4a024c3e6481cf59dd5e92"
        },
        "date": 1796360523008,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "00_seed",
            "value": 59,
            "unit": "fps"
          },
          {
            "name": "01_app_start",
            "value": 59.2,
            "unit": "fps"
          },
          {
            "name": "02_home",
            "value": 59,
            "unit": "fps"
          },
          {
            "name": "03_search",
            "value": 58.8,
            "unit": "fps"
          },
          {
            "name": "04_recipe_view",
            "value": 58.6,
            "unit": "fps"
          },
          {
            "name": "05_shopping",
            "value": 58.4,
            "unit": "fps"
          },
          {
            "name": "06_parameters",
            "value": 50.5,
            "unit": "fps"
          }
        ]
      }
    ]
  }
}