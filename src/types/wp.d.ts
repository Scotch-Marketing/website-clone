// Todo - Move this to current file and update import paths elsewhere
import { HeaderSubmenuItemProps } from "~/components/organisms/global/header/HeaderSubmenu";
import type { ImageProps } from "~/components/atoms/media/WpImage";
import type { LinkGroupProps } from "~/components/molecules/LinkGroup";

export type SectionProps = {
	components?: any[];
	id?: string;
	index?: number;
	classnames?: string;
	inner_spacing?: string;
	has_container?: boolean;
	container_size?: "default" | "large";
	overflow?: boolean;
	background?: {
		background_color?: string;
		decorations?: "home";
	};
	padding_top?: string;
	padding_bottom?: string;
	has_border_bottom?: boolean;
};

export type WpLinkType = {
	title?: string;
	url?: string;
	target?: string;
};

export type WpPostTypes = "page" | "post";

export type WpPage = {
	ID: number;
	post_author: string | number;
	post_date: string;
	post_date_gmt: string;
	post_modified: string;
	post_modified_gmt: string;
	post_content: string;
	post_title: string;
	post_excerpt: string;
	post_status: "draft" | "publish";
	post_password?: string;
	post_name: string;
	post_parent: string;
	guid: string;
	menu_order: number;
	post_type: WpPostTypes;
	url: string;
	flexible_content: FlexibleContent[];
	sections: FlexibleContent[];
	seo: WpSeo;
	page_options?: {
		header_background_color?: "white" | "black";
		footer_background_color?: "white" | "black";
		exclude_header?: boolean;
		exclude_footer?: boolean;
		body_background_color?: "white" | "black";
	};
	categories?: {
		name?: string;
		slug?: string;
	}[];
	teaser?: string;
	author?: {
		name?: string;
		acf?: {
			avatar?: ImageProps;
		};
	};
	article_renderer?: any;
};

export type WpSeo = {
	title?: string;
	description?: string;
	indexable?: string;
	image: any;
};

export type WpHeaderNav = {
	items: {
		link: WpLinkType;
		has_submenu?: boolean;
		sub_menu?: HeaderSubmenuItemProps[];
	}[];
};

export type WpFooterNav = {
	items: {
		heading: string;
		links: {
			link: WpLinkType;
		}[];
	}[];
};

export type WpCallToAction = {
	heading?: string;
	links?: LinkGroupProps["links"];
	foot_note?: string;
	image?: ImageProps;
};

export type WpOptions = {
	header_nav?: WpHeaderNav;
	footer_nav?: WpFooterNav;
	call_to_action?: WpCallToAction;
	legal?: {
		content: string;
		links: {
			link: WpLinkType;
		}[];
	};
	social_links?: {
		icon: ImageProps;
		title: string;
		url: string;
	}[];
};

export type FlexibleContent = {
	acf_fc_layout: "section" | "landing_page";
	landing_page: any;
	section: SectionProps;
};

export type WpRedirect = {
	source: string;
	destination: string;
	type: string;
};

export type WpSearchRequest = {
	query: string;
	postType?: string;
	perPage?: number;
};
