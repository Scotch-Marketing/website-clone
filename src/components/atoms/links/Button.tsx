import { WpLinkType } from "~/types/wp";
import Icon from "~/components/atoms/Icon";
import clsx from "clsx";
import React from "react";
// import { motion, useAnimationControls } from "motion/react";

type ButtonProps = {
	link?: WpLinkType;
	button?: {
		background_color?: "orange" | "white" | "black" | "gray-10";
		size?: "small" | "large" | "default";
		icon?: "arrow";
		count?: number;
	};
	className?: string;
	textClassName?: string;
	children?: React.ReactNode;
};

// const springTransition = {
// 	type: "spring",
// 	stiffness: 200,
// 	damping: 30,
// };

// const textVariants = {
// 	initial: {
// 		rotateX: 0,
// 		opacity: 1,
// 		height: "auto",
// 		y: "0",
// 		transition: { ...springTransition, delay: 0.2 },
// 	},
// 	hover: {
// 		rotateX: -90,
// 		opacity: 0,
// 		height: "0",
// 		y: "-100%",
// 		transition: springTransition,
// 	},
// };

// const hiddenTextVariants = {
// 	initial: {
// 		rotateX: 90,
// 		opacity: 0,
// 		height: "0",
// 		y: "100%",
// 		transition: springTransition,
// 	},
// 	hover: {
// 		rotateX: 0,
// 		opacity: 1,
// 		height: "auto",
// 		y: "0",
// 		transition: { ...springTransition, delay: 0.2 },
// 	},
// };

// const iconVariants = {
// 	initial: { scale: 1 },
// 	hover: { scale: 18 },
// };

function Button({ link, button, className = "", textClassName = "", children, ...other }: ButtonProps) {
	// const controls = useAnimationControls();

	const backgroundColor = button?.background_color || "orange";
	const buttonSize = button?.size || "default";
	const hasIcon = !!button?.icon;
	const hasCount = !!button?.count;

	const classes = clsx(
		"btn group relative flex items-center justify-center overflow-hidden transition-[background-color,box-shadow] duration-500 rounded-full py-1 md:py-1.5 ring-1 ring-inset",
		className,
		backgroundColor === "orange" && "bg-orange ring-orange text-white",
		backgroundColor === "white" && "bg-white ring-white text-black",
		backgroundColor === "black" && "bg-black ring-black text-white hover:bg-gray-10 hover:ring-gray-10",
		backgroundColor === "gray-10" && "bg-gray-10 ring-gray-10 text-white",
		buttonSize === "small" && "min-h-8 px-3.5 md:min-h-[2.1875rem] md:px-[1.1875rem]",
		buttonSize === "large" && "px-4 min-h-10 lg:min-h-12 md:px-[1.0625rem]",
		buttonSize === "default" && "px-4 min-h-10 md:px-[1.0625rem]",
		hasCount && "!pr-[0.4375rem]"
	);

	// const handleHoverStart = () => controls.start("hover");
	// const handleHoverEnd = () => controls.start("initial");

	// return (
	// 	<div className="btn">
	// 		<span>Book a demo</span>
	// 		<div className="wave" />
	// 	</div>
	// );

	return (
		<div className={classes} {...other}>
			<div className="relative z-10 flex items-center justify-center gap-x-2.5">
				{link?.title ? <div className={clsx("text-btn text-center", textClassName)} dangerouslySetInnerHTML={{ __html: link?.title }} /> : children}

				{hasIcon && (
					<div className="flex size-4 shrink-0 items-center justify-center rounded-full bg-white/20 text-white">
						<Icon name="arrowRight" className="w-2 -rotate-45 transition-transform duration-300 ease-[cubic-bezier(0.61,1,0.88,1)] group-hover:rotate-0" />
					</div>
				)}

				{hasCount && (
					<div className="flex size-7 items-center justify-center rounded-full bg-white/20 text-white">
						<div className="text-btn-count" dangerouslySetInnerHTML={{ __html: button?.count }} />
					</div>
				)}
			</div>

			<div className="wave absolute inset-x-0 top-1/2 aspect-[1/1] w-full -translate-y-[calc(50%-40px)] opacity-0 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.61,1,0.88,1)] group-hover:-translate-y-[calc(50%+8px)] group-hover:opacity-100 max-sm:hidden" />
		</div>
	);
}

export default Button;
