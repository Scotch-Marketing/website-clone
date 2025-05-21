import useBreakpointCrossed from "~/hooks/useBreakpointCrossed";
import { WpLinkType } from "~/types/wp";
import { getSectionColors, getSectionPaddingClasses } from "~/components/molecules/Section";
import DotLabel from "~/components/atoms/global/DotLabel";
import Icon from "~/components/atoms/Icon";
import SearchResources from "~/components/molecules/resources/SearchResources";
// import CategoryList from "~/components/molecules/resources/CategoryList";
import ResourceList from "~/components/organisms/ResourceList";
import PaginationType from "~/components/molecules/resources/PaginationType";
import WpImage, { ImageProps } from "~/components/atoms/media/WpImage";
import Input from "~/components/atoms/forms/Input";
import Button from "~/components/atoms/links/Button";
import clsx from "clsx";
import Link from "next/link";
import { useRouter } from "next/router";
import React from "react";

type BlogProps = {
	masthead: MastheadProps;
	featured_post?: FeaturedPostProps;
	post_listings?: PostListingsProps;
	sidebar?: SidebarProps;
};

export default function Blog({ masthead, featured_post, post_listings, sidebar }: BlogProps) {
	const isMobile = useBreakpointCrossed(768);

	return (
		<>
			<Masthead {...masthead} />

			<FeaturedPost {...featured_post} />

			<section className={clsx(getSectionColors("white"), getSectionPaddingClasses({ paddingTop: "none", paddingBottom: "large" }))}>
				<div className="container">
					<div className="space-y-6 sm:space-y-8">
						{post_listings?.heading && isMobile && <h2 className="text-h4" dangerouslySetInnerHTML={{ __html: post_listings.heading }} />}

						<div className="flex flex-col items-start gap-9 sm:gap-10 md:flex-row lg:gap-[3.75rem]">
							<Sidebar {...sidebar} className="w-full md:sticky md:top-20 md:w-1/4 md:max-w-[15.625rem]" isMobile={isMobile} />

							<PostListings {...post_listings} className="flex-1" isMobile={isMobile} />
						</div>
					</div>
				</div>
			</section>
		</>
	);
}

type MastheadProps = {
	heading: string;
	content?: string;
};

function Masthead({ heading, content = "" }: MastheadProps) {
	return (
		<section className={clsx(getSectionColors("white"), getSectionPaddingClasses({ paddingTop: "small", paddingBottom: "medium" }))}>
			<div className="container">
				<div className="flex flex-col items-center space-y-6">
					<div className="space-y-2 text-center lg:space-y-5">
						<h1 className="text-h2" dangerouslySetInnerHTML={{ __html: heading }} />

						{content && <div className="text-18 text-gray-20" dangerouslySetInnerHTML={{ __html: content }} />}
					</div>

					<form className="flex w-full max-w-[29.875rem] items-center justify-between gap-x-8 border-b border-black/10 pb-[0.3125rem] lg:pt-2.5">
						<Input type="text" id="email" placeholder="Your email address" className="text-14 flex-1 py-2" required />

						<button type="submit" aria-label="Subscribe">
							<Button button={{ icon: "arrow" }} link={{ title: "Subscribe" }} />
						</button>
					</form>
				</div>
			</div>
		</section>
	);
}

type FeaturedPostProps = {
	label?: string;
	label_icon?: ImageProps;
	post?: any;
};

