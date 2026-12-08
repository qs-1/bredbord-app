// A part's picture, the same drawing as its tile on the website's parts panel, as a PNG in the app's
// assets (drawn by scripts/build-embed.mjs in the main project), so it shows at once.
import { memo } from 'react';
import { Image, View } from 'react-native';
import { PART_IMAGES } from './generated/images';

/** `id` is a part ('NE555', 'led-red') or a board or instrument tile ('bb', 'meter'). */
export const PartPicture = memo(function PartPicture({ id, width = 64 }: { id: string; width?: number }) {
  const source = PART_IMAGES[id];
  const height = (width * 48) / 64;
  if (!source) return <View style={{ width, height }} />;
  return <Image source={source} style={{ width, height }} fadeDuration={0} />;
});
