import highlightTextContent from "~/utils/highlightTextContent";
import { getSectionColors, getSectionPaddingClasses } from "~/components/molecules/Section";
import DotLabel from "~/components/atoms/global/DotLabel";
import WpImage, { ImageProps } from "~/components/atoms/media/WpImage";
import Icon from "~/components/atoms/Icon";
import { domAnimation, LazyMotion, m, useInView } from "motion/react";
import clsx from "clsx";
import Link from "next/link";
import React, { useRef } from "react";

export type CareersProps = {
	introduction?: IntroductionProps;
	open_roles?: OpenRolesProps;
};

export default function Careers({ introduction, open_roles }: CareersProps) {
	return (
		// Todo - make this dynamic
		<section
			id="careers"
			className={clsx("-scroll-mt-28", getSectionColors("black"), getSectionPaddingClasses({ paddingTop: "extraLarge", paddingBottom: "extraLarge" }))}
		>
			<div className="container">
				<div className="mx-auto w-full max-w-[54.25rem] space-y-14 md:space-y-16 lg:space-y-24 xl:space-y-36">
					<Introduction {...introduction} />

					<OpenRoles {...open_roles} />
				</div>
			</div>
		</section>
	);
}

type IntroductionProps = {
	subheading?: string;
	subheading_icon?: ImageProps;
	heading?: string;
};

function Introduction({ subheading = "", subheading_icon, heading = "" }: IntroductionProps) {
	return (
		<div className="w-full max-w-[45rem] space-y-5 md:space-y-7">
			<div className="flex items-center gap-x-3">
				{subheading_icon?.url && <WpImage image={subheading_icon} className="w-5 shrink-0 md:w-6" />}

				{subheading && <div className="text-sub" dangerouslySetInnerHTML={{ __html: subheading }} />}
			</div>

			{heading && <h2 className="text-h5 text-gray-40 md:!leading-[1.45]" dangerouslySetInnerHTML={{ __html: highlightTextContent(heading, "text-white") }} />}
		</div>
	);
}

type OpenRolesProps = {
	label?: string;
	// job_listings?: any;
};

function OpenRoles({ label = "" }: OpenRolesProps) {
	return (
		<div className="space-y-5 sm:space-y-6 lg:space-y-10">
			<div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center sm:gap-12">
				{label && <DotLabel label={label} />}

				<div className="flex gap-x-2.5">
					<select className="sch-form-select select-box-dark max-sm:flex-1">
						<option value="">Departments</option>
					</select>

					<select className="sch-form-select select-box-dark max-sm:flex-1">
						<option value="">Location</option>
					</select>
				</div>
			</div>

			<JobListings />
		</div>
	);
}

function JobListings() {
	const ref = useRef<HTMLDivElement>(null);

	const isInView = useInView(ref, {
		once: true,
		amount: 0.5,
	});

	return (
		<div ref={ref}>
			<LazyMotion features={domAnimation}>
				{Array.from({ length: 4 }).map((_, index) => (
					<m.div
						key={`jobRole-${index}`}
						animate={{
							opacity: isInView ? 1 : 0,
							x: isInView ? 0 : -100,
							transition: {
								delay: 0.1 * index,
								type: "spring",
								stiffness: 100,
								damping: 30,
							},
						}}
					>
						<Link href="/#" className="group flex items-center gap-x-8 border-b border-gray-20 py-4 sm:py-6 lg:py-9">
							<div className="flex-1 space-y-1.5 sm:space-y-2">
								<div
									className="text-job-role transition-opacity duration-300 group-hover:opacity-75"
									dangerouslySetInnerHTML={{ __html: "Software Engineer" }}
								/>

								<div className="text-16 inline-flex items-center gap-x-3 text-gray-40 sm:gap-x-3.5">
									<div dangerouslySetInnerHTML={{ __html: "Engineering" }} />
									<div className="h-4 w-px bg-gray-40 md:h-5" />
									<div dangerouslySetInnerHTML={{ __html: "San Francisco, CA" }} />
								</div>
							</div>

							<div className="flex size-8 items-center justify-center rounded-full border border-gray-20 transition-colors duration-300 group-hover:border-orange group-hover:bg-orange lg:size-10">
								<div className="w-3.5 text-white lg:w-[1.125rem]">
									<Icon name="arrowExternal" />
								</div>
							</div>
						</Link>
					</m.div>
				))}
			</LazyMotion>
		</div>
	);
}
