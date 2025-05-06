import useBasePath from "~/hooks/useBasePath";
import { GlobalContext } from "~/utils/context";
import { getFirstCategory, getFormattedDate } from "~/utils/resources";
import { getSectionColors } from "~/components/molecules/Section";
import ArticleRenderer from "~/components/molecules/resources/ArticleRenderer";
import { BackLink } from "~/components/atoms/links/TextLink";
import DotLabel from "~/components/atoms/global/DotLabel";
import WpImage from "~/components/atoms/media/WpImage";
import clsx from "clsx";
import Link from "next/link";
import React, { useContext } from "react";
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

	// console.log(page);

	const basePath = useBasePath("blog");
	const firstCategory = getFirstCategory(categories)?.name || "Blog";
	const formattedPostDate = post_date ? getFormattedDate(post_date) : null;
	const resourceContentDefaults = context?.options?.site_presets?.content_defaults?.resources;

	return (
		<section className={clsx("pb-14 pt-10 md:pb-24 md:pt-16 lg:pb-164 lg:pt-24", getSectionColors("white"))}>
			<div className="container">
				<div className="flex items-start justify-between gap-x-[4.5rem]">
					{/* Back Link */}
					<div className="sticky top-20 shrink-0">
						<Link href={`/${basePath}`} className="inline-block">
							<BackLink link={{ title: resourceContentDefaults?.back_link_text || "Back" }} />
						</Link>
					</div>

					{/* Article */}
					<div className="ml-auto max-w-[43.75rem] flex-1 space-y-[3.75rem]">
						<div className="w-full max-w-[35.25rem]">
							{firstCategory && <DotLabel label={firstCategory} className="mb-4" />}

							<h1 className="text-h3" dangerouslySetInnerHTML={{ __html: post_title }} />

							{teaser && <div className="text-20 mt-5 text-gray-40" dangerouslySetInnerHTML={{ __html: teaser }} />}

							<div className="mt-[2.125rem] flex items-center gap-x-4">
								{author?.acf?.avatar?.url && <WpImage image={author?.acf?.avatar} className="w-14 shrink-0" />}

								<div>
									{author?.name && <div className="text-18-med">{author.name}</div>}
									{formattedPostDate && <div className="text-16">{formattedPostDate}</div>}
								</div>
							</div>
						</div>

						{article_content.length > 0 && (
							<div className="space-y-12">
								{article_content.map(({ section_content = {} }, index) => {
									const article_renderer = section_content?.article_renderer || null;

									return <ArticleRenderer key={`articleSection-${index}`} post_content={article_renderer} />;
								})}
							</div>
						)}
					</div>

					{/* Sidebar */}
					<div className="sticky top-20 w-1/5 max-w-[14.75rem] shrink-0 space-y-[5.75rem]">
						<div className="border-t border-black/10 pt-5">
							<div className="text-16-med mb-5" dangerouslySetInnerHTML={{ __html: resourceContentDefaults?.sidebar_nav_subheading || "In this blog" }} />

							{/* {headings.length > 0 && (
									<ul className="space-y-3">
										{headings.map((heading, index) => (
											<li key={`sidebarNavItem-${index}`} className="text-14 tracking-[-0.14px]] !leading-[1.45]">
												<a href={`#${heading.id}`} className="inline-block text-gray-light transition-colors duration-300 hover:text-black">
													{heading.text}
												</a>
											</li>
										))}
									</ul>
								)} */}
						</div>

						<div className="space-y-3">
							<div
								className="text-13-med !leading-none text-gray-5/70"
								dangerouslySetInnerHTML={{ __html: resourceContentDefaults?.social_share_subheading || "Share this post" }}
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
