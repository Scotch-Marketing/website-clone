import TextCard from "~/components/molecules/TextCard";
import FeatureTabs from "~/components/organisms/FeatureTabs";

const componentMap = {
	// content
	text_card: (props) => <TextCard {...props.text_card} />,
	feature_tabs: FeatureTabs,

	// sliders
};

function ComponentRenderer({ components = [], pageId = null, sectionColour }) {
	return components.map((layout, i) => {
		const layoutName = layout.acf_fc_layout;
		const Component = componentMap[layoutName];

		if (!Component) {
			// eslint-disable-next-line no-console
			console.warn(`We don't have a component for: ${layoutName}, either add one or remove from the component map`);
			return null;
		}

		return <Component key={`${pageId}-${layoutName}-${i}`} {...layout} index={i} sectionColour={sectionColour} />;
	});
}

export default ComponentRenderer;
