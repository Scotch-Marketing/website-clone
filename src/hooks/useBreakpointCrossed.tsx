"use client";

import { useEffect, useState } from "react";

const useBreakpointCrossed = (breakpoint: number = 768) => {
	const [crossed, setCrossed] = useState(false);

	useEffect(() => {
		if (typeof window === "undefined") return;

		const mediaQuery = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);

		setCrossed(mediaQuery.matches);

		const handleChange = (e: MediaQueryListEvent) => {
			setCrossed(e.matches);
		};

		mediaQuery.addEventListener("change", handleChange);

		return () => mediaQuery.removeEventListener("change", handleChange);
	}, [breakpoint]);

	return crossed;
};

export default useBreakpointCrossed;
