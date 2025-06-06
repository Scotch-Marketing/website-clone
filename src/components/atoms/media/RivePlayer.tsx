import { useInView } from "motion/react";
import { Fit, Layout, useRive } from "@rive-app/react-canvas";
import clsx from "clsx";
import React, { useEffect, useRef } from "react";

type RiveFileProps = {
	url?: string;
	title?: string;
};

export type RivePlayerProps = {
	rive?: {
		file?: RiveFileProps;
		aspect_ratio?: string;
	};
	className?: string;
};

export default function RivePlayer({ rive = {}, className = "" }: RivePlayerProps) {
	const { file, aspect_ratio = "1/1" } = rive;

	const ref = useRef(null);
	const isInView = useInView(ref, { once: true });

	if (!file) return null;

	return (
		<div ref={ref} className={clsx("h-full w-full max-sm:pointer-events-none", className)} style={{ aspectRatio: aspect_ratio }}>
			{isInView && <RiveWrapper riveFile={file} isInView={isInView} className="canvas h-full w-full" />}
		</div>
	);
}

type RiveWrapperProps = {
	riveFile: any;
	isInView: boolean;
	className?: string;
};

function RiveWrapper({ riveFile, isInView, className = "" }: RiveWrapperProps) {
	const riveConfig = {
		src: riveFile?.url,
		autoplay: true,
		artBoard: "New Artboard",
		stateMachines: "State Machine 1",
		layout: new Layout({ fit: Fit.Cover }),
	};

	const { rive, RiveComponent } = useRive(riveConfig);

	useEffect(() => {
		if (rive) {
			if (isInView) {
				rive.play();
			} else {
				rive.pause();
			}
		}
	}, [rive, isInView]);

	return <RiveComponent className={className} />;
}
