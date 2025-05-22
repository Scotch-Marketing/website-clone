import { WpLinkType } from "~/types/wp";
import { ImageProps } from "~/components/atoms/media/WpImage";
import { AssetProps } from "~/components/atoms/media/Asset";

export type IconGridItemProps = {
	icon?: ImageProps;
	subheading?: string;
	content?: string;
	inlineIcon?: boolean;
};

export type IconGridItemsProps = {
	items: IconGridItemProps[];
	inlineIcons?: boolean;
	className?: string;
	// isAutoWidth?: boolean;
};

export type IconGridProps = {
	options?: {
		layout?: "default" | "advanced" | "inlineContent" | "inlineHeading" | "stickyLabel";
		max_width?: number | null;
		heading_highlight_color?: "default" | "none";
		inline_icons?: boolean;
	};
	label?: {
		text?: string;
		icon?: ImageProps;
	};
	heading?: string;
	content?: string;
	link?: WpLinkType;
	asset?: AssetProps;
} & IconGridItemsProps;

export type IconGridLayoutProps = Omit<IconGridProps, "options"> & {
	options: Omit<IconGridProps["options"], "layout" | "max_width">;
	maxWidthStyle: any;
};
