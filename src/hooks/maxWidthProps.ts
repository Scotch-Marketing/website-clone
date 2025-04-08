export type MaxWidthStyleType = { style?: undefined } | { style: { maxWidth: string | number; width: string } } | null;

const maxWidthProps = (setting: number | null, isCentered = false): MaxWidthStyleType => {
	if (!setting && setting !== 0) return {};
	return {
		style: {
			maxWidth: setting === 0 ? 0 : `${setting}px`,
			width: "100%",
			...(isCentered && {
				marginLeft: "auto",
				marginRight: "auto",
			}),
		},
	};
};

export default maxWidthProps;
