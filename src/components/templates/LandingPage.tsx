import Dynamic from "next/dynamic";

const About = Dynamic(() => import("~/components/templates/landing/about/About"));
const Blog = Dynamic(() => import("~/components/templates/landing/Blog"));
const Demo = Dynamic(() => import("~/components/templates/landing/Demo"));
const Legal = Dynamic(() => import("~/components/templates/landing/Legal"));
const FourOhFour = Dynamic(() => import("~/components/templates/FourOhFour"));

function LandingPage({ layout, about, blog, demo, legal, four_oh_four }) {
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

	if (layout === "fourOhFour") {
		return <FourOhFour {...four_oh_four} />;
	}

	return <div dangerouslySetInnerHTML={{ __html: "Landing Page does not exist" }} />;
}
export default LandingPage;
