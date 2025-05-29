import highlightTextContent from "~/utils/highlightTextContent";
import { getSectionColors, getSectionPaddingClasses } from "~/components/molecules/Section";
import DotLabel from "~/components/atoms/global/DotLabel";
import WpImage, { ImageProps } from "~/components/atoms/media/WpImage";
import Icon from "~/components/atoms/Icon";
import { domAnimation, LazyMotion, m, useInView } from "motion/react";
import clsx from "clsx";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";

export type CareersProps = {
	introduction?: IntroductionProps;
	open_roles?: OpenRolesProps;
};

export default function Careers({ introduction, open_roles }: CareersProps) {
	return (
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

			{heading && <h2 className="text-h5 text-gray-40" dangerouslySetInnerHTML={{ __html: highlightTextContent(heading, "text-white") }} />}
		</div>
	);
}

type Job = {
	id: string;
	title: string;
	absolute_url: string;
	departments: { name: string }[];
	location: { name: string };
};

type OpenRolesProps = {
	label?: string;
};

function OpenRoles({ label = "" }: OpenRolesProps) {
	const [jobs, setJobs] = useState<Job[]>([]);
	const [departmentFilter, setDepartmentFilter] = useState("");
	const [locationFilter, setLocationFilter] = useState("");

	useEffect(() => {
		fetch("https://boards-api.greenhouse.io/v1/boards/scotch/jobs?content=true")
			.then((res) => res.json())
			.then((data) => setJobs(data.jobs));
	}, []);

	// Get unique departments and locations
	const departments = Array.from(
		jobs.reduce((acc, job) => {
			job.departments?.forEach((dept) => acc.add(dept.name));
			return acc;
		}, new Set<string>())
	);

	const locations = Array.from(
		jobs.reduce((acc, job) => {
			if (job.location?.name) acc.add(job.location.name);
			return acc;
		}, new Set<string>())
	);

	// Filter jobs
	const filteredJobs = jobs.filter((job) => {
		const matchesDepartment = !departmentFilter || job.departments?.some((d) => d.name === departmentFilter);
		const matchesLocation = !locationFilter || job.location?.name === locationFilter;
		return matchesDepartment && matchesLocation;
	});

	return (
		<div className="space-y-5 sm:space-y-6 lg:space-y-10">
			<div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center sm:gap-12">
				{label && <DotLabel label={label} />}

				<div className="flex gap-x-2.5">
					<select className="sch-form-select select-box-dark max-sm:flex-1" value={departmentFilter} onChange={(e) => setDepartmentFilter(e.target.value)}>
						<option value="">All Departments</option>
						{departments.map((dept) => (
							<option key={dept} value={dept}>
								{dept}
							</option>
						))}
					</select>

					<select className="sch-form-select select-box-dark max-sm:flex-1" value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)}>
						<option value="">All Locations</option>
						{locations.map((location) => (
							<option key={location} value={location}>
								{location}
							</option>
						))}
					</select>
				</div>
			</div>

			<JobListings jobs={filteredJobs} />
		</div>
	);
}

type JobListingsProps = {
	jobs: Job[];
};

function JobListings({ jobs = [] }: JobListingsProps) {
	const ref = useRef<HTMLDivElement>(null);

	const isInView = useInView(ref, {
		once: true,
		amount: 0.5,
	});

	return (
		<div ref={ref}>
			{jobs.length === 0 ? (
				<p
					className="text-20 py-10 !leading-[1.45] text-white/60"
					dangerouslySetInnerHTML={{ __html: highlightTextContent("No job listings.", "text-white") }}
				/>
			) : (
				<LazyMotion features={domAnimation}>
					{jobs.map((job, index) => (
						<m.div
							key={job.id}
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
							<Link href={job.absolute_url} target="_blank" className="group flex items-center gap-x-8 border-b border-gray-20 py-4 sm:py-6 lg:py-9">
								<div className="flex-1 space-y-1.5 sm:space-y-2">
									<div className="text-job-role transition-opacity duration-300 group-hover:opacity-75" dangerouslySetInnerHTML={{ __html: job.title }} />

									<div className="text-16 inline-flex items-center gap-x-3 text-gray-40 sm:gap-x-3.5">
										<div dangerouslySetInnerHTML={{ __html: job.departments[0].name }} />
										<div className="h-4 w-px bg-gray-40 md:h-5" />
										<div dangerouslySetInnerHTML={{ __html: job.location.name }} />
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
			)}
		</div>
	);
}
