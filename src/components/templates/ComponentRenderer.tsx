import Asset from "~/components/atoms/media/Asset";
import TextCard from "~/components/molecules/TextCard";
import FeatureTabs from "~/components/organisms/FeatureTabs";
import LogosAndText from "~/components/organisms/LogosAndText";
import TextCardWithList from "~/components/organisms/TextCardWithList";
import Tabs from "~/components/organisms/Tabs";
import List from "~/components/organisms/List";
import ThenAndNow from "~/components/organisms/ThenAndNow";
import Pos from "~/components/organisms/Pos";
import Testimonial from "~/components/organisms/Testimonial";
import FeaturedResources from "~/components/organisms/FeaturedResources";
import Faqs from "~/components/organisms/Faqs";

const componentMap = {
	// content
	text_card: (props) => <TextCard {...props.text_card} />,
	asset: (props) => <Asset {...props} isCentered />,
	feature_tabs: FeatureTabs,
	logos_and_text: LogosAndText,
	text_card_with_list: TextCardWithList,
	tabs: Tabs,
	list: List,
	then_and_now: ThenAndNow,
	pos: Pos,
	testimonial: Testimonial,
	faqs: Faqs,
	// sliders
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
