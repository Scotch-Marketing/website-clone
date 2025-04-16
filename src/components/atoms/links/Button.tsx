import { WpLinkType } from "~/types/wp";
import clsx from "clsx";
import React from "react";
import { motion, useAnimationControls } from "motion/react";

type ButtonProps = {
	link?: WpLinkType;
	button?: {
		background_color: "orange" | "white" | "black";
		size: "small" | "default";
		icon?: "arrow";
	};
	className?: string;
	children?: React.ReactNode;
};

const springTransition = {
	type: "spring",
	stiffness: 200,
	damping: 30,
};

const textVariants = {
	initial: {
		rotateX: 0,
		opacity: 1,
		height: "auto",
		y: "0",
		transition: { ...springTransition, delay: 0.2 },
	},
	hover: {
		rotateX: -90,
		opacity: 0,
		height: "0",
		y: "-100%",
		transition: springTransition,
	},
};

const hiddenTextVariants = {
	initial: {
		rotateX: 90,
		opacity: 0,
		height: "0",
		y: "100%",
		transition: springTransition,
	},
	hover: {
		rotateX: 0,
		opacity: 1,
		height: "auto",
		y: "0",
		transition: { ...springTransition, delay: 0.2 },
	},
};

const iconVariants = {
	initial: { scale: 1 },
	hover: { scale: 18 },
};

function Button({ link, button, className = "", children, ...other }: ButtonProps) {
	const controls = useAnimationControls();

	const backgroundColor = button?.background_color || "orange";
	const buttonSize = button?.size || "default";
	const hasIcon = !!button?.icon;

	const classes = clsx(
		"ring-1 ring-inset transition-colors duration-300 text-btn flex items-center justify-center rounded-full group overflow-hidden",
		className,
		backgroundColor === "orange" && "bg-orange ring-orange text-white",
		backgroundColor === "white" && "bg-white ring-white text-black",
		backgroundColor === "black" && "bg-black ring-black text-white",
		buttonSize === "small" && "h-[35px] px-[19px]",
		buttonSize === "default" && "h-[40px] px-[17px]",
		hasIcon && "gap-x-2.5"
	);

	const handleHoverStart = () => controls.start("hover");
	const handleHoverEnd = () => controls.start("initial");

	return link?.title ? (
		<motion.div
			className={classes}
			{...other}
			onHoverStart={handleHoverStart}
			onHoverEnd={handleHoverEnd}
			whileHover={{ scale: 1.02 }}
			whileTap={{ scale: 0.98 }}
		>
			<div className="grid grid-cols-1 grid-rows-1 overflow-hidden" style={{ perspective: "200px" }}>
				<motion.span
					className="backface-hidden col-start-1 row-start-1 origin-top"
					variants={textVariants}
					initial="initial"
					animate={controls}
					dangerouslySetInnerHTML={{ __html: link?.title }}
				/>
				<motion.span
					className="backface-hidden col-start-1 row-start-1 origin-bottom"
					variants={hiddenTextVariants}
					initial="initial"
					animate={controls}
					dangerouslySetInnerHTML={{ __html: link?.title }}
				/>
			</div>
			{hasIcon && (
				<div className="relative flex size-[0.9775625rem] items-center justify-center">
					<motion.div
						className="absolute inset-0 rounded-full bg-white/20"
						variants={iconVariants}
						initial="initial"
						animate={controls}
						transition={springTransition}
					/>
					<svg className="relative z-10 w-[11px]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 11 11">
						<path
							className="ease-[cubic-bezier(0.4, 0, 0.2, 1)] origin-center transition-transform duration-300 group-hover:rotate-45"
							stroke="#fff"
							strokeWidth=".782"
							d="M3.473 3.213h4.645v4.645M8.156 3.178 2.84 8.495"
						/>
					</svg>
				</div>
			)}
		</motion.div>
	) : (
		<motion.div className={classes} {...other}>
			{children}
		</motion.div>
	);
}

export default Button;
