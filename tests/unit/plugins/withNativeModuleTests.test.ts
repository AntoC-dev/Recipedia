import withNativeModuleTests, {
  declareTestSpecPods,
  testSpecPodLine,
} from '@app/plugins/withNativeModuleTests';

const expoPodfile =
  "target 'Recipedia' do\n  use_expo_modules!\n\n  config = use_native_modules!\nend\n";
const visionPod = { name: 'VisionTextRecognition', path: '../modules/vision-text-recognition/ios' };
const scraperPod = { name: 'RecipeScraper', path: '../modules/recipe-scraper/ios' };

jest.mock('@expo/config-plugins', () =>
  require('@mocks/deps/expo-config-plugins-mock').expoConfigPluginsMock({}, [], undefined, {
    language: 'rb',
    contents: "target 'Recipedia' do\n  use_expo_modules!\nend\n",
  })
);

describe('withNativeModuleTests', () => {
  it('declares the vision module with its test spec before use_expo_modules! and keeps the config', () => {
    const result = withNativeModuleTests({
      name: 'Recipedia',
      slug: 'Recipedia',
    }) as unknown as { name: string; modResults: { contents: string } };

    expect(result.name).toBe('Recipedia');
    expect(result.modResults.contents).toBe(
      declareTestSpecPods("target 'Recipedia' do\n  use_expo_modules!\nend\n", [visionPod])
    );
  });
});

describe('testSpecPodLine', () => {
  it('declares the pod with its Tests spec', () => {
    expect(testSpecPodLine(visionPod)).toBe(
      "pod 'VisionTextRecognition', :path => '../modules/vision-text-recognition/ios', :testspecs => ['Tests']"
    );
  });
});

describe('declareTestSpecPods', () => {
  it('declares each pod in a tagged block right before use_expo_modules!', () => {
    const lines = declareTestSpecPods(expoPodfile, [visionPod, scraperPod]).split('\n');

    expect(lines[0]).toBe("target 'Recipedia' do");
    expect(lines[1]?.startsWith('# @generated begin recipedia-native-test-specs')).toBe(true);
    expect(lines.slice(2, 4)).toEqual([
      `  ${testSpecPodLine(visionPod)}`,
      `  ${testSpecPodLine(scraperPod)}`,
    ]);
    expect(lines[4]).toBe('# @generated end recipedia-native-test-specs');
    expect(lines.slice(5)).toEqual(expoPodfile.split('\n').slice(1));
  });

  it('keeps arguments passed to use_expo_modules!', () => {
    expect(
      declareTestSpecPods("use_expo_modules!(exclude: ['expo-dev-menu'])\n", [visionPod])
    ).toContain(
      `  ${testSpecPodLine(visionPod)}\n# @generated end recipedia-native-test-specs\nuse_expo_modules!(exclude: ['expo-dev-menu'])\n`
    );
  });

  it('is idempotent', () => {
    const once = declareTestSpecPods(expoPodfile, [visionPod]);

    expect(declareTestSpecPods(once, [visionPod])).toBe(once);
  });

  it('replaces the generated block when the pods change', () => {
    const visionOnly = declareTestSpecPods(declareTestSpecPods(expoPodfile, [scraperPod]), [
      visionPod,
    ]);

    expect(visionOnly).toContain(testSpecPodLine(visionPod));
    expect(visionOnly).not.toContain(testSpecPodLine(scraperPod));
  });

  it('throws when the Podfile has no use_expo_modules! call', () => {
    expect(() => declareTestSpecPods("target 'Recipedia' do\nend\n", [visionPod])).toThrow(
      'Failed to match'
    );
  });
});
