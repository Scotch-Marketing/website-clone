import clsx from "clsx";
import React from "react";

type DotLabelProps = {
	label: string;
	className?: string;
};

export default function DotLabel({ label, className = "" }: DotLabelProps) {
	return (
		<div className={clsx("text-16-med relative pl-4 sm:pl-[1.1875rem]", className)}>
			<div className="absolute left-0 top-1/2 aspect-[1/1] w-[0.5625rem] -translate-y-1/2 rounded-full bg-orange" />
			<div dangerouslySetInnerHTML={{ __html: label }} />
		</div>
	);
}
