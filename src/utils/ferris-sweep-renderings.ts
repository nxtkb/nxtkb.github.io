const colors = ['red', 'blue', 'black', 'white', 'green', 'orange', 'gold', 'christmas', 'custom'];

export const sweepPhotos = colors.map((key) => ({
  key,
  src: `/products/ferris-sweep/studio-${key}.jpg`,
  crop: [0, 0, 1728, 850] as [number, number, number, number],
}));

export function sweepPreview(color: string) {
  const exact = colors.includes(color);
  return { key: exact ? color : 'red', exact };
}

export function sweepPreviewNote(color: string, lang: 'en' | 'zh') {
  if (color === 'custom') {
    return lang === 'zh'
      ? '图示为黑白双色搭配，定制颜色以商品页为准。'
      : 'Shown in black and white as a two-tone example. Check the listing for custom colors.';
  }
  return lang === 'zh' ? '图片为配色渲染参考。' : 'Rendered color preview.';
}
