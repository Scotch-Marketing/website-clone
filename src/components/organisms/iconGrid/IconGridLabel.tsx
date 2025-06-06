import DotLabel from "~/components/atoms/global/DotLabel";
import WpImage, { ImageProps } from "~/components/atoms/media/WpImage";
import clsx from "clsx";
import React from "react";

type IconGridLabelProps = {
	text?: string;
	icon?: ImageProps;
	className?: string;
};

export default function IconGridLabel({ text = "", icon = null, className = "" }: IconGridLabelProps) {
	if (!text) return null;

	return <div className={clsx("w-full", className)}>{icon?.url ? <IconLabel icon={icon} label={text} /> : <DotLabel label={text} />}</div>;
}

type IconLabelProps = {
	label: string;
	icon?: ImageProps;
	className?: string;
};

function IconLabel({ label = "", icon, className = "" }: IconLabelProps) {
	return (
		<div className={clsx("text-15-med flex items-center gap-x-3 md:gap-x-[1.125rem]", className)}>
			{icon?.url && <WpImage image={icon} className="w-5 shrink-0 md:w-6" />}

			<div dangerouslySetInnerHTML={{ __html: label }} />
		</div>
	);
}
