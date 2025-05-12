import Dynamic from "next/dynamic";

const About = Dynamic(() => import("~/components/templates/landing/about/About"));
const Blog = Dynamic(() => import("~/components/templates/landing/Blog"));
const Demo = Dynamic(() => import("~/components/templates/landing/Demo"));
const Legal = Dynamic(() => import("~/components/templates/landing/Legal"));

function LandingPage({ layout, about, blog, demo, legal }) {
	if (layout === "about") {
		return <About {...about} />;
	}

	if (layout === "blog") {
		return <Blog {...blog} />;
	}

	if (layout === "demo") {
		return <Demo {...demo} />;
	}

	if (layout === "legal") {
		return <Legal {...legal} />;
	}

	return <div dangerouslySetInnerHTML={{ __html: "Landing Page does not exist" }} />;
}
export default LandingPage;
