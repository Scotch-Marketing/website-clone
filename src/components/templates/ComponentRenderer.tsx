import Asset from "~/components/atoms/media/Asset";
import Faqs from "~/components/organisms/Faqs";
import FeaturedResources from "~/components/organisms/FeaturedResources";
import FeatureTabs from "~/components/organisms/FeatureTabs";
import FocusCardsAccordion from "~/components/organisms/FocusCardsAccordion";
import IconGrid from "~/components/organisms/iconGrid/IconGrid";
import List from "~/components/organisms/List";
import LogosAndText from "~/components/organisms/LogosAndText";
import LogoBanner from "~/components/organisms/LogoBanner";
import Masthead from "~/components/organisms/Masthead";
import Pos from "~/components/organisms/Pos";
import ShowcaseScrollerNav from "~/components/organisms/ShowcaseScrollerNav";
import Tabs from "~/components/organisms/Tabs";
import Testimonial from "~/components/organisms/Testimonial";
import TextCard from "~/components/molecules/TextCard";
import TextCardWithList from "~/components/organisms/TextCardWithList";
import TextLinkAssetSwitcher from "~/components/organisms/TextLinkAssetSwitcher";
import ThenAndNow from "~/components/organisms/ThenAndNow";
import TwoColumnTextAndAsset from "~/components/organisms/TwoColumnTextAndAsset";

const componentMap = {
	// Content
	asset: (props) => <Asset {...props} isCentered />,
	faqs: Faqs,
	feature_tabs: FeatureTabs,
	focus_cards_accordion: FocusCardsAccordion,
	icon_grid: IconGrid,
	list: List,
	logos_and_text: LogosAndText,
	logo_banner: LogoBanner,
	masthead: Masthead,
	pos: Pos,
	showcase_scroller_nav: ShowcaseScrollerNav,
	tabs: Tabs,
	testimonial: Testimonial,
	text_card: (props) => <TextCard {...props.text_card} />,
	text_card_with_list: TextCardWithList,
	text_link_asset_switcher: TextLinkAssetSwitcher,
	then_and_now: ThenAndNow,
	two_column_text_and_asset: TwoColumnTextAndAsset,

	// Sliders
	featured_resources: FeaturedResources,
};

function ComponentRenderer({ components = [], pageId = null }) {
	return components?.map((layout, i) => {
		const layoutName = layout.acf_fc_layout;
		const Component = componentMap[layoutName];

		if (!Component) {
			// eslint-disable-next-line no-console
			console.warn(`We don't have a component for: ${layoutName}, either add one or remove from the component map`);
			return null;
		}

		return <Component key={`${pageId}-${layoutName}-${i}`} {...layout} index={i} />;
	});
}

export default ComponentRenderer;
