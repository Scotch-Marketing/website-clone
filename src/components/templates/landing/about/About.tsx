import AboutMasthead, { AboutMastheadProps } from "~/components/templates/landing/about/AboutMasthead";
import OurStory, { OurStoryProps } from "~/components/templates/landing/about/OurStory";
import Partners, { PartnersProps } from "~/components/templates/landing/about/Partners";
import Employees, { EmployeesProps } from "~/components/templates/landing/about/Employees";
import Careers, { CareersProps } from "~/components/templates/landing/about/Careers";
import React from "react";

type AboutProps = {
	masthead: AboutMastheadProps;
	our_story: OurStoryProps;
	careers: CareersProps;
	employees: EmployeesProps;
	partners: PartnersProps;
};

export default function About({ masthead, our_story, partners, employees, careers }: AboutProps) {
	return (
		<>
			<AboutMasthead {...masthead} />
			<OurStory {...our_story} />
			<Partners {...partners} />
			<Employees {...employees} />
			<Careers {...careers} />
		</>
	);
}
