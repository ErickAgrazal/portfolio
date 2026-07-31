import { describe, expect, it } from 'vitest';

import { twitterCardFor } from '../../src/utils/social-meta';

describe('social metadata', () => {
  it('uses a compact card when no social image is configured', () => {
    expect(twitterCardFor()).toBe('summary');
  });

  it('uses a large-image card when a social image is configured', () => {
    expect(twitterCardFor('/social-card.png')).toBe('summary_large_image');
  });
});
