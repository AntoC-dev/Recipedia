/**
 * Recipe sections shared by the read-only view and the edit form, used to keep the same section
 * in sight when switching between them (see architecture/navigation.md).
 *
 * @module utils/recipeSections
 */

import { createRef, RefObject } from 'react';
import type { HostInstance } from 'react-native';

/**
 * Tall recipe sections used as scroll anchors, in their on-screen order, identical in the view
 * and the form. The short sections above the first anchor are covered by `'top'`.
 */
export const recipeSectionAnchors = ['tags', 'ingredients', 'preparation', 'nutrition'] as const;

/** One scroll anchor section */
export type RecipeSectionAnchor = (typeof recipeSectionAnchors)[number];

/** Section handed from one screen to the other: an anchor section, or the top of the recipe */
export type RecipeSection = 'top' | RecipeSectionAnchor;

/**
 * Ref to the view where each anchor section starts on screen, heading included (on both screens,
 * the servings and time blocks start the ingredients and preparation), a direct child of the
 * scroll content
 */
export type RecipeSectionRefs = Record<RecipeSectionAnchor, RefObject<HostInstance | null>>;

/** Scroll view host element, as exposed by its ref */
export type SectionScrollHost = {
  readonly scrollTop: number;
  readonly scrollHeight: number;
  readonly clientHeight: number;
  scrollTo: (options: { y: number; animated: boolean }) => void;
};

/**
 * Where the section being read is picked, as a fraction of the viewport height. The very top
 * would still pick the previous section while the next one already fills most of the screen; a
 * third down approximates the reading position, like a scroll-spy table of contents.
 */
const referenceLineRatio = 1 / 3;

/**
 * Creates one empty ref per anchor section.
 *
 * @returns A ref object per anchor section, to attach to each section's root view
 */
export function createRecipeSectionRefs(): RecipeSectionRefs {
  return Object.fromEntries(
    recipeSectionAnchors.map(section => [section, createRef<HostInstance>()])
  ) as RecipeSectionRefs;
}

function readSectionTops(refs: RecipeSectionRefs) {
  return recipeSectionAnchors.map(section => refs[section].current?.offsetTop);
}

function sectionAtScrollY(
  sectionTops: (number | undefined)[],
  scrollY: number,
  viewportHeight: number
): RecipeSection {
  const lineY = scrollY + viewportHeight * referenceLineRatio;
  const index = sectionTops.findLastIndex(top => top !== undefined && top <= lineY);
  return index === -1 ? 'top' : recipeSectionAnchors[index]!;
}

/**
 * Picks the section being read: the last anchor starting above the line a third down the
 * viewport.
 *
 * @param refs - Section refs of the screen
 * @param scrollHost - The screen's scroll view, `null` before it mounts
 * @returns The anchor under the reference line, `'top'` while the line is above every anchor, or
 *   `undefined` without a scroll view
 */
export function pickVisibleSection(
  refs: RecipeSectionRefs,
  scrollHost: SectionScrollHost | null
): RecipeSection | undefined {
  return scrollHost
    ? sectionAtScrollY(readSectionTops(refs), scrollHost.scrollTop, scrollHost.clientHeight)
    : undefined;
}

/**
 * Scrolls, without animation, so the section's top reaches the top of the viewport, clamped to
 * the scrollable range. A section the screen does not render (e.g. nutrition absent from the
 * view) resolves to the next rendered anchor, or to the end of the content when none follows.
 *
 * @param refs - Section refs of the screen
 * @param scrollHost - The screen's scroll view, `null` before it mounts
 * @param section - Section to bring into view
 * @returns The section visible after the scroll, as `pickVisibleSection` will read it (it differs
 *   from `section` when clamping keeps the section below the reference line), or `undefined`
 *   without a scroll view
 */
export function scrollToSection(
  refs: RecipeSectionRefs,
  scrollHost: SectionScrollHost | null,
  section: RecipeSection
): RecipeSection | undefined {
  if (!scrollHost) {
    return undefined;
  }
  const sectionTops = readSectionTops(refs);
  const sectionIndex = (recipeSectionAnchors as readonly RecipeSection[]).indexOf(section);
  const sectionTop =
    section === 'top'
      ? 0
      : (sectionTops.slice(sectionIndex).find(top => top !== undefined) ?? Infinity);
  const { clientHeight } = scrollHost;
  const y = Math.max(0, Math.min(sectionTop, scrollHost.scrollHeight - clientHeight));
  scrollHost.scrollTo({ y, animated: false });
  return sectionAtScrollY(sectionTops, y, clientHeight);
}
