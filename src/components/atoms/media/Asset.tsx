import useBreakpointCrossed from "~/hooks/useBreakpointCrossed";
import maxWidthProps from "~/hooks/maxWidthProps";
import WpImage, { ImageProps } from "~/components/atoms/media/WpImage";
import VideoPlayer, { VideoPlayerProps } from "~/components/atoms/media/VideoPlayer";
import RivePlayer, { RivePlayerProps } from "~/components/atoms/media/RivePlayer";
import clsx from "clsx";
import React, { useEffect, useState } from "react";

// import dynamic from "next/dynamic";
// import Video from "./Video";

// const RivePlayer = dynamic(() => import("~/components/elements/media/RivePlayer"), { ssr: false });

export type AssetProps = {
	type: "image";
	image?: ImageAssetProps;
	video?: VideoPlayerProps;
	rive?: RivePlayerProps;
	isRounded?: boolean;
	max_width?: number;
	isFill?: boolean;
	isPriority?: boolean;
	className?: string;
};

// Todo - Revisit this???
const ASSETS_COMPONENT_MAP = {
	image: (props) => <ImageAsset {...props} />,
	video: (props) => <VideoPlayer {...props} />,
	rive: (props) => <RivePlayer {...props} />,
};

export default function Asset(props: AssetProps) {
	const { type = "image", className = "", isRounded = false, max_width = "", ...restProps } = props;
	const maxWidth = max_width ? maxWidthProps(max_width, true) : null;

	const Component = ASSETS_COMPONENT_MAP[type];

	return Component ? (
		<div className={clsx(className, isRounded && "rounded-md")} {...maxWidth}>
			<Component className={className} {...restProps} />
		</div>
	) : null;
}

type ImageAssetProps = {
	image?: {
		image?: ImageProps;
		has_mobile_image?: boolean;
		mobile_image?: ImageProps;
	};
	className?: string;
	isFill?: boolean;
	isPriority?: boolean;
};

function ImageAsset({ image, className = "", isFill = false, isPriority = false }: ImageAssetProps) {
	const [dynamicImage, setDynamicImage] = useState(image?.image);
	const breakpointCrossed = useBreakpointCrossed(768);

	useEffect(() => {
		if (breakpointCrossed && image?.has_mobile_image) {
			setDynamicImage(image?.mobile_image);
		} else {
			setDynamicImage(image?.image);
		}
	}, [breakpointCrossed]);

	return <WpImage image={dynamicImage} fill={isFill} priority={isPriority} className={className} />;
}
