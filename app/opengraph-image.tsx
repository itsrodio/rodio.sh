import {
  createOgImage,
  ogAlt,
  ogContentType,
  ogSize,
} from "./_components/og-shared";

export const alt = ogAlt;
export const size = ogSize;
export const contentType = ogContentType;

export default function OpenGraphImage() {
  return createOgImage();
}
