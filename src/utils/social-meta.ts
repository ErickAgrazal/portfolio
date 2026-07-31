export type TwitterCard = 'summary' | 'summary_large_image';

export const twitterCardFor = (socialImage?: string): TwitterCard =>
  socialImage ? 'summary_large_image' : 'summary';
