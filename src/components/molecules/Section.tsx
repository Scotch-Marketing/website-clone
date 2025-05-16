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
		none: "pt-0",
		extraSmall: "pt-8 md:pt-10",
		small: "pt-10 md:pt-16 lg:pt-88",
		medium: "pt-12 md:pt-16 lg:pt-32",
		large: "pt-16 md:pt-20 lg:pt-36",
		extraLarge: "pt-16 md:pt-24 lg:pt-164",
	},
	bottom: {
		none: "pb-0",
		extraSmall: "pb-8 md:pb-10",
		small: "pb-10 md:pb-16 lg:pb-88",
		medium: "pb-12 md:pb-16 lg:pb-32",
		large: "pb-16 md:pb-20 lg:pb-36",
		extraLarge: "pb-16 md:pb-24 lg:pb-164",
	},
};

const getComponentSpacingClasses = (inner_spacing = "default") => {
	switch (inner_spacing) {
		case "small":
			return "space-y-10 md:space-y-14 lg:space-y-[3.25rem]";
		case "medium":
			return "space-y-12 md:space-y-14 lg:space-y-24";
		case "large":
			return "space-y-14 md:space-y-16 lg:space-y-32";
		case "extraLarge":
			return "space-y-14 md:space-y-24 lg:space-y-164";
		default:
			return "";
	}
};

export const getSectionColors = (background = "") => {
	switch (background) {
		case "black":
			return "bg-black text-white";
		case "white":
			return "bg-white text-black";
		default:
			return `bg-${background}`;
	}
};

export const getSectionPaddingClasses = ({ paddingTop, paddingBottom }) => {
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
		container_size = "default",
		overflow = false,
		background,
		padding_top = "medium",
		padding_bottom = "medium",
		has_border_bottom = false,
	} = props;

	const containerSizeMap = {
		default: "",
		large: "container-lg",
		small: "container-sm",
	};

	// Set section outer classes
	const outerClasses = clsx("relative isolate", classnames, [
		overflow ? "overflow-hidden" : "overflow-clip",
		getSectionColors(background?.background_color),
		getSectionPaddingClasses({ paddingTop: padding_top, paddingBottom: padding_bottom }),
	]);

	// Set section inner classes
	const innerClasses = clsx([has_container && clsx("container", containerSizeMap[container_size]), getComponentSpacingClasses(inner_spacing)]);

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
