import { WpLinkType } from "~/types/wp";
import Icon from "~/components/atoms/Icon";
import React from "react";

type TextLinkProps = {
	link?: WpLinkType;
};

function TextLink({ link }: TextLinkProps) {
	return (
		<div className="text-15-med group flex items-center gap-x-2 !leading-[1.4] text-orange">
			{link?.title && <span dangerouslySetInnerHTML={{ __html: link?.title }} />}
			<Icon name="arrowRight" className="transition-transform duration-200 group-hover:translate-x-1" />
		</div>
	);
}

export default TextLink;
