import useBasePath from "~/hooks/useBasePath";
import { GlobalContext } from "~/utils/context";
import { getFirstCategory, getFormattedDate } from "~/utils/resources";
import slugify from "~/utils/slugify";
import { getSectionColors } from "~/components/molecules/Section";
import ArticleRenderer from "~/components/molecules/resources/ArticleRenderer";
import { BackLink } from "~/components/atoms/links/TextLink";
import DotLabel from "~/components/atoms/global/DotLabel";
import WpImage from "~/components/atoms/media/WpImage";
import Icon from "~/components/atoms/Icon";
import { useInView } from "motion/react";
import { FacebookShareButton, LinkedinShareButton, TwitterShareButton } from "react-share";
import clsx from "clsx";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useContext, useEffect, useRef, useState } from "react";
import type { WpPage } from "~/types/wp";

type PostProps = {
	page: WpPage & {
		article_content: {
			label?: string;
			section_content?: {
				article_renderer?: any;
			};
		}[];
	};
};

export default function Post({ page }: PostProps) {
	const [context] = useContext(GlobalContext);
	const { post_title, article_content = [], post_date, categories = [], teaser = "", author } = page;

	const [activeSection, setActiveSection] = useState(0);

	// console.log(page);

	const basePath = useBasePath("blog");
	const firstCategory = getFirstCategory(categories)?.name || "Blog";
	const formattedPostDate = post_date ? getFormattedDate(post_date) : null;
	const resourceContentDefaults = context?.options?.site_presets?.content_defaults?.resources;

	return (
		<section className={clsx("pb-16 pt-10 md:pb-24 md:pt-16 lg:pb-164 lg:pt-24", getSectionColors("white"))}>
			<div className="container">
				<div className="flex flex-col items-start justify-between gap-12 md:flex-row lg:gap-x-[4.5rem]">
					{/* Back Link */}
					<div className="sticky top-20 shrink-0 max-lg:hidden">
						<Link href={`/${basePath}`} className="inline-block">
							<BackLink link={{ title: resourceContentDefaults?.back_link_text || "Back" }} />
						</Link>
					</div>

					{/* Article */}
					<div className="ml-auto flex-1 space-y-12 md:max-w-[43.75rem] md:space-y-[3.75rem]">
						<div className="w-full max-w-[35.25rem]">
							{firstCategory && <DotLabel label={firstCategory} className="mb-4" />}

							<h1 className="text-h3" dangerouslySetInnerHTML={{ __html: post_title }} />

							{teaser && <div className="text-20 mt-2.5 text-gray-40 lg:mt-5" dangerouslySetInnerHTML={{ __html: teaser }} />}

							<div className="mt-5 flex items-center gap-x-3 md:gap-x-4 lg:mt-[2.125rem]">
								{author?.acf?.avatar?.url && <WpImage image={author?.acf?.avatar} className="w-10 shrink-0 md:w-14" />}

								<div>
									{author?.name && <div className="text-18-med">{author.name}</div>}
									{formattedPostDate && <div className="text-16">{formattedPostDate}</div>}
								</div>
							</div>
						</div>

						{article_content.length > 0 && (
							<div className="space-y-10 md:space-y-12">
								{article_content.map((articleSection, index) => (
									<ArticleSection key={`articleSection-${index}`} {...articleSection} index={index} setActiveSection={setActiveSection} />
								))}
							</div>
						)}
					</div>

					{/* Sidebar */}
					<Sidebar
						article_content={article_content}
						resourceContentDefaults={resourceContentDefaults}
						activeSection={activeSection}
						className="sticky top-20 w-full shrink-0 md:w-1/5 md:max-w-[14.75rem]"
					/>
				</div>
			</div>
		</section>
	);
}

type ArticleSectionProps = {
	label?: string;
	section_content?: {
		article_renderer?: any;
	};
	index: number;
	setActiveSection: (index: number) => void;
};

function ArticleSection({ label = "", section_content = {}, index, setActiveSection }: ArticleSectionProps) {
	const article_renderer = section_content?.article_renderer || [];

	const ref = useRef<HTMLDivElement | null>(null);

	const isInView = useInView(ref, {
		amount: 0.5,
		once: false,
	});

	useEffect(() => {
		if (isInView) {
			setActiveSection(index);
		}
	}, [isInView]);

	return (
		<div ref={ref} id={slugify(label)}>
			<ArticleRenderer post_content={article_renderer} />
		</div>
	);
}

type SidebarProps = {
	article_content: PostProps["page"]["article_content"];
	resourceContentDefaults: any;
	activeSection: number;
	className?: string;
};

function Sidebar({ article_content = [], resourceContentDefaults, activeSection, className = "" }: SidebarProps) {
	const router = useRouter();

	if (article_content.length === 0) return null;

	const navLinks = article_content.filter((content) => content.label).map(({ label }) => label) || [];
	const shareUrl = `${process.env.NEXT_PUBLIC_SITE_URL}${router.asPath}`;

	return (
		<div className={className}>
			<div className="mb-12 border-t border-black/10 pt-5 max-md:hidden lg:mb-[5.75rem]">
				<div className="text-16-med mb-5" dangerouslySetInnerHTML={{ __html: resourceContentDefaults?.sidebar_nav_subheading || "In this blog" }} />

				{navLinks.length > 0 && (
					<ul className="space-y-3">
						{navLinks.map((link, index) => (
							<li key={`sidebarNavItem-${index}`} className="text-14 tracking-[-0.14px]] !leading-[1.45]">
								<a
									href={`#${slugify(link)}`}
									className={clsx(
										"inline-block transition-colors duration-300 hover:text-black",
										activeSection === index ? "font-medium text-black" : "text-gray-light"
									)}
								>
									{link}
								</a>
							</li>
						))}
					</ul>
				)}
			</div>

			<div className="space-y-3">
				<div
					className="text-13-med !leading-none text-gray-5/70"
					dangerouslySetInnerHTML={{ __html: resourceContentDefaults?.social_share_subheading || "Share this post" }}
				/>

				<div className="flex gap-x-2">
					<LinkedinShareButton url={shareUrl}>
						<div className="flex aspect-[1/1] w-[2.125rem] items-center justify-center rounded-md bg-gray-lightest transition-colors duration-300 hover:bg-gray-80">
							<Icon name="linkedin" />
						</div>
					</LinkedinShareButton>

					<TwitterShareButton url={shareUrl}>
						<div className="flex aspect-[1/1] w-[2.125rem] items-center justify-center rounded-md bg-gray-lightest transition-colors duration-300 hover:bg-gray-80">
							<Icon name="x" />
						</div>
					</TwitterShareButton>

					<FacebookShareButton url={shareUrl}>
						<div className="flex aspect-[1/1] w-[2.125rem] items-center justify-center rounded-md bg-gray-lightest transition-colors duration-300 hover:bg-gray-80">
							<Icon name="facebook" />
						</div>
					</FacebookShareButton>
				</div>
			</div>
		</div>
	);
}
