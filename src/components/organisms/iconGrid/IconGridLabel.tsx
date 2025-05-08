import DotLabel from "~/components/atoms/global/DotLabel";
import { ImageProps } from "~/components/atoms/media/WpImage";
import clsx from "clsx";
import React from "react";

type IconGridLabelProps = {
	text?: string;
	icon?: ImageProps;
	className?: string;
};

export default function IconGridLabel({ text = "", icon = null, className = "" }: IconGridLabelProps) {
	if (!text) return null;

	return (
		<div className={clsx("w-full", className)}>
			<DotLabel label={text} />
		</div>
	);
}
