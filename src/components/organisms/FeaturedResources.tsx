/* eslint-disable jsx-a11y/anchor-is-valid */
import useBreakpointCrossed from "~/hooks/useBreakpointCrossed";
import useSwiper from "~/hooks/useSwiper";
import Link from "~/components/atoms/links/Link";
import { PreviewPostCardAlt } from "~/components/molecules/resources/PreviewPostCard";
import { Swiper, SwiperSlide } from "swiper/react";

function FeaturedResources({ heading, link, posts = [] }) {
	const { setSwiperInstance, handleSlide, onReachEnd } = useSwiper();
	const isBreakpointCrossed = useBreakpointCrossed(1024);

	return (
		<div className="flex w-full flex-col gap-8 lg:flex-row lg:justify-between lg:gap-[61px]">
			<div className="w-full shrink-0 lg:max-w-[351px]">
				{heading && <h4 className="text-h5 mb-2.5 sm:mb-4 lg:mb-9" dangerouslySetInnerHTML={{ __html: heading }} />}
				{link?.url && <Link link={link} type="text" />}
			</div>

			<div className="flex-1" style={{ clipPath: "inset(-100vw -100vw -100vw 0)" }}>
				<Swiper
					slidesPerView={1.2}
					spaceBetween={20}
					speed={600}
					loop={false}
					centeredSlides={!isBreakpointCrossed}
					centeredSlidesBounds
					grabCursor
					breakpoints={{
						640: {
							slidesPerView: 2.2,
						},
						1024: {
							slidesPerView: "auto",
						},
					}}
					className="!overflow-visible"
					onSwiper={(s) => setSwiperInstance(s)}
					onSlideChange={(s) => handleSlide(s.activeIndex, s.isEnd)}
					onReachEnd={onReachEnd}
				>
					{posts.map((post, index) => (
						<SwiperSlide key={`resource-slide-${index}`} className="!max-w-[80%] md:!max-w-[494px]">
							<PreviewPostCardAlt {...post} isFeatured />
						</SwiperSlide>
					))}
				</Swiper>
			</div>
		</div>
	);
}

export default FeaturedResources;
