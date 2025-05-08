import Dynamic from "next/dynamic";

const About = Dynamic(() => import("~/components/templates/landing/about/About"));
const Blog = Dynamic(() => import("~/components/templates/landing/Blog"));
const Legal = Dynamic(() => import("~/components/templates/landing/Legal"));

function LandingPage({ layout, about, blog, legal }) {
	if (layout === "about") {
		return <About {...about} />;
	}

	if (layout === "blog") {
		return <Blog {...blog} />;
	}

	if (layout === "legal") {
		return <Legal {...legal} />;
	}

	return <div dangerouslySetInnerHTML={{ __html: "Landing Page does not exist" }} />;
}
export default LandingPage;
