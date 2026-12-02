const {withPodfile} = require('@expo/config-plugins');
const {mergeContents} = require('@expo/config-plugins/build/utils/generateCode');

/**
 * @typedef {object} TestSpecPod
 * @property {string} name Pod name, as in the podspec
 * @property {string} path Podspec directory, relative to `ios/`
 */

/** @type {TestSpecPod[]} */
const NATIVE_TEST_PODS = [
    {name: 'VisionTextRecognition', path: '../modules/vision-text-recognition/ios'},
];

/**
 * Podfile line declaring a pod with its `Tests` spec.
 *
 * @param {TestSpecPod} pod
 * @returns {string}
 */
const testSpecPodLine = ({name, path}) =>
    `pod '${name}', :path => '${path}', :testspecs => ['Tests']`;

/**
 * Adds a tagged block declaring each pod with its `Tests` spec right before `use_expo_modules!`.
 * Scoped: `includeTests: true` would pull Expo test specs depending on unpublished pods.
 * Idempotent; a changed pod list replaces the previously generated block.
 *
 * @param {string} podfile Podfile contents
 * @param {TestSpecPod[]} pods
 * @returns {string}
 * @throws {Error} When the Podfile has no `use_expo_modules!` call
 */
const declareTestSpecPods = (podfile, pods) =>
    mergeContents({
        src: podfile,
        newSrc: pods.map((pod) => `  ${testSpecPodLine(pod)}`).join('\n'),
        tag: 'recipedia-native-test-specs',
        anchor: 'use_expo_modules!',
        offset: 0,
        comment: '#',
    }).contents;

/**
 * Adds the local modules' Swift test specs to the Podfile (test bundles never ship in the app).
 *
 * @param {import('@expo/config-plugins').ExportedConfig} config
 */
const withNativeModuleTests = (config) =>
    withPodfile(config, (cfg) => {
        cfg.modResults.contents = declareTestSpecPods(cfg.modResults.contents, NATIVE_TEST_PODS);
        return cfg;
    });

module.exports = withNativeModuleTests;
module.exports.declareTestSpecPods = declareTestSpecPods;
module.exports.testSpecPodLine = testSpecPodLine;
