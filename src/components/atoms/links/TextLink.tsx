import { WpLinkType } from "~/types/wp";
import Icon from "~/components/atoms/Icon";
import React from "react";

type TextLinkProps = {
	link?: WpLinkType;
};

export default function TextLink({ link }: TextLinkProps) {
	// Todo - change to text-btn?
	return (
		<div className="text-15-med group flex items-center gap-x-2 !leading-[1.4] text-orange">
			{link?.title && <span dangerouslySetInnerHTML={{ __html: link?.title }} />}
			<Icon name="arrowRight" className="transition-transform duration-300 group-hover:translate-x-0.5" />
		</div>
	);
}

export function BackLink({ link }: TextLinkProps) {
	return (
		<div className="group flex items-center gap-x-1.5">
			<Icon name="arrowRight" className="rotate-180 transition-transform duration-300 group-hover:-translate-x-0.5" />

			{link?.title && <span className="text-btn" dangerouslySetInnerHTML={{ __html: link?.title }} />}
		</div>
	);
}
