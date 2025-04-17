import Dynamic from "next/dynamic";

const Legal = Dynamic(() => import("~/components/templates/Legal"));
const ResourcesIndex = Dynamic(() => import("~/components/templates/ResourcesIndex"));

function LandingPage(props) {
	const { layout, ...rest } = props;

	if (layout === "legal") {
		return <Legal legal={props?.legal} />;
	}
	if (layout === "resources") {
		return <ResourcesIndex resources={props?.resources} />;
	}

	return <div dangerouslySetInnerHTML={{ __html: "Landing Page does not exist" }} />;
}
export default LandingPage;
