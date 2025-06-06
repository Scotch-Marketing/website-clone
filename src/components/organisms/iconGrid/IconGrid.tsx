import maxWidthProps from "~/hooks/maxWidthProps";
import { IconGridProps } from "~/components/organisms/iconGrid/types";
import { IconGridProvider } from "~/components/organisms/iconGrid/IconGridContext";
import Dynamic from "next/dynamic";
import React from "react";

import "swiper/css";

const IconGridDefault = Dynamic(() => import("~/components/organisms/iconGrid/IconGridDefault"));
const IconGridInlineContent = Dynamic(() => import("~/components/organisms/iconGrid/IconGridInlineContent"));
const IconGridInlineHeading = Dynamic(() => import("~/components/organisms/iconGrid/IconGridInlineHeading"));
const IconGridAdvanced = Dynamic(() => import("~/components/organisms/iconGrid/IconGridAdvanced"));
const IconGridStickyLabel = Dynamic(() => import("~/components/organisms/iconGrid/IconGridStickyLabel"));

export default function IconGrid(props: IconGridProps) {
	const {
		options: { layout = "default", max_width = null, ...restOptions },
		...restProps
	} = props;

	const maxWidthStyle = max_width ? maxWidthProps(max_width, true) : null;

	const componentMap = {
		default: IconGridDefault,
		advanced: IconGridAdvanced,
		inlineContent: IconGridInlineContent,
		inlineHeading: IconGridInlineHeading,
		stickyLabel: IconGridStickyLabel,
	};

	const Component = componentMap[layout];

	return (
		<IconGridProvider layout={layout}>
			<Component {...restProps} options={{ ...restOptions }} maxWidthStyle={maxWidthStyle} />
		</IconGridProvider>
	);
}
