import useBreakpointCrossed from "~/hooks/useBreakpointCrossed";
import WpImage from "~/components/atoms/media/WpImage";
import React, { useEffect, useState } from "react";
import clsx from "clsx";

// import dynamic from "next/dynamic";
// import Video from "./Video";

// const RivePlayer = dynamic(() => import("~/components/elements/media/RivePlayer"), { ssr: false });

const ASSETS_COMPONENT_MAP = {
	image: (props) => <ImageWrapper {...props} />,
	// rive: (props) => <RivePlayer {...props} />,
};

function Asset(props) {
	const { type, className, ...restProps } = props;

	const Component = ASSETS_COMPONENT_MAP[type];

	return Component ? <Component className={className} {...restProps} /> : null;
}

export default Asset;

function ImageWrapper(props) {
	const { image, className = "", fill = false, priority = false, isCentered = false } = props;
	const breakpointCrossed = useBreakpointCrossed(768);
	const [dynamicImage, setDynamicImage] = useState(image?.image);
	useEffect(() => {
		if (breakpointCrossed && image?.has_mobile_image) {
			setDynamicImage(image?.mobile_image);
		} else {
			setDynamicImage(image?.image);
		}
	}, [breakpointCrossed]);

	return <WpImage fill={fill} image={dynamicImage} priority={priority} className={clsx(className, isCentered && "mx-auto")} max_width={image?.max_width} />;
}
