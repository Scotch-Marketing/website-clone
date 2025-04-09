/* eslint-disable react/boolean-prop-naming */

import React, { useState, HTMLProps } from "react";
import Image from "next/image";

export interface ImageProps {
	url: string;
	src?: string;
	alt?: string;
	title?: string;
	width?: number;
	height?: number;
}

export interface WpImageProps extends HTMLProps<HTMLImageElement> {
	image: ImageProps;
	fill?: boolean;
	priority?: boolean;
	max_width?: number;
	setParentLoadingComplete?: (loadingComplete: boolean) => void;
	onLoad?: () => void;
}

export default function WpImage({
	image,
	alt,
	fill = false,
	priority = false,
	className = "",
	setParentLoadingComplete,
	onLoad,
	max_width,
	...props
}: WpImageProps) {
	const [loadingComplete, setLoadingComplete] = useState(false);
	if (!image?.url && !image?.src) return null;

	const handleLoad = () => {
		if (setParentLoadingComplete) {
			setParentLoadingComplete(true);
		} else {
			setLoadingComplete(true);
		}
		if (onLoad) {
			onLoad();
		}
	};

	const imageProps = {
		src: image.url || image?.src,
		alt: alt || image.alt || image.title,
		priority,
	};

	if (fill) {
		return (
			<Image
				{...imageProps}
				fill
				className={`${className} ${loadingComplete || onLoad ? "opacity-100" : "opacity-0"} transition-opacity duration-200`}
				priority={priority}
				onLoad={handleLoad}
				style={max_width ? { maxWidth: `${max_width}px` } : undefined}
			/>
		);
	}

	return (
		<Image
			{...imageProps}
			width={Number(image.width)}
			height={Number(image.height)}
			className={`${className} ${loadingComplete || onLoad ? "opacity-100" : "opacity-0"} transition-opacity duration-200`}
			priority={priority}
			onLoad={handleLoad}
			style={max_width ? { maxWidth: `${max_width}px`, width: "100%" } : undefined}
		/>
	);
}
