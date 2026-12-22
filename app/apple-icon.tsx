import { contentType, createIconResponse } from './_components/icon-shared';

export { contentType };

export const size = {
	width: 180,
	height: 180,
};

export default function AppleIcon() {
	return createIconResponse({ size, isRounded: false });
}
