import { ImageProps } from "~/components/atoms/media/WpImage";
import { useInView, motion, AnimatePresence, LazyMotion, domAnimation } from "motion/react";
import clsx from "clsx";
import React, { useRef, useState, useEffect } from "react";

type VideoFileProps = {
	url?: string;
	title?: string;
};

export type VideoPlayerProps = {
	video?: {
		webm_file?: VideoFileProps;
		mp4_file?: VideoFileProps;
		fallback_image?: ImageProps;
		options?: {
			loop?: boolean;
			autoplay?: boolean;
		};
	};
	className?: string;
	isRounded?: boolean;
};

export default function VideoPlayer({ video = {}, className = "", isRounded = false }: VideoPlayerProps) {
	const { webm_file, mp4_file, fallback_image, options = {} } = video;
	const { loop = false, autoplay = false } = options;

	const inViewRef = useRef(null);
	const videoRef = useRef<HTMLVideoElement>(null);
	const [isPaused, setIsPaused] = useState<boolean>(!autoplay);
	const [hasInteracted, setHasInteracted] = useState<boolean>(autoplay);

	const isInView = useInView(inViewRef, {
		once: false,
		amount: 0.5,
	});

	const handlePlayPause = () => {
		const videoElement = videoRef.current;

		if (!videoElement) return;

		if (videoElement.paused) {
			videoElement.play();
			setIsPaused(false);
		} else {
			videoElement.pause();
			setIsPaused(true);
		}

		if (!autoplay && !hasInteracted) {
			setHasInteracted(true);
		}
	};

	const handleVideoEnd = () => {
		const videoElement = videoRef.current;

		if (!videoElement) return;

		setIsPaused(true);
	};

	useEffect(() => {
		if (isInView) {
			videoRef.current.play();
		} else {
			videoRef.current.pause();
		}
	}, [isInView]);

	return (
		<div ref={inViewRef} className={clsx("group relative overflow-hidden", className, isRounded && "rounded-md")}>
			<video
				ref={videoRef}
				className="h-full w-full object-cover"
				poster={fallback_image?.url}
				playsInline
				autoPlay={autoplay}
				loop={loop}
				muted
				preload={!autoplay && fallback_image?.url ? "none" : ""}
				onEnded={handleVideoEnd}
				aria-label="Video Player"
			>
				{webm_file && <source src={webm_file.url} type="video/webm" />}
				{mp4_file && <source src={mp4_file.url} type="video/mp4" />}
				<track kind="captions" src="captions.vtt" srcLang="en" label="English captions" />
				Your browser does not support the video tag.
			</video>

			<button
				type="button"
				aria-label="Play/Pause Video"
				className={clsx(
					"absolute bottom-6 left-6 flex size-8 items-center justify-center rounded-full bg-white/30 backdrop-blur-[5px] transition duration-300 sm:hover:bg-white/50",
					!hasInteracted ? "opacity-100" : "opacity-0 group-hover:opacity-100"
				)}
				onClick={handlePlayPause}
			>
				<VideoControlsIcon isPaused={isPaused} className="w-3" />
			</button>
		</div>
	);
}

function VideoControlsIcon({ isPaused, className = "" }) {
	const iconProps = {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: 0.15 },
	};

	return (
		<LazyMotion features={domAnimation}>
			<AnimatePresence mode="wait">
				{isPaused ? (
					<motion.svg
						key="play"
						xmlns="http://www.w3.org/2000/svg"
						width="100%"
						height="100%"
						viewBox="0 0 18 18"
						fill="none"
						className={className}
						{...iconProps}
					>
						<path
							d="M15.6941 8.48966L3.87575 2.07356C3.78509 2.02378 3.68275 1.99844 3.57902 2.00007C3.47529 2.00171 3.37383 2.03028 3.28483 2.0829C3.1975 2.1351 3.12536 2.20874 3.07544 2.29666C3.02552 2.38457 2.99954 2.48374 3.00001 2.58452V15.4167C3.00015 15.5181 3.02703 15.6176 3.07801 15.7056C3.12899 15.7935 3.20231 15.8669 3.29074 15.9183C3.38139 15.972 3.48519 16.0003 3.59092 16C3.69052 16 3.7885 15.9751 3.87575 15.9277L15.6941 9.51157C15.7867 9.46122 15.864 9.38725 15.9178 9.29737C15.9716 9.2075 16 9.10501 16 9.00062C16 8.89622 15.9716 8.79374 15.9178 8.70386C15.864 8.61399 15.7867 8.54001 15.6941 8.48966Z"
							fill="white"
						/>
					</motion.svg>
				) : (
					<motion.svg
						key="pause"
						xmlns="http://www.w3.org/2000/svg"
						width="100%"
						height="100%"
						viewBox="0 0 18 18"
						fill="none"
						className={className}
						{...iconProps}
					>
						<rect x="4.5" y="2" width="3" height="14" fill="white" />
						<rect x="10.5" y="2" width="3" height="14" fill="white" />
					</motion.svg>
				)}
			</AnimatePresence>
		</LazyMotion>
	);
}
