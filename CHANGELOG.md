# Changelog

## [2.1.0](https://github.com/eslint/css/compare/css-v2.0.1...css-v2.1.0) (2027-01-01)


### Features

* add -ms- vendor prefix for keyframe selector ([#591](https://github.com/eslint/css/issues/591)) ([2e89118](https://github.com/eslint/css/commit/2e89118be142b050295c24fcf29fae289f10c923))
* add `no-deprecated-media-types` rule ([#622](https://github.com/eslint/css/issues/622)) ([da062e5](https://github.com/eslint/css/commit/da062e55931b026b7ecd9914838f86101d39958f))
* add `reportCommentOnlyBlocks` option to `no-empty-blocks` ([#633](https://github.com/eslint/css/issues/633)) ([04785dd](https://github.com/eslint/css/commit/04785dd5861966610c9edb5c4c1d478133790fc6))
* add option to allow units in math functions only ([#621](https://github.com/eslint/css/issues/621)) ([4f84090](https://github.com/eslint/css/commit/4f8409034804a731e36047ff0ba57fe8a5064878))
* check `[@import](https://github.com/import)` in `no-deprecated-media-types` ([#637](https://github.com/eslint/css/issues/637)) ([cb5d09e](https://github.com/eslint/css/commit/cb5d09e31b7ee43d033f631350686d8c96b6bbac))
* check `corner-*-shape` in `prefer-logical-properties` ([#671](https://github.com/eslint/css/issues/671)) ([8bc44c5](https://github.com/eslint/css/commit/8bc44c56991d4317f8b16c571673f5d82c2e9321))
* check `text-align-last` in `prefer-logical-properties` ([#610](https://github.com/eslint/css/issues/610)) ([61013dd](https://github.com/eslint/css/commit/61013ddd7d290cb1879356435c911ba3a5e0c2ce))
* check `transition`/`will-change` in `prefer-logical-properties` ([#611](https://github.com/eslint/css/issues/611)) ([df90ffb](https://github.com/eslint/css/commit/df90ffb0e77c2093900540126a805a7933a1f02f))
* check units inside functions in `relative-font-units` ([#614](https://github.com/eslint/css/issues/614)) ([c06546f](https://github.com/eslint/css/commit/c06546f70e4a387f5c4bb342f22e929161561794))
* match attribute names case-insensitively in `selector-complexity` ([#592](https://github.com/eslint/css/issues/592)) ([c0746da](https://github.com/eslint/css/commit/c0746dac2884ffb52f1e881805a70db09d17cec1))
* remove recommended: false from meta ([f439a93](https://github.com/eslint/css/commit/f439a935a7d7e388b494248b7dfc3b663f5f8dbf))
* report `[@historical-forms](https://github.com/historical-forms)` in `no-invalid-at-rules` ([#663](https://github.com/eslint/css/issues/663)) ([fe7bf1e](https://github.com/eslint/css/commit/fe7bf1e111813605eb9892bd2ce5b31461d03aaa))
* report duplicate import with explicit path ([#597](https://github.com/eslint/css/issues/597)) ([48637ef](https://github.com/eslint/css/commit/48637ef5ff043a9131c759eb6b3de4a29dfbac2e))
* update error messages for value `0` in `selector-complexity` ([#616](https://github.com/eslint/css/issues/616)) ([eba0947](https://github.com/eslint/css/commit/eba094707e402a49bd616b70cf77022b1f4d450d))


### Bug Fixes

* avoid crash in no-duplicate-keyframe-selectors on invalid selector ([0986d48](https://github.com/eslint/css/commit/0986d482ba84deae34994315ffc2a58a0fe26a92))
* compare percentages by value in `no-duplicate-keyframe-selectors` ([#604](https://github.com/eslint/css/issues/604)) ([77674c8](https://github.com/eslint/css/commit/77674c8fac5ad7d10cf7a83dd46a200a1a9a1413))
* compounds count with leading combinator in `selector-complexity` ([#605](https://github.com/eslint/css/issues/605)) ([0a9c8db](https://github.com/eslint/css/commit/0a9c8db7d167149ebe9d60f2e274e2a275955a7f))
* correct optional parameter types in `validateLanguageOptions` [#630](https://github.com/eslint/css/issues/630) ([a24e300](https://github.com/eslint/css/commit/a24e300fa379492197dcbca1a5a47ced5f5b4046))
* drop caption-side and box-orient in prefer-logical-properties([#609](https://github.com/eslint/css/issues/609)) ([012ae9e](https://github.com/eslint/css/commit/012ae9e08638ce0d93555aa3f7e54475ae47a766))
* ignore [@supports](https://github.com/supports) and [@page](https://github.com/page) units in prefer-logical-properties ([#642](https://github.com/eslint/css/issues/642)) ([5c6b5af](https://github.com/eslint/css/commit/5c6b5af91db42b6806622abc3a5b9180469aa768))
* ignore `[@import](https://github.com/import)` `supports()` in `prefer-logical-properties` ([#645](https://github.com/eslint/css/issues/645)) ([6697a2d](https://github.com/eslint/css/commit/6697a2deb12edc42ca748e122e3aa33f3cdf425c))
* ignore `[@page](https://github.com/page)` declarations in `prefer-logical-properties` ([#608](https://github.com/eslint/css/issues/608)) ([962c1e8](https://github.com/eslint/css/commit/962c1e82748410259ae784e12089509d03bd4956))
* ignore `[@page](https://github.com/page)` selectors in `selector-complexity` ([#600](https://github.com/eslint/css/issues/600)) ([79e7d51](https://github.com/eslint/css/commit/79e7d511671868afc17777e1471a076c2a7b506c))
* ignore keyframe selectors in `selector-complexity` ([#590](https://github.com/eslint/css/issues/590)) ([44443b0](https://github.com/eslint/css/commit/44443b0514ad3414c3a0d33533d13e1aae76580f))
* ignore selectors inside [@supports](https://github.com/supports) preludes in use-baseline ([#674](https://github.com/eslint/css/issues/674)) ([19d2a96](https://github.com/eslint/css/commit/19d2a96e9531d5703ad2a5c5ab16ccb91e57994f))
* prevent crash in `font-family-fallbacks` on empty `font-family` ([a261536](https://github.com/eslint/css/commit/a2615365dc7eb2a0b0958720544d18fdacaa91e4))
* prevent crash in `no-duplicate-imports` on invalid `[@import](https://github.com/import)` ([#641](https://github.com/eslint/css/issues/641)) ([7b65204](https://github.com/eslint/css/commit/7b652041bed8e2fb4983481fdee64bbf64c6386e))
* prevent crash in `prefer-logical-properties` on empty values ([#672](https://github.com/eslint/css/issues/672)) ([b17978b](https://github.com/eslint/css/commit/b17978bc6030d7ac9a86c5b8efffb2e0e494c392))
* prevent crash in `use-layers` on invalid `[@import](https://github.com/import)` ([#649](https://github.com/eslint/css/issues/649)) ([f7c038f](https://github.com/eslint/css/commit/f7c038f8da7b02b544cae776c654a2647a5dd097))
* prevent crash in use-baseline on malformed [@supports](https://github.com/supports) conditions ([60e4ca7](https://github.com/eslint/css/commit/60e4ca7625ce887b17b27256515f4ae1879d4b5f))
* recognize legacy pseudo-elements in `selector-complexity` ([#581](https://github.com/eslint/css/issues/581)) ([b2f6494](https://github.com/eslint/css/commit/b2f64945603dc3ca705bd82297d057c462f0bd4e))
* Reduce `use-baseline` schema depth to avoid config stack overflows ([#575](https://github.com/eslint/css/issues/575)) ([c8f85e3](https://github.com/eslint/css/commit/c8f85e3cc13d35175621c225bad6deac6b5cbf05))
* report disconnected areas in no-invalid-named-grid-areas ([#644](https://github.com/eslint/css/issues/644)) ([e1ac52e](https://github.com/eslint/css/commit/e1ac52ef164f0f789ad807a0d5eb357c547e73dc))
* report property name location in `prefer-logical-properties` ([#612](https://github.com/eslint/css/issues/612)) ([1a7ea1f](https://github.com/eslint/css/commit/1a7ea1f37c9bc3ff4f510d261900634fc18fa568))
* update baseline data ([#596](https://github.com/eslint/css/issues/596)) ([548dd0a](https://github.com/eslint/css/commit/548dd0aa74284e7f9fa252e3f260fcca36719515))
* update baseline data ([#599](https://github.com/eslint/css/issues/599)) ([0fef023](https://github.com/eslint/css/commit/0fef023841628b7b8068239285847e04a59d5da8))
* update baseline data ([#620](https://github.com/eslint/css/issues/620)) ([8e086ab](https://github.com/eslint/css/commit/8e086ab0ed6cbecee8ad49da543d60d2073d23ed))
* update baseline data ([#627](https://github.com/eslint/css/issues/627)) ([abcf5aa](https://github.com/eslint/css/commit/abcf5aa42529da42664f52115b227aa26d27b5f1))
* update baseline data ([#636](https://github.com/eslint/css/issues/636)) ([006cb01](https://github.com/eslint/css/commit/006cb010b9227eb6d46b72b0561a31dc7e2d726c))
* update baseline data ([#646](https://github.com/eslint/css/issues/646)) ([928b2fd](https://github.com/eslint/css/commit/928b2fd5ee38e40ab72df3b8ba44412637618d1d))
* update baseline data ([#662](https://github.com/eslint/css/issues/662)) ([6e2978b](https://github.com/eslint/css/commit/6e2978b7ad0490bfd41ccdaf5bc164286fe3e3a0))
* update dependency @eslint/css-tree to ^4.1.2 ([#593](https://github.com/eslint/css/issues/593)) ([16f80f7](https://github.com/eslint/css/commit/16f80f7cd92b410edb819e18cd70713e839d2168))
* update dependency @eslint/css-tree to ^4.1.3 ([#629](https://github.com/eslint/css/issues/629)) ([37c1418](https://github.com/eslint/css/commit/37c1418ed6fac53e0544960b581a819b2d8bee6a))
* update dependency @eslint/css-tree to ^4.1.4 ([#643](https://github.com/eslint/css/issues/643)) ([ff59a25](https://github.com/eslint/css/commit/ff59a25afeff4e9ceeed9c76470b506ff3fb1f68))
* update dependency @eslint/css-tree to ^4.1.5 ([#648](https://github.com/eslint/css/issues/648)) ([a7eb69d](https://github.com/eslint/css/commit/a7eb69d0d454bd8af3cb46ac61f0825047f2d0fd))

## [2.0.1](https://github.com/eslint/css/compare/css-v2.0.0...css-v2.0.1) (2026-10-11)


### Bug Fixes

* allow additional properties in `CSSLanguageOptions` ([#538](https://github.com/eslint/css/issues/538)) ([471e568](https://github.com/eslint/css/commit/471e56813150cbfb5a1f27aa7602f0131dc56578))
* crash in `no-important` on non-standard important values ([#541](https://github.com/eslint/css/issues/541)) ([2985ad5](https://github.com/eslint/css/commit/2985ad5a79b33d355bafd8156e81bbe16921d7dd))
* handle `var()` and `env()` in `no-invalid-at-rules` ([#570](https://github.com/eslint/css/issues/570)) ([75050c3](https://github.com/eslint/css/commit/75050c315c3f3bed6bd399f7508d262cf2f59f43))
* preserve keyframe selector casing in error messages ([#571](https://github.com/eslint/css/issues/571)) ([6589273](https://github.com/eslint/css/commit/6589273acf49edd67f46bbb28e2c9d63da3a1395))
* preserve property casing in `use-baseline` messages ([#573](https://github.com/eslint/css/issues/573)) ([0f65765](https://github.com/eslint/css/commit/0f65765423b927fdce89d4499730c6d6fa9e20f4))
* prevent crashes on `[@supports](https://github.com/supports)` queries in `use-baseline` ([#576](https://github.com/eslint/css/issues/576)) ([6ecf264](https://github.com/eslint/css/commit/6ecf264a402d47d17ff33cf1e5676729ab04f513))
* recognize `at-rule()` feature queries in `use-baseline` ([#533](https://github.com/eslint/css/issues/533)) ([ba65596](https://github.com/eslint/css/commit/ba655964e8d4bb424638ab1c56dcf50a24231130))
* recognize CSS whitespace in named grid areas ([#556](https://github.com/eslint/css/issues/556)) ([ea5407d](https://github.com/eslint/css/commit/ea5407ddd542955b820271db75b4fef73b9bf79e))
* report each disallowed attribute location in `selector-complexity` ([#580](https://github.com/eslint/css/issues/580)) ([2bf2350](https://github.com/eslint/css/commit/2bf2350be041912803ad4680f03f582bb6fb6587))
* support at-rules nested in `[@page](https://github.com/page)` and `[@font-feature-values](https://github.com/font-feature-values)` ([#543](https://github.com/eslint/css/issues/543)) ([12ec029](https://github.com/eslint/css/commit/12ec029258de03056d8533a6960de154d8fb7e76))
* update baseline data ([bcd705e](https://github.com/eslint/css/commit/bcd705e7536d47dd8aff8fb0b5dc9d6f3d72e276))
* update baseline data ([#561](https://github.com/eslint/css/issues/561)) ([94d79a4](https://github.com/eslint/css/commit/94d79a46c8249fc6d12e6c02132952e106a53b68))
* update baseline data ([#566](https://github.com/eslint/css/issues/566)) ([9856c3b](https://github.com/eslint/css/commit/9856c3b6f25f4ebaf2930b130159264b9d381628))
* update baseline data ([#579](https://github.com/eslint/css/issues/579)) ([c60193b](https://github.com/eslint/css/commit/c60193bbc365efe94fa4c908f73f630bb3ce90c4))
* update baseline data ([#585](https://github.com/eslint/css/issues/585)) ([7a2dc06](https://github.com/eslint/css/commit/7a2dc06e0b08b89af01767efd8ae3290c4060f94))
* update baseline data ([#589](https://github.com/eslint/css/issues/589)) ([38ac3ad](https://github.com/eslint/css/commit/38ac3ade993e0bd168a230c0ac8c583fc6978e0f))
* update dependency @eslint/css-tree to ^4.1.1 ([#568](https://github.com/eslint/css/issues/568)) ([ae69b1a](https://github.com/eslint/css/commit/ae69b1ad922f0c96e11bd4421033a92209e6afed))
* update eslint ([#554](https://github.com/eslint/css/issues/554)) ([33e7314](https://github.com/eslint/css/commit/33e7314cf4127543f1863ebeab13a8b7ecc8f161))

## [2.0.0](https://github.com/eslint/css/compare/css-v1.4.0...css-v2.0.0) (2026-09-01)


### ⚠ BREAKING CHANGES

* add `meta.languages` to CSS rules ([#447](https://github.com/eslint/css/issues/447))

### Features

* add `meta.languages` to CSS rules ([#447](https://github.com/eslint/css/issues/447)) ([c44dc61](https://github.com/eslint/css/commit/c44dc615caa7382c16697a3d6df22b850d25963f))
* add suggestions to no-empty-blocks ([#479](https://github.com/eslint/css/issues/479)) ([aa750cc](https://github.com/eslint/css/commit/aa750cca82c806af1ec8366228db72bd7c2def13))
* check CSS-wide keywords in `use-baseline` ([#542](https://github.com/eslint/css/issues/542)) ([506bdbb](https://github.com/eslint/css/commit/506bdbbcb841978299abefd1de72a56d1e6ff993))
* check duplicate comma-separated [@keyframe](https://github.com/keyframe) selectors ([#522](https://github.com/eslint/css/issues/522)) ([223fce0](https://github.com/eslint/css/commit/223fce0c29147aed0827f83f3a044db8494359d0))
* make font-family-fallbacks generic fonts case-insensitive ([#517](https://github.com/eslint/css/issues/517)) ([f010c7b](https://github.com/eslint/css/commit/f010c7bc1f043b5cc0059f0293cfdc3f4184d290))


### Bug Fixes

* correctly identify font-size in font shorthand ([#526](https://github.com/eslint/css/issues/526)) ([7ac061e](https://github.com/eslint/css/commit/7ac061e93a6df97b683a10c1fcc28f8c3149a677))
* detect equivalent selectors in `no-duplicate-keyframe-selectors` ([#512](https://github.com/eslint/css/issues/512)) ([f4fbea8](https://github.com/eslint/css/commit/f4fbea84cf5583a43fa2eca3dc0a02f5925a6727))
* distinguish named timeline range keyframe selectors ([#507](https://github.com/eslint/css/issues/507)) ([c96ceeb](https://github.com/eslint/css/commit/c96ceeb3fe225505657b3ccf75e07a65e4117ca1))
* handle CSS case-insensitivity ([#530](https://github.com/eslint/css/issues/530)) ([c979a85](https://github.com/eslint/css/commit/c979a857cb771558c7c007697374aa5d0a915cee))
* locate `!important` after the value in `no-important` ([#550](https://github.com/eslint/css/issues/550)) ([a851d5c](https://github.com/eslint/css/commit/a851d5c0de0dc18283f404fba57aec1b6ae83b53))
* recognize nesting feature detection in `use-baseline` ([#531](https://github.com/eslint/css/issues/531)) ([de5965b](https://github.com/eslint/css/commit/de5965bf5ac2c39cfb347e61d95b3e7fcf5935dd))
* skip validating values containing env() in no-invalid-properties ([#510](https://github.com/eslint/css/issues/510)) ([ffc5c32](https://github.com/eslint/css/commit/ffc5c325756e1800cb397b079190bec00658abae))
* update baseline data ([005db74](https://github.com/eslint/css/commit/005db746f026714534a4df71da38598eade8697b))
* update baseline data ([43672ee](https://github.com/eslint/css/commit/43672ee184353178e75b60846435adf7dfc8c551))
* update baseline data ([1ae3a41](https://github.com/eslint/css/commit/1ae3a4125a4e6d78fd32e93969100a8090a87157))
* update baseline data ([#504](https://github.com/eslint/css/issues/504)) ([e90e001](https://github.com/eslint/css/commit/e90e001ae2d26f600aaaa7009047a316a254c4b7))
* update baseline data ([#514](https://github.com/eslint/css/issues/514)) ([1c8a632](https://github.com/eslint/css/commit/1c8a6324588b69d6c905b09046f3f80ec438313c))
* update baseline data ([#539](https://github.com/eslint/css/issues/539)) ([0f7b823](https://github.com/eslint/css/commit/0f7b82378be6451a50fde4ef61acd2283ab12ac7))
* update baseline data ([#548](https://github.com/eslint/css/issues/548)) ([2c95233](https://github.com/eslint/css/commit/2c952331bd6cd2e34effee86bede076285cc635a))
* update dependency @eslint/css-tree to ^4.0.5 ([#511](https://github.com/eslint/css/issues/511)) ([500ad2a](https://github.com/eslint/css/commit/500ad2a95a2b37c397be0ee00c90352d1a299b2b))

## [1.4.0](https://github.com/eslint/css/compare/css-v1.3.0...css-v1.4.0) (2026-07-01)


### Features

* add suggestions to prefer-logical-properties ([#474](https://github.com/eslint/css/issues/474)) ([045277e](https://github.com/eslint/css/commit/045277e498d6dcd486f514c1632f40ad6cb7aa4a))


### Bug Fixes

* check for preludes in `[@import](https://github.com/import)` ([#470](https://github.com/eslint/css/issues/470)) ([cc8791d](https://github.com/eslint/css/commit/cc8791dcb277473fc7a49487c02155c5b049645e))
* false negative when font used as identifier ([#471](https://github.com/eslint/css/issues/471)) ([f248a32](https://github.com/eslint/css/commit/f248a32d5d99dbdf3ebdf5da6838a4c3c174bc86))
* reporting font-size unit with percentage in line-height ([#466](https://github.com/eslint/css/issues/466)) ([bae9097](https://github.com/eslint/css/commit/bae9097c0a355b1eb85ad6dcc2737f29f22b3a90))
* type compatibility issue between CSS v1 and ESLint v9 ([#473](https://github.com/eslint/css/issues/473)) ([3cb31a5](https://github.com/eslint/css/commit/3cb31a5f94a121706ab5150f95f09f2023826797))
* update baseline data ([6726b1f](https://github.com/eslint/css/commit/6726b1f9facf5f178e3035a87e415d45b3511541))
* update baseline data ([#469](https://github.com/eslint/css/issues/469)) ([99ba37f](https://github.com/eslint/css/commit/99ba37f373e76d5c86fd34319e6c7c833e2a5110))
* update baseline data ([#475](https://github.com/eslint/css/issues/475)) ([7dbbb9d](https://github.com/eslint/css/commit/7dbbb9d27c7f17db021bbc5124c51a96c6e3ca10))
* update baseline data ([#482](https://github.com/eslint/css/issues/482)) ([cd52c73](https://github.com/eslint/css/commit/cd52c7305a0f85f9d0811b83e19a9082307e13cd))
* update dependency @eslint/plugin-kit to ^0.7.2 ([#463](https://github.com/eslint/css/issues/463)) ([1678418](https://github.com/eslint/css/commit/167841821aeb4a9ba1f632b0d756dd1d3bd2ed5c))

## [1.3.0](https://github.com/eslint/css/compare/css-v1.2.0...css-v1.3.0) (2026-05-27)


### Features

* add data to no-duplicate-keyframe-selectors ([bfdbb8b](https://github.com/eslint/css/commit/bfdbb8bb8667896b3579005c44d2cdd46d34a818))
* replace fix with suggestions in `no-duplicate-imports` ([#445](https://github.com/eslint/css/issues/445)) ([5a3325b](https://github.com/eslint/css/commit/5a3325bea10bf15f9cd54179296dfe28ed6a8b58))


### Bug Fixes

* update baseline data ([c33fbe8](https://github.com/eslint/css/commit/c33fbe8256cb3e5bb5f13ff67383201283bd6cff))
* update baseline data ([#440](https://github.com/eslint/css/issues/440)) ([7615d2d](https://github.com/eslint/css/commit/7615d2d4eba312fc8c2beeb222ed540b34b00283))
* update baseline data ([#448](https://github.com/eslint/css/issues/448)) ([e758a11](https://github.com/eslint/css/commit/e758a11ac5a164ed5f2d1f3d61255848f5bedae4))
* update baseline data ([#457](https://github.com/eslint/css/issues/457)) ([afbd6c5](https://github.com/eslint/css/commit/afbd6c5f9dac8bb6d410d49efc8a515ea793d2f4))
* update dependency @eslint/css-tree to ^4.0.3 ([#437](https://github.com/eslint/css/issues/437)) ([61575c2](https://github.com/eslint/css/commit/61575c2a603bae1a724dc4101e6c0ea6805979f0))
* update dependency @eslint/css-tree to ^4.0.4 ([#453](https://github.com/eslint/css/issues/453)) ([9af90e5](https://github.com/eslint/css/commit/9af90e5edf20167de78545e81bd247485a1d1e0f))

## [1.2.0](https://github.com/eslint/css/compare/css-v1.1.0...css-v1.2.0) (2026-04-30)


### Features

* add quotes in url in error message for `no-duplicate-imports` ([#430](https://github.com/eslint/css/issues/430)) ([903de97](https://github.com/eslint/css/commit/903de971e46a17d6522f17f6c7453ea77d9e28d5))
* update error massage ([903de97](https://github.com/eslint/css/commit/903de971e46a17d6522f17f6c7453ea77d9e28d5))


### Bug Fixes

* allow CSS-wide keywords in font-family-fallbacks ([#391](https://github.com/eslint/css/issues/391)) ([638c6ee](https://github.com/eslint/css/commit/638c6ee5f71a2d2af983f250633e968859791b6b))
* migrate baseline generation to @webref/css ([#419](https://github.com/eslint/css/issues/419)) ([a96f873](https://github.com/eslint/css/commit/a96f8738e3ca1c93eac18116a2f9cb73ce9203d8))
* typos in README.md ([#432](https://github.com/eslint/css/issues/432)) ([6892d7a](https://github.com/eslint/css/commit/6892d7a5bf33ba5cb856973c6ecd6f881ef1f157))
* update baseline data ([6160de7](https://github.com/eslint/css/commit/6160de7e586183af20b2f4d0528d0d764df15bb9))
* update baseline data ([#417](https://github.com/eslint/css/issues/417)) ([5c1c625](https://github.com/eslint/css/commit/5c1c6251a359d26d117171de3a1e258e2c15ded9))
* update baseline data ([#421](https://github.com/eslint/css/issues/421)) ([77ab636](https://github.com/eslint/css/commit/77ab636d79bba9dcc4c0223fcfcd5368a6bd4656))
* update baseline data ([#428](https://github.com/eslint/css/issues/428)) ([ad7a261](https://github.com/eslint/css/commit/ad7a261dc0693af8fd936b3373c31d3e72acaccc))
* update dependency @eslint/css-tree to ^4.0.2 ([#423](https://github.com/eslint/css/issues/423)) ([25651d0](https://github.com/eslint/css/commit/25651d0524e50c17a3e3a7ddcd1a77a48c4ba4bd))
* update dependency @eslint/css-tree to v4 ([#416](https://github.com/eslint/css/issues/416)) ([30ddb0f](https://github.com/eslint/css/commit/30ddb0f98c6b45e651e373a29dcce58037de377b))
* update eslint ([#414](https://github.com/eslint/css/issues/414)) ([eeff2e2](https://github.com/eslint/css/commit/eeff2e27288305e4ec59d1e02c685f25b27ab6cb))
* update eslint ([#418](https://github.com/eslint/css/issues/418)) ([d2be7ce](https://github.com/eslint/css/commit/d2be7ceb51b05bccdde1a7cf6f1d99f2f6a353dd))

## [1.1.0](https://github.com/eslint/css/compare/css-v1.0.0...css-v1.1.0) (2026-03-29)


### Features

* add CSS unit baseline checking ([#403](https://github.com/eslint/css/issues/403)) ([51f24f4](https://github.com/eslint/css/commit/51f24f494860ccd9852f876040de8bcf86013e34))


### Bug Fixes

* correctly extract baseline support for CSS functions ([#401](https://github.com/eslint/css/issues/401)) ([a1b5c6f](https://github.com/eslint/css/commit/a1b5c6f5e96d2b63d1804f686bfe30180d483966))
* update baseline data ([#399](https://github.com/eslint/css/issues/399)) ([235f451](https://github.com/eslint/css/commit/235f451d4ce4af1467ad0a0413ef3b2cf006527d))
* update baseline data ([#405](https://github.com/eslint/css/issues/405)) ([616558e](https://github.com/eslint/css/commit/616558e87e6cbc1e36cbaa8b13e498203eab2fc2))
* update baseline data ([#412](https://github.com/eslint/css/issues/412)) ([6f8c083](https://github.com/eslint/css/commit/6f8c083765e827dbec82b41b3feedb76be1cb7bc))

## [1.0.0](https://github.com/eslint/css/compare/css-v0.14.1...css-v1.0.0) (2026-03-08)


### ⚠ BREAKING CHANGES

* export types from main entry and remove `/types` export ([#353](https://github.com/eslint/css/issues/353))
* remove `rollup`, extraneous types and migrate to ESM-only ([#352](https://github.com/eslint/css/issues/352))
* Bump to v1.0.0
* Require Node.js ^20.19.0 || ^22.13.0 || >=24 ([#302](https://github.com/eslint/css/issues/302))

### Features

* Allow function-based customSyntax options ([#357](https://github.com/eslint/css/issues/357)) ([3479200](https://github.com/eslint/css/commit/34792001bb31412aec6dbcba6e652429118d2221))
* Bump to v1.0.0 ([050bde3](https://github.com/eslint/css/commit/050bde330dcee1c4b9877dfe610c7e7cc9933cb6))
* export types from main entry and remove `/types` export ([#353](https://github.com/eslint/css/issues/353)) ([bb390d6](https://github.com/eslint/css/commit/bb390d64c7e50231b168f1f051c844627e9e5ea1))
* Require Node.js ^20.19.0 || ^22.13.0 || &gt;=24 ([#302](https://github.com/eslint/css/issues/302)) ([a1eb7f5](https://github.com/eslint/css/commit/a1eb7f588d791a0d484ca76d7305941d93e98462))


### Bug Fixes

* add missing `name` property to `recommended` config ([#336](https://github.com/eslint/css/issues/336)) ([f115c3f](https://github.com/eslint/css/commit/f115c3fea440aebe9aee1ef7a7ba94366d5c8afa))
* correct parent typing for rule visitors ([#313](https://github.com/eslint/css/issues/313)) ([17046d0](https://github.com/eslint/css/commit/17046d0178272e2b12291d32176bcbc9326795a5))
* remove `rollup`, extraneous types and migrate to ESM-only ([#352](https://github.com/eslint/css/issues/352)) ([321d470](https://github.com/eslint/css/commit/321d4705e396f0838e7960de45c8dd5947e2ecf1))
* report invalid properties inside nested at-rules ([#369](https://github.com/eslint/css/issues/369)) ([6f77115](https://github.com/eslint/css/commit/6f7711571fbf960b0a8948912308ee0465ba2759))
* skip descriptor validation for nestable at-rules ([#362](https://github.com/eslint/css/issues/362)) ([50ff5c1](https://github.com/eslint/css/commit/50ff5c125a8ec300af06cf0c2eedf48a40417bb8))
* update `@eslint/core` to `v1.0.0` and adjust tests ([#337](https://github.com/eslint/css/issues/337)) ([c94ea92](https://github.com/eslint/css/commit/c94ea920bbf9b7fb09ca0f1764ee931b7e0e78b9))
* update baseline data ([d93ecd4](https://github.com/eslint/css/commit/d93ecd48a5389a43936c6414fede3355e161d2ae))
* update baseline data ([105102e](https://github.com/eslint/css/commit/105102ea4a2351bb752939b477e77c250b296a3a))
* update baseline data ([85ed786](https://github.com/eslint/css/commit/85ed786674983cfcfcaa2ac0d89e91c63cf8cb6f))
* update baseline data ([#321](https://github.com/eslint/css/issues/321)) ([61090f9](https://github.com/eslint/css/commit/61090f9243ee3dbb74ff53ce3db405ff31ad0ea1))
* update baseline data ([#326](https://github.com/eslint/css/issues/326)) ([cddbf92](https://github.com/eslint/css/commit/cddbf92dc3d66b392234bcff40224aab89e09d26))
* update baseline data ([#332](https://github.com/eslint/css/issues/332)) ([85254d4](https://github.com/eslint/css/commit/85254d4b2d2a17d7acc24e35f21f4e6227fd95f9))
* update baseline data ([#343](https://github.com/eslint/css/issues/343)) ([f2ef187](https://github.com/eslint/css/commit/f2ef187c2f1c92806193e7bd6af833ab167e6859))
* update baseline data ([#347](https://github.com/eslint/css/issues/347)) ([17746f9](https://github.com/eslint/css/commit/17746f9fa316d7eacef37bef8c94c8e82f646cf4))
* update baseline data ([#359](https://github.com/eslint/css/issues/359)) ([688782b](https://github.com/eslint/css/commit/688782bf733d4ee8a8748e08bf9edc1081e0a59d))
* update baseline data ([#368](https://github.com/eslint/css/issues/368)) ([8e3cae4](https://github.com/eslint/css/commit/8e3cae473b7037e0b00ffc758a3ecc1260ba3cf4))
* update baseline data ([#373](https://github.com/eslint/css/issues/373)) ([668d81d](https://github.com/eslint/css/commit/668d81d24841bff8f31b43123de4b9b69b350c6c))
* update baseline data ([#375](https://github.com/eslint/css/issues/375)) ([9953c9c](https://github.com/eslint/css/commit/9953c9c5919fa2d5e9e110b8652249289c6ed31b))
* update baseline data ([#379](https://github.com/eslint/css/issues/379)) ([9bf7ceb](https://github.com/eslint/css/commit/9bf7cebf90be233c670ac21ecebd503f967f51b9))
* update baseline data ([#383](https://github.com/eslint/css/issues/383)) ([233dee2](https://github.com/eslint/css/commit/233dee2017f7979ad75bef71f7df96d95f204317))
* update baseline data ([#395](https://github.com/eslint/css/issues/395)) ([6cf16dc](https://github.com/eslint/css/commit/6cf16dc6f4e6f12962121f05924e0f113647c2e6))
* update dependency @eslint/css-tree to ^3.6.9 ([#378](https://github.com/eslint/css/issues/378)) ([0999dbf](https://github.com/eslint/css/commit/0999dbf53fb9042c7dec9b32387f0563a686692d))
* update dependency @eslint/plugin-kit to ^0.5.1 ([#358](https://github.com/eslint/css/issues/358)) ([ac57dc8](https://github.com/eslint/css/commit/ac57dc86961d5086871d85a638904682e4e7d37a))
* update eslint ([#372](https://github.com/eslint/css/issues/372)) ([eaabed6](https://github.com/eslint/css/commit/eaabed6df5acbfb82f0c4d3d8ad9592b147c3cd6))
* update eslint ([#392](https://github.com/eslint/css/issues/392)) ([9cd8b78](https://github.com/eslint/css/commit/9cd8b785efd3ad9b848b74203bbf580fb03ece29))


### Miscellaneous Chores

* Fix release version ([2325732](https://github.com/eslint/css/commit/23257323727f2b3c34c9b4ac2b438e11b36b716e))

## [0.14.1](https://github.com/eslint/css/compare/css-v0.14.0...css-v0.14.1) (2025-11-04)


### Bug Fixes

* update baseline data ([61480f0](https://github.com/eslint/css/commit/61480f00ffe2e7812be183ec1642134154bfb105))

## [0.14.0](https://github.com/eslint/css/compare/css-v0.13.0...css-v0.14.0) (2025-10-29)


### Features

* add `allow*` options to `use-baseline` rule ([#310](https://github.com/eslint/css/issues/310)) ([e8dc57d](https://github.com/eslint/css/commit/e8dc57d91828150f8221de48065993c6478e02ca))
* add `no-unmatchable-selectors` rule ([#301](https://github.com/eslint/css/issues/301)) ([adaa397](https://github.com/eslint/css/commit/adaa397db27c518d04bc2218f8a44dc088e06ddb))


### Bug Fixes

* correct message for functions in `use-baseline` rule ([#297](https://github.com/eslint/css/issues/297)) ([cc0dff7](https://github.com/eslint/css/commit/cc0dff76da0eb1e6c05c31cd8aecf3b6afa5bd0d))
* disallow extra properties in rule options ([#299](https://github.com/eslint/css/issues/299)) ([baf36e2](https://github.com/eslint/css/commit/baf36e26728b512b32a6220f50183757ebbc9056))
* enforce valid `allow*` values in `prefer-logical-properties` rule ([#311](https://github.com/eslint/css/issues/311)) ([23caee3](https://github.com/eslint/css/commit/23caee38eef8231e2bbdd4c2c651e0645440b85a))
* update baseline data ([#296](https://github.com/eslint/css/issues/296)) ([0f6725f](https://github.com/eslint/css/commit/0f6725f17a97273b97ca62b2d25cee5ca212df83))
* update baseline data ([#306](https://github.com/eslint/css/issues/306)) ([2f44739](https://github.com/eslint/css/commit/2f4473972a64eb18e64ae997cff8e45718a81b18))

## [0.13.0](https://github.com/eslint/css/compare/css-v0.12.0...css-v0.13.0) (2025-10-10)


### Features

* add `selector-complexity` rule ([#252](https://github.com/eslint/css/issues/252)) ([2bd29c4](https://github.com/eslint/css/commit/2bd29c4ff0dcd145e0f5c0a63a64d70f31ab90df))


### Bug Fixes

* handle missing declaration state in `no-invalid-properties` ([#290](https://github.com/eslint/css/issues/290)) ([4120774](https://github.com/eslint/css/commit/4120774e7e641ea8f6d34a70a39c0969c71ba33d))

## [0.12.0](https://github.com/eslint/css/compare/css-v0.11.1...css-v0.12.0) (2025-10-06)


### Features

* add support for `getLocFromIndex` and `getIndexFromLoc` ([#167](https://github.com/eslint/css/issues/167)) ([3baeacf](https://github.com/eslint/css/commit/3baeacfe806a39763bbb63106a2fd750d2e407a1))


### Bug Fixes

* correct location reporting for `!important` in `no-important` rule ([#286](https://github.com/eslint/css/issues/286)) ([33ea905](https://github.com/eslint/css/commit/33ea9056be5946894be35616cb95662ec6aad4b2))
* correct the return type of `applyInlineConfig` ([#281](https://github.com/eslint/css/issues/281)) ([386f42a](https://github.com/eslint/css/commit/386f42a1f40c1abb59090d48750d18ffe72917fe))
* handle all CSS newline types in `CSSSourceCode` ([#275](https://github.com/eslint/css/issues/275)) ([2d0eec6](https://github.com/eslint/css/commit/2d0eec6ae06bd8561ed27d5912066278f763ad01))
* handle all CSS newlines in rules ([#280](https://github.com/eslint/css/issues/280)) ([ed0c0f1](https://github.com/eslint/css/commit/ed0c0f135540781439bd12216583f5cd7d1ff0e4))
* no-invalid-properties false positives for var() in functions ([#227](https://github.com/eslint/css/issues/227)) ([268c7f0](https://github.com/eslint/css/commit/268c7f03b981025e97c1489848212b5e9a27a9ab))
* update baseline data ([fb65800](https://github.com/eslint/css/commit/fb658009ef6d92e1ad11c0ae9d57ba5c20e67f55))
* update baseline data ([#287](https://github.com/eslint/css/issues/287)) ([73734bb](https://github.com/eslint/css/commit/73734bb9f6b756d5f993b5b0b13c455d9e39f70d))

## [0.11.1](https://github.com/eslint/css/compare/css-v0.11.0...css-v0.11.1) (2025-09-22)


### Bug Fixes

* detect prefixed [@keyframes](https://github.com/keyframes) in no-duplicate-keyframe-selectors ([11ae50f](https://github.com/eslint/css/commit/11ae50fb404d1620309921ebadec006498db4091))
* detect prefixed `[@keyframes](https://github.com/keyframes)` in `no-duplicate-keyframe-selectors` ([#251](https://github.com/eslint/css/issues/251)) ([11ae50f](https://github.com/eslint/css/commit/11ae50fb404d1620309921ebadec006498db4091))
* Ensure languageOptions.customSyntax is serializable ([#212](https://github.com/eslint/css/issues/212)) ([7f82110](https://github.com/eslint/css/commit/7f82110ea633e1524d083434468052a7942c7236))
* update baseline data ([#245](https://github.com/eslint/css/issues/245)) ([a009bb7](https://github.com/eslint/css/commit/a009bb7ce58a29de9063bf4059ef217261449bd2))
* update baseline data ([#254](https://github.com/eslint/css/issues/254)) ([ff77374](https://github.com/eslint/css/commit/ff773743c8397d509bf215aa743abb28b92b94f5))
* update baseline data ([#257](https://github.com/eslint/css/issues/257)) ([b5414d3](https://github.com/eslint/css/commit/b5414d3e4bbcac9fd27bcc3c220d1b50aa86e8b3))
* update baseline data ([#267](https://github.com/eslint/css/issues/267)) ([da37950](https://github.com/eslint/css/commit/da3795005f9b1492c056f5c6950eb7c3252fb4d8))

## [0.11.0](https://github.com/eslint/css/compare/css-v0.10.0...css-v0.11.0) (2025-08-28)


### Features

* add [@namespace](https://github.com/namespace) validation to no-invalid-at-rule-placement rule ([#183](https://github.com/eslint/css/issues/183)) ([26b902c](https://github.com/eslint/css/commit/26b902c4f42cccb33d7f8119a3376773e0ad91bd))
* add `font-family-fallbacks` rule ([#174](https://github.com/eslint/css/issues/174)) ([5678024](https://github.com/eslint/css/commit/5678024802af61fff74e71172a3732c5deec7afe))
* add allow-list options for at-rules, properties, and selectors ([#228](https://github.com/eslint/css/issues/228)) ([623ad8e](https://github.com/eslint/css/commit/623ad8efeee114bc8f2cc814ca9656f560447745))
* add autofix to no-duplicate-imports rule ([#216](https://github.com/eslint/css/issues/216)) ([0aa7b97](https://github.com/eslint/css/commit/0aa7b977a1ab829698ab40de906be5a2935945a5))
* add new rule `no-duplicate-keyframe-selectors` ([#143](https://github.com/eslint/css/issues/143)) ([dfe9c05](https://github.com/eslint/css/commit/dfe9c051907a49ccf58cf4c7b14fea1324fc5ab5))
* add suggestion to no-important rule to remove !important flag ([#217](https://github.com/eslint/css/issues/217)) ([47e26b3](https://github.com/eslint/css/commit/47e26b3a83d18390dc87df718359225b20bd65d9))
* allow relative-size and global values in relative-font-units ([#214](https://github.com/eslint/css/issues/214)) ([933d71c](https://github.com/eslint/css/commit/933d71c61ca3ae5eb97474df8cc9f94a13a9a273))
* make var() regex multiline-safe in `no-invalid-properties` ([#242](https://github.com/eslint/css/issues/242)) ([c123f6e](https://github.com/eslint/css/commit/c123f6e89bbeb512adb02237a3e81be20e607e46))


### Bug Fixes

* allow any type for `meta.docs.recommended` in custom rules ([#231](https://github.com/eslint/css/issues/231)) ([6ea61a5](https://github.com/eslint/css/commit/6ea61a5aef4582c9ae64f7428b50d9722a717acb))
* bump `plugin-kit` to latest to resolve security vulnerabilities ([#209](https://github.com/eslint/css/issues/209)) ([32e02d6](https://github.com/eslint/css/commit/32e02d6c1425caefa83a98ef868364b734339241))
* disallow extra properties in rule options ([#197](https://github.com/eslint/css/issues/197)) ([8fd755d](https://github.com/eslint/css/commit/8fd755d132b08105838ac032654a3be906fe44ca))
* enforce strict syntax for `[@charset](https://github.com/charset)` in no-invalid-at-rules ([#192](https://github.com/eslint/css/issues/192)) ([4d3d140](https://github.com/eslint/css/commit/4d3d1401b71d9b39132c8ed4cd842372a23d1135))
* make no-invalid-properties var() case-insensitive ([#232](https://github.com/eslint/css/issues/232)) ([ad0cbdb](https://github.com/eslint/css/commit/ad0cbdbde5bc9e3558789d7b47d70df93cd9964e))
* make relative-font-units unit matching case-insensitive ([#222](https://github.com/eslint/css/issues/222)) ([7a2ecad](https://github.com/eslint/css/commit/7a2ecadddcfbe9e738f88a6c8ba9540b03c088a5))
* prevent false positives for !important inside comments ([#218](https://github.com/eslint/css/issues/218)) ([3c6937a](https://github.com/eslint/css/commit/3c6937a63874e422a1cec46f601260a2ae06b188))
* recursively resolve custom properties in no-invalid-properties ([#237](https://github.com/eslint/css/issues/237)) ([f2ee3fd](https://github.com/eslint/css/commit/f2ee3fd04d57105aa5ceb65fc57219ee382e235c))
* treat at-rule names as case-insensitive across rules ([#233](https://github.com/eslint/css/issues/233)) ([9765135](https://github.com/eslint/css/commit/9765135f5e08ed039d56f408eabc6b6eec316753))
* update baseline data ([8ee9da0](https://github.com/eslint/css/commit/8ee9da0c401d183e11f0fdaa7a82864c226689dc))
* update baseline data ([#207](https://github.com/eslint/css/issues/207)) ([79e06c6](https://github.com/eslint/css/commit/79e06c6510aabeb121ef94d2b48047eb529fbff1))
* update baseline data ([#213](https://github.com/eslint/css/issues/213)) ([30ca01c](https://github.com/eslint/css/commit/30ca01c0dbdc4bf13af9709a8057979dec4e35cf))
* update baseline data ([#234](https://github.com/eslint/css/issues/234)) ([5f409d3](https://github.com/eslint/css/commit/5f409d35e0d47bbe8509bcd4f109a3958197b8c2))
* update baseline data ([#238](https://github.com/eslint/css/issues/238)) ([d058f1c](https://github.com/eslint/css/commit/d058f1cd70e7e680b982f9845794aa4b4dc67f58))
* update baseline data ([#241](https://github.com/eslint/css/issues/241)) ([330c326](https://github.com/eslint/css/commit/330c3269deb673421d9e47a5be7e3c991b99fbed))
* Upgrade @eslint/css-tree ([#243](https://github.com/eslint/css/issues/243)) ([136e2ab](https://github.com/eslint/css/commit/136e2ab4c61dff686d4d3d3a1a0605d70a29a961))
* var() with fallback value in `no-invalid-properties` ([#184](https://github.com/eslint/css/issues/184)) ([1db0b1a](https://github.com/eslint/css/commit/1db0b1ae3873f4efff0f17e95654ed0f744ec04d))

## [0.10.0](https://github.com/eslint/css/compare/css-v0.9.0...css-v0.10.0) (2025-07-11)


### ⚠ BREAKING CHANGES

* Remove Tailwind syntax in favor of external tailwind-csstree ([#166](https://github.com/eslint/css/issues/166))

### Features

* add `allowUnknownVariables` option to no-invalid-properties ([#178](https://github.com/eslint/css/issues/178)) ([932cf62](https://github.com/eslint/css/commit/932cf62fd10e3fea226e2509dda7bf37bc1a1806))
* add `no-invalid-named-grid-areas` rule ([#169](https://github.com/eslint/css/issues/169)) ([162f6e5](https://github.com/eslint/css/commit/162f6e5bd2f3cd2a26f90eef44fa85be6c5a5c93))
* add no-invalid-at-rule-placement rule ([#171](https://github.com/eslint/css/issues/171)) ([bb90e3a](https://github.com/eslint/css/commit/bb90e3a8f08da986817d29ff409bdbf583bfe9df))
* Remove Tailwind syntax in favor of external tailwind-csstree ([#166](https://github.com/eslint/css/issues/166)) ([a035fa7](https://github.com/eslint/css/commit/a035fa7c5b36845b73131e2d1a0b8c83f6c89ffe))


### Bug Fixes

* Enforce unique items in the options of `prefer-logical-properties` ([b720cf8](https://github.com/eslint/css/commit/b720cf89b611eca7b5778d11bdc4c872813209c3))
* enforce unique items in the options of `prefer-logical-properties` ([#176](https://github.com/eslint/css/issues/176)) ([b720cf8](https://github.com/eslint/css/commit/b720cf89b611eca7b5778d11bdc4c872813209c3))
* update baseline data ([#189](https://github.com/eslint/css/issues/189)) ([9bdb155](https://github.com/eslint/css/commit/9bdb15582a5ed72934b224573d90f70c2d4343d5))

## [0.9.0](https://github.com/eslint/css/compare/css-v0.8.1...css-v0.9.0) (2025-06-12)


### Features

* add `relative-font-units` rule ([#133](https://github.com/eslint/css/issues/133)) ([ce256da](https://github.com/eslint/css/commit/ce256da671503792e74ad2113daa72319361c8b5))
* Validate property values containing variables ([#148](https://github.com/eslint/css/issues/148)) ([9fb07fa](https://github.com/eslint/css/commit/9fb07fab74849e31ec363c75ce0d405a6a3108ec))


### Bug Fixes

* Upgrade @eslint/css-tree to update syntax support ([#173](https://github.com/eslint/css/issues/173)) ([8909277](https://github.com/eslint/css/commit/8909277ec65d3e75336070274d13fb390c710069)), closes [#159](https://github.com/eslint/css/issues/159)

## [0.8.1](https://github.com/eslint/css/compare/css-v0.8.0...css-v0.8.1) (2025-05-16)


### Bug Fixes

* improve use-baseline types regex ([#137](https://github.com/eslint/css/issues/137)) ([5ed6073](https://github.com/eslint/css/commit/5ed607360960f2acf83f8e322fd9016ec125ea38))

## [0.8.0](https://github.com/eslint/css/compare/css-v0.7.0...css-v0.8.0) (2025-05-15)


### Features

* add no-important rule ([#124](https://github.com/eslint/css/issues/124)) ([af043db](https://github.com/eslint/css/commit/af043dbc3359bdd7f2b92e963be630d5141684d7))
* allow custom descriptors in no-invalid-at-rules ([#128](https://github.com/eslint/css/issues/128)) ([df26df3](https://github.com/eslint/css/commit/df26df32f9cd93867a22f4939d1b8cac13e28d6b))
* Update Baseline data ([#130](https://github.com/eslint/css/issues/130)) ([86aad6b](https://github.com/eslint/css/commit/86aad6b7b7b26135af18996c5d26d0a750dbaac2))


### Bug Fixes

* remove redundant `Comment` member from `CSSSyntaxElement` union ([#119](https://github.com/eslint/css/issues/119)) ([67f3d4e](https://github.com/eslint/css/commit/67f3d4e7c442be9cc96a83824a67efeea81a2e85))

## [0.7.0](https://github.com/eslint/css/compare/css-v0.6.0...css-v0.7.0) (2025-04-16)


### Features

* Type checking for all APIs and rules ([#103](https://github.com/eslint/css/issues/103)) ([809ea4c](https://github.com/eslint/css/commit/809ea4c546aaae63f159df9031beeba8cb697d47))


### Bug Fixes

* Set use-baseline to 'warn' in recommended config ([#110](https://github.com/eslint/css/issues/110)) ([2152e9d](https://github.com/eslint/css/commit/2152e9d4981b4920254296cd261d5839558484e7)), closes [#80](https://github.com/eslint/css/issues/80)

## [0.6.0](https://github.com/eslint/css/compare/css-v0.5.0...css-v0.6.0) (2025-03-26)


### ⚠ BREAKING CHANGES

* Rename require-baseline -> use-baseline ([#100](https://github.com/eslint/css/issues/100))

### Features

* CSS nesting baseline support ([#87](https://github.com/eslint/css/issues/87)) ([8fcae6c](https://github.com/eslint/css/commit/8fcae6c17e85809f507c8efbec6d158725f89221))
* Rename require-basline -&gt; use-baseline ([#100](https://github.com/eslint/css/issues/100)) ([21b71b4](https://github.com/eslint/css/commit/21b71b4c3fdb283dc0eb0e3d304e3ec7194578f8)), closes [#96](https://github.com/eslint/css/issues/96)


### Bug Fixes

* Add support period-separated layer names in use-layers rule ([#92](https://github.com/eslint/css/issues/92)) ([54b7da5](https://github.com/eslint/css/commit/54b7da55e39b65a1b2c3ccc793c25b1fef8f2929))
* Catch more parse errors ([#97](https://github.com/eslint/css/issues/97)) ([d08df74](https://github.com/eslint/css/commit/d08df74ac48d34557ebc6f976418ac9d555e9dec))
* compute baseline status of individual features ([#82](https://github.com/eslint/css/issues/82)) ([3d91042](https://github.com/eslint/css/commit/3d910420ce8c6d3923b3256224406902cc721d59))
* Don't check class names in require-baseline ([#93](https://github.com/eslint/css/issues/93)) ([b8d6356](https://github.com/eslint/css/commit/b8d6356f4bf42ff74affcf26bbfb8487b7c26e3d))
* expand supported types in baseline-data ([#74](https://github.com/eslint/css/issues/74)) ([96c3f95](https://github.com/eslint/css/commit/96c3f957c9f7a5f8c676693a50ea9b58e7e93d9a))

## [0.5.0](https://github.com/eslint/css/compare/css-v0.4.0...css-v0.5.0) (2025-03-14)


### Features

* add prefer-logical-properties rule ([#63](https://github.com/eslint/css/issues/63)) ([2a440ce](https://github.com/eslint/css/commit/2a440ce617cc6754563bc8c41ae16dfd445a0b95))
* add selector support to require-baseline ([#61](https://github.com/eslint/css/issues/61)) ([9c7fd6a](https://github.com/eslint/css/commit/9c7fd6aa06b62c70d979ff5f7b9c06a95fdeed56))
* add support for baseline years ([#81](https://github.com/eslint/css/issues/81)) ([4c70882](https://github.com/eslint/css/commit/4c70882fb3e3752f1b3153c190c767386d61cb95))
* Switch to @eslint/css-tree ([#83](https://github.com/eslint/css/issues/83)) ([828a6eb](https://github.com/eslint/css/commit/828a6eb9b32063c58395583a090a723f7a287481))

## [0.4.0](https://github.com/eslint/css/compare/css-v0.3.0...css-v0.4.0) (2025-02-19)


### Features

* Add support for media conditions in require-baseline rule ([#49](https://github.com/eslint/css/issues/49)) ([ad9ddd7](https://github.com/eslint/css/commit/ad9ddd769b38ba26f09c1a76c0da80d5144dff53))


### Bug Fixes

* require-baseline should not warn for cursor property ([#52](https://github.com/eslint/css/issues/52)) ([21b5aad](https://github.com/eslint/css/commit/21b5aadb11e1426baa8bc6325f65c34345ee40f5)), closes [#51](https://github.com/eslint/css/issues/51)

## [0.3.0](https://github.com/eslint/css/compare/css-v0.2.0...css-v0.3.0) (2025-02-14)


### Features

* Add use-layers rule ([#27](https://github.com/eslint/css/issues/27)) ([6ebf57e](https://github.com/eslint/css/commit/6ebf57e6153f5bdc57b362e86942fee5184c2d73))
* Allow custom syntax ([#47](https://github.com/eslint/css/issues/47)) ([397888b](https://github.com/eslint/css/commit/397888b4749d56ca5937d87b0161fecc7acfc734))
* require-baseline rule ([#33](https://github.com/eslint/css/issues/33)) ([c5f66fa](https://github.com/eslint/css/commit/c5f66fa16d754860f579884a1b50686094fe28b1))


### Bug Fixes

* make types usable in CommonJS ([#44](https://github.com/eslint/css/issues/44)) ([0540006](https://github.com/eslint/css/commit/05400062cb593d3a0cf941bdd4abd4e705f96e01))
* Suppress var() validation errors ([#45](https://github.com/eslint/css/issues/45)) ([f526b1d](https://github.com/eslint/css/commit/f526b1dcdbfb451ad9783e0cca3c58621138bad1)), closes [#40](https://github.com/eslint/css/issues/40)

## [0.2.0](https://github.com/eslint/css/compare/css-v0.1.0...css-v0.2.0) (2025-01-07)


### Features

* Add tolerant parsing mode ([#38](https://github.com/eslint/css/issues/38)) ([9e4b2dd](https://github.com/eslint/css/commit/9e4b2dd5ae44715ad98677b3c44ccb54a3a4fe1f)), closes [#29](https://github.com/eslint/css/issues/29)


### Bug Fixes

* add type tests ([#16](https://github.com/eslint/css/issues/16)) ([f21e090](https://github.com/eslint/css/commit/f21e090cca76a85bf6b6c89c8797c79f28d5a163))

## 0.1.0 (2024-11-26)


### Features

* Add no-duplicate-imports rule ([#4](https://github.com/eslint/css/issues/4)) ([8d4558b](https://github.com/eslint/css/commit/8d4558bbbd6134d5bba4c0b4130f7be31de1b34a))
* CSS language plugin ([#2](https://github.com/eslint/css/issues/2)) ([52d4f2c](https://github.com/eslint/css/commit/52d4f2c35c8a164a8f95b03ec7709abe6a8e59e8))
* no-invalid-properties rule ([#11](https://github.com/eslint/css/issues/11)) ([9b80bdd](https://github.com/eslint/css/commit/9b80bdd5e222b158fd94dbef9ca6add92dd2a5ce))
* no-unknown-at-rules -&gt; no-invalid-at-rules ([#12](https://github.com/eslint/css/issues/12)) ([b90ee0e](https://github.com/eslint/css/commit/b90ee0eb86691747040f48f92afb19f6a18d2231))
* no-unknown-at-rules rule ([#7](https://github.com/eslint/css/issues/7)) ([9a4d027](https://github.com/eslint/css/commit/9a4d02721a8f7f5d1f119337a45fb4336ee69156))
* no-unknown-properties rule ([#5](https://github.com/eslint/css/issues/5)) ([43dec96](https://github.com/eslint/css/commit/43dec96553557be58039a658e0bb100cd6ae2ab8))
