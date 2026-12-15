## [3.3.2](https://github.com/AntoC-dev/Recipedia/compare/v3.3.1...v3.3.2) (2026-12-15)

### Bug Fixes

* **recipe:** skip tag chip layout animations in E2E builds ([a3867e8](https://github.com/AntoC-dev/Recipedia/commit/a3867e8c67f3ab2f10274262cba4821c23caee33))

## [3.3.1](https://github.com/AntoC-dev/Recipedia/compare/v3.3.0...v3.3.1) (2026-12-13)

### Bug Fixes

* **recipe-form:** keep merged ingredient row from resurrecting on blur ([1e06225](https://github.com/AntoC-dev/Recipedia/commit/1e062250b9527822e4c0982e61bf2d98a53988f2))
* **recipe-form:** report nutrition error on the nutrition root ([3a3ce56](https://github.com/AntoC-dev/Recipedia/commit/3a3ce5600ffce988d48a23323fe23d7287fc4066))

## [3.3.0](https://github.com/AntoC-dev/Recipedia/compare/v3.2.3...v3.3.0) (2026-12-12)

### Features

* **recipe-form:** MD3 section headers without trailing colons ([7a15550](https://github.com/AntoC-dev/Recipedia/commit/7a15550ec161ecba6279b078dfe7446c063801b9)), closes [#709](https://github.com/AntoC-dev/Recipedia/issues/709)
* **recipe-form:** MD3 section headers without trailing colons ([#806](https://github.com/AntoC-dev/Recipedia/issues/806)) ([5dcb1a5](https://github.com/AntoC-dev/Recipedia/commit/5dcb1a564dd1487f66d0dc8b2cb2e4ac3bcb5279)), closes [#709](https://github.com/AntoC-dev/Recipedia/issues/709) [#712](https://github.com/AntoC-dev/Recipedia/issues/712) [#709](https://github.com/AntoC-dev/Recipedia/issues/709) [#710](https://github.com/AntoC-dev/Recipedia/issues/710) [#711](https://github.com/AntoC-dev/Recipedia/issues/711) [#710](https://github.com/AntoC-dev/Recipedia/issues/710)

## [3.2.3](https://github.com/AntoC-dev/Recipedia/compare/v3.2.2...v3.2.3) (2026-12-11)

### Performance Improvements

* **jest:** limit crawl roots and cap local workers ([95386aa](https://github.com/AntoC-dev/Recipedia/commit/95386aa2b5d492964f3e519994ddc89f9232478c))
* **lint:** drop eslint-plugin-prettier and cache ESLint runs ([5023ea1](https://github.com/AntoC-dev/Recipedia/commit/5023ea150956bc646ce5f53721f5176379f4ba64))
* **tooling:** speed up local tests and lint ([#807](https://github.com/AntoC-dev/Recipedia/issues/807)) ([bef2aad](https://github.com/AntoC-dev/Recipedia/commit/bef2aad409f76b7457a4b1a1c60273a7618139a8))

## [3.2.2](https://github.com/AntoC-dev/Recipedia/compare/v3.2.1...v3.2.2) (2026-12-08)

### Bug Fixes

* **bulk-import:** keep new tags and ingredients as drafts until import ([cd267fa](https://github.com/AntoC-dev/Recipedia/commit/cd267fa42935191c5c996d20fcd7f95096cec1c4)), closes [#581](https://github.com/AntoC-dev/Recipedia/issues/581) [#581](https://github.com/AntoC-dev/Recipedia/issues/581)
* **bulk-import:** keep new tags and ingredients as drafts until import ([#805](https://github.com/AntoC-dev/Recipedia/issues/805)) ([20f401f](https://github.com/AntoC-dev/Recipedia/commit/20f401fc3c0f9a12abe5b7acd3f2bb2177491e3f)), closes [#802](https://github.com/AntoC-dev/Recipedia/issues/802) [#804](https://github.com/AntoC-dev/Recipedia/issues/804)

## [3.2.1](https://github.com/AntoC-dev/Recipedia/compare/v3.2.0...v3.2.1) (2026-12-08)

### Bug Fixes

* **e2e:** give mediastore more time before reopening gallery ([7a12c55](https://github.com/AntoC-dev/Recipedia/commit/7a12c555c7ba671f91426c9df2eaa4b3bde94b56))
* **e2e:** open files app directly on images root for cleanup ([66468bd](https://github.com/AntoC-dev/Recipedia/commit/66468bdb1e0f75096c0cde3cce5b0d61c8e44965))
* **e2e:** scroll to dismissed recipes item before asserting it ([b1f8e46](https://github.com/AntoC-dev/Recipedia/commit/b1f8e4650c8cf55ff37376bf2160a694168ee066))
* **e2e:** share chrome page from the address bar ([39a3ee9](https://github.com/AntoC-dev/Recipedia/commit/39a3ee9b2cf931e05290ec4c84ccfb631752fd2b))

## [3.2.0](https://github.com/AntoC-dev/Recipedia/compare/v3.1.0...v3.2.0) (2026-12-06)

### Features

* **ingredients:** pre-select similar ingredient type when adding ([1f28517](https://github.com/AntoC-dev/Recipedia/commit/1f28517cf0d774dcdcf0c1b0397aece5b048d682)), closes [#488](https://github.com/AntoC-dev/Recipedia/issues/488)
* **ingredients:** pre-select similar ingredient type when adding ([#797](https://github.com/AntoC-dev/Recipedia/issues/797)) ([5dc5ac0](https://github.com/AntoC-dev/Recipedia/commit/5dc5ac0f9bbf72a21c2212127c8a6072d784ca6d)), closes [#488](https://github.com/AntoC-dev/Recipedia/issues/488)

## [3.1.0](https://github.com/AntoC-dev/Recipedia/compare/v3.0.0...v3.1.0) (2026-12-06)

### Features

* **recipe:** reorder tags by long-press drag in recipe edit ([26a3171](https://github.com/AntoC-dev/Recipedia/commit/26a317115e3e86672b1d5c715db60344a12743f6)), closes [#682](https://github.com/AntoC-dev/Recipedia/issues/682)
* **recipe:** reorder tags by long-press drag in recipe edit ([#793](https://github.com/AntoC-dev/Recipedia/issues/793)) ([b42b54c](https://github.com/AntoC-dev/Recipedia/commit/b42b54c2677b0cb775a36e917d9926b575056521)), closes [#682](https://github.com/AntoC-dev/Recipedia/issues/682)

## [3.0.0](https://github.com/AntoC-dev/Recipedia/compare/v2.64.1...v3.0.0) (2026-12-05)

### ⚠ BREAKING CHANGES

* **ios:** the iOS app requires iOS 26 or later; devices on
earlier iOS versions can no longer install or update it.

### Features

* **ocr:** recognize text with Apple Vision on iOS ([6697f63](https://github.com/AntoC-dev/Recipedia/commit/6697f638093792e84ab8e5b31f184a328a6d5e6f)), closes [#593](https://github.com/AntoC-dev/Recipedia/issues/593)
* **ocr:** recognize text with Apple Vision on iOS ([#766](https://github.com/AntoC-dev/Recipedia/issues/766)) ([72304cf](https://github.com/AntoC-dev/Recipedia/commit/72304cf8105cd97a0bf336d9da55953e4cdca167)), closes [#593](https://github.com/AntoC-dev/Recipedia/issues/593)

### Build System

* **ios:** require iOS 26 and drop ML Kit from iOS builds ([78b722c](https://github.com/AntoC-dev/Recipedia/commit/78b722cd088dd50a7a20d440461b55fed82350b3)), closes [#593](https://github.com/AntoC-dev/Recipedia/issues/593)

## [2.64.1](https://github.com/AntoC-dev/Recipedia/compare/v2.64.0...v2.64.1) (2026-12-04)

### Bug Fixes

* **shopping:** sort purchased and category items alphabetically ([62fd9b0](https://github.com/AntoC-dev/Recipedia/commit/62fd9b09630060d2903cb8a9596fb792e0dc4bbc)), closes [#733](https://github.com/AntoC-dev/Recipedia/issues/733)
* **shopping:** sort purchased and category items alphabetically ([#773](https://github.com/AntoC-dev/Recipedia/issues/773)) ([395b7d6](https://github.com/AntoC-dev/Recipedia/commit/395b7d6dc51c99b563990889c8a14408b65d713a)), closes [#733](https://github.com/AntoC-dev/Recipedia/issues/733)

## [2.64.0](https://github.com/AntoC-dev/Recipedia/compare/v2.63.0...v2.64.0) (2026-12-04)

### Features

* **images:** cross-dissolve uncached images, skip fade on cache hit ([0817167](https://github.com/AntoC-dev/Recipedia/commit/08171676d325945c0e12c4520ade8c6a24640b6f)), closes [#647](https://github.com/AntoC-dev/Recipedia/issues/647)
* **images:** skip re-fade of cached images; unblock expo-doctor ([#767](https://github.com/AntoC-dev/Recipedia/issues/767)) ([21c45bb](https://github.com/AntoC-dev/Recipedia/commit/21c45bb6dd04b55649724e2c79cc5edf8753c5b3)), closes [#647](https://github.com/AntoC-dev/Recipedia/issues/647) [#647](https://github.com/AntoC-dev/Recipedia/issues/647)

## [2.63.0](https://github.com/AntoC-dev/Recipedia/compare/v2.62.1...v2.63.0) (2026-12-04)

### Features

* **recipe:** crop the current image in edit mode ([c1ac0b6](https://github.com/AntoC-dev/Recipedia/commit/c1ac0b621e192727585db2c1921b260e9b1b6010)), closes [#683](https://github.com/AntoC-dev/Recipedia/issues/683)
* **recipe:** crop the current image in edit mode ([#769](https://github.com/AntoC-dev/Recipedia/issues/769)) ([f56b326](https://github.com/AntoC-dev/Recipedia/commit/f56b32628c5a3d9a2b19daf06dc990f19fed522b)), closes [#683](https://github.com/AntoC-dev/Recipedia/issues/683)

## [2.62.1](https://github.com/AntoC-dev/Recipedia/compare/v2.62.0...v2.62.1) (2026-12-03)

### Bug Fixes

* **scraper:** return auth hosts on Android instead of an ImportError ([4e290a4](https://github.com/AntoC-dev/Recipedia/commit/4e290a454ee9784ff54e786e4bde87e7f2c16381))

## [2.62.0](https://github.com/AntoC-dev/Recipedia/compare/v2.61.0...v2.62.0) (2026-12-02)

### Features

* **recipe:** reorder ingredients from a row actions menu ([#755](https://github.com/AntoC-dev/Recipedia/issues/755)) ([f98e34b](https://github.com/AntoC-dev/Recipedia/commit/f98e34bd11fcb5cb30053541c5dbfdba6b93d1e6))
* **recipe:** reorder ingredients from the row actions menu ([6849403](https://github.com/AntoC-dev/Recipedia/commit/6849403ac6720537678d2b9bcbab015eee6f58bf))
* **ui:** add RowActionsMenu overflow menu molecule ([1bc1035](https://github.com/AntoC-dev/Recipedia/commit/1bc1035218614b3bbd989ed062cd5d256905e02e))

## [2.61.0](https://github.com/AntoC-dev/Recipedia/compare/v2.60.1...v2.61.0) (2026-11-28)

### Features

* **recipe:** undo an OCR scan that replaced a filled field ([8b50cdc](https://github.com/AntoC-dev/Recipedia/commit/8b50cdc6a0736e7f16c8db0d071752218da74a49)), closes [#689](https://github.com/AntoC-dev/Recipedia/issues/689)
* **recipe:** undo an OCR scan that replaced a filled field ([#748](https://github.com/AntoC-dev/Recipedia/issues/748)) ([48a53ad](https://github.com/AntoC-dev/Recipedia/commit/48a53ad564c2601012f8ecc219e06c6cf494167b))

## [2.60.1](https://github.com/AntoC-dev/Recipedia/compare/v2.60.0...v2.60.1) (2026-11-24)

### Bug Fixes

* **import:** mount URL import only while its dialog is open ([9f133a1](https://github.com/AntoC-dev/Recipedia/commit/9f133a17d3a3da39bd0a4c1176dad8949f0bb932)), closes [#719](https://github.com/AntoC-dev/Recipedia/issues/719)
* **import:** mount URL import only while its dialog is open ([#751](https://github.com/AntoC-dev/Recipedia/issues/751)) ([5bc5023](https://github.com/AntoC-dev/Recipedia/commit/5bc5023c8589a4dd0cd66d742ea3f09ccacf555d))

## [2.60.0](https://github.com/AntoC-dev/Recipedia/compare/v2.59.1...v2.60.0) (2026-11-19)

### Features

* **recipe:** reorder preparation steps with up/down buttons ([ed01d12](https://github.com/AntoC-dev/Recipedia/commit/ed01d1273bd40d17e05e1760a160c597964f2dec)), closes [#680](https://github.com/AntoC-dev/Recipedia/issues/680)
* **recipe:** reorder preparation steps with up/down buttons ([#745](https://github.com/AntoC-dev/Recipedia/issues/745)) ([aa96754](https://github.com/AntoC-dev/Recipedia/commit/aa96754171d205429bde7e4ac662dbfd53eaeb8b)), closes [#680](https://github.com/AntoC-dev/Recipedia/issues/680)

## [2.59.1](https://github.com/AntoC-dev/Recipedia/compare/v2.59.0...v2.59.1) (2026-11-16)

### Bug Fixes

* **recipe:** pin focused autocomplete field below the app bar ([5d1878a](https://github.com/AntoC-dev/Recipedia/commit/5d1878a2da319dd9c25d4e80e7ac336e9edea824)), closes [#1689](https://github.com/AntoC-dev/Recipedia/issues/1689) [#625](https://github.com/AntoC-dev/Recipedia/issues/625)
* **recipe:** pin focused autocomplete field below the app bar ([#720](https://github.com/AntoC-dev/Recipedia/issues/720)) ([dda65f3](https://github.com/AntoC-dev/Recipedia/commit/dda65f30667bd7010e49035e01a281b7fd5d38da)), closes [#625](https://github.com/AntoC-dev/Recipedia/issues/625)

## [2.59.0](https://github.com/AntoC-dev/Recipedia/compare/v2.58.1...v2.59.0) (2026-11-16)

### Features

* **recipe-form:** add isPreparationStepBlank helper ([96618bb](https://github.com/AntoC-dev/Recipedia/commit/96618bb017f2d8af6ae0555cb46eed98997697e7)), closes [#690](https://github.com/AntoC-dev/Recipedia/issues/690)
* **recipe-form:** add removeStep to the preparation step array ([aa3267b](https://github.com/AntoC-dev/Recipedia/commit/aa3267b0e9cff1d8de2e27fef585e2b68eb3a67e)), closes [#690](https://github.com/AntoC-dev/Recipedia/issues/690)
* **recipe:** delete preparation steps in the recipe form ([84280cd](https://github.com/AntoC-dev/Recipedia/commit/84280cde99cfd6722eba86d311a75e9e5f8b04db)), closes [#690](https://github.com/AntoC-dev/Recipedia/issues/690)
* **recipe:** delete preparation steps in the recipe form ([#715](https://github.com/AntoC-dev/Recipedia/issues/715)) ([7f1013d](https://github.com/AntoC-dev/Recipedia/commit/7f1013d7651daa2f978325b9355c45afcaa2ec51))
* **recipe:** show editable preparation steps as filled cards ([4eca473](https://github.com/AntoC-dev/Recipedia/commit/4eca473d07f8a2af05954cea65d2b7ef1fe9ce41)), closes [#690](https://github.com/AntoC-dev/Recipedia/issues/690)

## [2.58.1](https://github.com/AntoC-dev/Recipedia/compare/v2.58.0...v2.58.1) (2026-11-15)

### Bug Fixes

* **android:** keep ML Kit component registrar constructors under R8 ([b62974f](https://github.com/AntoC-dev/Recipedia/commit/b62974f46b39692582052654c468333ab2d6696f)), closes [googlesamples/mlkit#1001](https://github.com/googlesamples/mlkit/issues/1001)
* **scraper:** pass WebView props type explicitly on iOS ([27c5815](https://github.com/AntoC-dev/Recipedia/commit/27c5815f8e0db6061219cf998b346e555fe53402)), closes [react-native-webview#3977](https://github.com/AntoC-dev/react-native-webview/issues/3977) [#645](https://github.com/AntoC-dev/Recipedia/issues/645)
* **share:** move shared photo to app cache before clearing the share ([c2f80b4](https://github.com/AntoC-dev/Recipedia/commit/c2f80b4a1ef9b075acb8ced34d84d0f8a905c657))

## [2.58.0](https://github.com/AntoC-dev/Recipedia/compare/v2.57.2...v2.58.0) (2026-11-10)

### Features

* **import:** receive recipe links and photos shared from other apps ([b0a4d73](https://github.com/AntoC-dev/Recipedia/commit/b0a4d73ba74ad2fc3991ec5e943ecb1cc3b8d01d)), closes [#339](https://github.com/AntoC-dev/Recipedia/issues/339)
* **import:** receive recipe links and photos shared from other apps ([#708](https://github.com/AntoC-dev/Recipedia/issues/708)) ([eeb19bf](https://github.com/AntoC-dev/Recipedia/commit/eeb19bfb35fdd5993824be0f28e46195c3f47df5)), closes [#339](https://github.com/AntoC-dev/Recipedia/issues/339)

### Bug Fixes

* **import:** restart URL import per share and close it on photo share ([ce4d462](https://github.com/AntoC-dev/Recipedia/commit/ce4d46215154d57607cb271f21cf883d64e1a519))

## [2.57.2](https://github.com/AntoC-dev/Recipedia/compare/v2.57.1...v2.57.2) (2026-11-09)

### Bug Fixes

* **ocr:** stop creating fake preparation steps from quantities ([882828f](https://github.com/AntoC-dev/Recipedia/commit/882828f159f27f7551ce39ea9d140b6cb8ccc64c)), closes [#700](https://github.com/AntoC-dev/Recipedia/issues/700)
* **ocr:** stop creating fake preparation steps from quantities ([#703](https://github.com/AntoC-dev/Recipedia/issues/703)) ([80c59fd](https://github.com/AntoC-dev/Recipedia/commit/80c59fd55614e2ef1998d5f89fd51deac5f7eff3))

## [2.57.1](https://github.com/AntoC-dev/Recipedia/compare/v2.57.0...v2.57.1) (2026-11-08)

### Bug Fixes

* **scraper:** stop loading Pyodide under the Welcome screen ([1dcc559](https://github.com/AntoC-dev/Recipedia/commit/1dcc559fc315306c5f991f9ed93f526f52b761f4)), closes [#701](https://github.com/AntoC-dev/Recipedia/issues/701)
* **scraper:** stop loading Pyodide under the Welcome screen ([#702](https://github.com/AntoC-dev/Recipedia/issues/702)) ([fccfb32](https://github.com/AntoC-dev/Recipedia/commit/fccfb32a783a91117dc33bbee3ac145c6288a6c6))

## [2.57.0](https://github.com/AntoC-dev/Recipedia/compare/v2.56.1...v2.57.0) (2026-11-07)

### Features

* **recipe:** add manual entry to empty OCR title, description and nutrition ([c996ecc](https://github.com/AntoC-dev/Recipedia/commit/c996ecc2e4928e67725e7ff4f4b9b41f24c4e5b6)), closes [#679](https://github.com/AntoC-dev/Recipedia/issues/679)
* **recipe:** hide image placeholder behind the scan button ([3902c76](https://github.com/AntoC-dev/Recipedia/commit/3902c7638a34822db0b33e7b9854083e9622f954)), closes [#679](https://github.com/AntoC-dev/Recipedia/issues/679)
* **recipe:** keep OCR scan buttons on filled fields ([114f54a](https://github.com/AntoC-dev/Recipedia/commit/114f54a39e97bce67c5fa72b6e16d11035e1cdab)), closes [#679](https://github.com/AntoC-dev/Recipedia/issues/679)
* **recipe:** move OCR scan into filled title and description inputs ([3240e8e](https://github.com/AntoC-dev/Recipedia/commit/3240e8ec4448a75a32c79e5c48e88e0b4b693351)), closes [#679](https://github.com/AntoC-dev/Recipedia/issues/679)
* **recipe:** put persons and time labels on their own line with inline scan ([10c94d2](https://github.com/AntoC-dev/Recipedia/commit/10c94d279e66743136738e07b168c66b6e41ccad)), closes [#679](https://github.com/AntoC-dev/Recipedia/issues/679) [#679](https://github.com/AntoC-dev/Recipedia/issues/679)
* **recipe:** redesign OCR form to keep scanning available ([#687](https://github.com/AntoC-dev/Recipedia/issues/687)) ([e5584b3](https://github.com/AntoC-dev/Recipedia/commit/e5584b358f056a2ecda3af7d776cd7621896d58c)), closes [#689](https://github.com/AntoC-dev/Recipedia/issues/689) [#658](https://github.com/AntoC-dev/Recipedia/issues/658) [#698](https://github.com/AntoC-dev/Recipedia/issues/698) [#679](https://github.com/AntoC-dev/Recipedia/issues/679)
* **recipe:** switch OCR list add buttons from manual entry to new item ([053371e](https://github.com/AntoC-dev/Recipedia/commit/053371e7b57292d28cdeea239f1760206f02ea8f)), closes [#679](https://github.com/AntoC-dev/Recipedia/issues/679)

### Bug Fixes

* **ocr:** isolate persons/time scans and merge scanned nutrition ([68271e2](https://github.com/AntoC-dev/Recipedia/commit/68271e2cca9c1c1b9c1915f15b7bb5c26c952f0b)), closes [#679](https://github.com/AntoC-dev/Recipedia/issues/679)
* **ocr:** report no data when a persons or time scan reads no number ([51327da](https://github.com/AntoC-dev/Recipedia/commit/51327da303e4d94438411946d0fc4adfc32e682e))
* **recipe:** dismiss keyboard before opening the scan modal ([aa228e6](https://github.com/AntoC-dev/Recipedia/commit/aa228e6a6d8e0a7d8d678a9f4f90df89af6e0e87)), closes [#679](https://github.com/AntoC-dev/Recipedia/issues/679)

## [2.56.1](https://github.com/AntoC-dev/Recipedia/compare/v2.56.0...v2.56.1) (2026-11-05)

### Bug Fixes

* **recipe-scraper:** pin w3lib<2.6 to unbreak iOS bundle validation ([f9959e8](https://github.com/AntoC-dev/Recipedia/commit/f9959e89d3a0f42ad1de22c5b07923269c4c1b1f))

### Performance Improvements

* **test:** load reassure setup only for Reassure runs ([8430e99](https://github.com/AntoC-dev/Recipedia/commit/8430e99381bedd7f90f37296258c799059600106))
* **test:** speed up local unit tests and quality CI; pin w3lib for iOS ([#699](https://github.com/AntoC-dev/Recipedia/issues/699)) ([15b0560](https://github.com/AntoC-dev/Recipedia/commit/15b0560ac475a91be19b3380b17edf80914e082c)), closes [#597](https://github.com/AntoC-dev/Recipedia/issues/597)
* **test:** use cpus-1 jest workers locally ([861bcdd](https://github.com/AntoC-dev/Recipedia/commit/861bcddaafc2652c38a9e3a0ef6513d29d757b17))

## [2.56.0](https://github.com/AntoC-dev/Recipedia/compare/v2.55.1...v2.56.0) (2026-11-05)

### Features

* **a11y:** combobox semantics and suggestion announcement for autocomplete ([#697](https://github.com/AntoC-dev/Recipedia/issues/697)) ([50d6845](https://github.com/AntoC-dev/Recipedia/commit/50d6845c2a9a9ceecb5ae1bc3f37e47436237a94)), closes [#621](https://github.com/AntoC-dev/Recipedia/issues/621)
* **CustomTextInput:** forward accessibility role and state ([41f9d83](https://github.com/AntoC-dev/Recipedia/commit/41f9d8354478b2601d24412f685661d7845a3bdd)), closes [#621](https://github.com/AntoC-dev/Recipedia/issues/621)
* **TextInputWithDropDown:** expose combobox and announce suggestions ([045e06d](https://github.com/AntoC-dev/Recipedia/commit/045e06d13a2067284a223114a28c086472ceb7a0)), closes [#621](https://github.com/AntoC-dev/Recipedia/issues/621)

## [2.55.1](https://github.com/AntoC-dev/Recipedia/compare/v2.55.0...v2.55.1) (2026-11-04)

### Bug Fixes

* **perf:** ignore render-count growth when counts vary between runs ([832d409](https://github.com/AntoC-dev/Recipedia/commit/832d409898b2ed60b113181cb883932d78a6a7fa)), closes [#691](https://github.com/AntoC-dev/Recipedia/issues/691)
* **perf:** make Reassure render counts deterministic under RNTL 14 ([#696](https://github.com/AntoC-dev/Recipedia/issues/696)) ([4173a0a](https://github.com/AntoC-dev/Recipedia/commit/4173a0a291a6d47f730fc7da400cae187eb217da)), closes [#691](https://github.com/AntoC-dev/Recipedia/issues/691)

## [2.55.0](https://github.com/AntoC-dev/Recipedia/compare/v2.54.5...v2.55.0) (2026-10-26)

### Features

* **recipe:** label every round button in the recipe form ([560942f](https://github.com/AntoC-dev/Recipedia/commit/560942f40c4bb7760e166676eaaff6437727a225)), closes [#570](https://github.com/AntoC-dev/Recipedia/issues/570)
* **recipe:** label every round button in the recipe form ([#677](https://github.com/AntoC-dev/Recipedia/issues/677)) ([ade60f4](https://github.com/AntoC-dev/Recipedia/commit/ade60f4d042bc48377f60b3c71226b9ffce440aa))

## [2.54.5](https://github.com/AntoC-dev/Recipedia/compare/v2.54.4...v2.54.5) (2026-10-25)

### Bug Fixes

* **scripts:** drop missing test:e2e:ios step from workflow:build-test:ios ([7f9c5b3](https://github.com/AntoC-dev/Recipedia/commit/7f9c5b30b3ca94c36b9e5f5291689ffbbd9c64ac))

## [2.54.4](https://github.com/AntoC-dev/Recipedia/compare/v2.54.3...v2.54.4) (2026-10-22)

### Bug Fixes

* **images:** keep full resolution and rotation when cropping ([42f9ebf](https://github.com/AntoC-dev/Recipedia/commit/42f9ebff22aa5f63d933e2f92bdd17380da8a360)), closes [#626](https://github.com/AntoC-dev/Recipedia/issues/626)
* **images:** keep full resolution and rotation when cropping ([#629](https://github.com/AntoC-dev/Recipedia/issues/629)) ([4da1fe4](https://github.com/AntoC-dev/Recipedia/commit/4da1fe4ac326983e48c225acc553efd25543a7d6)), closes [#626](https://github.com/AntoC-dev/Recipedia/issues/626) [#658](https://github.com/AntoC-dev/Recipedia/issues/658)
* **ocr:** log rejected OCR field fills ([84cd9dd](https://github.com/AntoC-dev/Recipedia/commit/84cd9dd68b8af74bee21d547ee33174f286c5365))
* **ocr:** retry sideways and undersized ML Kit reads ([2ed6a72](https://github.com/AntoC-dev/Recipedia/commit/2ed6a72acae5d1fa5cbdc1aa8f7508a8d9e82b82)), closes [#626](https://github.com/AntoC-dev/Recipedia/issues/626)

## [2.54.3](https://github.com/AntoC-dev/Recipedia/compare/v2.54.2...v2.54.3) (2026-10-20)

### Bug Fixes

* **ocr:** resolve ingredient placeholder in place on validation ([d35876d](https://github.com/AntoC-dev/Recipedia/commit/d35876db0302ce2fcf9d3bf43987079a3998be1d)), closes [#596](https://github.com/AntoC-dev/Recipedia/issues/596)
* **ocr:** resolve ingredient placeholder in place on validation ([#650](https://github.com/AntoC-dev/Recipedia/issues/650)) ([6ccc13a](https://github.com/AntoC-dev/Recipedia/commit/6ccc13abbe92fb06819f1e153b3e46c6aeed608e))
* **scraper:** match validated ingredient rows by raw name ([c23b34a](https://github.com/AntoC-dev/Recipedia/commit/c23b34a770fb22ecaafbd60793200b01170a6db5)), closes [#596](https://github.com/AntoC-dev/Recipedia/issues/596)

## [2.54.2](https://github.com/AntoC-dev/Recipedia/compare/v2.54.1...v2.54.2) (2026-10-19)

### Bug Fixes

* **recipe-scraper:** rebuild test venv and iOS bundle on requirement changes ([e983cf4](https://github.com/AntoC-dev/Recipedia/commit/e983cf415f8aa19bb10177dc3e7baa0e617d19b3)), closes [#559](https://github.com/AntoC-dev/Recipedia/issues/559)

## [2.54.1](https://github.com/AntoC-dev/Recipedia/compare/v2.54.0...v2.54.1) (2026-10-19)

### Bug Fixes

* **ios:** harden Pyodide bundle setup and validation ([1f80c88](https://github.com/AntoC-dev/Recipedia/commit/1f80c88592e7a2cbd4281edb36fbe31a683e9d4f)), closes [#560](https://github.com/AntoC-dev/Recipedia/issues/560)

## [2.54.0](https://github.com/AntoC-dev/Recipedia/compare/v2.53.8...v2.54.0) (2026-10-18)

### Features

* **logger:** mirror non-production logs to the system log for E2E triage ([331e486](https://github.com/AntoC-dev/Recipedia/commit/331e48654397bf8dae38c26325417d5ed6899da5))

### Bug Fixes

* **deps:** override packages flagged critical by npm audit ([9bb425d](https://github.com/AntoC-dev/Recipedia/commit/9bb425d71c8a2da8404be42724d02145e8a385a9))
* **e2e:** speed up the iOS Photos cleanup in OCR flows ([3b24d92](https://github.com/AntoC-dev/Recipedia/commit/3b24d920ab3f5b6834da02e2ac7d03fe7c909285))

## [2.53.8](https://github.com/AntoC-dev/Recipedia/compare/v2.53.7...v2.53.8) (2026-10-17)

### Bug Fixes

* **android:** disable GWP-ASan to avoid a Hermes startup crash ([d689f9d](https://github.com/AntoC-dev/Recipedia/commit/d689f9dc92345eb4d621a8207ed1f35656876182)), closes [facebook/hermes#2225](https://github.com/facebook/hermes/issues/2225) [facebook/hermes#2229](https://github.com/facebook/hermes/issues/2229) [#600](https://github.com/AntoC-dev/Recipedia/issues/600) [#600](https://github.com/AntoC-dev/Recipedia/issues/600)
* **ci:** cache the Android emulator system image ([6f6f6da](https://github.com/AntoC-dev/Recipedia/commit/6f6f6da9da896e784b46b34d69f29e4d0b0cddc4)), closes [#600](https://github.com/AntoC-dev/Recipedia/issues/600)
* **ci:** rerun failed iOS flows after the Maestro driver dies ([5efe9e3](https://github.com/AntoC-dev/Recipedia/commit/5efe9e3e7630072cc5c99d6be303eed89fc75577)), closes [mobile-dev-inc/maestro#3538](https://github.com/mobile-dev-inc/maestro/issues/3538) [#600](https://github.com/AntoC-dev/Recipedia/issues/600)
* **e2e:** clear app state and launch in separate steps ([075808b](https://github.com/AntoC-dev/Recipedia/commit/075808bdb4147205df159702121c31150b3d7837)), closes [#600](https://github.com/AntoC-dev/Recipedia/issues/600) [#600](https://github.com/AntoC-dev/Recipedia/issues/600)
* **e2e:** order OCR gallery photos by capture date instead of cleaning mid-flow ([fa02b0b](https://github.com/AntoC-dev/Recipedia/commit/fa02b0b0bad566b173cc750717c1457a7d40f187))
* **e2e:** root-cause fixes for flaky E2E flows ([#600](https://github.com/AntoC-dev/Recipedia/issues/600)) ([#611](https://github.com/AntoC-dev/Recipedia/issues/611)) ([8c3a60e](https://github.com/AntoC-dev/Recipedia/commit/8c3a60eab0f0a8053c848a59f17b1a8c04739871)), closes [facebook/hermes#2225](https://github.com/facebook/hermes/issues/2225) [facebook/hermes#2229](https://github.com/facebook/hermes/issues/2229) [#626](https://github.com/AntoC-dev/Recipedia/issues/626) [#628](https://github.com/AntoC-dev/Recipedia/issues/628) [#633](https://github.com/AntoC-dev/Recipedia/issues/633) [#627](https://github.com/AntoC-dev/Recipedia/issues/627) [#632](https://github.com/AntoC-dev/Recipedia/issues/632) [#540](https://github.com/AntoC-dev/Recipedia/issues/540) [#622](https://github.com/AntoC-dev/Recipedia/issues/622) [#608](https://github.com/AntoC-dev/Recipedia/issues/608) [#609](https://github.com/AntoC-dev/Recipedia/issues/609) [#540](https://github.com/AntoC-dev/Recipedia/issues/540) [#601](https://github.com/AntoC-dev/Recipedia/issues/601) [#540](https://github.com/AntoC-dev/Recipedia/issues/540)
* **e2e:** scroll to end-of-list targets without centering ([15e753a](https://github.com/AntoC-dev/Recipedia/commit/15e753af9f2b32e5743b352fc46384f99640bf5c))
* **e2e:** wait for OCR to fill ingredient quantities and preparation ([2d3df11](https://github.com/AntoC-dev/Recipedia/commit/2d3df11d213903d6d58b9d07442c2b5e1a6aa330))
* **e2e:** wait for the iOS Photos prompt or picker before picking ([91cfb5c](https://github.com/AntoC-dev/Recipedia/commit/91cfb5c33f56323e85c402b4c4a822a83d0d20e7)), closes [#600](https://github.com/AntoC-dev/Recipedia/issues/600) [#600](https://github.com/AntoC-dev/Recipedia/issues/600)
* **e2e:** wait longer for slow image processing on the iOS simulator ([8d5f493](https://github.com/AntoC-dev/Recipedia/commit/8d5f49302f04bbcfaa7bbc2aa490766bb7bc2b9a)), closes [#600](https://github.com/AntoC-dev/Recipedia/issues/600)
* **e2e:** wait longer for the iOS cropper Choose button ([7d4ec54](https://github.com/AntoC-dev/Recipedia/commit/7d4ec5424034a329b526e94dd8d5ebd1415ebb8c))

## [2.53.7](https://github.com/AntoC-dev/Recipedia/compare/v2.53.6...v2.53.7) (2026-10-16)

### Bug Fixes

* **bulk-import:** stop retrying failed image lookups in a loop ([0418e4b](https://github.com/AntoC-dev/Recipedia/commit/0418e4b3c7f5fb98fe1ed2e2e6b166a1bebee1a8)), closes [#627](https://github.com/AntoC-dev/Recipedia/issues/627)
* **bulk-import:** stop retrying failed image lookups in a loop ([#632](https://github.com/AntoC-dev/Recipedia/issues/632)) ([4a36351](https://github.com/AntoC-dev/Recipedia/commit/4a363512174a0ad38532ebd26ea7bd2233396427))

## [2.53.6](https://github.com/AntoC-dev/Recipedia/compare/v2.53.5...v2.53.6) (2026-10-15)

### Bug Fixes

* **dropdown:** keep the list above the keyboard and mount only visible rows ([10d8cd5](https://github.com/AntoC-dev/Recipedia/commit/10d8cd5f9408ea3964360c7ae7abf132853c01b7)), closes [#540](https://github.com/AntoC-dev/Recipedia/issues/540) [#620](https://github.com/AntoC-dev/Recipedia/issues/620)
* **recipe-form:** update an ingredient row in place instead of replacing it ([017f0b7](https://github.com/AntoC-dev/Recipedia/commit/017f0b737638a3f32b09a8d645182cbc90533e63)), closes [#540](https://github.com/AntoC-dev/Recipedia/issues/540)

## [2.53.5](https://github.com/AntoC-dev/Recipedia/compare/v2.53.4...v2.53.5) (2026-10-12)

### Performance Improvements

* **android:** enable Gradle build cache via config plugin ([d46ddbd](https://github.com/AntoC-dev/Recipedia/commit/d46ddbdcf58b66ec9f75648c87bef90b0acaf04a)), closes [#604](https://github.com/AntoC-dev/Recipedia/issues/604)
* **ci:** build CI emulator APKs for x86_64 only ([b933403](https://github.com/AntoC-dev/Recipedia/commit/b933403249519b70ee89c574fd1d15d35bf742df)), closes [#604](https://github.com/AntoC-dev/Recipedia/issues/604)
* **ci:** make native build caches work with eas build --local ([dbc47ad](https://github.com/AntoC-dev/Recipedia/commit/dbc47ad8012c6fac96085ad8cf3b8ffb83c6af65)), closes [#604](https://github.com/AntoC-dev/Recipedia/issues/604)
* **ci:** make native build caches work with eas build --local ([#617](https://github.com/AntoC-dev/Recipedia/issues/617)) ([fa73954](https://github.com/AntoC-dev/Recipedia/commit/fa73954c2dd7e3d17e34711793f90c8e915c4059)), closes [#604](https://github.com/AntoC-dev/Recipedia/issues/604) [#597](https://github.com/AntoC-dev/Recipedia/issues/597)

## [2.53.4](https://github.com/AntoC-dev/Recipedia/compare/v2.53.3...v2.53.4) (2026-10-12)

### Bug Fixes

* **recipe-form:** keep the focused input above the keyboard ([227d2d6](https://github.com/AntoC-dev/Recipedia/commit/227d2d66ee9ecf740567220d5044bbb6f9c30fe1)), closes [#590](https://github.com/AntoC-dev/Recipedia/issues/590)
* **recipe-form:** keep the focused input above the keyboard ([#595](https://github.com/AntoC-dev/Recipedia/issues/595)) ([75fa2c2](https://github.com/AntoC-dev/Recipedia/commit/75fa2c2ffe801ceda643dd594556e34f2a23271b)), closes [#540](https://github.com/AntoC-dev/Recipedia/issues/540) [#590](https://github.com/AntoC-dev/Recipedia/issues/590)

## [2.53.3](https://github.com/AntoC-dev/Recipedia/compare/v2.53.2...v2.53.3) (2026-10-11)

### Bug Fixes

* **ci:** put project-pinned eas-cli on PATH before expo-github-action ([e57fd84](https://github.com/AntoC-dev/Recipedia/commit/e57fd8443840805f3194a96b9ee4bc0ffd507283))

## [2.53.2](https://github.com/AntoC-dev/Recipedia/compare/v2.53.1...v2.53.2) (2026-10-10)

### Performance Improvements

* **build:** enable Android precompiled headers ([da20d44](https://github.com/AntoC-dev/Recipedia/commit/da20d449f454e6160cdc01fd7610e3918b9b57f0))
* **build:** enable Android precompiled headers ([#606](https://github.com/AntoC-dev/Recipedia/issues/606)) ([ebf56ad](https://github.com/AntoC-dev/Recipedia/commit/ebf56ad6cb88fa262fb9c81ffa3d4a250dcc0c8a)), closes [#380](https://github.com/AntoC-dev/Recipedia/issues/380)

## [2.53.1](https://github.com/AntoC-dev/Recipedia/compare/v2.53.0...v2.53.1) (2026-10-10)

### Bug Fixes

* **ci:** let cancelled runs release the concurrency group ([795ac65](https://github.com/AntoC-dev/Recipedia/commit/795ac655a9316b0fd817904d90e79881912125c0)), closes [#598](https://github.com/AntoC-dev/Recipedia/issues/598)

### Performance Improvements

* **ci:** stop redundant pipeline runs and reuse unchanged builds ([39da8ab](https://github.com/AntoC-dev/Recipedia/commit/39da8ab0dd22059c608327914ce8bec9c4fcf4e2)), closes [#598](https://github.com/AntoC-dev/Recipedia/issues/598)
* **ci:** stop redundant pipeline runs and reuse unchanged builds ([#607](https://github.com/AntoC-dev/Recipedia/issues/607)) ([f981eb5](https://github.com/AntoC-dev/Recipedia/commit/f981eb52f4d47732675c84867cef9796d389754f)), closes [#598](https://github.com/AntoC-dev/Recipedia/issues/598)

## [2.53.0](https://github.com/AntoC-dev/Recipedia/compare/v2.52.9...v2.53.0) (2026-10-10)

### Features

* **android:** disable ML Kit telemetry via config plugin ([3b620be](https://github.com/AntoC-dev/Recipedia/commit/3b620be9247a9d04c944915d6d3fd28810c88c15)), closes [#589](https://github.com/AntoC-dev/Recipedia/issues/589)
* disable Google ML Kit usage telemetry ([#594](https://github.com/AntoC-dev/Recipedia/issues/594)) ([9a5eea4](https://github.com/AntoC-dev/Recipedia/commit/9a5eea44f20cbf27611cd9dd404b17d1179b7701)), closes [#589](https://github.com/AntoC-dev/Recipedia/issues/589)
* **ios:** disable ML Kit telemetry in text-recognition patch ([8d275f4](https://github.com/AntoC-dev/Recipedia/commit/8d275f4ea64dc80d7f7f5970909b54096b74f012)), closes [#589](https://github.com/AntoC-dev/Recipedia/issues/589)

## [2.52.9](https://github.com/AntoC-dev/Recipedia/compare/v2.52.8...v2.52.9) (2026-10-09)

### Bug Fixes

* **android:** disable predictive back so BackHandler receives system back ([a0ff6ef](https://github.com/AntoC-dev/Recipedia/commit/a0ff6eff04a533831235aaed490412eb1920eef8)), closes [#586](https://github.com/AntoC-dev/Recipedia/issues/586)
* **bulk-import:** abort parsing when the discovery screen unmounts ([cba576b](https://github.com/AntoC-dev/Recipedia/commit/cba576b28b8f25e9e67ed2112e82979093deb0b8))
* **search:** open suggestions on touch instead of focus ([a65f7c1](https://github.com/AntoC-dev/Recipedia/commit/a65f7c193480d4a41de811154d67a0f0fa9d9991))

## [2.52.8](https://github.com/AntoC-dev/Recipedia/compare/v2.52.7...v2.52.8) (2026-10-07)

### Bug Fixes

* Default similarity onConfirm should be a no-op ([334c8da](https://github.com/AntoC-dev/Recipedia/commit/334c8da09c1bc681bf41674bdecbcd9b4b8fc4f9)), closes [#349](https://github.com/AntoC-dev/Recipedia/issues/349)
* Default similarity onConfirm should be a no-op ([#567](https://github.com/AntoC-dev/Recipedia/issues/567)) ([44a6ffc](https://github.com/AntoC-dev/Recipedia/commit/44a6ffcbac3b2a842e445df41c80b8fd5afaa15e)), closes [#349](https://github.com/AntoC-dev/Recipedia/issues/349)

## [2.52.7](https://github.com/AntoC-dev/Recipedia/compare/v2.52.6...v2.52.7) (2026-08-27)

### Bug Fixes

* **app:** stop iOS scroll momentum in automation builds ([3005325](https://github.com/AntoC-dev/Recipedia/commit/3005325ad67b783fdbb01c05f55550d7b1b3d54b))
* **e2e:** adapt flows to the iOS 26 hierarchy and timings ([74e899a](https://github.com/AntoC-dev/Recipedia/commit/74e899af1efb63ffff38fc5a9d52c149aada7318))
* **e2e:** dismiss the iOS Keychain save-password prompt ([2ff37b7](https://github.com/AntoC-dev/Recipedia/commit/2ff37b7080e0a95de6fd3875f599d01ddfdaba98))
* **e2e:** keep the nutrition button clear of the bottom action bar ([53a66d0](https://github.com/AntoC-dev/Recipedia/commit/53a66d0f14d60aef80f92c7723f1461eb9da05f0))
* **ocr:** read servings and time from the same recipe card line ([94e69c4](https://github.com/AntoC-dev/Recipedia/commit/94e69c4ecee03b2511f9d592a82148f2a86bb230))
* **recipe:** surface save failures instead of swallowing them ([65a2616](https://github.com/AntoC-dev/Recipedia/commit/65a26160578179dadfe119195142745f4d5cb471))
* **scripts:** boot the simulator CI actually uses ([29b91f0](https://github.com/AntoC-dev/Recipedia/commit/29b91f081138bbdaaf3a32bd58544256c32eaad9))

## [2.52.6](https://github.com/AntoC-dev/Recipedia/compare/v2.52.5...v2.52.6) (2026-08-26)

### Bug Fixes

* **ci:** keep E2E credentials out of uploaded Maestro artifacts ([ee158a8](https://github.com/AntoC-dev/Recipedia/commit/ee158a807e2931ef923adf45752d55da2eb3bb06)), closes [#568](https://github.com/AntoC-dev/Recipedia/issues/568)
* **ci:** keep E2E credentials out of uploaded Maestro artifacts ([#571](https://github.com/AntoC-dev/Recipedia/issues/571)) ([e8f49e3](https://github.com/AntoC-dev/Recipedia/commit/e8f49e3b6e0ea915085bb880895cd0f8893c6665))
* **e2e:** label the Quitoque credential inputs ([579079e](https://github.com/AntoC-dev/Recipedia/commit/579079ea66a46062ed97a4473bae885a4747d4d2)), closes [#568](https://github.com/AntoC-dev/Recipedia/issues/568)

## [2.52.5](https://github.com/AntoC-dev/Recipedia/compare/v2.52.4...v2.52.5) (2026-08-23)

### Bug Fixes

* **dialogs:** let Dialog.Actions lay out the Alert buttons ([9ccfd64](https://github.com/AntoC-dev/Recipedia/commit/9ccfd645682ccf6107a39a7f6d7c53c112321cb5))
* **dialogs:** let Dialog.Actions lay out the Alert buttons ([#557](https://github.com/AntoC-dev/Recipedia/issues/557)) ([4cc75e7](https://github.com/AntoC-dev/Recipedia/commit/4cc75e751958030ae4db9174e20c85a8add67a3c))
* **i18n:** shorten the French keep-editing action label ([8dc9e4e](https://github.com/AntoC-dev/Recipedia/commit/8dc9e4eccfc86500ef07bed21570c1afcff3c827))

## [2.52.4](https://github.com/AntoC-dev/Recipedia/compare/v2.52.3...v2.52.4) (2026-08-21)

### Bug Fixes

* **e2e:** stop re-centering an already visible ingredients row ([a7357dc](https://github.com/AntoC-dev/Recipedia/commit/a7357dc22fcb5bede47c095dc6c65ae2559b0777))
* **nutrition:** render decimals in the device's regional format ([37332ec](https://github.com/AntoC-dev/Recipedia/commit/37332ec55b1437c1d2bc2a14303609b8b5b9bd5a))
* **quantity:** parse back every regional decimal separator ([87672c1](https://github.com/AntoC-dev/Recipedia/commit/87672c10ebd9434f57583dc067819e9070288712))

## [2.52.3](https://github.com/AntoC-dev/Recipedia/compare/v2.52.2...v2.52.3) (2026-08-20)

### Bug Fixes

* **e2e:** gate image pick on visible image node, not hidden placeholder ([d1cec2f](https://github.com/AntoC-dev/Recipedia/commit/d1cec2fc2e51db68e4735b154bc0cc5ceae5c477))
* **e2e:** reuse shared settings nav flows in perf parameters flow ([04fe00a](https://github.com/AntoC-dev/Recipedia/commit/04fe00a4c46f49aab13544a663d90d9a7eb29ac6))
* **recipe:** make recipe title stand out from section headers ([87ff1f2](https://github.com/AntoC-dev/Recipedia/commit/87ff1f2f220607c0b994d3306f1256d8aae72014))

## [2.52.2](https://github.com/AntoC-dev/Recipedia/compare/v2.52.1...v2.52.2) (2026-08-20)

### Bug Fixes

* **search:** stop mounting a display:none node in the search bar ([ecf35ea](https://github.com/AntoC-dev/Recipedia/commit/ecf35eaac33f2be0c5569d01c42507fe77ee4f74)), closes [#548](https://github.com/AntoC-dev/Recipedia/issues/548)
* **search:** stop mounting a display:none node in the search bar ([#550](https://github.com/AntoC-dev/Recipedia/issues/550)) ([b7bf2b2](https://github.com/AntoC-dev/Recipedia/commit/b7bf2b2d8e778e9691802f9a99941fbbed17e248)), closes [#548](https://github.com/AntoC-dev/Recipedia/issues/548) [#548](https://github.com/AntoC-dev/Recipedia/issues/548)

## [2.52.1](https://github.com/AntoC-dev/Recipedia/compare/v2.52.0...v2.52.1) (2026-08-17)

### Performance Improvements

* **images:** bound images at save time + render cards through expo-image ([#536](https://github.com/AntoC-dev/Recipedia/issues/536)) ([f0d4da6](https://github.com/AntoC-dev/Recipedia/commit/f0d4da63d209fa8f243ae3a0d0059c0fc1e2d35e)), closes [#437](https://github.com/AntoC-dev/Recipedia/issues/437)
* **images:** bound stored recipe images to 1280px at save time ([94e7766](https://github.com/AntoC-dev/Recipedia/commit/94e7766f2f9f42a8ca4dad9806c6844ce22ffdf6)), closes [#437](https://github.com/AntoC-dev/Recipedia/issues/437)
* **images:** render menu recipe cards through expo-image ([6d501f4](https://github.com/AntoC-dev/Recipedia/commit/6d501f4475d9955c603c6b32ab2bf36e0ea6e374)), closes [#437](https://github.com/AntoC-dev/Recipedia/issues/437)

## [2.52.0](https://github.com/AntoC-dev/Recipedia/compare/v2.51.1...v2.52.0) (2026-08-14)

### Features

* **db:** surface corrupt decoded rows as a dev and E2E crash ([ebe8576](https://github.com/AntoC-dev/Recipedia/commit/ebe85769a76dad6fddb8d2a5fa803f2afc87183d)), closes [#435](https://github.com/AntoC-dev/Recipedia/issues/435)

### Performance Improvements

* **db:** decode recipes from in-memory ingredient/tag maps ([9f0cfaa](https://github.com/AntoC-dev/Recipedia/commit/9f0cfaa97ddca867f594595d390020715d1d1271)), closes [#435](https://github.com/AntoC-dev/Recipedia/issues/435)
* **db:** decode recipes from in-memory ingredient/tag maps ([#539](https://github.com/AntoC-dev/Recipedia/issues/539)) ([47c29f7](https://github.com/AntoC-dev/Recipedia/commit/47c29f7e94673e567caf2b7a54d6feeb8a403b18))

## [2.51.1](https://github.com/AntoC-dev/Recipedia/compare/v2.51.0...v2.51.1) (2026-08-14)

### Bug Fixes

* **recipe:** stop multiline inputs swallowing scroll gestures ([d9d6efb](https://github.com/AntoC-dev/Recipedia/commit/d9d6efb22b8920c1108a082f0e7ab609e0bec486))

## [2.51.0](https://github.com/AntoC-dev/Recipedia/compare/v2.50.1...v2.51.0) (2026-08-13)

### Features

* **settings:** enable tapToSeek on the persons slider ([8874f04](https://github.com/AntoC-dev/Recipedia/commit/8874f04438d66704be365a2f5fea5b1d51dd7154)), closes [#532](https://github.com/AntoC-dev/Recipedia/issues/532)
* **settings:** enable tapToSeek on the persons slider ([#534](https://github.com/AntoC-dev/Recipedia/issues/534)) ([1c65372](https://github.com/AntoC-dev/Recipedia/commit/1c6537266e603d79fd83f49af2d229c02e90254c)), closes [#448](https://github.com/AntoC-dev/Recipedia/issues/448) [#532](https://github.com/AntoC-dev/Recipedia/issues/532)

## [2.50.1](https://github.com/AntoC-dev/Recipedia/compare/v2.50.0...v2.50.1) (2026-08-13)

### Bug Fixes

* **e2e:** assert typed value before blurring, commit inputs with a tap ([#526](https://github.com/AntoC-dev/Recipedia/issues/526)) ([6839242](https://github.com/AntoC-dev/Recipedia/commit/683924261e575d179dc97736b973aa6757a17412))
* **e2e:** assert typed value before blurring, commit with a tap ([6540bdf](https://github.com/AntoC-dev/Recipedia/commit/6540bdf5e969e857cd6f1dae3b974fe5172ec842)), closes [#525](https://github.com/AntoC-dev/Recipedia/issues/525)
* **menu:** keep the undo snackbar up for the long paper duration ([64d8c58](https://github.com/AntoC-dev/Recipedia/commit/64d8c582b53b9a47de8248edf7e8504b04a99bd9))

## [2.50.0](https://github.com/AntoC-dev/Recipedia/compare/v2.49.1...v2.50.0) (2026-08-13)

### Features

* **navigation:** adopt react-navigation v7 behavior APIs ([#499](https://github.com/AntoC-dev/Recipedia/issues/499)) ([#528](https://github.com/AntoC-dev/Recipedia/issues/528)) ([d2abd26](https://github.com/AntoC-dev/Recipedia/commit/d2abd2693f1860f8071790b7ed7d4e936a11516c))
* **navigation:** enable Android predictive back gesture ([df09ed4](https://github.com/AntoC-dev/Recipedia/commit/df09ed4dcb4759b71951658bf33090b694aa3a1b))
* **navigation:** freeze inactive screens ([7935189](https://github.com/AntoC-dev/Recipedia/commit/79351897c60a532865d1a3c6dd24d8978e8498dc))
* **navigation:** preload the Search tab from Home ([bf1cc9b](https://github.com/AntoC-dev/Recipedia/commit/bf1cc9b0af92e2d2f24d3ef44ca0b24d60206d08))
* **recipe:** confirm before discarding unsaved form changes ([b3583bf](https://github.com/AntoC-dev/Recipedia/commit/b3583bf8c8c539b6f4a6a436942876c5b642a838))

### Bug Fixes

* **tests:** make the CommonActions.reset mock match the real action ([30212a3](https://github.com/AntoC-dev/Recipedia/commit/30212a3ce66498df03bde20f537a26bab96dc71b))

## [2.49.1](https://github.com/AntoC-dev/Recipedia/compare/v2.49.0...v2.49.1) (2026-08-12)

### Bug Fixes

* **android:** honor edge-to-edge insets around the bottom tab bar ([d3a06dc](https://github.com/AntoC-dev/Recipedia/commit/d3a06dc45de9f0c135fc8e5b7863926a0d44471b)), closes [#501](https://github.com/AntoC-dev/Recipedia/issues/501)
* **android:** honor edge-to-edge insets around the bottom tab bar ([#531](https://github.com/AntoC-dev/Recipedia/issues/531)) ([5cee6cc](https://github.com/AntoC-dev/Recipedia/commit/5cee6ccb7f057f1b3ac3134e8da749c5082c6ac8)), closes [#501](https://github.com/AntoC-dev/Recipedia/issues/501)

## [2.49.0](https://github.com/AntoC-dev/Recipedia/compare/v2.48.8...v2.49.0) (2026-08-09)

### Features

* **menu:** remove recipes immediately with an undo snackbar ([8be4733](https://github.com/AntoC-dev/Recipedia/commit/8be47338f337af9c25289169545910aae197f390))
* **shopping:** collect purchased items in a collapsible block ([cab3c89](https://github.com/AntoC-dev/Recipedia/commit/cab3c891bda7f304852c73be3e40536a68b1b881))
* **shopping:** collect purchased items in a collapsible block ([#524](https://github.com/AntoC-dev/Recipedia/issues/524)) ([ff4532c](https://github.com/AntoC-dev/Recipedia/commit/ff4532cda4494dd7eb335f3d10d18622f548f82f)), closes [#310](https://github.com/AntoC-dev/Recipedia/issues/310)
* **shopping:** offer an undo snackbar after marking an item purchased ([ed91add](https://github.com/AntoC-dev/Recipedia/commit/ed91add5d49af1565042d222f1f83af9b1e20c43))
* **shopping:** show an all-done state once the list is cleared ([35b74dd](https://github.com/AntoC-dev/Recipedia/commit/35b74ddca14d0e58b2907360803febd46b469ca0))

### Bug Fixes

* **shopping:** drop purchase state when an ingredient leaves the list ([519471e](https://github.com/AntoC-dev/Recipedia/commit/519471e409787de6367e075b7f6179848b8b101b))

## [2.48.8](https://github.com/AntoC-dev/Recipedia/compare/v2.48.7...v2.48.8) (2026-08-08)

### Bug Fixes

* **docs:** pin varvara-typedoc-theme to 0.3.9 ([6756b39](https://github.com/AntoC-dev/Recipedia/commit/6756b39d4b60c6ab92a73ae167d77033b1e54f39))

## [2.48.7](https://github.com/AntoC-dev/Recipedia/compare/v2.48.6...v2.48.7) (2026-08-04)

### Bug Fixes

* **e2e:** dismiss search keyboard without popping navigation ([bfb0975](https://github.com/AntoC-dev/Recipedia/commit/bfb09757672ce93598730274fa2c33171e3c88c9)), closes [#400](https://github.com/AntoC-dev/Recipedia/issues/400)
* **e2e:** remove premature version scroll in en parameters assert ([476db98](https://github.com/AntoC-dev/Recipedia/commit/476db983b2f2396a3ba17908efa5fa8c28d71680))
* **navigation:** hide splash without NavigationContainer onReady ([e181fad](https://github.com/AntoC-dev/Recipedia/commit/e181fadc27b8c182bf112d6b3d96bcad392fe671)), closes [#400](https://github.com/AntoC-dev/Recipedia/issues/400)

## [2.48.6](https://github.com/AntoC-dev/Recipedia/compare/v2.48.5...v2.48.6) (2026-08-01)

### Bug Fixes

* **e2e:** guard Spaghetti card tap on scrolled search list ([48f2837](https://github.com/AntoC-dev/Recipedia/commit/48f2837750ffe6d5fa3fd78f8f330a99d3871405))
* **search:** clear icon exits search mode back to recipe cards ([8c01b34](https://github.com/AntoC-dev/Recipedia/commit/8c01b34d43ab446e1621a425a4a1658a74105c7b))
* **search:** reliable single-tap select + clear icon exits to cards ([#497](https://github.com/AntoC-dev/Recipedia/issues/497)) ([30f101f](https://github.com/AntoC-dev/Recipedia/commit/30f101f0a761178b59913b8a1c4d3328e699da89))
* **search:** reliable single-tap suggestion select via split lists ([2eee8fe](https://github.com/AntoC-dev/Recipedia/commit/2eee8fea37bf950ad42cceb859053d99d0ef905b))

## [2.48.5](https://github.com/AntoC-dev/Recipedia/compare/v2.48.4...v2.48.5) (2026-07-31)

### Bug Fixes

* **i18n:** use "étiquette" consistently in French tag labels ([821b1fc](https://github.com/AntoC-dev/Recipedia/commit/821b1fcf1b56d957d7394eb30b8b7614571e8a79))
* miscellaneous UI bugs ([#305](https://github.com/AntoC-dev/Recipedia/issues/305)) ([#496](https://github.com/AntoC-dev/Recipedia/issues/496)) ([4def5d4](https://github.com/AntoC-dev/Recipedia/commit/4def5d4142959d149d49f11d287a01c4218a5fe8)), closes [#390](https://github.com/AntoC-dev/Recipedia/issues/390)
* **search:** force persistent vertical scrollbar on recipe list ([36cf6c6](https://github.com/AntoC-dev/Recipedia/commit/36cf6c60491b381a8fde73eb067ace735d7a2fb6))

## [2.48.4](https://github.com/AntoC-dev/Recipedia/compare/v2.48.3...v2.48.4) (2026-07-30)

### Bug Fixes

* **deps:** bump ml-kit text-recognition to 2.0.0 for 16 KB support ([b000758](https://github.com/AntoC-dev/Recipedia/commit/b000758e60aed249c1eda0a97fee3182002cafcd)), closes [#494](https://github.com/AntoC-dev/Recipedia/issues/494)
* **deps:** support 16 KB memory page sizes (ML Kit 2.0.0) ([#495](https://github.com/AntoC-dev/Recipedia/issues/495)) ([44030ca](https://github.com/AntoC-dev/Recipedia/commit/44030ca5634b1ccea8b2c4e17b05b904908fc132)), closes [#494](https://github.com/AntoC-dev/Recipedia/issues/494)

## [2.48.3](https://github.com/AntoC-dev/Recipedia/compare/v2.48.2...v2.48.3) (2026-07-28)

### Performance Improvements

* **settings:** defer heavy list/dialog render off open transition ([fbadb4d](https://github.com/AntoC-dev/Recipedia/commit/fbadb4da42ba9f9ec9cf1d5dbfdb0276df6dbdd9)), closes [#313](https://github.com/AntoC-dev/Recipedia/issues/313)
* **settings:** sort ingredient/tag lists via shared Intl.Collator ([716c408](https://github.com/AntoC-dev/Recipedia/commit/716c4086c224c651782b7e99b833d7b6e09c8097)), closes [#313](https://github.com/AntoC-dev/Recipedia/issues/313)
* **settings:** speed up slow item dialog and ingredient/tag list opens ([#313](https://github.com/AntoC-dev/Recipedia/issues/313)) ([#477](https://github.com/AntoC-dev/Recipedia/issues/477)) ([27c79fe](https://github.com/AntoC-dev/Recipedia/commit/27c79fe97c15bfbf4589d78dfb26a2fb009f972d))

## [2.48.2](https://github.com/AntoC-dev/Recipedia/compare/v2.48.1...v2.48.2) (2026-07-28)

### Bug Fixes

* **recipe-card:** contain title in border with uniform card height ([fe7e07d](https://github.com/AntoC-dev/Recipedia/commit/fe7e07d5afc20a13b778227befa688253fe754ab)), closes [#480](https://github.com/AntoC-dev/Recipedia/issues/480)
* **recipe-card:** contain title in border with uniform card height ([#490](https://github.com/AntoC-dev/Recipedia/issues/490)) ([11faee1](https://github.com/AntoC-dev/Recipedia/commit/11faee1b7f2615102170cfb3a84fb59c9ec6c61c)), closes [#480](https://github.com/AntoC-dev/Recipedia/issues/480) [#480](https://github.com/AntoC-dev/Recipedia/issues/480)

## [2.48.1](https://github.com/AntoC-dev/Recipedia/compare/v2.48.0...v2.48.1) (2026-07-26)

### Bug Fixes

* **e2e:** settle iOS gallery picker animations before taps ([340eabd](https://github.com/AntoC-dev/Recipedia/commit/340eabde06a21b9ca191d5e6c3bc8e21c8a94334))

## [2.48.0](https://github.com/AntoC-dev/Recipedia/compare/v2.47.1...v2.48.0) (2026-07-25)

### Features

* **search:** keep keyboard open on suggestion tap ([0aa5af5](https://github.com/AntoC-dev/Recipedia/commit/0aa5af59bfcd435ce02abc88d690906b4a16f8fb))
* **search:** keep keyboard open on suggestion tap ([#473](https://github.com/AntoC-dev/Recipedia/issues/473)) ([aa7a970](https://github.com/AntoC-dev/Recipedia/commit/aa7a9705b6d40fba404b0fd14f53bc7082b753a8))

### Bug Fixes

* **search:** dismiss keyboard on clear icon; update e2e flows for tap-persist ([5e3a4a7](https://github.com/AntoC-dev/Recipedia/commit/5e3a4a7382dc627115cb7d0fe7f0de2ae251812e))

## [2.47.1](https://github.com/AntoC-dev/Recipedia/compare/v2.47.0...v2.47.1) (2026-07-25)

### Performance Improvements

* **#315:** add scheduler-backed idle scheduling primitive ([33df376](https://github.com/AntoC-dev/Recipedia/commit/33df3768fce00a1e0bb7cfdbf5a9a374fb83f45d)), closes [#315](https://github.com/AntoC-dev/Recipedia/issues/315)
* **#315:** idle scheduling primitive + warm tag/ingredient search index ([#478](https://github.com/AntoC-dev/Recipedia/issues/478)) ([c801470](https://github.com/AntoC-dev/Recipedia/commit/c80147030a1c9e33ea6e250d3a272058225a301a)), closes [#315](https://github.com/AntoC-dev/Recipedia/issues/315) [#315](https://github.com/AntoC-dev/Recipedia/issues/315) [#438](https://github.com/AntoC-dev/Recipedia/issues/438) [#442](https://github.com/AntoC-dev/Recipedia/issues/442) [#443](https://github.com/AntoC-dev/Recipedia/issues/443) [#313](https://github.com/AntoC-dev/Recipedia/issues/313) [#419](https://github.com/AntoC-dev/Recipedia/issues/419) [443/#313](https://github.com/443/Recipedia/issues/313) [#315](https://github.com/AntoC-dev/Recipedia/issues/315) [#315](https://github.com/AntoC-dev/Recipedia/issues/315) [#438](https://github.com/AntoC-dev/Recipedia/issues/438)
* **#315:** warm tag/ingredient search index during idle time ([3779fed](https://github.com/AntoC-dev/Recipedia/commit/3779fed05bf3df0685c31557c48bbad939dc4913)), closes [#315](https://github.com/AntoC-dev/Recipedia/issues/315)

## [2.47.0](https://github.com/AntoC-dev/Recipedia/compare/v2.46.2...v2.47.0) (2026-07-25)

### Features

* **recipe:** non-blocking OCR feedback via global snackbar ([#316](https://github.com/AntoC-dev/Recipedia/issues/316)) ([3a09dbc](https://github.com/AntoC-dev/Recipedia/commit/3a09dbc9ae78ae7d8f36faf3727af92d627fa7d3))
* **recipe:** non-blocking OCR feedback via global snackbar ([#316](https://github.com/AntoC-dev/Recipedia/issues/316)) ([#476](https://github.com/AntoC-dev/Recipedia/issues/476)) ([85c353e](https://github.com/AntoC-dev/Recipedia/commit/85c353e3afc026c5461b4632f4ae69fd3bd4f7e2))

## [2.46.2](https://github.com/AntoC-dev/Recipedia/compare/v2.46.1...v2.46.2) (2026-07-24)

### Bug Fixes

* **e2e:** stabilize iOS OCR gallery photo selection ([6b73484](https://github.com/AntoC-dev/Recipedia/commit/6b73484473cd9095da4a5a25d924e7fb1b91cff5))

## [2.46.1](https://github.com/AntoC-dev/Recipedia/compare/v2.46.0...v2.46.1) (2026-07-23)

### Bug Fixes

* **#305:** satisfy strict types in shopping reset tests ([4fc79d4](https://github.com/AntoC-dev/Recipedia/commit/4fc79d46f596e97c6dbdcf3c40d2d6fac8035c4b)), closes [#305](https://github.com/AntoC-dev/Recipedia/issues/305)
* reset purchased items after final cook ([ca3b589](https://github.com/AntoC-dev/Recipedia/commit/ca3b58964d89e4910f700ccbdcc892d6dc6b5fdc))
* reset purchased items after final cook ([#390](https://github.com/AntoC-dev/Recipedia/issues/390)) ([9877632](https://github.com/AntoC-dev/Recipedia/commit/98776322f9208d25a6752f54d5bd9b4dd58b134e))

## [2.46.0](https://github.com/AntoC-dev/Recipedia/compare/v2.45.0...v2.46.0) (2026-07-21)

### Features

* **scraper:** add structured logging across recipe-scraper module ([b23ba38](https://github.com/AntoC-dev/Recipedia/commit/b23ba382bdc7de35085e0116d46222587c87eba0)), closes [#321](https://github.com/AntoC-dev/Recipedia/issues/321)
* **scraper:** structured logging + build-warning hygiene ([#321](https://github.com/AntoC-dev/Recipedia/issues/321)) ([#459](https://github.com/AntoC-dev/Recipedia/issues/459)) ([6c654b6](https://github.com/AntoC-dev/Recipedia/commit/6c654b62a9cf63892b3e1c286a97885ec2cb6c23))

## [2.45.0](https://github.com/AntoC-dev/Recipedia/compare/v2.44.4...v2.45.0) (2026-07-19)

### Features

* **ui:** theme Android nav bar and iOS root view via expo-system-ui ([a50955b](https://github.com/AntoC-dev/Recipedia/commit/a50955b1598cbf14b0959b7aafc3d68cef468373))
* **ui:** theme Android nav bar and iOS root view via expo-system-ui ([#457](https://github.com/AntoC-dev/Recipedia/issues/457)) ([c2a9f54](https://github.com/AntoC-dev/Recipedia/commit/c2a9f54f6161526e92e283d666126fa8da05b6dc))

## [2.44.4](https://github.com/AntoC-dev/Recipedia/compare/v2.44.3...v2.44.4) (2026-07-19)

### Bug Fixes

* **ci:** make E2E artifact merge resilient to cache miss ([3f3cf49](https://github.com/AntoC-dev/Recipedia/commit/3f3cf49bee275708fa602b6c0c1e945887cd626c))
* **ci:** make E2E artifact merge resilient to cache miss ([#451](https://github.com/AntoC-dev/Recipedia/issues/451)) ([5531a26](https://github.com/AntoC-dev/Recipedia/commit/5531a266057c8760b88952d68961a76c7345ada6))

## [2.44.3](https://github.com/AntoC-dev/Recipedia/compare/v2.44.2...v2.44.3) (2026-07-19)

### Performance Improvements

* **ci:** publish per-screen FPS trend, drop dormant budget gate ([44d9394](https://github.com/AntoC-dev/Recipedia/commit/44d939439f61b373e42aa2179e81e7c11737ce96)), closes [#445](https://github.com/AntoC-dev/Recipedia/issues/445) [#447](https://github.com/AntoC-dev/Recipedia/issues/447)
* **ci:** publish per-screen FPS trend, drop dormant budget gate ([#450](https://github.com/AntoC-dev/Recipedia/issues/450)) ([415118b](https://github.com/AntoC-dev/Recipedia/commit/415118b41d520c8605a1bd695bcb8d3482ec09c2)), closes [#445](https://github.com/AntoC-dev/Recipedia/issues/445) [#445](https://github.com/AntoC-dev/Recipedia/issues/445) [435/#436](https://github.com/435/Recipedia/issues/436)

## [2.44.2](https://github.com/AntoC-dev/Recipedia/compare/v2.44.1...v2.44.2) (2026-07-18)

### Bug Fixes

* **ci:** green up main — chaquopy python setup, strict test types, expo-doctor knip conflict ([#446](https://github.com/AntoC-dev/Recipedia/issues/446)) ([835b9e5](https://github.com/AntoC-dev/Recipedia/commit/835b9e5e23a8eaab0e92ecb821994e934571ae10))
* **ci:** rename knip script to knip:check to satisfy expo-doctor ([eff632a](https://github.com/AntoC-dev/Recipedia/commit/eff632a2c60f3a82a1bcceaf597da6c2b0d6c99e))
* **ci:** setup python3.13 for chaquopy in all android builds ([7b0db3a](https://github.com/AntoC-dev/Recipedia/commit/7b0db3a76754b4eee6f47c56625c5042751c03d3))
* **tests:** satisfy noUncheckedIndexedAccess in recipe tests ([097aed9](https://github.com/AntoC-dev/Recipedia/commit/097aed9c634a1bab4f5528b9c80a04d6dfb31a33))

## [2.44.1](https://github.com/AntoC-dev/Recipedia/compare/v2.44.0...v2.44.1) (2026-07-18)

### Bug Fixes

* **url:** remove leaked abort listeners in combineAbortSignals ([f04c452](https://github.com/AntoC-dev/Recipedia/commit/f04c452f22496edbbcbb3b92fad4f66053e85c8e))
* **url:** remove leaked abort listeners in combineAbortSignals ([#431](https://github.com/AntoC-dev/Recipedia/issues/431)) ([51237d7](https://github.com/AntoC-dev/Recipedia/commit/51237d7d4f46d496d50d21c45adb4b04353ce1cb)), closes [#345](https://github.com/AntoC-dev/Recipedia/issues/345)

## [2.44.0](https://github.com/AntoC-dev/Recipedia/compare/v2.43.2...v2.44.0) (2026-07-18)

### Features

* **lint:** enable type-aware eslint rules and stricter typescript ([fffc984](https://github.com/AntoC-dev/Recipedia/commit/fffc984a96e22374786c4ede83e7a091e01959c9))

### Bug Fixes

* **types:** satisfy type-aware eslint and strict tsconfig in src ([9f8fef3](https://github.com/AntoC-dev/Recipedia/commit/9f8fef3ae3245f46ba06bf9169cf464f67c9268e)), closes [#322](https://github.com/AntoC-dev/Recipedia/issues/322)

## [2.43.2](https://github.com/AntoC-dev/Recipedia/compare/v2.43.1...v2.43.2) (2026-07-18)

### Bug Fixes

* **recipe:** surface silent save/reset failures in RecipeFormScreen ([5190f08](https://github.com/AntoC-dev/Recipedia/commit/5190f08299471a4cf17646a9231ef93c27ac80e7)), closes [#343](https://github.com/AntoC-dev/Recipedia/issues/343)
* **recipe:** surface silent save/reset failures in RecipeFormScreen ([#427](https://github.com/AntoC-dev/Recipedia/issues/427)) ([4ce3906](https://github.com/AntoC-dev/Recipedia/commit/4ce3906d4ec2e0dee2f484fb7a2a243135b55b6b)), closes [#343](https://github.com/AntoC-dev/Recipedia/issues/343)

## [2.43.1](https://github.com/AntoC-dev/Recipedia/compare/v2.43.0...v2.43.1) (2026-07-18)

### Bug Fixes

* **database:** add singleton teardown for RecipeDatabase ([#351](https://github.com/AntoC-dev/Recipedia/issues/351)) ([750732c](https://github.com/AntoC-dev/Recipedia/commit/750732c9d29c638fe6707c266ac45fd892b57c2d)), closes [#instance](https://github.com/AntoC-dev/Recipedia/issues/instance) [#instance](https://github.com/AntoC-dev/Recipedia/issues/instance)
* **database:** add singleton teardown for RecipeDatabase ([#351](https://github.com/AntoC-dev/Recipedia/issues/351)) ([#430](https://github.com/AntoC-dev/Recipedia/issues/430)) ([651904e](https://github.com/AntoC-dev/Recipedia/commit/651904e8cbcaec9933038a0425c8d5a6dfbdc3c4))

## [2.43.0](https://github.com/AntoC-dev/Recipedia/compare/v2.42.2...v2.43.0) (2026-07-17)

### Features

* **logging:** wire idle loggers into screens and scrape flow ([d54fa1b](https://github.com/AntoC-dev/Recipedia/commit/d54fa1b2218fce2cb35f766bedbc3c9f62118c81))

## [2.42.2](https://github.com/AntoC-dev/Recipedia/compare/v2.42.1...v2.42.2) (2026-07-17)

### Bug Fixes

* **a11y:** expose RecipeCard, SquareButton and HorizontalList to screen readers ([cc1f210](https://github.com/AntoC-dev/Recipedia/commit/cc1f2105c8475f826eee0dd576743f599ed6e30d))
* **a11y:** expose RecipeCard, SquareButton and HorizontalList to screen readers ([#421](https://github.com/AntoC-dev/Recipedia/issues/421)) ([fa3227c](https://github.com/AntoC-dev/Recipedia/commit/fa3227c4020c069d548cad95d5f2ec6460249672))

## [2.42.1](https://github.com/AntoC-dev/Recipedia/compare/v2.42.0...v2.42.1) (2026-07-14)

### Performance Improvements

* **seed:** chunk + yield first-launch dataset seed to avoid CPU burst ([130ed59](https://github.com/AntoC-dev/Recipedia/commit/130ed5953921a36d57956b9720f2762eb994e5d7)), closes [#409](https://github.com/AntoC-dev/Recipedia/issues/409)
* **seed:** chunk + yield first-launch dataset seed to avoid CPU burst ([#422](https://github.com/AntoC-dev/Recipedia/issues/422)) ([3ed241e](https://github.com/AntoC-dev/Recipedia/commit/3ed241ea49f6768609ead7c2d51111dffcfe2f60)), closes [#419](https://github.com/AntoC-dev/Recipedia/issues/419)

## [2.42.0](https://github.com/AntoC-dev/Recipedia/compare/v2.41.0...v2.42.0) (2026-07-14)

### Features

* **bug-report:** add reportCrash helper for automatic crash reports ([bb4d2ae](https://github.com/AntoC-dev/Recipedia/commit/bb4d2aeba584748cec33ce7f14226ca41265a6e7))

### Bug Fixes

* **app:** add error boundaries with crash report + retry ([#352](https://github.com/AntoC-dev/Recipedia/issues/352)) ([0f4ec84](https://github.com/AntoC-dev/Recipedia/commit/0f4ec84ba4fc0f9ee8f9044d57c99f1a51c2863c))
* **app:** add error boundaries with crash report + retry ([#352](https://github.com/AntoC-dev/Recipedia/issues/352)) ([#416](https://github.com/AntoC-dev/Recipedia/issues/416)) ([7d8bf1a](https://github.com/AntoC-dev/Recipedia/commit/7d8bf1ab998f6f764a732125159b4395027e2560))

## [2.41.0](https://github.com/AntoC-dev/Recipedia/compare/v2.40.2...v2.41.0) (2026-07-14)

### Features

* **bulk-import:** dismiss recipes from discovery ([6bb1d31](https://github.com/AntoC-dev/Recipedia/commit/6bb1d31d67968feed28b1f6e4ddc0338a4ca28fd)), closes [#326](https://github.com/AntoC-dev/Recipedia/issues/326)
* **bulk-import:** dismiss recipes from discovery ([#405](https://github.com/AntoC-dev/Recipedia/issues/405)) ([411407d](https://github.com/AntoC-dev/Recipedia/commit/411407dd018a683185cd40e6892b180db2208516)), closes [#326](https://github.com/AntoC-dev/Recipedia/issues/326)
* **time:** add epochMillis wall-clock seam ([97485ac](https://github.com/AntoC-dev/Recipedia/commit/97485ac9873e762145a19865103c90f62e5ac57a)), closes [#403](https://github.com/AntoC-dev/Recipedia/issues/403)

## [2.40.2](https://github.com/AntoC-dev/Recipedia/compare/v2.40.1...v2.40.2) (2026-07-12)

### Bug Fixes

* **db:** map insert values by column name not key order ([3c63e6b](https://github.com/AntoC-dev/Recipedia/commit/3c63e6b79d695abffff8fea384c907aecc02ca04)), closes [#361](https://github.com/AntoC-dev/Recipedia/issues/361)
* **db:** map insert values by column name not key order ([#407](https://github.com/AntoC-dev/Recipedia/issues/407)) ([3947ff1](https://github.com/AntoC-dev/Recipedia/commit/3947ff1c3fc16c324351a5b4941bbc0b0ff08dd9))

## [2.40.1](https://github.com/AntoC-dev/Recipedia/compare/v2.40.0...v2.40.1) (2026-07-08)

### Bug Fixes

* **recipe:** surface empty-ingredients error after last row removal ([4d8e64b](https://github.com/AntoC-dev/Recipedia/commit/4d8e64b9c99f356fd04db51eed3654c8f49ce2d4))

## [2.40.0](https://github.com/AntoC-dev/Recipedia/compare/v2.39.2...v2.40.0) (2026-07-06)

### Features

* **hooks:** add useResetOnChange and usePulseOpacity ([ad27b10](https://github.com/AntoC-dev/Recipedia/commit/ad27b10ed53777a82444197e15c3e442d93587c0))

### Bug Fixes

* **search:** collapse search bar on blur instead of submit ([cfa579a](https://github.com/AntoC-dev/Recipedia/commit/cfa579a9c71b2fa0b1148191b7bf45e0b8bec584))
* **search:** validate search on submit, not blur ([4189e01](https://github.com/AntoC-dev/Recipedia/commit/4189e012cd94670180bb96652a80d1d924b9e28b))
* **ui:** bump react-native-paper to 5.15.3 for RN 0.85 portals ([ec4ef25](https://github.com/AntoC-dev/Recipedia/commit/ec4ef2509505f70467fc62d483eb145bdf9991f7))

## [2.39.2](https://github.com/AntoC-dev/Recipedia/compare/v2.39.1...v2.39.2) (2026-07-05)

### Bug Fixes

* **ci:** gate reassure on CI lower bound, fix dead count check ([9eba9df](https://github.com/AntoC-dev/Recipedia/commit/9eba9df16478046a91baea37dd3c4bd620ce9282))
* **recipe-scraper:** fix Android ANR + decouple platforms behind ScraperBackend ([#389](https://github.com/AntoC-dev/Recipedia/issues/389)) ([6a3a710](https://github.com/AntoC-dev/Recipedia/commit/6a3a71050c4409b853b72d11471d6a407c4cc034))
* **recipe-scraper:** prevent Android ANR from eager Python warmup ([5c5e040](https://github.com/AntoC-dev/Recipedia/commit/5c5e040b830e02754e1d6d9cadcaae3779bafd24))
* **ui:** dismiss keyboard on scroll drag to unblock navigation ([cc4c4e1](https://github.com/AntoC-dev/Recipedia/commit/cc4c4e1aae8a7b82055436e27d422d0ae20bd3c4))

## [2.39.1](https://github.com/AntoC-dev/Recipedia/compare/v2.39.0...v2.39.1) (2026-06-30)

### Bug Fixes

* **db:** verify tags/ingredients in editRecipe, throw on unresolved encode ([cc6bfb0](https://github.com/AntoC-dev/Recipedia/commit/cc6bfb00b8926f14084ec9ef436a06aaef760d9f)), closes [#358](https://github.com/AntoC-dev/Recipedia/issues/358)
* **db:** verify tags/ingredients in editRecipe, throw on unresolved encode ([#365](https://github.com/AntoC-dev/Recipedia/issues/365)) ([3baec24](https://github.com/AntoC-dev/Recipedia/commit/3baec246ae00c55e183349e07dfec91d849074e7)), closes [#358](https://github.com/AntoC-dev/Recipedia/issues/358)

## [2.39.0](https://github.com/AntoC-dev/Recipedia/compare/v2.38.5...v2.39.0) (2026-06-30)

### Features

* **ci:** gate per-screen perf on mean FPS ([749c1a5](https://github.com/AntoC-dev/Recipedia/commit/749c1a55550df87f3144b1b3ff2ab020e83a2319))
* **perf-dataset:** scale seed data to power-user volume ([1f4c0ae](https://github.com/AntoC-dev/Recipedia/commit/1f4c0ae29de600dfc26b4f71766ae3299dafa9be))
* **perf:** per-screen performance monitoring at power-user scale ([#385](https://github.com/AntoC-dev/Recipedia/issues/385)) ([dde413c](https://github.com/AntoC-dev/Recipedia/commit/dde413c0a6de27ecddce7890fe56d670494b943f))

### Bug Fixes

* **e2e:** make per-screen perf flows independently runnable ([4bf8323](https://github.com/AntoC-dev/Recipedia/commit/4bf8323e6a6782642bc0784eb6cccdcd201327fc))

## [2.38.5](https://github.com/AntoC-dev/Recipedia/compare/v2.38.4...v2.38.5) (2026-06-28)

### Bug Fixes

* add missing French vegetable oil match ([ed1d752](https://github.com/AntoC-dev/Recipedia/commit/ed1d75240f50d3ab129ad3be52a9a7464a5ab477))

## [2.38.4](https://github.com/AntoC-dev/Recipedia/compare/v2.38.3...v2.38.4) (2026-06-24)

### Bug Fixes

* **shopping:** aggregate quantities numerically ([176a3b5](https://github.com/AntoC-dev/Recipedia/commit/176a3b543115239ffb05d61b441e6bf56d858af5))
* **shopping:** aggregate quantities numerically ([#366](https://github.com/AntoC-dev/Recipedia/issues/366)) ([ae9799b](https://github.com/AntoC-dev/Recipedia/commit/ae9799be48ea0925a2cdda9635d31950c9a5b73d)), closes [#359](https://github.com/AntoC-dev/Recipedia/issues/359)

## [2.38.3](https://github.com/AntoC-dev/Recipedia/compare/v2.38.2...v2.38.3) (2026-06-21)

### Bug Fixes

* **build:** resolve store iOS bundle id for local production builds ([6b455fe](https://github.com/AntoC-dev/Recipedia/commit/6b455fe5d07ac321e5e12d3f0d5b4535b5a7312b))
* **build:** resolve store iOS bundle id for local production builds ([#367](https://github.com/AntoC-dev/Recipedia/issues/367)) ([af5f735](https://github.com/AntoC-dev/Recipedia/commit/af5f735192cefb25636b8da649470bded7e9e776))

## [2.38.2](https://github.com/AntoC-dev/Recipedia/compare/v2.38.1...v2.38.2) (2026-06-19)

### Performance Improvements

* **assets:** compress app icon and splash PNGs ([1edc08b](https://github.com/AntoC-dev/Recipedia/commit/1edc08bf7ab062c9d2d8298f726976b7fa6ba009))
* **assets:** convert seed recipe images to WebP ([bac4120](https://github.com/AntoC-dev/Recipedia/commit/bac412073bbb936c817399b79c662795d766cec0))
* **build:** enable R8/resource shrink, locale filter, drop asset glob ([8289b0a](https://github.com/AntoC-dev/Recipedia/commit/8289b0a6f034ab845570f634a2547d9d97d504f1))
* **icons:** deep-import MaterialCommunityIcons set ([e7f6328](https://github.com/AntoC-dev/Recipedia/commit/e7f63282616762c6dcc76851fbadae6ccd34fa05))
* **ocr:** strip non-Latin ML Kit script models via patch-package ([066b183](https://github.com/AntoC-dev/Recipedia/commit/066b183b633260b8160fd9e2f8fcddcaaa41b215))
* reduce app bundle size ~50% on both platforms ([#364](https://github.com/AntoC-dev/Recipedia/issues/364)) ([af2ba1a](https://github.com/AntoC-dev/Recipedia/commit/af2ba1a04a377a5a829e99821456db09b489580f))

## [2.38.1](https://github.com/AntoC-dev/Recipedia/compare/v2.38.0...v2.38.1) (2026-06-19)

### Bug Fixes

* **build:** exclude local venv from EAS copy to fix iOS prebuild ([4906267](https://github.com/AntoC-dev/Recipedia/commit/4906267650f22a5fcf8b9633c7d13e66e9077e3b))
* **ios:** gate new App Store bundle id to production builds ([2e2141f](https://github.com/AntoC-dev/Recipedia/commit/2e2141f896f4ca73009329f91b7589025cabbcec))

## [2.38.0](https://github.com/AntoC-dev/Recipedia/compare/v2.37.1...v2.38.0) (2026-06-19)

### Features

* **logging:** daily log rotation, retention, and observability gaps ([#292](https://github.com/AntoC-dev/Recipedia/issues/292)) ([776e586](https://github.com/AntoC-dev/Recipedia/commit/776e5866db52568bfe3b0e76bbb34035337bf49f))
* **logging:** daily rotation, 30-day retention, bug-report update ([cb5d992](https://github.com/AntoC-dev/Recipedia/commit/cb5d9920353a717da5bcd6a7f89442921d28bf88))
* **logging:** fill debug/warn coverage gaps across form and import modules ([6c6b4da](https://github.com/AntoC-dev/Recipedia/commit/6c6b4da79484412548b011a619e06e19ba252593))
* **recipe-form:** add zod schema, error helpers, and form setters ([e32b8f4](https://github.com/AntoC-dev/Recipedia/commit/e32b8f4dc9839875d47d448053a92c035c537282))
* **recipe-form:** notify when servings scaled to default on save ([fe8d919](https://github.com/AntoC-dev/Recipedia/commit/fe8d919f3df5b9300f8447fccf1c61508e08ada9))
* **recipe-form:** rebuild the Recipe screen on react-hook-form + zod ([#291](https://github.com/AntoC-dev/Recipedia/issues/291)) ([a7ed800](https://github.com/AntoC-dev/Recipedia/commit/a7ed80086d92a3f99708d341307af2761d896ca2))
* **tutorial:** add useReducedMotion accessibility hook ([8d52b10](https://github.com/AntoC-dev/Recipedia/commit/8d52b10cbc007935d2cb7f38474784254f4bf436))

### Bug Fixes

* **build:** exclude local venv from EAS copy to fix iOS prebuild ([4906267](https://github.com/AntoC-dev/Recipedia/commit/4906267650f22a5fcf8b9633c7d13e66e9077e3b))
* **deps:** resolve critical and high security advisories ([#295](https://github.com/AntoC-dev/Recipedia/issues/295)) ([0023a1a](https://github.com/AntoC-dev/Recipedia/commit/0023a1a1005937785ca5b02345455bd71b3a8896))
* **deps:** resolve critical and high security advisories via npm audit fix ([598b0b7](https://github.com/AntoC-dev/Recipedia/commit/598b0b7d279b4a10fe729e3195e07fa5662f23e3))
* **e2e:** use testID for filter icon assert on iOS ([1ed030e](https://github.com/AntoC-dev/Recipedia/commit/1ed030e6476e4af4deaa8f3bb62ea24a13ce6a76))
* **ios:** gate new App Store bundle id to production builds ([2e2141f](https://github.com/AntoC-dev/Recipedia/commit/2e2141f896f4ca73009329f91b7589025cabbcec))
* **recipes,ocr:** wrap async ops in try/catch/finally to prevent stuck state ([cc54851](https://github.com/AntoC-dev/Recipedia/commit/cc548518e7013666cde3c4fef1ec98a7e297fcc4))
* **startup:** unregister legacy background tasks on app init ([87f3e09](https://github.com/AntoC-dev/Recipedia/commit/87f3e09a620291f992605f29657fe53fa580138b))
* **startup:** unregister legacy background tasks on app init ([#293](https://github.com/AntoC-dev/Recipedia/issues/293)) ([6c9710e](https://github.com/AntoC-dev/Recipedia/commit/6c9710ebd3ea6c98b3846127a2e3ca8c0983e2ac))
* **tutorial:** align copilot spotlights, nav and reduced-motion demos ([2981f58](https://github.com/AntoC-dev/Recipedia/commit/2981f58c57d85c8ee91e31817f1481a1032025b2))
* **tutorial:** copilot spotlight alignment, navigation & reduced-motion ([#297](https://github.com/AntoC-dev/Recipedia/issues/297)) ([84ac84a](https://github.com/AntoC-dev/Recipedia/commit/84ac84acc1c7f38175c528a53947ab9d15dd5a7a))

## [2.38.0](https://github.com/AntoC-dev/Recipedia/compare/v2.37.1...v2.38.0) (2026-06-18)

### Features

* **logging:** daily log rotation, retention, and observability gaps ([#292](https://github.com/AntoC-dev/Recipedia/issues/292)) ([776e586](https://github.com/AntoC-dev/Recipedia/commit/776e5866db52568bfe3b0e76bbb34035337bf49f))
* **logging:** daily rotation, 30-day retention, bug-report update ([cb5d992](https://github.com/AntoC-dev/Recipedia/commit/cb5d9920353a717da5bcd6a7f89442921d28bf88))
* **logging:** fill debug/warn coverage gaps across form and import modules ([6c6b4da](https://github.com/AntoC-dev/Recipedia/commit/6c6b4da79484412548b011a619e06e19ba252593))
* **recipe-form:** add zod schema, error helpers, and form setters ([e32b8f4](https://github.com/AntoC-dev/Recipedia/commit/e32b8f4dc9839875d47d448053a92c035c537282))
* **recipe-form:** notify when servings scaled to default on save ([fe8d919](https://github.com/AntoC-dev/Recipedia/commit/fe8d919f3df5b9300f8447fccf1c61508e08ada9))
* **recipe-form:** rebuild the Recipe screen on react-hook-form + zod ([#291](https://github.com/AntoC-dev/Recipedia/issues/291)) ([a7ed800](https://github.com/AntoC-dev/Recipedia/commit/a7ed80086d92a3f99708d341307af2761d896ca2))
* **tutorial:** add useReducedMotion accessibility hook ([8d52b10](https://github.com/AntoC-dev/Recipedia/commit/8d52b10cbc007935d2cb7f38474784254f4bf436))

### Bug Fixes

* **deps:** resolve critical and high security advisories ([#295](https://github.com/AntoC-dev/Recipedia/issues/295)) ([0023a1a](https://github.com/AntoC-dev/Recipedia/commit/0023a1a1005937785ca5b02345455bd71b3a8896))
* **deps:** resolve critical and high security advisories via npm audit fix ([598b0b7](https://github.com/AntoC-dev/Recipedia/commit/598b0b7d279b4a10fe729e3195e07fa5662f23e3))
* **e2e:** use testID for filter icon assert on iOS ([1ed030e](https://github.com/AntoC-dev/Recipedia/commit/1ed030e6476e4af4deaa8f3bb62ea24a13ce6a76))
* **recipes,ocr:** wrap async ops in try/catch/finally to prevent stuck state ([cc54851](https://github.com/AntoC-dev/Recipedia/commit/cc548518e7013666cde3c4fef1ec98a7e297fcc4))
* **startup:** unregister legacy background tasks on app init ([87f3e09](https://github.com/AntoC-dev/Recipedia/commit/87f3e09a620291f992605f29657fe53fa580138b))
* **startup:** unregister legacy background tasks on app init ([#293](https://github.com/AntoC-dev/Recipedia/issues/293)) ([6c9710e](https://github.com/AntoC-dev/Recipedia/commit/6c9710ebd3ea6c98b3846127a2e3ca8c0983e2ac))
* **tutorial:** align copilot spotlights, nav and reduced-motion demos ([2981f58](https://github.com/AntoC-dev/Recipedia/commit/2981f58c57d85c8ee91e31817f1481a1032025b2))
* **tutorial:** copilot spotlight alignment, navigation & reduced-motion ([#297](https://github.com/AntoC-dev/Recipedia/issues/297)) ([84ac84a](https://github.com/AntoC-dev/Recipedia/commit/84ac84acc1c7f38175c528a53947ab9d15dd5a7a))

## [2.38.0](https://github.com/AntoC-dev/Recipedia/compare/v2.37.1...v2.38.0) (2026-06-16)

### Features

* **logging:** daily log rotation, retention, and observability gaps ([#292](https://github.com/AntoC-dev/Recipedia/issues/292)) ([776e586](https://github.com/AntoC-dev/Recipedia/commit/776e5866db52568bfe3b0e76bbb34035337bf49f))
* **logging:** daily rotation, 30-day retention, bug-report update ([cb5d992](https://github.com/AntoC-dev/Recipedia/commit/cb5d9920353a717da5bcd6a7f89442921d28bf88))
* **logging:** fill debug/warn coverage gaps across form and import modules ([6c6b4da](https://github.com/AntoC-dev/Recipedia/commit/6c6b4da79484412548b011a619e06e19ba252593))
* **tutorial:** add useReducedMotion accessibility hook ([8d52b10](https://github.com/AntoC-dev/Recipedia/commit/8d52b10cbc007935d2cb7f38474784254f4bf436))

### Bug Fixes

* **deps:** resolve critical and high security advisories ([#295](https://github.com/AntoC-dev/Recipedia/issues/295)) ([0023a1a](https://github.com/AntoC-dev/Recipedia/commit/0023a1a1005937785ca5b02345455bd71b3a8896))
* **deps:** resolve critical and high security advisories via npm audit fix ([598b0b7](https://github.com/AntoC-dev/Recipedia/commit/598b0b7d279b4a10fe729e3195e07fa5662f23e3))
* **recipes,ocr:** wrap async ops in try/catch/finally to prevent stuck state ([cc54851](https://github.com/AntoC-dev/Recipedia/commit/cc548518e7013666cde3c4fef1ec98a7e297fcc4))
* **startup:** unregister legacy background tasks on app init ([87f3e09](https://github.com/AntoC-dev/Recipedia/commit/87f3e09a620291f992605f29657fe53fa580138b))
* **startup:** unregister legacy background tasks on app init ([#293](https://github.com/AntoC-dev/Recipedia/issues/293)) ([6c9710e](https://github.com/AntoC-dev/Recipedia/commit/6c9710ebd3ea6c98b3846127a2e3ca8c0983e2ac))
* **tutorial:** align copilot spotlights, nav and reduced-motion demos ([2981f58](https://github.com/AntoC-dev/Recipedia/commit/2981f58c57d85c8ee91e31817f1481a1032025b2))
* **tutorial:** copilot spotlight alignment, navigation & reduced-motion ([#297](https://github.com/AntoC-dev/Recipedia/issues/297)) ([84ac84a](https://github.com/AntoC-dev/Recipedia/commit/84ac84acc1c7f38175c528a53947ab9d15dd5a7a))

## [2.38.0](https://github.com/AntoC-dev/Recipedia/compare/v2.37.1...v2.38.0) (2026-06-13)

### Features

* **logging:** daily log rotation, retention, and observability gaps ([#292](https://github.com/AntoC-dev/Recipedia/issues/292)) ([776e586](https://github.com/AntoC-dev/Recipedia/commit/776e5866db52568bfe3b0e76bbb34035337bf49f))
* **logging:** daily rotation, 30-day retention, bug-report update ([cb5d992](https://github.com/AntoC-dev/Recipedia/commit/cb5d9920353a717da5bcd6a7f89442921d28bf88))
* **logging:** fill debug/warn coverage gaps across form and import modules ([6c6b4da](https://github.com/AntoC-dev/Recipedia/commit/6c6b4da79484412548b011a619e06e19ba252593))

### Bug Fixes

* **deps:** resolve critical and high security advisories ([#295](https://github.com/AntoC-dev/Recipedia/issues/295)) ([0023a1a](https://github.com/AntoC-dev/Recipedia/commit/0023a1a1005937785ca5b02345455bd71b3a8896))
* **deps:** resolve critical and high security advisories via npm audit fix ([598b0b7](https://github.com/AntoC-dev/Recipedia/commit/598b0b7d279b4a10fe729e3195e07fa5662f23e3))
* **recipes,ocr:** wrap async ops in try/catch/finally to prevent stuck state ([cc54851](https://github.com/AntoC-dev/Recipedia/commit/cc548518e7013666cde3c4fef1ec98a7e297fcc4))
* **startup:** unregister legacy background tasks on app init ([87f3e09](https://github.com/AntoC-dev/Recipedia/commit/87f3e09a620291f992605f29657fe53fa580138b))
* **startup:** unregister legacy background tasks on app init ([#293](https://github.com/AntoC-dev/Recipedia/issues/293)) ([6c9710e](https://github.com/AntoC-dev/Recipedia/commit/6c9710ebd3ea6c98b3846127a2e3ca8c0983e2ac))

## [2.38.0](https://github.com/AntoC-dev/Recipedia/compare/v2.37.1...v2.38.0) (2026-06-13)

### Features

* **logging:** daily log rotation, retention, and observability gaps ([#292](https://github.com/AntoC-dev/Recipedia/issues/292)) ([776e586](https://github.com/AntoC-dev/Recipedia/commit/776e5866db52568bfe3b0e76bbb34035337bf49f))
* **logging:** daily rotation, 30-day retention, bug-report update ([cb5d992](https://github.com/AntoC-dev/Recipedia/commit/cb5d9920353a717da5bcd6a7f89442921d28bf88))
* **logging:** fill debug/warn coverage gaps across form and import modules ([6c6b4da](https://github.com/AntoC-dev/Recipedia/commit/6c6b4da79484412548b011a619e06e19ba252593))

### Bug Fixes

* **recipes,ocr:** wrap async ops in try/catch/finally to prevent stuck state ([cc54851](https://github.com/AntoC-dev/Recipedia/commit/cc548518e7013666cde3c4fef1ec98a7e297fcc4))
* **startup:** unregister legacy background tasks on app init ([87f3e09](https://github.com/AntoC-dev/Recipedia/commit/87f3e09a620291f992605f29657fe53fa580138b))
* **startup:** unregister legacy background tasks on app init ([#293](https://github.com/AntoC-dev/Recipedia/issues/293)) ([6c9710e](https://github.com/AntoC-dev/Recipedia/commit/6c9710ebd3ea6c98b3846127a2e3ca8c0983e2ac))

## [2.38.0](https://github.com/AntoC-dev/Recipedia/compare/v2.37.1...v2.38.0) (2026-06-06)

### Features

* **logging:** daily log rotation, retention, and observability gaps ([#292](https://github.com/AntoC-dev/Recipedia/issues/292)) ([776e586](https://github.com/AntoC-dev/Recipedia/commit/776e5866db52568bfe3b0e76bbb34035337bf49f))
* **logging:** daily rotation, 30-day retention, bug-report update ([cb5d992](https://github.com/AntoC-dev/Recipedia/commit/cb5d9920353a717da5bcd6a7f89442921d28bf88))
* **logging:** fill debug/warn coverage gaps across form and import modules ([6c6b4da](https://github.com/AntoC-dev/Recipedia/commit/6c6b4da79484412548b011a619e06e19ba252593))

### Bug Fixes

* **recipes,ocr:** wrap async ops in try/catch/finally to prevent stuck state ([cc54851](https://github.com/AntoC-dev/Recipedia/commit/cc548518e7013666cde3c4fef1ec98a7e297fcc4))
* **startup:** unregister legacy background tasks on app init ([87f3e09](https://github.com/AntoC-dev/Recipedia/commit/87f3e09a620291f992605f29657fe53fa580138b))
* **startup:** unregister legacy background tasks on app init ([#293](https://github.com/AntoC-dev/Recipedia/issues/293)) ([6c9710e](https://github.com/AntoC-dev/Recipedia/commit/6c9710ebd3ea6c98b3846127a2e3ca8c0983e2ac))

## [2.38.0](https://github.com/AntoC-dev/Recipedia/compare/v2.37.1...v2.38.0) (2026-06-05)

### Features

* **logging:** daily log rotation, retention, and observability gaps ([#292](https://github.com/AntoC-dev/Recipedia/issues/292)) ([776e586](https://github.com/AntoC-dev/Recipedia/commit/776e5866db52568bfe3b0e76bbb34035337bf49f))
* **logging:** daily rotation, 30-day retention, bug-report update ([cb5d992](https://github.com/AntoC-dev/Recipedia/commit/cb5d9920353a717da5bcd6a7f89442921d28bf88))
* **logging:** fill debug/warn coverage gaps across form and import modules ([6c6b4da](https://github.com/AntoC-dev/Recipedia/commit/6c6b4da79484412548b011a619e06e19ba252593))

### Bug Fixes

* **recipes,ocr:** wrap async ops in try/catch/finally to prevent stuck state ([cc54851](https://github.com/AntoC-dev/Recipedia/commit/cc548518e7013666cde3c4fef1ec98a7e297fcc4))

## [2.37.1](https://github.com/AntoC-dev/Recipedia/compare/v2.37.0...v2.37.1) (2026-05-31)

### Bug Fixes

* **fuzzy:** use AND combine for recipe title similarity ([56dd83d](https://github.com/AntoC-dev/Recipedia/commit/56dd83dd2ff686e67fe8cfae87788e90c6b573f4))
* **ios-e2e:** use setTimeout for deferred work + fix copilot delay ([53c8fd7](https://github.com/AntoC-dev/Recipedia/commit/53c8fd75c2cfc54a5788162f2839821091ccad0a))
* **ocr:** bind OCR quantities via namesMatch + mergeQuantities ([4c7905f](https://github.com/AntoC-dev/Recipedia/commit/4c7905fe86471538b204d47be525ae11126bc9e0))
* **ocr:** preserve OCR order in recipe form via pre-populate ([c8f5ccb](https://github.com/AntoC-dev/Recipedia/commit/c8f5ccb02b404c728456cdf28fdd852ea67b409c))
* **quantity:** centralize quantity parsing in shared parseQuantity helper ([2c3711f](https://github.com/AntoC-dev/Recipedia/commit/2c3711f2d6c0b5f82625020daf16b40049e1548a))
* **scraper:** pin Pyodide deps to lxml 6.0.0 + add bundle validator ([f5fed27](https://github.com/AntoC-dev/Recipedia/commit/f5fed27aa55c512111941853d1bb644ab1c629c5))

### Performance Improvements

* **hooks:** cache fuzzy index per data ref, expose detailed finders ([9681b8a](https://github.com/AntoC-dev/Recipedia/commit/9681b8a36fb9e30f0050a38f8d71e4d429d78a46))
* **ocr:** skip ingredient row update when quantity is unchanged ([50378a9](https://github.com/AntoC-dev/Recipedia/commit/50378a9657250b91cd93ed1b10d479b8001f75da))
* **validation:** build pending index once, O(n) auto-resolve add-new ([190980c](https://github.com/AntoC-dev/Recipedia/commit/190980cdebc9d724fa11658da5eb3f4207a3f14e))
* **validation:** fix bulk-import freezes via FuzzyIndex migration ([#286](https://github.com/AntoC-dev/Recipedia/issues/286)) ([33cdf75](https://github.com/AntoC-dev/Recipedia/commit/33cdf75bb60974d09e34d6bfb25f1357b4ab2135))

## [2.37.0](https://github.com/AntoC-dev/Recipedia/compare/v2.36.0...v2.37.0) (2026-05-14)

### Features

* **ItemDialog:** migrate form to react-hook-form + zod ([5154e92](https://github.com/AntoC-dev/Recipedia/commit/5154e9261403945ae847e421f20c977af8a8c6b7))
* **ItemDialog:** migrate form to react-hook-form + zod ([#280](https://github.com/AntoC-dev/Recipedia/issues/280)) ([1b1f944](https://github.com/AntoC-dev/Recipedia/commit/1b1f9447305472d9cfec523890b1beb43b7681e4))

### Performance Improvements

* **ItemDialog:** lazy-mount dialog to eliminate RHF overhead when closed ([8f1833e](https://github.com/AntoC-dev/Recipedia/commit/8f1833e8d60812afba234e536d15a8f25435cc97))

## [2.36.0](https://github.com/AntoC-dev/Recipedia/compare/v2.35.3...v2.36.0) (2026-05-09)

### Features

* **BugReport:** migrate form to react-hook-form + zod ([bec6d67](https://github.com/AntoC-dev/Recipedia/commit/bec6d67dd216a259121990db056ad098478a304c))
* **BugReport:** migrate form to react-hook-form + zod ([#277](https://github.com/AntoC-dev/Recipedia/issues/277)) ([d97f4fb](https://github.com/AntoC-dev/Recipedia/commit/d97f4fbdfbf403e76cd33587294f358320f37361))
* **schemas:** add bugReportSchema with zod + [@schemas](https://github.com/schemas) path alias ([46c72ae](https://github.com/AntoC-dev/Recipedia/commit/46c72aee660984779c36f5c8ac3b02e582de3524))

## [2.35.3](https://github.com/AntoC-dev/Recipedia/compare/v2.35.2...v2.35.3) (2026-05-09)

### Bug Fixes

* **db:** guard init() against concurrent calls ([c3a75bb](https://github.com/AntoC-dev/Recipedia/commit/c3a75bbc4055e8933aea1ee5208c568a9f292d2f))
* **db:** guard init() against concurrent calls and cleanup orphan task ([#279](https://github.com/AntoC-dev/Recipedia/issues/279)) ([68e76be](https://github.com/AntoC-dev/Recipedia/commit/68e76be54609ef3249f8fb443201afc98256908f))

## [2.35.2](https://github.com/AntoC-dev/Recipedia/compare/v2.35.1...v2.35.2) (2026-05-08)

### Bug Fixes

* **deps:** fix ESLint after linting group upgrade ([f5d4626](https://github.com/AntoC-dev/Recipedia/commit/f5d46266caca7c3a6dba98f6a2dabd4e6d8ead2b))

## [2.35.1](https://github.com/AntoC-dev/Recipedia/compare/v2.35.0...v2.35.1) (2026-05-06)

### Bug Fixes

* **recipe-scraper:** pin Python deps via shared requirements.txt on Android ([a75b319](https://github.com/AntoC-dev/Recipedia/commit/a75b3190c7f968c72eb99f9b619d9f98882f2313))
* **recipe-scraper:** retry with stripped HTML when lxml fails on large pages ([5bada5a](https://github.com/AntoC-dev/Recipedia/commit/5bada5aa52ff74ab5fdc6681a87720d595645006))

## [2.35.0](https://github.com/AntoC-dev/Recipedia/compare/v2.34.0...v2.35.0) (2026-05-01)

### Features

* **ocr:** add two-step ingredient OCR with redesigned UI buttons ([7695e94](https://github.com/AntoC-dev/Recipedia/commit/7695e944b2cb2fa4e5bc05e0547d76df8d9c401b))

### Bug Fixes

* **ocr:** fix image picker, cropRect bypass, and iOS parsing order ([3f1c46a](https://github.com/AntoC-dev/Recipedia/commit/3f1c46afa7f2b4532dc31627a847f34dcd7e5c49))
* **ocr:** fix iOS image subsampling degrading OCR quality ([#200](https://github.com/AntoC-dev/Recipedia/issues/200)) ([f20f42f](https://github.com/AntoC-dev/Recipedia/commit/f20f42f5b456f3995cad4768df4915289103d823))

## [2.34.0](https://github.com/AntoC-dev/Recipedia/compare/v2.33.0...v2.34.0) (2026-04-29)

### Features

* **app:** graceful Pyodide degradation and non-blocking init ([be223f5](https://github.com/AntoC-dev/Recipedia/commit/be223f531dcd36992721cfad301f38c1d99e1efd))
* **logger:** add pyodideLogger and enable debug severity for non-prod builds ([afbdaf1](https://github.com/AntoC-dev/Recipedia/commit/afbdaf18888a0c3c48c2b586833e5144f17f1516))

### Bug Fixes

* **build:** skip pyodide setup only when bundle is valid ([8bf0e44](https://github.com/AntoC-dev/Recipedia/commit/8bf0e4411455fb494123276a098ebd0a6fe1e99c))
* **scraper:** bundle Python wheels offline instead of fetching from PyPI ([f22c463](https://github.com/AntoC-dev/Recipedia/commit/f22c463e6d690ef3dec7565a76c7921a140b0802))
* **scraper:** defer init timeout and use postMessage for WebView RPC ([f744104](https://github.com/AntoC-dev/Recipedia/commit/f744104975feaa9f6748f9864a8aafed6978656f))
* **scraper:** detect auth redirects on iOS before calling Python ([85dbd3d](https://github.com/AntoC-dev/Recipedia/commit/85dbd3d5f19887f78931a3c32b35ed40a32503c6))
* **scraper:** detect auth redirects on iOS web scraping ([#272](https://github.com/AntoC-dev/Recipedia/issues/272)) ([0c94719](https://github.com/AntoC-dev/Recipedia/commit/0c9471930333a37107fad2cb27f28ce11224a615))
* **scraper:** flatten nested ingredient name spans ([03f2aa7](https://github.com/AntoC-dev/Recipedia/commit/03f2aa7ea24a3fc443e09fee9b1c8ac34e1756f2))
* **scraper:** gate splash screen on Pyodide ready signal instead of timeout ([2f4a3ed](https://github.com/AntoC-dev/Recipedia/commit/2f4a3edd2d2ada145dd12bfc45600d6d7fa90fc1))
* **scraper:** return final URL from fetchHtml after redirects ([dd9b2a8](https://github.com/AntoC-dev/Recipedia/commit/dd9b2a8ec9e1e04c154b8027e265842ab4afbd34))

## [2.33.0](https://github.com/AntoC-dev/Recipedia/compare/v2.32.1...v2.33.0) (2026-04-28)

### Features

* **image-repair:** move to daily background task with orphan cleanup ([2468b8b](https://github.com/AntoC-dev/Recipedia/commit/2468b8b6d0612838c4fda9a8cb7715633cff1f3d))
* **image-repair:** move to daily background task with orphan cleanup ([#275](https://github.com/AntoC-dev/Recipedia/issues/275)) ([cf1c74a](https://github.com/AntoC-dev/Recipedia/commit/cf1c74a9460a89ff534dffd0bec645fde0943c39))

## [2.32.1](https://github.com/AntoC-dev/Recipedia/compare/v2.32.0...v2.32.1) (2026-04-21)

### Bug Fixes

* **dataset:** correct unit mismatch for Sésame doré in FR recipes ([ed85062](https://github.com/AntoC-dev/Recipedia/commit/ed85062eed64924429f496ac5b3883959217bec8))
* first-launch crash and infinite loading for French users ([#271](https://github.com/AntoC-dev/Recipedia/issues/271)) ([c5dac96](https://github.com/AntoC-dev/Recipedia/commit/c5dac9625dab16a1017aa482ba7126953f1cec8c))
* **tutorial:** prevent step skip and crash when initial data is empty ([0f09927](https://github.com/AntoC-dev/Recipedia/commit/0f0992719bcbe2ab732abd34ccaeecbc9bad3b82))
* **welcome:** unblock app when first-launch dataset fails to load ([b645bb7](https://github.com/AntoC-dev/Recipedia/commit/b645bb74f02863b21dc87f9d98141c5266950949))

## [2.32.0](https://github.com/AntoC-dev/Recipedia/compare/v2.31.1...v2.32.0) (2026-04-21)

### Features

* **database:** add subscribe/notify with immutable snapshots ([3199b3b](https://github.com/AntoC-dev/Recipedia/commit/3199b3b12da74d2a0cedc3deb076e11977937b11))

### Bug Fixes

* **app:** call initFileSystem before db.init on startup ([9c88a34](https://github.com/AntoC-dev/Recipedia/commit/9c88a34aac23948754648e28a1a7ec8a5c5e69a1))

## [2.31.1](https://github.com/AntoC-dev/Recipedia/compare/v2.31.0...v2.31.1) (2026-04-19)

### Bug Fixes

* **carousel:** resolve key extractor collision for recipes with same title ([4bc4828](https://github.com/AntoC-dev/Recipedia/commit/4bc48281ad1e21de12775a55849de709d2b548f5))
* **carousel:** resolve key extractor collision for recipes with same title ([76e9073](https://github.com/AntoC-dev/Recipedia/commit/76e907326755762728d7fc97a26c20f217eb4362))
* **home:** defer recommendations behind InteractionManager with skeleton UI ([ab2c35c](https://github.com/AntoC-dev/Recipedia/commit/ab2c35c64520bb6a409da996435433aa62dc0142))
* **scraper:** guard web parsing until Python scraper is ready ([ce484a4](https://github.com/AntoC-dev/Recipedia/commit/ce484a48b19a4223d6ae1416b7c0131bf94e17b2))
* **settings:** FlashList, keyExtractor, useDeferredValue search debounce ([eb72539](https://github.com/AntoC-dev/Recipedia/commit/eb7253992e2bf0b7af811df39b0dce3871199a9d))
* **startup:** parallelize AsyncStorage reads and decouple scraper ([238334d](https://github.com/AntoC-dev/Recipedia/commit/238334dea0221462455da9020ea694f99a1dc61c))
* **startup:** parallelize db.init() table creation and data loading ([07f5dfe](https://github.com/AntoC-dev/Recipedia/commit/07f5dfee9bf823371aa5bb055bec9a891cf06806))

### Performance Improvements

* **context:** Map lookup for shopping list computation ([dc535e2](https://github.com/AntoC-dev/Recipedia/commit/dc535e2ac482e7f8342d15c687095a02626090ac))
* startup, home, and settings performance optimizations ([#266](https://github.com/AntoC-dev/Recipedia/issues/266)) ([b016e81](https://github.com/AntoC-dev/Recipedia/commit/b016e81cd1eb4f9945f31e4103fcae272faf504e))

## [2.31.0](https://github.com/AntoC-dev/Recipedia/compare/v2.30.5...v2.31.0) (2026-04-16)

### Features

* **components:** add AppStatusBar and ScreenWrapper components ([7d35600](https://github.com/AntoC-dev/Recipedia/commit/7d3560084d9e7f3f0c10b7a850ba8b0056b58982))

### Bug Fixes

* **app-bar:** set zero statusBarHeight to prevent visual overlap ([2a02db3](https://github.com/AntoC-dev/Recipedia/commit/2a02db37727eb004762bba799d782849f712560a))

## [2.30.5](https://github.com/AntoC-dev/Recipedia/compare/v2.30.4...v2.30.5) (2026-04-14)

### Performance Improvements

* **reassure:** enable JSON output format ([cc2268c](https://github.com/AntoC-dev/Recipedia/commit/cc2268cf2f5c29eb08b48587830d6d7065ea2e7a))

## [2.30.4](https://github.com/AntoC-dev/Recipedia/compare/v2.30.3...v2.30.4) (2026-04-13)

### Bug Fixes

* **input:** commit-on-blur architecture to prevent E2E dropped characters ([95503d1](https://github.com/AntoC-dev/Recipedia/commit/95503d15858165ded2f82c98f6c8659f2db7e019))
* **input:** commit-on-blur architecture to prevent E2E dropped characters ([#264](https://github.com/AntoC-dev/Recipedia/issues/264)) ([713736d](https://github.com/AntoC-dev/Recipedia/commit/713736d3117f2c3f02f6f2cba00381b9d3adf260))

## [2.30.3](https://github.com/AntoC-dev/Recipedia/compare/v2.30.2...v2.30.3) (2026-04-12)

### Bug Fixes

* **ci:** remove invalid security-update from dependabot allow rules ([561e34d](https://github.com/AntoC-dev/Recipedia/commit/561e34d095d8a127bbfa6ca192f455733f278c44))
* **ci:** remove invalid security-update from dependabot allow rules ([#256](https://github.com/AntoC-dev/Recipedia/issues/256)) ([bbd5bf8](https://github.com/AntoC-dev/Recipedia/commit/bbd5bf87d884b38c82c496b52824218383caa9a8))

## [2.30.2](https://github.com/AntoC-dev/Recipedia/compare/v2.30.1...v2.30.2) (2026-04-11)

### Bug Fixes

* **ci:** fix security audit permissions and audit level ([9a9c638](https://github.com/AntoC-dev/Recipedia/commit/9a9c6384b025e03090ea7fbb629849e8d08931a5))
* **ci:** scope hardware keyboard disable to simulator device UDID ([ec6b6c7](https://github.com/AntoC-dev/Recipedia/commit/ec6b6c7400ced599650dd5a2872c66b039c1b04d))
* **ci:** use PlistBuddy for per-device hardware keyboard setting ([efc2184](https://github.com/AntoC-dev/Recipedia/commit/efc2184604ed2f1584d5bbb4a123a7f961fd25b0))
* **config:** remove expo-image plugin and exclude webview from doctor check ([a8f9cdf](https://github.com/AntoC-dev/Recipedia/commit/a8f9cdf6929d27eadcc4b3f8f9caceb20a2a1427))
* **config:** restore expo-image config plugin ([d99d878](https://github.com/AntoC-dev/Recipedia/commit/d99d87821dfc585ed09f40ab366361ae867bd47e))
* **deps:** update Expo SDK 55 packages to latest patch versions ([f9b9c73](https://github.com/AntoC-dev/Recipedia/commit/f9b9c7397fc03cf06bb6278ec6d7f00153918ecd))
* **security:** force undici ^6.24.1 to resolve high/moderate CVEs ([4b97161](https://github.com/AntoC-dev/Recipedia/commit/4b97161b7a1ad7506f5761378340da8c9062ee89))

## [2.30.1](https://github.com/AntoC-dev/Recipedia/compare/v2.30.0...v2.30.1) (2026-04-09)

### Bug Fixes

* **recipe-scraper:** fix PyodideBridge unhandled rejection on Android ([#251](https://github.com/AntoC-dev/Recipedia/issues/251)) ([2a63777](https://github.com/AntoC-dev/Recipedia/commit/2a637778152891c73cd9789749b0664d60b2dd50))
* **recipe-scraper:** lazy-load PyodideBridge to prevent Android init ([39ac571](https://github.com/AntoC-dev/Recipedia/commit/39ac571b369129fa3c041026a355382eb6a7f79f))
* **recipe-scraper:** suppress unhandled rejection in PyodideBridge ([279d5e2](https://github.com/AntoC-dev/Recipedia/commit/279d5e2bf0ee60edd26a06101cd2167650afaca7))

## [2.30.0](https://github.com/AntoC-dev/Recipedia/compare/v2.29.0...v2.30.0) (2026-04-08)

### Features

* **bulk-import:** add warning phase for pre-validation skipped recipes ([76853ca](https://github.com/AntoC-dev/Recipedia/commit/76853cab16c13e5fd6e8640abe3ed8fbbc6a938a))
* **bulk-import:** show skipped recipes in success screen ([717313c](https://github.com/AntoC-dev/Recipedia/commit/717313c8681602b9c8c13a293baf02867f8f4be2))
* **bulk-import:** surface skipped recipes with actionable feedback ([#250](https://github.com/AntoC-dev/Recipedia/issues/250)) ([fc59a04](https://github.com/AntoC-dev/Recipedia/commit/fc59a04b2f9230709470539d842a7d678c4d49e8))
* **molecules:** add testID prop to ImportErrorMessage ([ea09abd](https://github.com/AntoC-dev/Recipedia/commit/ea09abd7f5f6ede3ab3a6d885471a3b445e10d51))

## [2.29.0](https://github.com/AntoC-dev/Recipedia/compare/v2.28.9...v2.29.0) (2026-04-05)

### Features

* **bulk-import:** replace ValidationQueue with inline ValidationReviewList ([#248](https://github.com/AntoC-dev/Recipedia/issues/248)) ([029820e](https://github.com/AntoC-dev/Recipedia/commit/029820e8088ba3a33ae151ed65ecf77cc24ba3ed))
* **components:** add ValidationReviewList with FlashList ([b15f439](https://github.com/AntoC-dev/Recipedia/commit/b15f4390f4fb7ac47d1c2dbd3a5ce46a295b55bd))
* **customTypes:** introduce ValidationTypes for bulk import review ([47d271d](https://github.com/AntoC-dev/Recipedia/commit/47d271de208a0045c01a4846592c938fe7784f8d))
* **i18n:** add translation strings for validation review ([7f11f96](https://github.com/AntoC-dev/Recipedia/commit/7f11f965ad91fd83cc7a74a8469ba1da9c9542a7))

### Bug Fixes

* **ValidationReviewItem:** add marginBottom to action row ([f91bafd](https://github.com/AntoC-dev/Recipedia/commit/f91bafd303dcba3576a10cd83544daa00d90cd63))
* **ValidationReviewList:** persist add-new items to database on confirm ([56b3148](https://github.com/AntoC-dev/Recipedia/commit/56b3148fb02710daa823dfbeb01a36bfb83c67ab))

## [2.28.9](https://github.com/AntoC-dev/Recipedia/compare/v2.28.8...v2.28.9) (2026-04-05)

### Bug Fixes

* **bulk-import:** enhance and correct e2e test flows ([c5f372f](https://github.com/AntoC-dev/Recipedia/commit/c5f372fb8b79c8f74c4b7990e26193d9e2827fec))
* **recipe/edit:** remove redundant centerElement property in test YAML ([c02846d](https://github.com/AntoC-dev/Recipedia/commit/c02846d30a1166b08e1a070b3497a8c240134858))
* **Search:** ensure FlashList maintains scroll position on updates ([aea0543](https://github.com/AntoC-dev/Recipedia/commit/aea05438af2d0ff58aecb3db28d7a8b165e264a5))
* **Search:** reset scroll position when search string is cleared ([5e48e28](https://github.com/AntoC-dev/Recipedia/commit/5e48e28001189c8d45b21cfa1560658f73a09456))
* **tests/e2e:** update ID targeting for bulk import discovery ([6a51fc1](https://github.com/AntoC-dev/Recipedia/commit/6a51fc1cc24bdaa2c991a561f3d3dfda2717a7b0))
* **tests/e2e:** update recipe card ID matching in bulk-import tests ([4f27d88](https://github.com/AntoC-dev/Recipedia/commit/4f27d8880fe8628156734da740fd64e4fba6112a))
* **tests/e2e:** update recipe card IDs in e2e tests for consistency ([9979c5f](https://github.com/AntoC-dev/Recipedia/commit/9979c5f4f09032170b5ce6ff39ba3caaafb16db5))

### Performance Improvements

* search screen ([#244](https://github.com/AntoC-dev/Recipedia/issues/244)) ([ba73578](https://github.com/AntoC-dev/Recipedia/commit/ba735789407b55616ea35a16975d0ec0ff66fc15))

## [2.28.8](https://github.com/AntoC-dev/Recipedia/compare/v2.28.7...v2.28.8) (2026-04-04)

### Bug Fixes

* **DatabasePickerDialog:** replace useDeferredValue with manual debounce ([a442846](https://github.com/AntoC-dev/Recipedia/commit/a442846cf2d8d319bccdb37d6dea84c4d360678c))
* **DatabasePickerDialog:** replace useDeferredValue with manual debounce ([#249](https://github.com/AntoC-dev/Recipedia/issues/249)) ([b4a3b16](https://github.com/AntoC-dev/Recipedia/commit/b4a3b1673b3ba393cd97496ca9aed0895a79945c))

## [2.28.7](https://github.com/AntoC-dev/Recipedia/compare/v2.28.6...v2.28.7) (2026-04-02)

### Bug Fixes

* **app.config:** update iOS usage descriptions for camera and photo ([17db460](https://github.com/AntoC-dev/Recipedia/commit/17db46086267678049486c399ac8143c454ebc88))
* **app.config:** update iOS usage descriptions for camera and photo ([#247](https://github.com/AntoC-dev/Recipedia/issues/247)) ([bd9d69c](https://github.com/AntoC-dev/Recipedia/commit/bd9d69cdd344441ccd1c6345d4039b36c16f16eb))

## [2.28.6](https://github.com/AntoC-dev/Recipedia/compare/v2.28.5...v2.28.6) (2026-04-01)

### Bug Fixes

* **FileGestion:** improve error handling ([b43131b](https://github.com/AntoC-dev/Recipedia/commit/b43131b28578b455dca92e9f14ad6951c74d09bc))
* production init ([#245](https://github.com/AntoC-dev/Recipedia/issues/245)) ([bb0f7bb](https://github.com/AntoC-dev/Recipedia/commit/bb0f7bbd385de90816f7690531627589a5e0ca27))
* **RecipeDatabaseContext:** enhance error handling for dataset loading ([d57f373](https://github.com/AntoC-dev/Recipedia/commit/d57f3732417f9056a25598db170add0d4e52db04))
* **recipes:** correct unit for golden sesame seeds from tbsp to g ([4659077](https://github.com/AntoC-dev/Recipedia/commit/46590770ea36d57f5f30407021cf9692db9b6bc6))

## [2.28.5](https://github.com/AntoC-dev/Recipedia/compare/v2.28.4...v2.28.5) (2026-03-30)

### Bug Fixes

* **SearchBar:** use local state to prevent iOS 26 character drop ([ed32f9c](https://github.com/AntoC-dev/Recipedia/commit/ed32f9cf44df4e896631a17e48da8aaa5f0d7d9f))
* **SearchBar:** use local state to prevent iOS 26 character drop ([#243](https://github.com/AntoC-dev/Recipedia/issues/243)) ([df4f07f](https://github.com/AntoC-dev/Recipedia/commit/df4f07fc4dd0c2cadbcd6f3e21c077c1ea791384))

## [2.28.4](https://github.com/AntoC-dev/Recipedia/compare/v2.28.3...v2.28.4) (2026-03-30)

### Bug Fixes

* **search:** fix TextWhenEmpty layout collapse on iOS and improve test coverage ([#241](https://github.com/AntoC-dev/Recipedia/issues/241)) ([a702a81](https://github.com/AntoC-dev/Recipedia/commit/a702a810908266f9b77dbabe4d47d79db3ecf9fb))
* **search:** use flexGrow instead of flex on ScrollView contentContainerStyle ([4b31bc1](https://github.com/AntoC-dev/Recipedia/commit/4b31bc150289524b01ea531e124452a152dfa41c))

## [2.28.3](https://github.com/AntoC-dev/Recipedia/compare/v2.28.2...v2.28.3) (2026-03-29)

### Bug Fixes

* **build:** fix babel path alias resolution for tsconfig paths ([a50ba0b](https://github.com/AntoC-dev/Recipedia/commit/a50ba0bff4761eec843752183f1cbd3b95ab1e23))

## [2.28.2](https://github.com/AntoC-dev/Recipedia/compare/v2.28.1...v2.28.2) (2026-03-29)

### Bug Fixes

* **season:** remove wildcard '*' from ingredient seasonality ([#239](https://github.com/AntoC-dev/Recipedia/issues/239)) ([ade47d1](https://github.com/AntoC-dev/Recipedia/commit/ade47d12fcab4294de7da81e662edda107017440))
* **season:** remove wildcard '*' from seasonality and add startup migration ([33b48d9](https://github.com/AntoC-dev/Recipedia/commit/33b48d93cf8e0732a0e60383636aa4541422e049))
* **test:** correct exact-match tag test to match actual behavior ([a9068d1](https://github.com/AntoC-dev/Recipedia/commit/a9068d141f5835e8b3df6ee866c0cbda4452cf72))

## [2.28.1](https://github.com/AntoC-dev/Recipedia/compare/v2.28.0...v2.28.1) (2026-03-26)

### Bug Fixes

* **dialog:** defer search filtering to prevent input duplication ([4e78766](https://github.com/AntoC-dev/Recipedia/commit/4e787660cb05102a1a70309da320f2b3b11ce9a5))
* **dialog:** defer search filtering to prevent input duplication ([#236](https://github.com/AntoC-dev/Recipedia/issues/236)) ([59cbc5e](https://github.com/AntoC-dev/Recipedia/commit/59cbc5e3890060565cefdff8f3923f15ec9651b2))

## [2.28.0](https://github.com/AntoC-dev/Recipedia/compare/v2.27.1...v2.28.0) (2026-03-25)

### Features

* **file-gestion:** implement orphan image cleanup ([9051d57](https://github.com/AntoC-dev/Recipedia/commit/9051d57f9610fcacd948f88a4624a522cc3a60c0))
* remove orphans file ([#234](https://github.com/AntoC-dev/Recipedia/issues/234)) ([f78e85c](https://github.com/AntoC-dev/Recipedia/commit/f78e85c33014815e6592a5d35fd261ee945780fe))

## [2.27.1](https://github.com/AntoC-dev/Recipedia/compare/v2.27.0...v2.27.1) (2026-03-24)

### Bug Fixes

* **file-system:** fix double-slash in image URI causing images not to load ([1058e6c](https://github.com/AntoC-dev/Recipedia/commit/1058e6c9bf1034446a328df791ba22fd71a760cc))
* **file-system:** use copy instead of move for dataset images ([d1db2aa](https://github.com/AntoC-dev/Recipedia/commit/d1db2aaa50b657a89c44a99f004769fac0982dca))

## [2.27.0](https://github.com/AntoC-dev/Recipedia/compare/v2.26.1...v2.27.0) (2026-03-24)

### Features

* **seasonality:** add select all / deselect all button to SeasonalityCalendar ([26be503](https://github.com/AntoC-dev/Recipedia/commit/26be503ff617889faa64b1114c54a594d5f19def))
* **seasonality:** add select all / deselect all button to SeasonalityCalendar ([#233](https://github.com/AntoC-dev/Recipedia/issues/233)) ([3e95eb8](https://github.com/AntoC-dev/Recipedia/commit/3e95eb8a5158219b4e25fa38ee93fb83b8451683))

### Bug Fixes

* **mocks:** expose ::Children testID on Button in react-native-paper mock ([8a736eb](https://github.com/AntoC-dev/Recipedia/commit/8a736eb403a823761297bfb50895d634b96255d4))

## [2.26.1](https://github.com/AntoC-dev/Recipedia/compare/v2.26.0...v2.26.1) (2026-03-23)

### Bug Fixes

* **recipe-edit:** sync all form fields from saved recipe after editing ([#232](https://github.com/AntoC-dev/Recipedia/issues/232)) ([aa7690f](https://github.com/AntoC-dev/Recipedia/commit/aa7690f380b13f219d16e450c76ebfa9de860478))
* **recipe-edit:** sync image URI from saved recipe after editing ([2ca69e4](https://github.com/AntoC-dev/Recipedia/commit/2ca69e4db49d0ba6736920725878a69a190d0d73))
* **recipe-form:** prevent ingredient double-scaling in resetToOriginal ([7e4e7c1](https://github.com/AntoC-dev/Recipedia/commit/7e4e7c13c029026aaa6a4ba29f05b38940144a72))

## [2.26.0](https://github.com/AntoC-dev/Recipedia/compare/v2.25.1...v2.26.0) (2026-03-22)

### Features

* **scraper:** ignore plain butter/beurre when no quantity is provided ([65326e4](https://github.com/AntoC-dev/Recipedia/commit/65326e42612639c951e81bb88e7b84861abdc92b))
* **scraper:** ignore plain butter/beurre without quantity + ingredient dataset fixes ([#231](https://github.com/AntoC-dev/Recipedia/issues/231)) ([090f7e4](https://github.com/AntoC-dev/Recipedia/commit/090f7e404bd935b6560f265c429df419db5e3b3c))

### Bug Fixes

* **ingredients:** remove duplicates and correct typo in `ingredients.ts` ([08f995a](https://github.com/AntoC-dev/Recipedia/commit/08f995a0f28615130593600eb28df0d649df242b))

## [2.25.1](https://github.com/AntoC-dev/Recipedia/compare/v2.25.0...v2.25.1) (2026-03-22)

### Bug Fixes

* **file-system:** use copy+delete instead of move for recipe images ([6608c7a](https://github.com/AntoC-dev/Recipedia/commit/6608c7a41a592b32a6459375c0222d93b255ee5f))
* **file-system:** use copy+delete instead of move for recipe images ([#230](https://github.com/AntoC-dev/Recipedia/issues/230)) ([f4250ae](https://github.com/AntoC-dev/Recipedia/commit/f4250aeb7be489644e8e87c9894bf4227c483eda))

## [2.25.0](https://github.com/AntoC-dev/Recipedia/compare/v2.24.0...v2.25.0) (2026-03-22)

### Features

* **components:** add SelectableAccordion component ([33da51e](https://github.com/AntoC-dev/Recipedia/commit/33da51e80ee6ab54c6a2c43b074accb1ed67dc12))
* **dialog:** add maxHeight to prevent overflow on small screens ([2e28523](https://github.com/AntoC-dev/Recipedia/commit/2e285239882aeb75400e6d65b8f98293533ab129))

## [2.24.0](https://github.com/AntoC-dev/Recipedia/compare/v2.23.1...v2.24.0) (2026-03-18)

### Features

* **modal-image-select:** add autoSelect prop for immediate pick in edit mode ([4752aec](https://github.com/AntoC-dev/Recipedia/commit/4752aecd7b8509593007ffaa93a779dea4a82447))

### Bug Fixes

* **file-gestion:** use UUID filenames and moveAsync to fix image cache stale ([adf699b](https://github.com/AntoC-dev/Recipedia/commit/adf699b685d72bcb2fe7cddb5966c278c01e8f94))
* **recipe:** fix image not updating after edit ([#223](https://github.com/AntoC-dev/Recipedia/issues/223)) ([cbc7e45](https://github.com/AntoC-dev/Recipedia/commit/cbc7e45f4c90d9f4daf803c7b3b4a7ba0a78388a))
* **recipe:** fix image not updating in readOnly→edit flow ([1e9c4ea](https://github.com/AntoC-dev/Recipedia/commit/1e9c4ea9e548e380f7ca3a032d8b495d8a7a5705))

## [2.23.1](https://github.com/AntoC-dev/Recipedia/compare/v2.23.0...v2.23.1) (2026-03-17)

### Bug Fixes

* **image-repair:** detect placeholder images via provider MD5 comparison ([1189ac4](https://github.com/AntoC-dev/Recipedia/commit/1189ac4ad895c120612f1b03330f755c8f8ede26))
* **image-repair:** detect placeholder images via provider MD5 comparison ([#227](https://github.com/AntoC-dev/Recipedia/issues/227)) ([5556570](https://github.com/AntoC-dev/Recipedia/commit/55565707fc1629c6704f65b2210b892f708cd0e2))

## [2.23.0](https://github.com/AntoC-dev/Recipedia/compare/v2.22.1...v2.23.0) (2026-03-16)

### Features

* **ingredients:** add delete button and move note icon to other column ([946f604](https://github.com/AntoC-dev/Recipedia/commit/946f6047d3eddf2945253ba6f6f915656c3b85bb))
* **ingredients:** add per-row delete button and dedicated note icon column ([#221](https://github.com/AntoC-dev/Recipedia/issues/221)) ([0114173](https://github.com/AntoC-dev/Recipedia/commit/0114173ba94df7f57b0fc168356ebe57ffb09722))

### Bug Fixes

* **ingredients:** fall back to unit/quantity when original is empty ([cff88eb](https://github.com/AntoC-dev/Recipedia/commit/cff88ebbaa71d2146d97c1b7127093f2e2da085b))
* **types:** add ingredient names/quantities enum values and fix fallback ([53c142f](https://github.com/AntoC-dev/Recipedia/commit/53c142f3c6046be0c7bc23c1f47533a823f9dd38))

## [2.22.1](https://github.com/AntoC-dev/Recipedia/compare/v2.22.0...v2.22.1) (2026-03-15)

### Bug Fixes

* **bulk-import:** scale ingredient quantities to defaultPersons on import ([7852687](https://github.com/AntoC-dev/Recipedia/commit/7852687a766c02d2534450817a0262d4db408bc7))
* **bulk-import:** scale ingredient quantities to defaultPersons on import ([#222](https://github.com/AntoC-dev/Recipedia/issues/222)) ([ef7336b](https://github.com/AntoC-dev/Recipedia/commit/ef7336b893bb4c799226bdab00187635ba6de554))
* **types:** add ingredientNames/ingredientQuantities to OCR return type only ([d77b40d](https://github.com/AntoC-dev/Recipedia/commit/d77b40d37f247cb7d1e6ab4222ffd09598f8fb3b))

## [2.22.0](https://github.com/AntoC-dev/Recipedia/compare/v2.21.1...v2.22.0) (2026-03-14)

### Features

* **categories:** add bread, baking, and topping ingredient categories ([b648fb8](https://github.com/AntoC-dev/Recipedia/commit/b648fb88230817fe0c84162d3c4b497c4ecddbce))
* **categories:** add bread, baking, and topping ingredient categories ([#220](https://github.com/AntoC-dev/Recipedia/issues/220)) ([9e08f8b](https://github.com/AntoC-dev/Recipedia/commit/9e08f8ba5625725d1221a28e31bc6899967cabd0))
* **datasets:** add missing ingredients to Chicken Tacos and Sushi Rolls ([10004d7](https://github.com/AntoC-dev/Recipedia/commit/10004d7220102853c21bdb59228adecb098905dd))
* **useCategories:** update filters to include non-ingredient categories ([83df483](https://github.com/AntoC-dev/Recipedia/commit/83df4834dd27860a147d576410b9f03b1badb0ca))

## [2.21.1](https://github.com/AntoC-dev/Recipedia/compare/v2.21.0...v2.21.1) (2026-03-11)

### Bug Fixes

* **SimilarityDialog:** reset internal state when item name changes ([fdf6616](https://github.com/AntoC-dev/Recipedia/commit/fdf661600297b599c9889b9890edd90f27221591))

## [2.21.0](https://github.com/AntoC-dev/Recipedia/compare/v2.20.1...v2.21.0) (2026-03-10)

### Features

* **translations:** add generic cooking oil to ignored ingredient matches ([ed3c3b1](https://github.com/AntoC-dev/Recipedia/commit/ed3c3b174b953558994eb84fbd13ee42fc47db7f))
* **translations:** add generic cooking oil to ignored ingredient matches ([#214](https://github.com/AntoC-dev/Recipedia/issues/214)) ([68a5f5c](https://github.com/AntoC-dev/Recipedia/commit/68a5f5c33da09e719d8a8b22d907af8432c493d5))

## [2.20.1](https://github.com/AntoC-dev/Recipedia/compare/v2.20.0...v2.20.1) (2026-03-09)

### Bug Fixes

* **useDiscoveryWorkflow:** prevent discovery finally block from clobbering parsing state ([ac00ac6](https://github.com/AntoC-dev/Recipedia/commit/ac00ac69f218b36eb68538567acfc5327ce4d6af))
* **useDiscoveryWorkflow:** prevent discovery finally block from clobbering parsing state ([#213](https://github.com/AntoC-dev/Recipedia/issues/213)) ([fedfd17](https://github.com/AntoC-dev/Recipedia/commit/fedfd17458708957b9b30ebba21a05168a008eb0))

## [2.20.0](https://github.com/AntoC-dev/Recipedia/compare/v2.19.2...v2.20.0) (2026-03-08)

### Features

* **AppWrapper:** trigger image repair once on app ready ([201cf6e](https://github.com/AntoC-dev/Recipedia/commit/201cf6e60b65abad5817c3de5c1a4d99500dafd3))
* auto-repair recipes with missing images at app startup ([#212](https://github.com/AntoC-dev/Recipedia/issues/212)) ([b6bf382](https://github.com/AntoC-dev/Recipedia/commit/b6bf3828da356a6cac2d1753d65867b264053a04))
* **providers:** add canHandleUrl and findProviderForUrl for URL-based dispatch ([dbec170](https://github.com/AntoC-dev/Recipedia/commit/dbec170efb2f07da7248bed377cc48658f57d806))
* **utils:** add repairMissingRecipeImages utility ([3fd43ba](https://github.com/AntoC-dev/Recipedia/commit/3fd43ba5368f5fa4e8ca97cebce8a283a6be2aed))

## [2.19.2](https://github.com/AntoC-dev/Recipedia/compare/v2.19.1...v2.19.2) (2026-03-08)

### Bug Fixes

* **CustomTextInput:** prevent cursor reset during controlled re-renders ([93fda82](https://github.com/AntoC-dev/Recipedia/commit/93fda82142a4cfa9ac839c064dce6dceabecf23f))
* **ItemDialog:** prevent cursor reset from item prop reference changes ([6affc03](https://github.com/AntoC-dev/Recipedia/commit/6affc034ab591bfb9af4d6cccc10687ccff4a326))
* prevent cursor position reset in ItemDialog text inputs ([#210](https://github.com/AntoC-dev/Recipedia/issues/210)) ([2d401dd](https://github.com/AntoC-dev/Recipedia/commit/2d401ddb24686be8244ce476a11ad99a1bcb73fc))

## [2.19.1](https://github.com/AntoC-dev/Recipedia/compare/v2.19.0...v2.19.1) (2026-03-08)

### Bug Fixes

* **bulk-import:** skip image download when recipe.imageUrl is a placeholder ([43820bc](https://github.com/AntoC-dev/Recipedia/commit/43820bcd8ae5062ba6ecd7e745dfcec499d8c13d))
* prevent placeholder images from being saved in recipe imports ([#211](https://github.com/AntoC-dev/Recipedia/issues/211)) ([49cf517](https://github.com/AntoC-dev/Recipedia/commit/49cf517f38081cc5c1a65dadc1e8bc323f3034ee))
* **scraper:** treat placeholder images as absent in applyEnhancements ([7672bc0](https://github.com/AntoC-dev/Recipedia/commit/7672bc00d02b698eda43f0c9ad51ac593bb10f72))

## [2.19.0](https://github.com/AntoC-dev/Recipedia/compare/v2.18.2...v2.19.0) (2026-03-07)

### Features

* **settings:** add search bar to SettingsItemList ([3da19d2](https://github.com/AntoC-dev/Recipedia/commit/3da19d21f32a37390fd5aa4e1d0209276ebf137d))
* **settings:** add search bar to SettingsItemList ([#207](https://github.com/AntoC-dev/Recipedia/issues/207)) ([86ee965](https://github.com/AntoC-dev/Recipedia/commit/86ee965d5dcf89649d938c0606ed7f152e762cbb))

## [2.18.2](https://github.com/AntoC-dev/Recipedia/compare/v2.18.1...v2.18.2) (2026-03-02)

### Bug Fixes

* correct tag and ingredient editing bugs in recipe form ([#206](https://github.com/AntoC-dev/Recipedia/issues/206)) ([51490a9](https://github.com/AntoC-dev/Recipedia/commit/51490a98b9251f5fec8dc69096cba99659a86a23))
* **HorizontalList:** use item content as React key instead of index ([dae5d95](https://github.com/AntoC-dev/Recipedia/commit/dae5d95c1187366d5031ee369da19d69668e6171))
* **RecipeIngredients:** stable row key and guard empty-name validation ([8d68b4c](https://github.com/AntoC-dev/Recipedia/commit/8d68b4c5b0f436652cd3f614cf2d41a611a108e2))
* **RecipeTags, useRecipeTags:** guard empty tag and fix stale setState closures ([e873bf5](https://github.com/AntoC-dev/Recipedia/commit/e873bf5003932a83438a4fb43c1be30c90fa1dec))
* **TextInputWithDropDown:** prevent double onValidate fire on dropdown select ([d128efc](https://github.com/AntoC-dev/Recipedia/commit/d128efc25d986686e078fbdcee52e263b9d7f3dc))
* **useRecipeIngredients:** preserve slot on edit, remove on validation dismiss ([17810da](https://github.com/AntoC-dev/Recipedia/commit/17810da725930db376578c6e12555858e785d0d9))

## [2.18.1](https://github.com/AntoC-dev/Recipedia/compare/v2.18.0...v2.18.1) (2026-02-27)

### Bug Fixes

* **bulk-import:** use defaultPersons instead of provider's persons count ([a5f8358](https://github.com/AntoC-dev/Recipedia/commit/a5f835837288cc264179edf214894d5d02c4a45f))
* **bulk-import:** use defaultPersons instead of provider's persons count ([#205](https://github.com/AntoC-dev/Recipedia/issues/205)) ([514b6b3](https://github.com/AntoC-dev/Recipedia/commit/514b6b38184f146b41a344befc3b6a55f454ad1c))

## [2.18.0](https://github.com/AntoC-dev/Recipedia/compare/v2.17.1...v2.18.0) (2026-02-26)

### Features

* **bug-report:** add Report a Bug screen with E2E test suite ([#201](https://github.com/AntoC-dev/Recipedia/issues/201)) ([76da622](https://github.com/AntoC-dev/Recipedia/commit/76da6229d95395b39253e364fc8d861c7c60ff48)), closes [#6](https://github.com/AntoC-dev/Recipedia/issues/6) [#5](https://github.com/AntoC-dev/Recipedia/issues/5)
* **bug-report:** add Report a Bug screen with email, logs and screenshots ([8fe1f31](https://github.com/AntoC-dev/Recipedia/commit/8fe1f311bddc4106d864f92584d7fe05c380e678))
* **ImageThumbnail:** extract thumbnail with proportional overlay ([a1c063e](https://github.com/AntoC-dev/Recipedia/commit/a1c063ec426759478ca00ede03802c09e93e122d))

### Bug Fixes

* **BugReport:** enhance snackbar dismiss with dataset type check ([60619f5](https://github.com/AntoC-dev/Recipedia/commit/60619f5db80cda0e01fddd2cdca19457e5703042))
* **BugReport:** use dedicated bugReportLogger and fix minor issues ([88104c4](https://github.com/AntoC-dev/Recipedia/commit/88104c47961ec4901723b6efa4cb9638e8315275))
* **ci:** skip npm ci on node_modules cache hit to fix iOS build ([bd404f8](https://github.com/AntoC-dev/Recipedia/commit/bd404f81b8a44a3e3a5b680cebc79799257426bd))
* **e2e:** update stale SeenIndicator testIDs after refactor ([1956460](https://github.com/AntoC-dev/Recipedia/commit/1956460c4a32d9dd9ccf10d7a4cd597065b4a362))
* **test:** expose Snackbar onDismiss prop in react-native-paper mock ([ee5ca23](https://github.com/AntoC-dev/Recipedia/commit/ee5ca23b0c02eb735ad8d98bcaaa0df393d3c287))

## [2.17.1](https://github.com/AntoC-dev/Recipedia/compare/v2.17.0...v2.17.1) (2026-02-26)

### Bug Fixes

* **ci:** strip .zip suffix from suite dir names when merging Maestro logs ([3ab40f3](https://github.com/AntoC-dev/Recipedia/commit/3ab40f3e0ced2db7c595e8a58dad031a479a0af6))
* **recipe:** image not persisting when added in edit mode ([#202](https://github.com/AntoC-dev/Recipedia/issues/202)) ([4e5616f](https://github.com/AntoC-dev/Recipedia/commit/4e5616f93580ab267d35c82fbaeb25f21665b071))
* **recipe:** refactor modal field handling for OCR image selection ([29b3506](https://github.com/AntoC-dev/Recipedia/commit/29b3506e182a18400920f9159d6e6c915a38f7c4))
* **recipe:** save image before clearing cache in edit mode ([e2e68de](https://github.com/AntoC-dev/Recipedia/commit/e2e68decce64372dba73a81fc50c283ad06c1ee2))

## [2.17.0](https://github.com/AntoC-dev/Recipedia/compare/v2.16.1...v2.17.0) (2026-02-22)

### Features

* **ios:** add authentication for recipe scraping ([a5ac952](https://github.com/AntoC-dev/Recipedia/commit/a5ac9528b6682417ed5a947a0da724c89e0c470c))
* **recipe-scraper:** authenticated scraping for iOS and Android  ([#198](https://github.com/AntoC-dev/Recipedia/issues/198)) ([5c49413](https://github.com/AntoC-dev/Recipedia/commit/5c49413399a3ae1d6b1fd698f6fcc49bec5fde3b))
* **useRecipeScraper:** log nutrition conversion outcome and image failures ([ea0d942](https://github.com/AntoC-dev/Recipedia/commit/ea0d9427e44fcce7cf2d320aeaf249b1e5351e70))

### Bug Fixes

* **ci:** remove zip-of-zip and add .zip extension to artifact names ([b84820e](https://github.com/AntoC-dev/Recipedia/commit/b84820ec02182f88c4ef818cf1d700fb0fe2e3dd))
* **e2e:** update HelloFresh Keftas time from 45->40 min ([76e5237](https://github.com/AntoC-dev/Recipedia/commit/76e5237b63a00349a832123a9f6851ee04b48ac4))
* **recipe-scraper:** return html from Python auth scrape and apply TS enhancements ([4ef3a89](https://github.com/AntoC-dev/Recipedia/commit/4ef3a89a3345c2f593a35371817d28478b0f7209))

## [2.16.1](https://github.com/AntoC-dev/Recipedia/compare/v2.16.0...v2.16.1) (2026-02-22)

### Bug Fixes

* **workflows:** update token to `RELEASE_PAT` in release pipeline ([c5fdc1f](https://github.com/AntoC-dev/Recipedia/commit/c5fdc1fd5591e52fa72fce15d897388392c11cd5))
* **workflows:** update token to `RELEASE_PAT` in release pipeline ([#199](https://github.com/AntoC-dev/Recipedia/issues/199)) ([fac79a9](https://github.com/AntoC-dev/Recipedia/commit/fac79a9eee8656e6b90007de276a4a04a0a0dc6f))

## [2.16.0](https://github.com/AntoC-dev/Recipedia/compare/v2.15.2...v2.16.0) (2026-02-17)

### Features

* **app:** wait for Python scraper during initialization ([c8ddd5d](https://github.com/AntoC-dev/Recipedia/commit/c8ddd5ddf27c18b6e213b9bcb6fbe20146dd47db))
* **parameters:** set List.Item `accessible` prop to false ([1aa3539](https://github.com/AntoC-dev/Recipedia/commit/1aa35394a8b066beb537868ce1a6ce554dd5b990))
* **recipe-scraper:** add iOS multi-architecture support ([843d03c](https://github.com/AntoC-dev/Recipedia/commit/843d03cb9a2fe2a94500fad10efcd3f04774a854))
* **recipe-scraper:** add native module warmup on startup ([b6d284b](https://github.com/AntoC-dev/Recipedia/commit/b6d284b6d753a43fba2146288b2bbc63f3c8b882))
* **recipe-scraper:** add Python logging for debugging ([021b071](https://github.com/AntoC-dev/Recipedia/commit/021b071fa01ef5954bc7692a3be0ff67812c94b0))
* **recipe-scraper:** add Python readiness API ([38d1e78](https://github.com/AntoC-dev/Recipedia/commit/38d1e783de4ccde5fddccb65e5fddb00bd3b0090))
* **recipe-scraper:** enable Python recipe-scrapers on iOS via PythonKit ([8df8407](https://github.com/AntoC-dev/Recipedia/commit/8df840738f5e3d8d90db152ea2de86527bace489))

### Bug Fixes

* **android:** decouple Android CI build from iOS Pyodide assets ([b4ca98b](https://github.com/AntoC-dev/Recipedia/commit/b4ca98b8040a7aa9465148b02863cc213320150c))
* **ci:** improve iOS log collection script with timeout and diagnostics ([5ff192d](https://github.com/AntoC-dev/Recipedia/commit/5ff192d29e50dba8416c1643dfe62540ac57551e))
* **hooks:** fix error serialization in useRecipeScraper ([0d6a3f3](https://github.com/AntoC-dev/Recipedia/commit/0d6a3f302d031a2a4085660acfc584317ddc53d0))
* **input:** disable autocorrect and spellcheck on autocomplete inputs ([f0acc02](https://github.com/AntoC-dev/Recipedia/commit/f0acc026d0e0f57b778ab1ad4ecdfe63c8822314))
* **ios:** register jstyleson as mock package for micropip in Pyodide init ([c943893](https://github.com/AntoC-dev/Recipedia/commit/c943893f39b5388a759b73fa16ac41f255bb1a17))
* **recipe-scraper:** add iOS initialization logging ([ba7ee29](https://github.com/AntoC-dev/Recipedia/commit/ba7ee293004f19e2e81dff99ad7c7cd01e09acda))
* **recipe-scraper:** add schema validation to prevent iOS crashes ([7518622](https://github.com/AntoC-dev/Recipedia/commit/7518622f5a440fb748a2e64f10761373372d3958))
* **recipe-scraper:** vendor PythonKit source to avoid SPM linking issues ([53090a1](https://github.com/AntoC-dev/Recipedia/commit/53090a1182e953bacb439e56422b9bdfecdb5c04))
* **scraper:** add entity decoding safety net in enhancements layer ([537eebb](https://github.com/AntoC-dev/Recipedia/commit/537eebbfe4df1c679ef981364c396c63541eef71)), closes [#039](https://github.com/AntoC-dev/Recipedia/issues/039)
* **scraper:** decode HTML entities at source in Python scrapers ([fd496c4](https://github.com/AntoC-dev/Recipedia/commit/fd496c4c3cc67af12e439c8e0c2c149ddb4e45db))
* **scraper:** decode HTML entities in stripHtml for structured data ([7408bf3](https://github.com/AntoC-dev/Recipedia/commit/7408bf3767df63fe58401c66a8cab928cc2065f0)), closes [#039](https://github.com/AntoC-dev/Recipedia/issues/039)
* **scraper:** fix serving size inference with HTML-tag-safe kcal extraction ([4c20f1f](https://github.com/AntoC-dev/Recipedia/commit/4c20f1f9d3744e134b5cfa14d67cd960a5b1db79))
* **SearchBar:** disable autocorrect in search input field ([bcba3ad](https://github.com/AntoC-dev/Recipedia/commit/bcba3ad05133719339e4324eef4484c779c70dba))
* **TextInput:** conditionally disable autocorrect for test datasets ([38c2030](https://github.com/AntoC-dev/Recipedia/commit/38c2030dc46c97f8bd1f8cf75d177c85547339a4))

## [2.15.2](https://github.com/AntoC-dev/Recipedia/compare/v2.15.1...v2.15.2) (2026-02-02)

### Bug Fixes

* add ingredient without unit ([#192](https://github.com/AntoC-dev/Recipedia/issues/192)) ([4a0286f](https://github.com/AntoC-dev/Recipedia/commit/4a0286fbe723b2c095addad4027f726fc97b37bb))
* **e2e:** add EXIF metadata to tajineMerguez/title for Photo Picker ([4a24dfc](https://github.com/AntoC-dev/Recipedia/commit/4a24dfcfc9df1980a6333434ea83a3345cdcd7cf))

## [2.15.1](https://github.com/AntoC-dev/Recipedia/compare/v2.15.0...v2.15.1) (2026-02-01)

### Bug Fixes

* e2e tests ([#191](https://github.com/AntoC-dev/Recipedia/issues/191)) ([f870b10](https://github.com/AntoC-dev/Recipedia/commit/f870b106f5b6601af96aa8b49cac0bad08b3cc7a))
* **NumericTextInput:** remove duplicated style on inner TextInput ([4a6a034](https://github.com/AntoC-dev/Recipedia/commit/4a6a0341d8270633e79b0812c88b8da572ec013b))
* **recipe-ingredients:** add missing testID for quantity and unit cell ([cc952f4](https://github.com/AntoC-dev/Recipedia/commit/cc952f4de87f4d4b3decf2abb506bfbca52c9ccc))
* **utils/ImagePicker:** remove hardcoded width and height properties ([756bf9b](https://github.com/AntoC-dev/Recipedia/commit/756bf9bb9b93622d34491d72dd2393930ae23285))

## [2.15.0](https://github.com/AntoC-dev/Recipedia/compare/v2.14.0...v2.15.0) (2026-01-29)

### Features

* sorted validation queue ([#190](https://github.com/AntoC-dev/Recipedia/issues/190)) ([646593d](https://github.com/AntoC-dev/Recipedia/commit/646593d2adfe4509aafc1f2b6dda1a2436a62750))
* **validation:** add similarity info for improved user workflow ([0774c3d](https://github.com/AntoC-dev/Recipedia/commit/0774c3ddeaba1761ad233cd8039a6da3a2ca4515))

### Performance Improvements

* update reassure baseline [skip ci] ([ee2b683](https://github.com/AntoC-dev/Recipedia/commit/ee2b683f63b17e39a511f428f3716ea71a79904c))

## [2.14.0](https://github.com/AntoC-dev/Recipedia/compare/v2.13.0...v2.14.0) (2026-01-27)

### Features

* **similarity-dialog:** add database picker and confirmation dialogs ([8e78588](https://github.com/AntoC-dev/Recipedia/commit/8e78588d39e307e115de38e269c94006b5b98c84))

### Performance Improvements

* update reassure baseline [skip ci] ([da4e080](https://github.com/AntoC-dev/Recipedia/commit/da4e080a5de6396865c2b6d5c1c71a69108ab430))

## [2.13.0](https://github.com/AntoC-dev/Recipedia/compare/v2.12.1...v2.13.0) (2026-01-24)

### Features

* **recipe:** add source URL display with clipboard copy ([1353fd4](https://github.com/AntoC-dev/Recipedia/commit/1353fd458f8c264e27fcd28626cd9f23088a36a5))

### Bug Fixes

* include sourceUrl in recipe snapshot when saving from scrape ([4d5756d](https://github.com/AntoC-dev/Recipedia/commit/4d5756dffd8ac15a113cabc76c6e43f345ae93cd))

### Performance Improvements

* update reassure baseline [skip ci] ([3d55f70](https://github.com/AntoC-dev/Recipedia/commit/3d55f70421f6fd8d8a3ee12b44b0be2585fcb396))

## [2.12.1](https://github.com/AntoC-dev/Recipedia/compare/v2.12.0...v2.12.1) (2026-01-23)

### Performance Improvements

* update reassure baseline [skip ci] ([0b7252f](https://github.com/AntoC-dev/Recipedia/commit/0b7252feb348ac95e61ceec9ccaba838f7a5efc1))

## [2.12.0](https://github.com/AntoC-dev/Recipedia/compare/v2.11.1...v2.12.0) (2026-01-22)

### Features

* **app-config:** add iOS deployment target configuration ([0587541](https://github.com/AntoC-dev/Recipedia/commit/0587541c1aac9fea12952d42859e631af3b33a73))
* **app-config:** add iOS privacy descriptions for camera and photo ([77df272](https://github.com/AntoC-dev/Recipedia/commit/77df2723b7f90ab2391d1d895d0bd5520b722c85))
* **ImagePicker:** update cropping defaults and add sortOrder ([33e10f8](https://github.com/AntoC-dev/Recipedia/commit/33e10f8f12d93951b52d96c4eb7fce3810de994c))
* iOS ([#171](https://github.com/AntoC-dev/Recipedia/issues/171)) ([f856f3d](https://github.com/AntoC-dev/Recipedia/commit/f856f3d78649befe8eb63b705de0d70277be9af9))
* **logger:** add file-based logging for production and CI debugging ([61cef33](https://github.com/AntoC-dev/Recipedia/commit/61cef33a605cc6c5907dd4d2ceb4c34f6758d6b9))
* **OCR:** improve OCR ingredient and preparation parsing ([61fb142](https://github.com/AntoC-dev/Recipedia/commit/61fb142c6d5addcf0b6cbcb4293b912900e0d584))
* **recipe-scraper:** add cross-platform TypeScript enhancements ([a45d522](https://github.com/AntoC-dev/Recipedia/commit/a45d52220e8781a081b08532fff7ca0a693be575))
* **recipe-scraper:** update iOS support and streamline Python handling ([f31b89b](https://github.com/AntoC-dev/Recipedia/commit/f31b89bf8192631113a12a6f515e3474048a6af7))
* **RecipeIngredients:** improve accessibility ([d7f0301](https://github.com/AntoC-dev/Recipedia/commit/d7f03018236ebed4aabd2fbff8dbed3173811087))
* **SearchBar:** add `searchBarClicked` state to enhance focus handling ([44874b0](https://github.com/AntoC-dev/Recipedia/commit/44874b0810d75e567702cc4a92c55458b52971e0))

### Bug Fixes

* **e2e:** add accessibilityLabel for iOS testID compatibility ([d415d27](https://github.com/AntoC-dev/Recipedia/commit/d415d274f2a9db11430ee36bc5e1a529eba8cbb2))
* **e2e:** add platform condition for dark mode icon assertion on Android ([b9e3248](https://github.com/AntoC-dev/Recipedia/commit/b9e324857b5ccb5aca79ca7811a622097482c80f))
* **e2e:** add platform-specific assertions for language options ([33818e7](https://github.com/AntoC-dev/Recipedia/commit/33818e7593a3b1361d36c481d948f042749529ac))
* **e2e:** iOS compatibility for FAB and BottomTabs testIDs ([495e6ab](https://github.com/AntoC-dev/Recipedia/commit/495e6ab4556155e04f40f9f2bbf9f75e80a9066d))
* **e2e:** stabilize iOS CI tests with wait before/after scroll operation ([b8a368f](https://github.com/AntoC-dev/Recipedia/commit/b8a368f0cb887b66297ec9bef8d9c659351c3517))
* **e2e:** use platform-specific keyboard dismissal for iOS modals ([026a1d6](https://github.com/AntoC-dev/Recipedia/commit/026a1d68aa7600947a3d3bad4ab41d1d31bffc46))
* **RecipeSelectionCard:** adjust testID prop and simplify JSX structure ([5adbdca](https://github.com/AntoC-dev/Recipedia/commit/5adbdcaf1996c9097d31396e8a739a5ac6b38625))

### Performance Improvements

* **ci:** add build caching optimizations for faster builds ([54bf8a7](https://github.com/AntoC-dev/Recipedia/commit/54bf8a734b25d33a87f02d61b3a86c1e91608348))
* update reassure baseline [skip ci] ([d16692b](https://github.com/AntoC-dev/Recipedia/commit/d16692b8530f51fd8acedae3be78f0afbaa0e0f3))

## [2.11.1](https://github.com/AntoC-dev/Recipedia/compare/v2.11.0...v2.11.1) (2026-01-05)

### Performance Improvements

* update reassure baseline [skip ci] ([b142eec](https://github.com/AntoC-dev/Recipedia/commit/b142eec54514a17d943911387f742f9377f523cc))

## [2.11.0](https://github.com/AntoC-dev/Recipedia/compare/v2.10.4...v2.11.0) (2025-12-31)

### Features

* add hideDropdown prop to manage dropdown visibility during scroll ([2e20108](https://github.com/AntoC-dev/Recipedia/commit/2e20108b3c06be792fe6a1ad67e7944e41c67e5c))

### Performance Improvements

* update reassure baseline [skip ci] ([a090dc9](https://github.com/AntoC-dev/Recipedia/commit/a090dc9b74728bd3e2458da3a6bd6d57e2e9796b))

## [2.10.4](https://github.com/AntoC-dev/Recipedia/compare/v2.10.3...v2.10.4) (2025-12-31)

### Performance Improvements

* update reassure baseline [skip ci] ([ea9f24d](https://github.com/AntoC-dev/Recipedia/commit/ea9f24dd7ec4e9c9f28f2ca639d9e5a25a5ce134))

## [2.10.3](https://github.com/AntoC-dev/Recipedia/compare/v2.10.2...v2.10.3) (2025-12-29)

### Bug Fixes

* adjust fuzzy matching level to MODERATE for ingredient ([1ed888f](https://github.com/AntoC-dev/Recipedia/commit/1ed888f828c5661cbabd0a72d0d486fda495da68))

### Performance Improvements

* update reassure baseline [skip ci] ([c99fd3d](https://github.com/AntoC-dev/Recipedia/commit/c99fd3d0e0e039b5e690346b0e5aa96ebaa763ec))

## [2.10.2](https://github.com/AntoC-dev/Recipedia/compare/v2.10.1...v2.10.2) (2025-12-29)

### Bug Fixes

* filters sort ([#173](https://github.com/AntoC-dev/Recipedia/issues/173)) ([42a6a45](https://github.com/AntoC-dev/Recipedia/commit/42a6a459a233ff728288e24e145d2ae4f0b8a645))
* **filters:** sort ingredient objects by name property ([0d69e6f](https://github.com/AntoC-dev/Recipedia/commit/0d69e6f9ee83578eb545fd4d6f48b445814c1b52))

### Performance Improvements

* update reassure baseline [skip ci] ([3a07271](https://github.com/AntoC-dev/Recipedia/commit/3a072712de6f8d82269de6df90ed8c69201a2141))

## [2.10.1](https://github.com/AntoC-dev/Recipedia/compare/v2.10.0...v2.10.1) (2025-12-28)

### Performance Improvements

* update reassure baseline [skip ci] ([9fa15f4](https://github.com/AntoC-dev/Recipedia/commit/9fa15f455a0eb45c3e13fbee97af750f4fcc2848))

## [2.10.0](https://github.com/AntoC-dev/Recipedia/compare/v2.9.0...v2.10.0) (2025-12-26)

### Features

* **db:** handle ingredient notes in database encoding/decoding ([216f976](https://github.com/AntoC-dev/Recipedia/commit/216f976d0b5f634abe31662e1b3cdc77d4516828))
* **dialog:** add NoteEditDialog component ([a2efd0e](https://github.com/AntoC-dev/Recipedia/commit/a2efd0e641de30d17f70fd7682a44570fe4fe7ce))
* **hook:** add note support to useRecipeIngredients ([0c0b25d](https://github.com/AntoC-dev/Recipedia/commit/0c0b25dcc3ea08b57db8fdbb95b2fcc6de421dff))
* ingredient note ([#170](https://github.com/AntoC-dev/Recipedia/issues/170)) ([cb8f8ca](https://github.com/AntoC-dev/Recipedia/commit/cb8f8ca567aca2bce8005ffe2e36ad708c3709cd))
* **ingredients:** integrate note feature into RecipeIngredients component ([10584a0](https://github.com/AntoC-dev/Recipedia/commit/10584a0b9d32adc1ab5d43f30c35985f66623ebc))
* **ocr:** extract notes from OCR text in parentheses ([65fd7f6](https://github.com/AntoC-dev/Recipedia/commit/65fd7f6786be1a9af477e22ee5a3fed750626a50))
* **quantity:** parse and format notes in ingredient strings ([cb71e64](https://github.com/AntoC-dev/Recipedia/commit/cb71e641bb7efb6b8d5695ace35ce6641adef3e4))
* **scraper:** extract notes from web-scraped recipes ([905a249](https://github.com/AntoC-dev/Recipedia/commit/905a249992426b69693d56c2ba46ee7d5e843355))
* **types:** add note field to ingredient types and fix isOfType validation ([ebf8547](https://github.com/AntoC-dev/Recipedia/commit/ebf8547c100aa90e8067838860a7ecac385c136a))
* **ui:** add icons, typography, translations, and input testID for notes ([3c441e3](https://github.com/AntoC-dev/Recipedia/commit/3c441e37c4bfc911d2d211c7370e1dee74a426d9))
* **validation:** add ingredient deduplication with NaN safety ([9523167](https://github.com/AntoC-dev/Recipedia/commit/952316795b358a580e334209b0616512b24f44eb))
* **validation:** support notes in recipe validation helpers ([4ce0885](https://github.com/AntoC-dev/Recipedia/commit/4ce08859967a2e9fd5c6f1f47da07d6e0d470d28))

### Bug Fixes

* **hook:** prevent merging ingredients with different notes ([46c3ce6](https://github.com/AntoC-dev/Recipedia/commit/46c3ce63fd4ff17246ffd4583fae910263c43b10))
* **hook:** resolve stale closure issues in ingredient updates ([7b91365](https://github.com/AntoC-dev/Recipedia/commit/7b913658143bd7d803a638db647bf9925651da22))
* **scraper:** skip ignored ingredients only when they have no quantity ([fd49466](https://github.com/AntoC-dev/Recipedia/commit/fd49466e1389d25aebd7f8c3f1bcc9ce41a91249))
* **validation:** use database unit and prevent duplicate replacement ([3c33a74](https://github.com/AntoC-dev/Recipedia/commit/3c33a7427bc33ac4715576babb6202334ccd56a3))

### Performance Improvements

* update reassure baseline [skip ci] ([50cf9f2](https://github.com/AntoC-dev/Recipedia/commit/50cf9f276fb79c1bfb0672a49bcf307009fab43c))

## [2.9.0](https://github.com/AntoC-dev/Recipedia/compare/v2.8.0...v2.9.0) (2025-12-22)

### Features

* **scraper:** add fallback image extraction from JSON-LD and tests ([1c360a1](https://github.com/AntoC-dev/Recipedia/commit/1c360a1d6e17daa2f1f96c5123ca6d399d9b952f))

### Bug Fixes

* **perf:** add 30s timeout to heavy batch selection test ([27dd757](https://github.com/AntoC-dev/Recipedia/commit/27dd757217c5abb728fb493ff134cafe3eb8f31c))
* quitoque no auth ([#167](https://github.com/AntoC-dev/Recipedia/issues/167)) ([d85ed8e](https://github.com/AntoC-dev/Recipedia/commit/d85ed8ebec7ebd3f88ae1823c2d82181dccf0508))

### Performance Improvements

* update reassure baseline [skip ci] ([3beb200](https://github.com/AntoC-dev/Recipedia/commit/3beb200ba6fcd25224c8c3103216690fdef860b5))

## [2.8.0](https://github.com/AntoC-dev/Recipedia/compare/v2.7.0...v2.8.0) (2025-12-22)

### Features

* **tutorial:** mark initial menu item as cooked during onboarding ([5bc7cf2](https://github.com/AntoC-dev/Recipedia/commit/5bc7cf24715c35904122a9ba8e19b3429fe7d9a0))

### Bug Fixes

* **menu:** adjust modal height or better layout alignment ([a0dfe0b](https://github.com/AntoC-dev/Recipedia/commit/a0dfe0b52544f012255c96656657bcada4463b67))

## [2.7.0](https://github.com/AntoC-dev/Recipedia/compare/v2.6.0...v2.7.0) (2025-12-21)

### Features

* menu screen ([#164](https://github.com/AntoC-dev/Recipedia/issues/164)) ([5fa6886](https://github.com/AntoC-dev/Recipedia/commit/5fa68862fb0264a636dd50db88ce3f40315a56e7))
* **menu:** add Menu screen with weekly recipe management ([7a48972](https://github.com/AntoC-dev/Recipedia/commit/7a489720b5ae9cba487de826b16645b326e259b2))

### Bug Fixes

* **recipe-database:** remove seen history when deleting a recipe ([b9b8dd8](https://github.com/AntoC-dev/Recipedia/commit/b9b8dd832ec4f403c7afe07379d61a9d8d939367))

## [2.6.0](https://github.com/AntoC-dev/Recipedia/compare/v2.5.1...v2.6.0) (2025-12-21)

### Features

* bulk quitoque ([#163](https://github.com/AntoC-dev/Recipedia/issues/163)) ([df58121](https://github.com/AntoC-dev/Recipedia/commit/df5812178a81d50dca7080205e74c85942320eb2))
* **providers:** add language-based filtering for recipe providers ([62202b1](https://github.com/AntoC-dev/Recipedia/commit/62202b1312dfae2e75804509d98ebbd86a92b6a5))
* **providers:** add QuitoqueProvider with dynamic pagination ([19146ec](https://github.com/AntoC-dev/Recipedia/commit/19146ec7079160ca38c2a16a8da955a20ead46c8))
* **providers:** enhance discovery with retry and improved scraping ([25431db](https://github.com/AntoC-dev/Recipedia/commit/25431dba3a2a895c5914d228b99fc3df524cae9d))
* **validation:** integrate fuzzy search and enhance provider registry ([913e801](https://github.com/AntoC-dev/Recipedia/commit/913e801c8344555f56d21d1b076786659d45b8e7))

### Bug Fixes

* **providers:** extract Quitoque pagination from HTML instead of probing ([d499554](https://github.com/AntoC-dev/Recipedia/commit/d4995543156bd9d28a1124df3d5d0c32b3e79271))

### Performance Improvements

* update reassure baseline [skip ci] ([f77fd02](https://github.com/AntoC-dev/Recipedia/commit/f77fd02edb7580fcf130543ef636fe34da25d231))

## [2.5.1](https://github.com/AntoC-dev/Recipedia/compare/v2.5.0...v2.5.1) (2025-12-21)

### Bug Fixes

* settings first launch ([#165](https://github.com/AntoC-dev/Recipedia/issues/165)) ([ac864ff](https://github.com/AntoC-dev/Recipedia/commit/ac864ffff56ee46717c6c764d1e47733334bec9c))
* **settings:** use system dark mode preference when no user choice exist ([de97119](https://github.com/AntoC-dev/Recipedia/commit/de97119f109027f65c0bfcfce83df847eb051224))

### Performance Improvements

* update reassure baseline [skip ci] ([0a8fd65](https://github.com/AntoC-dev/Recipedia/commit/0a8fd65e01ea873f4fe105950a5a5b37bbbca807))

## [2.5.0](https://github.com/AntoC-dev/Recipedia/compare/v2.4.0...v2.5.0) (2025-12-20)

### Features

* bulk optimizations ([#162](https://github.com/AntoC-dev/Recipedia/issues/162)) ([5500b21](https://github.com/AntoC-dev/Recipedia/commit/5500b21f0b614f0e66d393d5d01ce79cf7f24cc6))
* **database:** add batch methods for ingredient and tag similarity ([2196a70](https://github.com/AntoC-dev/Recipedia/commit/2196a708c49a86cf10e340ccd25d1cf6d5861a0e))
* **discovery:** add skeleton loading and allow continue during discovery ([556b36a](https://github.com/AntoC-dev/Recipedia/commit/556b36a1475936106819ccb915e213b87e1fc8c4))
* **discovery:** scan categories concurrently for faster discovery ([dd60762](https://github.com/AntoC-dev/Recipedia/commit/dd60762bebfef4f22c8f7c807e73b4633bd63009))
* **import:** enhance BulkImportDiscovery with recipe categorization ([afebd8d](https://github.com/AntoC-dev/Recipedia/commit/afebd8d40458a494cc15ea6dd1bec71f9799d3f7))
* **import:** introduce visibility-based lazy loading for recipe images ([28c1ed1](https://github.com/AntoC-dev/Recipedia/commit/28c1ed1b961bfae994320570d0982e467d8a05fb))
* **validation:** show granular initialization progress ([5d121f6](https://github.com/AntoC-dev/Recipedia/commit/5d121f65a3f8d4e8cebe71c0d070049e55fcae11))

### Performance Improvements

* update reassure baseline [skip ci] ([91b5bf7](https://github.com/AntoC-dev/Recipedia/commit/91b5bf75fe267f73b1f322d63024699d8190680a))

## [2.4.0](https://github.com/AntoC-dev/Recipedia/compare/v2.3.0...v2.4.0) (2025-12-19)

### Features

* already seen bulk ([#161](https://github.com/AntoC-dev/Recipedia/issues/161)) ([b767a84](https://github.com/AntoC-dev/Recipedia/commit/b767a84505cb476443836abd4f077a157b9cff90))
* **database:** add source tracking and import history support ([73f2f64](https://github.com/AntoC-dev/Recipedia/commit/73f2f649b5b70f1a0c6ca4151e7c5df489f2acb2))
* **import:** enhance bulk import workflows with tracking ([0890569](https://github.com/AntoC-dev/Recipedia/commit/08905691084574f073266242690dbac6562ade42))
* **import:** enhance BulkImportDiscovery with recipe categorization ([5b159f8](https://github.com/AntoC-dev/Recipedia/commit/5b159f87aba8d6c60869efc1520b97d3cae8366b))

### Performance Improvements

* update reassure baseline [skip ci] ([b2e4fc2](https://github.com/AntoC-dev/Recipedia/commit/b2e4fc274d810ee70168588644f68ad80a0bcc93))

## [2.3.0](https://github.com/AntoC-dev/Recipedia/compare/v2.2.2...v2.3.0) (2025-12-19)

### Features

* bulk import for hellofresh recipes ([#159](https://github.com/AntoC-dev/Recipedia/issues/159)) ([12158a9](https://github.com/AntoC-dev/Recipedia/commit/12158a9b9141c4a00fee459a067510ef06a13d9a))
* **bulk-import:** introduce components and workflow for bulk import ([cdb551b](https://github.com/AntoC-dev/Recipedia/commit/cdb551b7f17a94e87cb46b31f066b41638b5a806))
* **providers:** add HelloFresh provider and provider registry ([bf77941](https://github.com/AntoC-dev/Recipedia/commit/bf779412b4e905b4ed770e19b61362bb849cc0ac))
* **recipe-scraper:** centralize ignored patterns logic in hook ([bb5bdac](https://github.com/AntoC-dev/Recipedia/commit/bb5bdace97786b0eda8fde233a1ca6e22cae33b0))
* **recipe-scraper:** handle HTML decoding and improve error handling ([4a8b3e7](https://github.com/AntoC-dev/Recipedia/commit/4a8b3e73302e55790979ca36ef26e08814a2c895))
* **tests:** expand unit test coverage for components, workflows, hooks ([6e001d8](https://github.com/AntoC-dev/Recipedia/commit/6e001d83b9d9b71c5a2662f0c20c2c968a85d940))
* **ui:** add error placeholder and custom borderRadius to CustomImage ([75ed210](https://github.com/AntoC-dev/Recipedia/commit/75ed21015cb5a95f02c654b434f1b5b7a39abb52))
* **utils:** add logging for missing recipe image URI ([b2f0eed](https://github.com/AntoC-dev/Recipedia/commit/b2f0eedba76fbd0f96546fcd3be83748b0df2cd0))
* **utils:** improve filename sanitization and enhance image downloading ([06a6998](https://github.com/AntoC-dev/Recipedia/commit/06a69984b42845d1c8e0ad8c7bb8413058096f7b))

### Performance Improvements

* update reassure baseline [skip ci] ([2b3c59c](https://github.com/AntoC-dev/Recipedia/commit/2b3c59cd6bd30f40166068517777b3e11840bea0))

## [2.2.2](https://github.com/AntoC-dev/Recipedia/compare/v2.2.1...v2.2.2) (2025-12-16)

### Bug Fixes

* **utils:** use correct array for random tag selection in RecipeDatabase ([f122892](https://github.com/AntoC-dev/Recipedia/commit/f12289201e9cc9ce33811d5950baf35d8455597c))

## [2.2.1](https://github.com/AntoC-dev/Recipedia/compare/v2.2.0...v2.2.1) (2025-12-16)

### Performance Improvements

* add measures ([#154](https://github.com/AntoC-dev/Recipedia/issues/154)) ([921807a](https://github.com/AntoC-dev/Recipedia/commit/921807a585651800cd23123dedad2450aeda47e2))

## [2.2.0](https://github.com/AntoC-dev/Recipedia/compare/v2.1.0...v2.2.0) (2025-12-12)

### Features

* **auth-dialog:** add password visibility toggle and reset logic ([15704af](https://github.com/AntoC-dev/Recipedia/commit/15704afe6f7e7b2788a5b1ea6f1b57acc7441207))
* **build-test:** add Maestro CLI caching and version management ([d9c117b](https://github.com/AntoC-dev/Recipedia/commit/d9c117b7557da39c6611910e4c304ffad9bb73a9))
* quitoque parsing ([#151](https://github.com/AntoC-dev/Recipedia/issues/151)) ([6fc2df9](https://github.com/AntoC-dev/Recipedia/commit/6fc2df90a382d8945ef2da3cf30768370ddb1d03))
* **recipe-scraper:** add auth dialogs + enhance scraping logic ([6a21178](https://github.com/AntoC-dev/Recipedia/commit/6a21178d36cef5fc9acd36fe257386b93f3edad9))
* **recipe-scraper:** add authentication support and improve data extraction ([88db593](https://github.com/AntoC-dev/Recipedia/commit/88db593d49f22ae5194d050bafb608c4364ac019))
* **recipe-scraper:** add kitchen staple extraction and parsing logic ([291e97e](https://github.com/AntoC-dev/Recipedia/commit/291e97e2c971aed43f7f67a25d84b7621636f451))
* **recipe-scraper:** add structured instruction extraction with titles ([be9dabf](https://github.com/AntoC-dev/Recipedia/commit/be9dabf4ec0e326ef23ba95fc77ced180f464fcf))
* **recipe-scraper:** extend ingredient extraction to include staples ([14937bf](https://github.com/AntoC-dev/Recipedia/commit/14937bf8b2cab75366ef99d217e2420d3906340a))
* **recipe-scraper:** integrate parsed instructions ([1f51301](https://github.com/AntoC-dev/Recipedia/commit/1f513016a7dce43a16b8b9c842f7a0cc654cfa6d))
* **url-validation:** improve validation with hostname check ([7dad8da](https://github.com/AntoC-dev/Recipedia/commit/7dad8da0e68bf80e81e08974f19dc18111f1e59c))

## [2.1.0](https://github.com/AntoC-dev/Recipedia/compare/v2.0.0...v2.1.0) (2025-12-11)

### Features

* marmiton url  ([#150](https://github.com/AntoC-dev/Recipedia/issues/150)) ([ac6b053](https://github.com/AntoC-dev/Recipedia/commit/ac6b05395eed35cd6e2e4ee467e7032f935e887a))
* **recipe-scraper:** improve error handling with localized messages ([bd5749b](https://github.com/AntoC-dev/Recipedia/commit/bd5749b3badaf1dc15df6fe753f4bf50aa609675))
* **recipe-scraper:** improve tag conversion and validation ([788b66c](https://github.com/AntoC-dev/Recipedia/commit/788b66c2913808208b92dbc17c5d271ff23d7c0e))

## [2.0.0](https://github.com/AntoC-dev/Recipedia/compare/v1.5.0...v2.0.0) (2025-12-11)

### ⚠ BREAKING CHANGES

* Add recipe-scraper native module with Python dependencies.
Builds now require Python 3.13+ for Android (Chaquopy) and download
BeeWare Python 3.12 framework for iOS.

- Add recipe-scraper plugin to app.config.ts
- Add Python __pycache__ to .gitignore
- Update CI to install pytest for Python tests during Android build

🤖 Generated with [Claude Code](https://claude.com/claude-code)

Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>

### Features

* add detailed UI logging and update validation flow comments ([422811e](https://github.com/AntoC-dev/Recipedia/commit/422811ecedce9069d5f8bccb28884b89ddf046d4))
* adding recipe from a website url  ([#149](https://github.com/AntoC-dev/Recipedia/issues/149)) ([7349757](https://github.com/AntoC-dev/Recipedia/commit/73497573b70885fe384105a07adc4e04e8baa0bb))
* **recipe-scraper:** add Android native module with Chaquopy Python ([e0edd64](https://github.com/AntoC-dev/Recipedia/commit/e0edd6420c688768e84c4ae7758c5f6d9237c4d0))
* **recipe-scraper:** add Expo config plugin for native build setup ([6ac901c](https://github.com/AntoC-dev/Recipedia/commit/6ac901c251efb075d2b0c3e7d22a65e3f74fa209))
* **recipe-scraper:** add iOS native module with BeeWare Python runtime ([85b25b8](https://github.com/AntoC-dev/Recipedia/commit/85b25b8aba0d6cc330fef663cea80d328adcf24e))
* **recipe-scraper:** add shared Python scraper using recipe-scrapers ([7c1c10f](https://github.com/AntoC-dev/Recipedia/commit/7c1c10fc40fa633c886ad2156650bbec4d9ec2dc))
* **recipe-scraper:** add TypeScript/Web implementation with Pyodide ([27a822f](https://github.com/AntoC-dev/Recipedia/commit/27a822f07b107d8a79dab147aa9b464d2a121bd0))
* **Recipe:** add hooks for scraper validation, cleanup, and integration ([1e58823](https://github.com/AntoC-dev/Recipedia/commit/1e5882335235c4299bd5bb00303798ac7312e572))
* **Recipe:** enable recipe creation from website URLs ([f2732ca](https://github.com/AntoC-dev/Recipedia/commit/f2732ca3083f65955b402f4f47352ac2f51e249f))
* **utils:** add function to download images to app cache ([cc8d15e](https://github.com/AntoC-dev/Recipedia/commit/cc8d15ea0b8ce5d4d2aa365965ef81f2d8d36412))
* **utils:** extend ingredient filtering with exact match patterns ([0dcba13](https://github.com/AntoC-dev/Recipedia/commit/0dcba13022ce8bf237a0e3f86e7aa2cf09be4b70))
* **utils:** extract converter for reusable conversion logic ([eff325e](https://github.com/AntoC-dev/Recipedia/commit/eff325e7a458ae06b7669b38edd98a7d728546cf))

### Bug Fixes

* **recipe-scraper:** use system Python path for Chaquopy builds ([c8ec4e2](https://github.com/AntoC-dev/Recipedia/commit/c8ec4e2d1b48a5660dd4fe6b2603d123c177033d))

### Miscellaneous Chores

* configure recipe-scraper module in app and CI ([0e3b3db](https://github.com/AntoC-dev/Recipedia/commit/0e3b3db7d0818fe221701fefd219395fec5718e7))

## [1.5.0](https://github.com/Anto-dev-perso/Recipedia/compare/v1.4.0...v1.5.0) (2025-12-07)

### Features

* add OCR and ingredient management hooks for recipe
  forms ([5b637cc](https://github.com/Anto-dev-perso/Recipedia/commit/5b637ccb49421f00add6050ad38c716fb2e5a158))
* **display:** add `formatQuantityForDisplay` for
  UI ([0e06d8f](https://github.com/Anto-dev-perso/Recipedia/commit/0e06d8f1824a91bcab48459dd36783e37f0b48a3))

### Bug Fixes

* **test:** resolve hanging tests and fix 43 failing unit
  tests ([9ed650a](https://github.com/Anto-dev-perso/Recipedia/commit/9ed650ac9c2f7ba0e726d074c0e0ee81d845e7ff))

## [1.4.0](https://github.com/AntoC-dev/Recipedia/compare/v1.3.3...v1.4.0) (2025-12-06)

### Features

* app bar in
  parameters ([#144](https://github.com/AntoC-dev/Recipedia/issues/144)) ([7f1207a](https://github.com/AntoC-dev/Recipedia/commit/7f1207ad5eb143df7b297d3a7f771285267fb72b))

### Bug Fixes

* **test:** adjust reporters for unit test coverage
  command ([5128469](https://github.com/AntoC-dev/Recipedia/commit/512846910b0ebac83837fbdfe3b5987e8844895c))

## [1.3.3](https://github.com/AntoC-dev/Recipedia/compare/v1.3.2...v1.3.3) (2025-12-05)

### Bug Fixes

* avoid state update on initial mount to fix CI E2E
  tests ([#141](https://github.com/AntoC-dev/Recipedia/issues/141)) ([bb1ef0d](https://github.com/AntoC-dev/Recipedia/commit/bb1ef0d4ef274230399a608e5b011c5dadc501f8))
* **ci:** use Node.js 22 LTS in release
  workflow ([0ca7b79](https://github.com/AntoC-dev/Recipedia/commit/0ca7b79332091e72d8d94d95909d8c716053381b))
* replace `useFocusEffect` with `useIsFocused` for focus
  handling ([386eaa0](https://github.com/AntoC-dev/Recipedia/commit/386eaa0d6f74228fa28cb29461b19788c6bebb72))

## [1.3.2](https://github.com/AntoC-dev/Recipedia/compare/v1.3.1...v1.3.2) (2025-12-04)

### Bug Fixes

* resolve ESLint warnings and TypeScript errors for React
  Compiler ([153e906](https://github.com/AntoC-dev/Recipedia/commit/153e906bf5101c6aa753293bd9049279ac40c048))

## [1.3.1](https://github.com/AntoC-dev/Recipedia/compare/v1.3.0...v1.3.1) (2025-12-03)

### Bug Fixes

* **BottomTabs:** update lazy loading logic for tutorial
  mode ([4c4c552](https://github.com/AntoC-dev/Recipedia/commit/4c4c552af9b3cafdaa091ab0ed2fdbe60eca0be6))
* **RecipeDatabaseContext:** correct update
  order ([68ec279](https://github.com/AntoC-dev/Recipedia/commit/68ec279dae4fe90482d1f4b0591ffd88055548ca))
* **RecipeIngredients:** resolve scroll blocking in ingredients
  table ([ef4539a](https://github.com/AntoC-dev/Recipedia/commit/ef4539acd1803a9f041c73548020f77266a0e368))
* **VerticalBottomButtons:** update FAB visibility with
  `useFocusEffect` ([e95d005](https://github.com/AntoC-dev/Recipedia/commit/e95d0054329ac2f1ba366f358e428dff289fe56c))

## [1.3.0](https://github.com/AntoC-dev/Recipedia/compare/v1.2.1...v1.3.0) (2025-12-01)

### Features

* add error handling and improved validation for
  tags/ingredients ([adf15e2](https://github.com/AntoC-dev/Recipedia/commit/adf15e2e879225d5f98c55ef668bf72f7e368ca0))
* **ItemDialog:** check for
  similarity ([39a6122](https://github.com/AntoC-dev/Recipedia/commit/39a6122d3b5f22dbf488b6b63aee4c3b9eac8421))
* prevents ocr duplicates and add proper dialog to add tags or
  ingredients ([#128](https://github.com/AntoC-dev/Recipedia/issues/128)) ([b166837](https://github.com/AntoC-dev/Recipedia/commit/b166837c22c33366c1def6aabf21e85bc1c59111))
* **Recipe:** handle duplicates on
  OCR ([8cac93d](https://github.com/AntoC-dev/Recipedia/commit/8cac93d755e685455471804eeb8129be7335a019))

### Bug Fixes

* don't set pending action in
  useEffect ([84c329c](https://github.com/AntoC-dev/Recipedia/commit/84c329c31364600025bbb33b7198301f6cc118b0))
* **OCR:** prevent ingredient loss during ValidationQueue
  processing ([e56ba5e](https://github.com/AntoC-dev/Recipedia/commit/e56ba5e35372ee4399f251342b8a777462f20620))
* **Recipe:** remove callback hook for
  now ([9588e5e](https://github.com/AntoC-dev/Recipedia/commit/9588e5e5b6b200f6a8890a3ea76f7f441fe7048f))
* support FormIngredientElement type after
  rebase ([e184c8b](https://github.com/AntoC-dev/Recipedia/commit/e184c8b35587246ab0e464d6ba7014a6f3d2f70e))

### Performance Improvements

* add useCallback for
  rendering ([9a06a42](https://github.com/AntoC-dev/Recipedia/commit/9a06a42c713b2921735c7f364b715ddbb77d5ddd))

## [1.2.1](https://github.com/AntoC-dev/Recipedia/compare/v1.2.0...v1.2.1) (2025-11-28)

### Bug Fixes

* **RecipePreparation:** on end doesn't works so goback to on
  change ([052a492](https://github.com/AntoC-dev/Recipedia/commit/052a4929486a58f6def168840ad67c5ee2aabce4))

## [1.2.0](https://github.com/AntoC-dev/Recipedia/compare/v1.1.0...v1.2.0) (2025-11-24)

### Features

* allow the
  edge-to-edge ([c955d34](https://github.com/AntoC-dev/Recipedia/commit/c955d3405ba345536f35e1225f8cc9c33d2dc7ea))
* edge to
  edge ([#129](https://github.com/AntoC-dev/Recipedia/issues/129)) ([372d21a](https://github.com/AntoC-dev/Recipedia/commit/372d21a5090fc1beca38fddb7359785546b3b245))

## [1.1.0](https://github.com/AntoC-dev/Recipedia/compare/v1.0.0...v1.1.0) (2025-11-18)

### Features

* **Database:** do insert in 1
  query ([beee764](https://github.com/AntoC-dev/Recipedia/commit/beee764ca88e233230a79938faaab2ef69e93f26))
* **database:** enhance dataset loading with scalable
  recipes ([a95db62](https://github.com/AntoC-dev/Recipedia/commit/a95db62a92516f053046aed9d317da9099bb6ce8))
* running async
  database ([#125](https://github.com/AntoC-dev/Recipedia/issues/125)) ([7e5fb30](https://github.com/AntoC-dev/Recipedia/commit/7e5fb3073b01ca8cbceb5bc51fd1745cbdbf4846))
* **ui:** add reusable `LoadingOverlay`
  component ([7b90e78](https://github.com/AntoC-dev/Recipedia/commit/7b90e783ccfc90cb0c23a3bb95f991c2f3698523))
* **ui:** use `LoadingOverlay` in Welcome and PersonsSettings
  screens ([c882fdc](https://github.com/AntoC-dev/Recipedia/commit/c882fdc0f961ea53543fcc72d378f72e4ccd22d2))

### Bug Fixes

* initialization on first
  launch ([3cabe97](https://github.com/AntoC-dev/Recipedia/commit/3cabe97060e9671d6896f3a1f921d57610d6a702))

## [1.0.0](https://github.com/AntoC-dev/Recipedia/compare/v0.22.1...v1.0.0) (2025-11-16)

### ⚠ BREAKING CHANGES

* **RecipeDataset:** recipes production dataset ready to go
* **Dataset:** tags production dataset ready to go
* **Dataset:** English's ingredients production dataset ready to go
* **Dataset:** French's ingredients production dataset ready to go

### Features

* **Assets:** add French localization images for store
  screens ([0903419](https://github.com/AntoC-dev/Recipedia/commit/0903419041d6e2ab02b788957e9dfac0db0ed99c))
* **Dataset:** fil the French ingredients
  database ([5fcf086](https://github.com/AntoC-dev/Recipedia/commit/5fcf086956fe6f723098f7aaa09c95bed37eca57))
* **Dataset:** fill the English ingredients
  database ([5a55240](https://github.com/AntoC-dev/Recipedia/commit/5a55240764a52ea9491e676bd77f783c274ea075))
* **Dataset:** populate English and French tags
  databases ([ecb19d4](https://github.com/AntoC-dev/Recipedia/commit/ecb19d4d3b3d2995db9da5a63a4239765f702a42))
* **env:** add a fallback with the `NODE_ENV`
  variable ([4f778d6](https://github.com/AntoC-dev/Recipedia/commit/4f778d623cfa5cc5df91835d65a122aadbc3a76a))
* **env:** update dataset type to use
  `EXPO_PUBLIC_DATASET_TYPE` ([1f6e320](https://github.com/AntoC-dev/Recipedia/commit/1f6e3200428d41f8fcef38768e786d274fe2b0f5))
* **FileGestion:** add handling for test and production dataset
  images ([3b56d38](https://github.com/AntoC-dev/Recipedia/commit/3b56d380a2ac4fb18e7534433643cecfb22d44e9))
* production datasets up and
  ready ([#117](https://github.com/AntoC-dev/Recipedia/issues/117)) ([989ed69](https://github.com/AntoC-dev/Recipedia/commit/989ed6993a639de13853d332b63574ac9442ae47))
* **RecipeDataset:** add production recipes
  images ([fe8f132](https://github.com/AntoC-dev/Recipedia/commit/fe8f132a626c75cbe55c1bae2d6555719082f65a))
* **RecipeDataset:** populate English and French recipe
  databases ([9e1ad2c](https://github.com/AntoC-dev/Recipedia/commit/9e1ad2cc8166f3d11754e167022be58b84b52b58))

### Bug Fixes

* **translations:** update French ingredient type key for
  consistency ([d5b9856](https://github.com/AntoC-dev/Recipedia/commit/d5b98564d7bd103477bd870e890cdd1a5068e7da))

## [0.22.1](https://github.com/AntoC-dev/Recipedia/compare/v0.22.0...v0.22.1) (2025-11-15)

### Bug Fixes

* **context:** handle errors in
  `getSeasonFilter` ([e864e27](https://github.com/AntoC-dev/Recipedia/commit/e864e27046d91abe6459b943e8cef58a1387eee3))
* **Recipe:** add explicit Fuse.js typing for search
  results ([488e3a3](https://github.com/AntoC-dev/Recipedia/commit/488e3a35572e8654264544cddd972dc35502ee74))
* **utils:** improve locale retrieval for language
  settings ([e3f9544](https://github.com/AntoC-dev/Recipedia/commit/e3f95442a3625ac756bcf1a701f07f77e92ad7b6))

## [0.22.0](https://github.com/AntoC-dev/Recipedia/compare/v0.21.0...v0.22.0) (2025-11-14)

### Features

* **Recipe:** replace RecipeTextRender with dedicated
  component ([4416b35](https://github.com/AntoC-dev/Recipedia/commit/4416b35937aefff735106485ba01ee1e29094ce6))
* **TextInput:** add dense and mode in text
  inputs ([d3ef302](https://github.com/AntoC-dev/Recipedia/commit/d3ef3026f8c3b5dff19764937abf7bd291a8596b))

### Bug Fixes

* **CustomTextInput:** remove tap-to-edit
  behavior ([b18271d](https://github.com/AntoC-dev/Recipedia/commit/b18271d17944830fb0a69d19fde09bd26b8ac810))
* **Recipe:** minor
  fixes ([13387b2](https://github.com/AntoC-dev/Recipedia/commit/13387b20099c07d161b451cd9dee77fb63e37fa9))

## [0.21.0](https://github.com/AntoC-dev/Recipedia/compare/v0.20.1...v0.21.0) (2025-11-11)

### Features

* **Recipe:** optimize saving logic and add recipe
  comparison ([64e2e45](https://github.com/AntoC-dev/Recipedia/commit/64e2e457b28f71883da05a0be1bd26ff6b4c29e8))

### Bug Fixes

* edit persons
  only ([#113](https://github.com/AntoC-dev/Recipedia/issues/113)) ([ad83e07](https://github.com/AntoC-dev/Recipedia/commit/ad83e07b684d9aba09d1d1fb1a0816717abbd02d))
* **workflow:** reorder suite artifact deletion step for proper
  timing ([87ed075](https://github.com/AntoC-dev/Recipedia/commit/87ed0751cfb38a4589dff8fabca5bf7d4b05d8e6))

## [0.20.1](https://github.com/AntoC-dev/Recipedia/compare/v0.20.0...v0.20.1) (2025-11-09)

### Bug Fixes

* **Recipe:** await `fillOneField` to ensure modal state is
  cleared ([f1826e6](https://github.com/AntoC-dev/Recipedia/commit/f1826e6ead38fd35d3b201d967d476973f6e9055))
* **RecipeCard:** add recipe title in testId of the
  card ([18dfcff](https://github.com/AntoC-dev/Recipedia/commit/18dfcff9770fd8c4d62a251b13df5424bc1423a1))

## [0.20.0](https://github.com/AntoC-dev/Recipedia/compare/v0.19.1...v0.20.0) (2025-11-08)

### Features

* **RecipeDatabase:** transform dataset image filenames to full
  URIs ([95c2550](https://github.com/AntoC-dev/Recipedia/commit/95c2550aee6ec1d73f5ad0f35878c6dc3e780be2))

### Bug Fixes

* dataset image store in
  database ([#116](https://github.com/AntoC-dev/Recipedia/issues/116)) ([8a377cf](https://github.com/AntoC-dev/Recipedia/commit/8a377cf29c0e6887db02313184c621000d7eaa25))

## [0.19.1](https://github.com/AntoC-dev/Recipedia/compare/v0.19.0...v0.19.1) (2025-11-04)

### Bug Fixes

* **Filters:** remove redundant translation calls for filter
  values ([5909692](https://github.com/AntoC-dev/Recipedia/commit/59096921d23967fdbf6581cc36f99d863ed01dff))

## [0.19.0](https://github.com/AntoC-dev/Recipedia/compare/v0.18.3...v0.19.0) (2025-11-03)

### Features

* **Recipe:** add missing preparation time validation and
  translations ([7b3395d](https://github.com/AntoC-dev/Recipedia/commit/7b3395df4cb7d886b96d60ce99808f32dab9742a))
* **Recipe:** time is now
  mandatory ([#111](https://github.com/AntoC-dev/Recipedia/issues/111)) ([8fac897](https://github.com/AntoC-dev/Recipedia/commit/8fac89762c4b3f6f4eb19ba1c3a0f989851f8dd9))

## [0.18.3](https://github.com/AntoC-dev/Recipedia/compare/v0.18.2...v0.18.3) (2025-11-03)

### Bug Fixes

* recipe image disappeared
  sometimes ([#108](https://github.com/AntoC-dev/Recipedia/issues/108)) ([78c7dbe](https://github.com/AntoC-dev/Recipedia/commit/78c7dbeed0e4d1ba8dbe13df0cd00235b145a9fd))
* **RecipeDatabase:** correct img source mapping with filename
  extraction ([1aeff32](https://github.com/AntoC-dev/Recipedia/commit/1aeff329a81bc58cbfbbff372dcd8d5391598035))

## [0.18.2](https://github.com/AntoC-dev/Recipedia/compare/v0.18.1...v0.18.2) (2025-11-01)

### Bug Fixes

* **Recipe:** improve duplicate ingredient detection and
  handling ([f85ac28](https://github.com/AntoC-dev/Recipedia/commit/f85ac282c95811553c6d31a06153f851fe4bbd45))

## [0.18.1](https://github.com/AntoC-dev/Recipedia/compare/v0.18.0...v0.18.1) (2025-11-01)

### Bug Fixes

* **ingredients:** fix various bugs around ingredient
  adding ([e60b6e4](https://github.com/AntoC-dev/Recipedia/commit/e60b6e4d43bb96b3e74809e988db57b38d52fa9f))

## [0.18.0](https://github.com/AntoC-dev/Recipedia/compare/v0.17.1...v0.18.0) (2025-10-28)

### Features

* **ui:** display item quantity and unit in shopping list
  titles ([d037cab](https://github.com/AntoC-dev/Recipedia/commit/d037cab0dd09c2e9e54b4a82e969c5fd520b5e2e))

### Bug Fixes

* **database:** update shopping list when recipes are edited or
  deleted ([dcc40e1](https://github.com/AntoC-dev/Recipedia/commit/dcc40e1dd51acafe7536fc9300490ea0a1186f74))

## [0.17.1](https://github.com/AntoC-dev/Recipedia/compare/v0.17.0...v0.17.1) (2025-10-28)

### Bug Fixes

* **database:** refresh recipes cache after tag/ingredient
  updates ([f1ef5a3](https://github.com/AntoC-dev/Recipedia/commit/f1ef5a34c67e94a1e97e98e6d5a6955b7fe329ae))

## [0.17.0](https://github.com/AntoC-dev/Recipedia/compare/v0.16.0...v0.17.0) (2025-10-27)

### Features

* **context:** introduce `RecipeDatabaseContext` for centralized
  recipe ([4dd6201](https://github.com/AntoC-dev/Recipedia/commit/4dd6201b99eaaa6862785e591458be5aefe8a32b))

## [0.16.0](https://github.com/AntoC-dev/Recipedia/compare/v0.15.0...v0.16.0) (2025-10-26)

### Features

* **context:** add `DefaultPersonsContext` for
  management ([8aacaa4](https://github.com/AntoC-dev/Recipedia/commit/8aacaa4d7d4ce72a6f98d9161a4e6c8f4b12022c))

## [0.15.0](https://github.com/AntoC-dev/Recipedia/compare/v0.14.4...v0.15.0) (2025-10-26)

### Features

* **components:** add `NumericTextInput` for type-safe numeric input
  handling ([69b4b7e](https://github.com/AntoC-dev/Recipedia/commit/69b4b7ef3a958053f78ba228833811af9dd7e743))

## [0.14.4](https://github.com/AntoC-dev/Recipedia/compare/v0.14.3...v0.14.4) (2025-10-23)

### Bug Fixes

* **recipe:** ensure dialog properties use spread to avoid
  mutations ([c94a226](https://github.com/AntoC-dev/Recipedia/commit/c94a2266462dec16bd7968830938dff53561e5fe))
* **recipe:** improve dialog content formatting for similar
  recipes ([6f5f93d](https://github.com/AntoC-dev/Recipedia/commit/6f5f93dd8e732ab5eafb3bc31b4aef021c1b54aa))

## [0.14.3](https://github.com/AntoC-dev/Recipedia/compare/v0.14.2...v0.14.3) (2025-10-22)

### Bug Fixes

* **app:** prevent duplicate data loading on first
  launch ([45ec34d](https://github.com/AntoC-dev/Recipedia/commit/45ec34d560f2f7f9805ed8e5606ec26b36055e8b))

## [0.14.2](https://github.com/AntoC-dev/Recipedia/compare/v0.14.1...v0.14.2) (2025-10-19)

### Bug Fixes

* **ingredients:** add the right
  ingredient ([e71ad66](https://github.com/AntoC-dev/Recipedia/commit/e71ad66ac35c0ddee2cc80f88c4b1c7af647d793))

## [0.14.1](https://github.com/AntoC-dev/Recipedia/compare/v0.14.0...v0.14.1) (2025-10-19)

### Bug Fixes

* **NutritionRow:** adjust decimal precision for non-integer values to 2
  places ([db0d7e9](https://github.com/AntoC-dev/Recipedia/commit/db0d7e9be6cafd1fa4c12b909c3ec4af097ec8c4))
* **NutritionRow:** ensure float precision conversion is consistent for display
  values ([9cf4b73](https://github.com/AntoC-dev/Recipedia/commit/9cf4b73070423b0ec35e5977b983086a4658e80c))
* **RecipeNutrition:** set default portionWeight to zero and extend validation dialog
  props ([a89c56c](https://github.com/AntoC-dev/Recipedia/commit/a89c56ca5e7dbda7cd475b399ac95c3d58df944d))

## [0.14.0](https://github.com/AntoC-dev/Recipedia/compare/v0.13.0...v0.14.0) (2025-10-16)

### Features

* **Search:** add back button handling and scroll view
  ref ([a25fbd3](https://github.com/AntoC-dev/Recipedia/commit/a25fbd31a91de39963ea91c27ca8b08d8833abf3))

### Bug Fixes

* **Recipe:** fix ingredient and preparation step editing
  logic ([aa38e80](https://github.com/AntoC-dev/Recipedia/commit/aa38e807ef20e62ec1bb14a0d311c69c0ae946c2))

## [0.13.0](https://github.com/AntoC-dev/Recipedia/compare/v0.12.0...v0.13.0) (2025-09-28)

### Features

* **translations:** add empty state messages for recommendations in English and
  French ([c903eb9](https://github.com/AntoC-dev/Recipedia/commit/c903eb9191a8805a611d90f5767387ae42455f1f))
* **translations:** add home screen recommendations for English and
  French ([ad06c66](https://github.com/AntoC-dev/Recipedia/commit/ad06c66b5ecf3f85052e70f86b0119fa9f38d7a3))
* **utils:** add new recipe filtering and recommendation
  features ([d586c92](https://github.com/AntoC-dev/Recipedia/commit/d586c9277012d5b634061241f690043964bfd0c7))

### Bug Fixes

* **utils:** handle edge case in shuffle function when numberOfElementsWanted is
  0 ([2a2b4b9](https://github.com/AntoC-dev/Recipedia/commit/2a2b4b944a0b3491d6fd3937657248f33b5ba3a1))

## [0.12.0](https://github.com/AntoC-dev/Recipedia/compare/v0.11.0...v0.12.0) (2025-09-27)

### Features

* **App:** add first launch logic, and integrates WelcomeScreen and
  tutorial ([da84894](https://github.com/AntoC-dev/Recipedia/commit/da84894d6d75831e98b3e66f366c0ceec4bbbcfc))
* **datasets:** add placeholders for English and French
  datasets ([85c9858](https://github.com/AntoC-dev/Recipedia/commit/85c9858fa00057cc7939af5dc03e12fb62999452))
* **Home:** integrate tutorial steps with demo toggle
  logic ([5f6c3c1](https://github.com/AntoC-dev/Recipedia/commit/5f6c3c157863c7fa4acff76898fb0d40d34f6339))
* **Search:** integrate tutorial step with demo toggle
  logic ([ffbec94](https://github.com/AntoC-dev/Recipedia/commit/ffbec9484d843ada3e0f015bb01c74aa9cdd564b))
* **Settings:** define recipe management as the highlight of
  tour ([7908e68](https://github.com/AntoC-dev/Recipedia/commit/7908e68d3b94ea3bdb1444db7819b79d4d0beee7))
* **Shopping:** integrate tutorial steps with demo
  logic ([cba3c0c](https://github.com/AntoC-dev/Recipedia/commit/cba3c0cc4106bf19dbcc2f631eb07a059a574e01))
* **Tutorial:** add `TutorialProvider` component and integrate tutorial
  logger ([66bf0a7](https://github.com/AntoC-dev/Recipedia/commit/66bf0a748cdd531f1d84742271ce351740688dce))
* **Tutorial:** add `TutorialTooltip`
  component ([1a74754](https://github.com/AntoC-dev/Recipedia/commit/1a7475477fe004d551be6606321d7b8c06bce56b))
* **Welcome:** add WelcomeScreen and first launch to async
  storage ([7def573](https://github.com/AntoC-dev/Recipedia/commit/7def57355629cceccb135e46facdc023b2d2306a))

## [0.11.0](https://github.com/AntoC-dev/Recipedia/compare/v0.10.0...v0.11.0) (2025-09-20)

### Features

* **App:** update splash screen and icons, add notification
  settings ([248488d](https://github.com/AntoC-dev/Recipedia/commit/248488d632f8f2436f0741045c5d242c53e4400b))
* **App:** update splash screen and icons, add notification
  settings ([#66](https://github.com/AntoC-dev/Recipedia/issues/66)) ([98b6cb0](https://github.com/AntoC-dev/Recipedia/commit/98b6cb033c9f2fe08972ae5026a566014448699f))

## [0.10.0](https://github.com/AntoC-dev/Recipedia/compare/v0.9.0...v0.10.0) (2025-09-16)

### Features

* **Recipe:** enhance validation with nutrition and image
  checks ([ff1140e](https://github.com/AntoC-dev/Recipedia/commit/ff1140ec24b895d2c92515ccc9bbc746cf3572e5))

## [0.9.0](https://github.com/AntoC-dev/Recipedia/compare/v0.8.0...v0.9.0) (2025-09-16)

### Features

* **Database:** add nutrition in
  database ([c8cd9fb](https://github.com/AntoC-dev/Recipedia/commit/c8cd9fb69ee53974e68335c412f1a0aa1d6fdaed))
* **OCR:** implement OCR handling for nutrition
  data ([92c094f](https://github.com/AntoC-dev/Recipedia/commit/92c094faa569ce292848591b93ec9f22500c8a44))
* **Recipe:** add OCR UI for
  nutrition ([e61b79d](https://github.com/AntoC-dev/Recipedia/commit/e61b79ddceb91f216c95f65c6bbec4ede5d8be3d))
* **Recipe:** add rendering of nutrition
  datas ([50bd4e8](https://github.com/AntoC-dev/Recipedia/commit/50bd4e8169ab277005bb60fe6ced3c306c2a14a3))

## [0.8.0](https://github.com/AntoC-dev/Recipedia/compare/v0.7.0...v0.8.0) (2025-09-08)

### Features

* **Shopping:** add dialog before
  clearing ([c7bac3b](https://github.com/AntoC-dev/Recipedia/commit/c7bac3b712cdea457a553546bba984ac3cad8483))
* **Shopping:** hide clear button when empty
  list ([636485b](https://github.com/AntoC-dev/Recipedia/commit/636485bb7671cf7167ec990370a8bd46271163e4))

## [0.7.0](https://github.com/AntoC-dev/Recipedia/compare/v0.6.0...v0.7.0) (2025-08-16)

### Features

* **Log:** add logging system in
  project ([0b09b66](https://github.com/AntoC-dev/Recipedia/commit/0b09b667d19e5a93492f45f5a5d5d732967b9a65))

## [0.6.0](https://github.com/AntoC-dev/Recipedia/compare/v0.5.0...v0.6.0) (2025-08-16)

### Features

* **Recipe:** add dialogs related to user typing an ingredient name
  unknownw ([00c0a9c](https://github.com/AntoC-dev/Recipedia/commit/00c0a9c8d3496abd1ea9fc30a21d9453e0a5de6a))

## [0.5.0](https://github.com/AntoC-dev/Recipedia/compare/v0.4.0...v0.5.0) (2025-08-15)

### Features

* **Recipe:** add a dialog in case user try to use a tag that doesn't exist while adding a
  recipe ([f10e06b](https://github.com/AntoC-dev/Recipedia/commit/f10e06b3dfcc343ab068b2fa1065ea057e57eb66))

## [0.4.0](https://github.com/AntoC-dev/Recipedia/compare/v0.3.0...v0.4.0) (2025-08-15)

### Features

* **recipe:** validate ingredient names and
  quantities ([6c57e15](https://github.com/AntoC-dev/Recipedia/commit/6c57e158873a7636ed1cc2583fc76769861f9624))

## [0.3.0](https://github.com/AntoC-dev/Recipedia/compare/v0.2.0...v0.3.0) (2025-08-15)

### Features

* **recipe:** implement scaling of ingredient quantities for new default persons
  count ([77c6282](https://github.com/AntoC-dev/Recipedia/commit/77c62829dd609df65bfad2240481b62315d7a932))

## [0.2.0](https://github.com/AntoC-dev/Recipedia/compare/v0.1.0...v0.2.0) (2025-08-14)

### Features

* **recipe:** create dataset images and use
  them ([64156e2](https://github.com/AntoC-dev/Recipedia/commit/64156e260e97ab734a73ca5573bb9a86bf8b1964))

## [0.1.0](https://github.com/AntoC-dev/Recipedia/compare/v0.0.1...v0.1.0) (2025-08-12)

### Features

* add a dropdown menu when entering
  ingredients ([3cd1b09](https://github.com/AntoC-dev/Recipedia/commit/3cd1b0981f4687580cd2168485a5db3214107ec1))
* add a dropdown menu when entering
  ingredients ([a694444](https://github.com/AntoC-dev/Recipedia/commit/a6944440ab02e8ad1694f3cfe4bc7fe30c628f07))
* add a file
  gestion ([2b3a6bd](https://github.com/AntoC-dev/Recipedia/commit/2b3a6bde4b1ae1e0eb3cb7a95b2f189603fd99b8))
* add recipe with
  images ([aaf965d](https://github.com/AntoC-dev/Recipedia/commit/aaf965da7b8a76f78515bfd22f2ee2e7afcb1b88))
* add season on ingredients + its filter + fix bugs + icons
  selections ([57ab74e](https://github.com/AntoC-dev/Recipedia/commit/57ab74e34417eb3f7dd4b331291404c1a78a997b))
* Create project with React
  Native ([5ef1bfe](https://github.com/AntoC-dev/Recipedia/commit/5ef1bfef3a046ff7c566fdf75d8c239d9031ba47))
* **i18n:** implement i18n with multi-language support and UI
  updates ([223069b](https://github.com/AntoC-dev/Recipedia/commit/223069b06ba168bb5ea453f4182d3002f805f599))
* implement recipe view and interface it with home
  page ([4e196ec](https://github.com/AntoC-dev/Recipedia/commit/4e196ec9cea3f6edbc5a2800bde11a37edfbe6e4))
* implement shopping
  screen ([d66c289](https://github.com/AntoC-dev/Recipedia/commit/d66c2897c748708f9890fdffc8b45e97aba7eee5))
* implement the deletion of the
  recipe ([9d74281](https://github.com/AntoC-dev/Recipedia/commit/9d7428151157d6442a3cde8ae4a785a3babd2c62))
* implements database edition in TagsSettings and
  IngredientsSettings ([4f42323](https://github.com/AntoC-dev/Recipedia/commit/4f42323fef19f499f0759394f405b29d0801ab8a))
* lot of
  features ([e6b11a2](https://github.com/AntoC-dev/Recipedia/commit/e6b11a27af88a9f3fe124939d35b6e6c3ff469ec))
* lot of new features/refactor and clea
  up ([48e5f65](https://github.com/AntoC-dev/Recipedia/commit/48e5f65b616d74e2f8f4afce814c93a6825fe147))
* move to expo ([260a77a](https://github.com/AntoC-dev/Recipedia/commit/260a77ab6512d78057bf5017e050c8de56695e1c))
* **parameters:** implements parameters
  screen ([5438466](https://github.com/AntoC-dev/Recipedia/commit/5438466888c650671b5dfbd35395fa93f941bfe7))
* **parameters:** use expo-constant for UI
  display ([062f5f7](https://github.com/AntoC-dev/Recipedia/commit/062f5f783ed19c7f3eabf45fef80c04b2b2e4c9c))
* plug new Recipe to Home
  button ([3862f2f](https://github.com/AntoC-dev/Recipedia/commit/3862f2f7dfac2cd062f4672ae199b36ce7a5d7b8))
* **recipe:** Check when user validates a new recipe that it is not already existing in the
  database ([305395b](https://github.com/AntoC-dev/Recipedia/commit/305395b068b0097b01e2355c877e7abb1fbb118e))
* **recipe:** create dataset images and use
  them ([2b39e1c](https://github.com/AntoC-dev/Recipedia/commit/2b39e1ca48d0be7463924970f91356567db7693f))
* **search:** use the parameter for default on season
  filter ([a31db3e](https://github.com/AntoC-dev/Recipedia/commit/a31db3e3f8d94ff5fd9505dd688de5caa553362b))
* settings now delete elements in the
  database ([18f3e4a](https://github.com/AntoC-dev/Recipedia/commit/18f3e4a36bc2993957fa3985229abcfc1efa17ea))
* use new dropdown component on tag
  also ([bcf083b](https://github.com/AntoC-dev/Recipedia/commit/bcf083bfc759f9b5630c961e54ee9d2bb8523e87))
* use react-native-image-crop-picker to crop nicely
  images ([1724e7a](https://github.com/AntoC-dev/Recipedia/commit/1724e7a922e84c40f96fe6929a62ffb550e85ab1))
* use react-native-mlkit for native OCR and implements unit
  tests ([35a4708](https://github.com/AntoC-dev/Recipedia/commit/35a4708f279fdbf37eef161d8fa389d7a223d0f5))

### Bug Fixes

* initialize database at start of the
  app ([d0f6c6b](https://github.com/AntoC-dev/Recipedia/commit/d0f6c6bd67cf767121921fa9c2c9116d2a56b8b8))
* use font directly instead of loading
  it ([494d7f9](https://github.com/AntoC-dev/Recipedia/commit/494d7f9db09bec4c3f9dce1d3740a6a3567f6a0e))
