import Link, { LinkProps } from "~/components/atoms/links/Link";
import clsx from "clsx";
import React from "react";

export type LinkGroupProps = {
	links: LinkProps[];
	className?: string;
	linkClasses?: string;
};

function LinkGroup({ links, className = "", linkClasses = "" }: LinkGroupProps) {
	return (
		<div className={clsx("flex flex-col gap-x-2 gap-y-3 xs:flex-row xs:items-center xs:gap-x-[1.0625rem]", className)}>
			{links?.map(({ link }, i) => <Link key={`linkGroupItem-${i}`} {...link} className={clsx(linkClasses, links.length > 1 ? "w-full xs:w-auto" : "")} />)}
		</div>
	);
}

export default LinkGroup;
