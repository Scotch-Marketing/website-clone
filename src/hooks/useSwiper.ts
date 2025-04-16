import { useState } from "react";
import SwiperCore from "swiper";
import "swiper/css";

function useSwiper() {
	const [activeSlide, setActiveSlide] = useState(0);
	const [swiperInstance, setSwiperInstance] = useState<SwiperCore | null>(null);
	const [isEnd, setIsEnd] = useState(false);

	const handleSlide = (index: number, atEnd: boolean) => {
		if (swiperInstance) {
			swiperInstance.slideTo(index);
			setActiveSlide(index);
			setIsEnd(atEnd);
		}
	};

	const onReachEnd = () => {
		setIsEnd(true);
	};

	const slidePrev = () => {
		swiperInstance?.slidePrev();
	};

	const slideNext = () => {
		swiperInstance?.slideNext();
	};

	return {
		activeSlide,
		isEnd,
		swiperInstance,
		setSwiperInstance,
		handleSlide,
		onReachEnd,
		slidePrev,
		slideNext,
	};
}

export default useSwiper;
