import useBreakpointCrossed from "~/hooks/useBreakpointCrossed";
import WpImage, { ImageProps } from "~/components/atoms/media/WpImage";
import VideoPlayer, { VideoPlayerProps } from "~/components/atoms/media/VideoPlayer";
import clsx from "clsx";
import React, { useEffect, useState } from "react";

// import dynamic from "next/dynamic";
// import Video from "./Video";

// const RivePlayer = dynamic(() => import("~/components/elements/media/RivePlayer"), { ssr: false });

export type AssetProps = {
	type: "image";
	image?: ImageAssetProps;
	video?: VideoPlayerProps;
	isFill?: boolean;
	isPriority?: boolean;
	isRounded?: boolean;
	className?: string;
};

// Todo - Revisit this???
const ASSETS_COMPONENT_MAP = {
	image: (props) => <ImageAsset {...props} />,
	video: (props) => <VideoPlayer {...props} />,
	// rive: (props) => <RivePlayer {...props} />,
};

export default function Asset(props: AssetProps) {
	const { type = "image", className = "", ...restProps } = props;

	const Component = ASSETS_COMPONENT_MAP[type];

	return Component ? <Component className={className} {...restProps} /> : null;
}

type ImageAssetProps = {
	image?: {
		image?: ImageProps;
		has_mobile_image?: boolean;
		mobile_image?: ImageProps;
		max_width?: number;
	};
	className?: string;
	isFill?: boolean;
	isPriority?: boolean;
	isCentered?: boolean;
	isRounded?: boolean;
};

function ImageAsset({ image, className = "", isFill = false, isPriority = false, isCentered = false, isRounded = false }: ImageAssetProps) {
	const [dynamicImage, setDynamicImage] = useState(image?.image);
	const breakpointCrossed = useBreakpointCrossed(768);

	useEffect(() => {
		if (breakpointCrossed && image?.has_mobile_image) {
			setDynamicImage(image?.mobile_image);
		} else {
			setDynamicImage(image?.image);
		}
	}, [breakpointCrossed]);

	return (
		<WpImage
			image={dynamicImage}
			fill={isFill}
			priority={isPriority}
			className={clsx(className, isCentered && "mx-auto", isRounded && "rounded-md")}
			max_width={image?.max_width}
		/>
	);
}
