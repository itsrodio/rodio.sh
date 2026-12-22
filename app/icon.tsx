import { contentType, createIconResponse } from './_components/icon-shared';

export { contentType };

export const size = {
  width: 128,
  height: 128,
};

export default function Icon() {
  return createIconResponse({ size });
}
