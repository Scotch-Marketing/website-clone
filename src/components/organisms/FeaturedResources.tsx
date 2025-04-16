/* eslint-disable jsx-a11y/anchor-is-valid */
import Link from "~/components/atoms/links/Link";
import useSwiper from "~/hooks/useSwiper";
import PreviewPostCard from "~/components/molecules/resources/PreviewPostCard";
import { Swiper, SwiperSlide } from "swiper/react";

function FeaturedResources({ heading, link, posts = [] }) {
	const { setSwiperInstance, handleSlide, onReachEnd } = useSwiper();

	return (
		<div className="flex w-full gap-y-8 max-md:flex-col md:justify-between md:gap-x-4 lg:gap-x-[61px]">
			<div className="w-full shrink-0 md:max-w-[35%] lg:max-w-[351px]">
				{heading && <h4 className="text-h4 mb-4 mdx:mb-9" dangerouslySetInnerHTML={{ __html: heading }} />}
				{link?.url && <Link link={link} type="text" />}
			</div>
			<div className="flex-1" style={{ clipPath: "inset(-100vw -100vw -100vw 0)" }}>
				<Swiper
					spaceBetween={20}
					slidesPerView="auto"
					loop={false}
					centeredSlides
					centeredSlidesBounds
					className="!overflow-visible"
					onSwiper={(s) => setSwiperInstance(s)}
					onSlideChange={(s) => handleSlide(s.activeIndex, s.isEnd)}
					onReachEnd={onReachEnd}
				>
					{posts.map((post, index) => (
						<SwiperSlide key={`resource-slide-${index}`} className="!max-w-[80%] md:!max-w-[494px]">
							<PreviewPostCard {...post} />
						</SwiperSlide>
					))}
				</Swiper>
			</div>
		</div>
	);
}

export default FeaturedResources;
