/* eslint-disable consistent-return */
import { useInView } from "motion/react";
import { RefObject, useEffect, useRef, useState } from "react";

type UseAutoSliderOptions = {
	intervalDuration?: number;
	startDelay?: number;
	overrideActiveSlide?: number | null;
	startTrigger?: boolean;
};

const useAutoSlider = (ref: RefObject<HTMLElement>, itemCount: number, options?: UseAutoSliderOptions) => {
	const { intervalDuration = 3000, startDelay = 0, overrideActiveSlide = null, startTrigger = true }: UseAutoSliderOptions = options || {};
	const [activeSlide, setActiveSlide] = useState(0);
	const isInView = useInView(ref, { once: false });
	const intervalRef = useRef<number | null>(null);
	const timeoutRef = useRef<number | null>(null);

	const updateSlide = () => {
		setActiveSlide((prevSlide) => (prevSlide + 1) % itemCount);
	};

	const startInterval = () => {
		if (intervalRef.current) clearInterval(intervalRef.current);
		intervalRef.current = window.setInterval(updateSlide, intervalDuration);
	};

	const resetTimeout = () => {
		if (timeoutRef.current) clearTimeout(timeoutRef.current);
		timeoutRef.current = window.setTimeout(startInterval, startDelay);
	};

	useEffect(() => {
		if (isInView && startTrigger && itemCount > 1) {
			resetTimeout();

			return () => {
				if (timeoutRef.current) clearTimeout(timeoutRef.current);
				if (intervalRef.current) clearInterval(intervalRef.current);
			};
		}
		if (intervalRef.current) clearInterval(intervalRef.current);
		if (timeoutRef.current) clearTimeout(timeoutRef.current);
	}, [isInView, startTrigger, itemCount]);

	useEffect(() => {
		if (overrideActiveSlide !== null && overrideActiveSlide !== activeSlide) {
			setActiveSlide(overrideActiveSlide);
			resetTimeout();
		}
	}, [overrideActiveSlide]);

	return activeSlide;
};

export default useAutoSlider;
