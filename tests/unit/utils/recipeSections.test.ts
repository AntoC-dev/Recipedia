import type { HostInstance } from 'react-native';
import {
  createRecipeSectionRefs,
  pickVisibleSection,
  recipeSectionAnchors,
  RecipeSectionAnchor,
  scrollToSection,
  SectionScrollHost,
} from '@utils/recipeSections';

function refsAt(tops: Partial<Record<RecipeSectionAnchor, number>>) {
  const refs = createRecipeSectionRefs();
  Object.entries(tops).forEach(([section, offsetTop]) => {
    refs[section as RecipeSectionAnchor].current = { offsetTop } as unknown as HostInstance;
  });
  return refs;
}

function scrollHost(scrollTop = 0, scrollHeight = 3000, clientHeight = 900) {
  return { scrollTop, scrollHeight, clientHeight, scrollTo: jest.fn() } satisfies SectionScrollHost;
}

describe('createRecipeSectionRefs', () => {
  test('creates one empty ref per anchor section', () => {
    const refs = createRecipeSectionRefs();

    expect(Object.keys(refs)).toEqual([...recipeSectionAnchors]);
    recipeSectionAnchors.forEach(section => expect(refs[section].current).toBeNull());
  });
});

describe('pickVisibleSection', () => {
  const refs = refsAt({ tags: 400, ingredients: 600, preparation: 1200 });

  test('picks the top while the line a third down the viewport is above every anchor', () => {
    expect(pickVisibleSection(refs, scrollHost(0))).toBe('top');
    expect(pickVisibleSection(refs, scrollHost(99))).toBe('top');
  });

  test('picks the last anchor starting above the line a third down the viewport', () => {
    expect(pickVisibleSection(refs, scrollHost(100))).toBe('tags');
    expect(pickVisibleSection(refs, scrollHost(400))).toBe('ingredients');
    expect(pickVisibleSection(refs, scrollHost(899))).toBe('ingredients');
    expect(pickVisibleSection(refs, scrollHost(900))).toBe('preparation');
  });

  test('picks nothing before the scroll view mounts', () => {
    expect(pickVisibleSection(refs, null)).toBeUndefined();
  });

  test('skips unrendered anchors', () => {
    expect(pickVisibleSection(refsAt({ preparation: 1200 }), scrollHost(900))).toBe('preparation');
    expect(pickVisibleSection(refsAt({}), scrollHost(900))).toBe('top');
  });
});

describe('scrollToSection', () => {
  const refs = refsAt({ ingredients: 600, preparation: 1200 });

  test('scrolls without animation to the section top', () => {
    const host = scrollHost();

    scrollToSection(refs, host, 'ingredients');

    expect(host.scrollTo).toHaveBeenCalledWith({ y: 600, animated: false });
  });

  test('scrolls to the top of the recipe', () => {
    const host = scrollHost(800);

    scrollToSection(refs, host, 'top');

    expect(host.scrollTo).toHaveBeenCalledWith({ y: 0, animated: false });
  });

  test('clamps to the bottom of the content', () => {
    const host = scrollHost(0, 1800);

    scrollToSection(refs, host, 'preparation');

    expect(host.scrollTo).toHaveBeenCalledWith({ y: 900, animated: false });
  });

  test('never scrolls above the top when the content is shorter than the viewport', () => {
    const host = scrollHost(0, 500);

    scrollToSection(refs, host, 'preparation');

    expect(host.scrollTo).toHaveBeenCalledWith({ y: 0, animated: false });
  });

  test('scrolls to the end of the content for an unrendered last section', () => {
    const host = scrollHost();

    scrollToSection(refs, host, 'nutrition');

    expect(host.scrollTo).toHaveBeenCalledWith({ y: 2100, animated: false });
  });

  test('scrolls to the next rendered anchor for an unrendered section', () => {
    const host = scrollHost();

    scrollToSection(refsAt({ preparation: 1200 }), host, 'ingredients');

    expect(host.scrollTo).toHaveBeenCalledWith({ y: 1200, animated: false });
  });

  test('returns the section left visible after the scroll', () => {
    expect(scrollToSection(refs, scrollHost(), 'ingredients')).toBe('ingredients');
    expect(scrollToSection(refs, scrollHost(), 'top')).toBe('top');
  });

  test('returns the earlier section when clamping keeps the target below the reference line', () => {
    expect(scrollToSection(refs, scrollHost(0, 1700), 'preparation')).toBe('ingredients');
  });

  test('does nothing before the scroll view mounts', () => {
    expect(scrollToSection(refs, null, 'ingredients')).toBeUndefined();
  });

  test('scrolls to the end of the content when no anchor is rendered', () => {
    const host = scrollHost();

    scrollToSection(refsAt({}), host, 'tags');

    expect(host.scrollTo).toHaveBeenCalledWith({ y: 2100, animated: false });
  });
});
