import mosaicData from "./mosaic.json";
import type { ProductSlug } from "./types";

type PercentBox = {
  left: number;
  top: number;
  width: number;
  height: number;
};

export type ProductMosaicTile = {
  id: string;
  label: string;
  product: ProductSlug;
  image: string;
  imageSize: readonly [width: number, height: number];
  frame: PercentBox;
  badge: PercentBox;
};

type ProductMosaicData = {
  aspectRatio: string;
  centerTitle: { firstLine: string; emphasis: string };
  centerFrame: PercentBox;
  tiles: readonly ProductMosaicTile[];
};

/** Typed view of the designer's JSON layout and crop metadata. */
export const productsMosaic = mosaicData as unknown as ProductMosaicData;
