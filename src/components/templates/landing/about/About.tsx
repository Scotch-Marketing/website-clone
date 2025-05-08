import AboutMasthead, { AboutMastheadProps } from "~/components/templates/landing/about/AboutMasthead";
import OurStory, { OurStoryProps } from "~/components/templates/landing/about/OurStory";
import Careers, { CareersProps } from "~/components/templates/landing/about/Careers";
import React from "react";

type AboutProps = {
	masthead: AboutMastheadProps;
	our_story: OurStoryProps;
	careers: CareersProps;
};

export default function About({ masthead, our_story, careers }: AboutProps) {
	return (
		<>
			<AboutMasthead {...masthead} />
			<OurStory {...our_story} />
			<Careers {...careers} />
		</>
	);
}
