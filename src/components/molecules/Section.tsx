import { SectionProps } from "~/types/wp";
import ComponentRenderer from "~/components/templates/ComponentRenderer";
import React, { createContext, useContext } from "react";
import clsx from "clsx";

import Dynamic from "next/dynamic";

const HomeMastheadDecorations = Dynamic(() => import("~/components/atoms/decorations/HomeMastheadDecorations"), {
	ssr: false,
});

const paddingSizes = {
	top: {
		0: "",
		12: "pt-3",
		16: "md:pt-4",
		64: "pt-12 md:pt-16",
		72: "pt-12 md:pt-[72px]",
		80: "pt-12 md:pt-20",
		134: "pt-12 md:pt-[134px]",
		144: "pt-16 md:pt-36",
		164: "pt-20 md:pt-36 lg:pt-[164px]",
	},
	bottom: {
		0: "",
		12: "pb-3",
		64: "pb-12 md:pb-16",
		72: "pb-12 md:pb-[72px]",
		80: "pb-12 md:pb-20",
		134: "pb-12 md:pb-[134px]",
		144: "pb-16 md:pb-36",
		164: "pb-20 md:pb-36 lg:pb-[164px]",
	},
};

const getComponentSpacingClasses = (inner_spacing = "default") => {
	switch (inner_spacing) {
		case "32":
			return "space-y-8";
		case "46":
			return "space-y-10 md:space-y-[46px]";
		case "58":
			return "space-y-10 md:space-y-[58px]";
		case "75":
			return "space-y-12 md:space-y-[75px]";
		case "101":
			return "space-y-12 md:space-y-[84px]";
		default:
			return "";
	}
};

const getSectionColors = (background = "") => {
	switch (background) {
		case "black":
			return "bg-black text-white";
		case "white":
			return "bg-white text-black";
		default:
			return `bg-${background}`;
	}
};

const getSectionPaddingClasses = ({ paddingTop, paddingBottom }) => {
	const top = paddingSizes.top[paddingTop];
	const bottom = paddingSizes.bottom[paddingBottom];
	return `${top} ${bottom}`;
};

const SectionContext = createContext<{ backgroundColor: string } | null>(null);

export function useSectionContext() {
	const context = useContext(SectionContext);
	if (context === undefined || context === null) {
		return { backgroundColor: "black" };
	}
	return context;
}

function Section(props: SectionProps) {
	const {
		components = [],
		id = "",
		classnames = "",
		inner_spacing = "",
		has_container = false,
		overflow = false,
		background,
		padding_top = "medium",
		padding_bottom = "medium",
		has_border_bottom = false,
	} = props;

	// Set section outer classes
	const outerClasses = clsx("relative isolate", classnames, [
		overflow ? "overflow-hidden" : "overflow-clip",
		getSectionColors(background?.background_color),
		getSectionPaddingClasses({ paddingTop: padding_top, paddingBottom: padding_bottom }),
	]);

	// Set section inner classes
	const innerClasses = clsx([has_container && "container", getComponentSpacingClasses(inner_spacing)]);

	return (
		<SectionContext.Provider value={{ backgroundColor: background?.background_color }}>
			<section id={id} className={outerClasses}>
				{background?.decorations === "home" && <HomeMastheadDecorations />}
				<div className={innerClasses}>
					<ComponentRenderer components={components} />
				</div>
				{has_border_bottom && <div className="absolute inset-x-0 bottom-0 mx-5 h-px max-w-[1210px] bg-gray-outline xl:mx-auto" />}
			</section>
		</SectionContext.Provider>
	);
}

export default Section;
