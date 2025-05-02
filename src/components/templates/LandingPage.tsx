import Dynamic from "next/dynamic";

const Legal = Dynamic(() => import("~/components/templates/landing/Legal"));
const Blog = Dynamic(() => import("~/components/templates/landing/Blog"));

function LandingPage({ layout, legal, blog }) {
	if (layout === "legal") {
		return <Legal {...legal} />;
	}

	if (layout === "blog") {
		return <Blog {...blog} />;
	}

	return <div dangerouslySetInnerHTML={{ __html: "Landing Page does not exist" }} />;
}
export default LandingPage;
