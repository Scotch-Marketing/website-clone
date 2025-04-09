"use client";

import { useScroll, useMotionValueEvent } from "motion/react";
import React, { useState } from "react";
import { clsx } from "clsx";

interface ScrollHeaderProps {
	children: React.ReactNode;
	className?: string;
	scrolledClass?: string;
	hasScrolled: boolean;
	setHasScrolled: (hasScrolled: boolean) => void;
}

function ScrollHeader({ children, className, setHasScrolled, hasScrolled, scrolledClass = "bg-black text-white" }: ScrollHeaderProps) {
	const [isVisible, setIsVisible] = useState(true);
	const { scrollY } = useScroll();

	useMotionValueEvent(scrollY, "change", (latest) => {
		const previous = scrollY.getPrevious();
		if (latest < previous || latest < 70) {
			setIsVisible(true);
		} else if (latest > previous && latest > 70) {
			setIsVisible(false);
		}

		setHasScrolled(latest > 100);
	});

	return (
		<header
			className={clsx(
				"fixed left-0 right-0 top-0 z-50 transition-all duration-300",
				!isVisible && "-translate-y-full",
				hasScrolled && scrolledClass,
				className
			)}
		>
			{children}
		</header>
	);
}

export default ScrollHeader;
