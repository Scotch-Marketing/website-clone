import { WpLinkType } from "~/types/wp";
import clsx from "clsx";
import React from "react";

type ButtonProps = {
	link?: WpLinkType;
	button?: {
		background_color: "orange" | "white";
		size: "small" | "default";
		icon?: "arrow";
	};
	className?: string;
	children?: React.ReactNode;
};

function Button({ link, button, className = "", children, ...other }: ButtonProps) {
	const backgroundColor = button?.background_color || "orange";
	const buttonSize = button?.size || "default";
	const hasIcon = !!button?.icon;

	const classes = clsx(
		"ring-1 ring-inset transition-colors duration-300 text-btn flex items-center justify-center rounded-full",
		className,
		backgroundColor === "orange" && "bg-orange ring-orange text-white",
		backgroundColor === "white" && "bg-white ring-white text-black",
		buttonSize === "small" && "h-[35px] px-[19px]",
		buttonSize === "default" && "h-[40px] px-[17px]",
		hasIcon && "gap-x-2.5"
	);

	return link?.title ? (
		<div className={classes} {...other}>
			<span dangerouslySetInnerHTML={{ __html: link?.title }} />
			{hasIcon && (
				<div className="flex size-[0.9775625rem] shrink-0 items-center justify-center rounded-full bg-white/20">
					<svg className="w-[11px]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 11 11">
						<path stroke="#fff" strokeWidth=".782" d="M3.473 3.213h4.645v4.645M8.156 3.178 2.84 8.495" />
					</svg>
				</div>
			)}
		</div>
	) : (
		<div className={classes} {...other}>
			{children}
		</div>
	);
}

export default Button;
