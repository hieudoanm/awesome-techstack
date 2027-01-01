import { describe, expect, it } from 'vitest';
import {
  getDeepDiveHtml,
  getInterviewGuide,
  getWhyHtml,
  INTERVIEW_GUIDES,
  listInterviewGuides,
} from '../interview';

describe('interview lib', () => {
  it('lists only guides with authored content', () => {
    const guides = listInterviewGuides();
    expect(guides.length).toBeGreaterThan(0);
    for (const guide of guides) {
      expect(INTERVIEW_GUIDES).toContainEqual(guide);
    }
  });

  it('resolves guides by slug and rejects unknown slugs', () => {
    const first = listInterviewGuides()[0];
    expect(getInterviewGuide(first.slug)?.title).toBe(first.title);
    expect(getInterviewGuide('does-not-exist')).toBeUndefined();
  });

  it('renders deep-dive markdown to html', () => {
    const html = getDeepDiveHtml('mern');
    expect(html).toContain('<h1');
    expect(html.toLowerCase()).toContain('mern');
  });

  it('renders why markdown to html', () => {
    const html = getWhyHtml('mern');
    expect(html).toContain('<h1');
    expect(html.toLowerCase()).toContain('why');
  });
});