function FeaturedPost({ label = "", label_icon, post = {} }: FeaturedPostProps) {
	const { featured_image, post_title, permalink } = post;

	return (
		<section className={clsx(getSectionColors("white"), getSectionPaddingClasses({ paddingTop: "none", paddingBottom: "medium" }))}>
			<div className="container">
				<div className="space-y-5 md:space-y-6">
					<div className="flex items-center gap-x-2.5 md:gap-x-3">
						<WpImage className="w-6 shrink-0" image={label_icon} />

						<div className="text-15-med" dangerouslySetInnerHTML={{ __html: label }} />
					</div>

					<Link
						href={permalink}
						className="group flex flex-col justify-between gap-4 rounded-lg bg-gray-lightest p-3 transition-colors duration-300 hover:bg-gray-100 sm:gap-5 sm:p-4 md:flex-row md:gap-8 lg:rounded-[0.625rem] lg:p-6"
					>
						<div className="flex-1 md:max-w-[44.875rem]">
							<div className="relative aspect-[718/442] overflow-hidden rounded-lg bg-gray-20 lg:rounded-[0.625rem]">
								<WpImage image={featured_image} className="object-cover transition-opacity duration-300 group-hover:opacity-80" fill />
							</div>
						</div>

						<div className="flex w-full shrink-0 flex-col px-2.5 pb-2.5 sm:pb-3 md:w-[35%] md:max-w-[24.5rem] md:px-0 xl:pb-9">
							<div className="flex items-center justify-between gap-x-10">
								<DotLabel label="Blog" />

								<div className="flex size-7 items-center justify-center rounded-full bg-orange text-white transition-colors duration-300 group-hover:bg-black sm:size-8 lg:size-10">
									<div className="w-3.5 sm:w-4 lg:w-[1.125rem]">
										<Icon name="arrowExternal" />
									</div>
								</div>
							</div>

							<div className="mt-auto w-full space-y-2 pt-4 sm:pt-6 md:max-w-[22.25rem] md:pt-10 lg:space-y-3">
								<h2 className="text-h4 text-balance" dangerouslySetInnerHTML={{ __html: post_title }} />

								{/* Todo - Dynamic */}
								<p
									className="text-15 text-gray-40"
									dangerouslySetInnerHTML={{ __html: "Optional subtitle or description text for this blog that should be longer and take up two lines." }}
								/>
							</div>
						</div>
					</Link>
				</div>
			</div>
		</section>
	);
}

type SidebarProps = {
	nav?: {
		link?: WpLinkType;
	}[];
	className?: string;
	isMobile?: boolean;
};

function Sidebar({ nav = [], className = "", isMobile = false }: SidebarProps) {
	const router = useRouter();
	const hasNavItems = nav.length > 0 && nav.every(({ link }) => link?.url);

	const handlePageChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
		router.push(event.target.value);
	};

	return (
		<div className={clsx("flex flex-col-reverse justify-between gap-3.5 sm:flex-row sm:gap-10 md:flex-col md:justify-normal md:gap-8 lg:gap-9", className)}>
			<SearchResources className="w-full sm:max-w-52 md:max-w-none" />
			{/* <CategoryList /> */}

			{hasNavItems &&
				(isMobile ? (
					<select
						value={nav.find((navItem) => navItem.link?.url === router.asPath)?.link?.url || ""}
						onChange={handlePageChange}
						className="sch-form-select select-box sm:max-w-52"
					>
						{nav.map(({ link }, index) => (
							<option key={`sidebarMobileNavItem-${index}`} value={link.url}>
								{link?.title}
							</option>
						))}
					</select>
				) : (
					<ul className="space-y-2.5 lg:space-y-3">
						{nav.map(({ link }, index) => {
							const isActive = router.asPath === link?.url;

							return (
								<li key={`sidebarNavItem-${index}`} className="text-16 text-gray-light">
									<Link
										href={link?.url}
										target={link?.target}
										className={clsx("relative block transition-colors duration-300 hover:text-black", isActive && "translate-x-[1.1875rem] text-black")}
									>
										<div
											className={clsx(
												"absolute -left-[1.1875rem] top-1/2 aspect-[1/1] w-[0.5625rem] -translate-y-1/2 rounded-full bg-orange transition-opacity duration-300",
												isActive ? "opacity-100" : "opacity-0"
											)}
										/>

										<div>{link?.title}</div>
									</Link>
								</li>
							);
						})}
					</ul>
				))}
		</div>
	);
}

type PostListingsProps = {
	heading?: string;
	className?: string;
	isMobile?: boolean;
};

function PostListings({ heading = "", className = "", isMobile = false }: PostListingsProps) {
	return (
		<div className={clsx("w-full space-y-8 md:space-y-12", className)}>
			{heading && !isMobile && <h2 className="text-h4" dangerouslySetInnerHTML={{ __html: heading }} />}

			<div className="space-y-12 md:space-y-14 lg:space-y-24">
				<ResourceList />
				<PaginationType />
			</div>
		</div>
	);
}
