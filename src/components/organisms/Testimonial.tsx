import maxWidthProps from "~/hooks/maxWidthProps";
import { useSectionContext } from "~/components/molecules/Section";
import Author from "~/components/molecules/Author";
import TextLink from "~/components/atoms/links/TextLink";
import Icon from "~/components/atoms/Icon";
import RollingStat from "~/components/atoms/global/RollingStat";
import Link from "next/link";
import clsx from "clsx";
import React from "react";

type TestimonialProps = {
	layout?: "simple" | "extended";
	testimonial?: any;
	quote_max_width?: number | null;
};

function Testimonial({ layout = "simple", testimonial, quote_max_width = null }: TestimonialProps) {
	if (layout === "simple") return <SimpleTestimonial {...testimonial} quote_max_width={quote_max_width} />;
	if (layout === "extended") return <ExtendedTestimonial {...testimonial} />;
}

export default Testimonial;

function SimpleTestimonial({ acf: { quote = "", author }, quote_max_width = null }) {
	const quoteMaxWidthStyle = quote_max_width ? maxWidthProps(quote_max_width, true) : null;

	const { backgroundColor: sectionBackgroundColor } = useSectionContext();

	return (
		<div
			className={clsx(
				"mx-auto flex w-full max-w-[38.625rem] flex-col items-center space-y-6 border-t pt-8 md:space-y-8 md:pt-[3.625rem]",
				sectionBackgroundColor === "white" ? "border-gray-100" : "border-gray-outline"
			)}
		>
			<div className="text-quote mx-auto text-center" {...quoteMaxWidthStyle} dangerouslySetInnerHTML={{ __html: quote }} />

			<Author {...author} isCentered />
		</div>
	);
}

function ExtendedTestimonial({ acf: { quote, author, stat: statCard, company } }) {
	const { content = "", stat, direction = "up", support_content = "" } = statCard;
	const statText = stat?.stat;
	const hasSidebarContent = company?.name || company?.stores || company?.link?.url;
	const hasAuthor = author?.name || author?.role;
	const hasMinimalContent = !hasAuthor && !hasSidebarContent;

	const { backgroundColor: sectionBackgroundColor } = useSectionContext();

	return (
		<div className="flex flex-col gap-x-5 gap-y-8 sm:gap-y-10 lg:flex-row">
			<div className="flex w-full shrink-0 flex-col justify-between gap-y-4 rounded-[0.625rem] bg-gray-5 p-6 sm:gap-y-6 md:p-7 lg:max-w-[18.125rem] lg:gap-y-8 xl:min-h-[23.625rem]">
				{content && <div className="text-15-med text-white/70" dangerouslySetInnerHTML={{ __html: content }} />}

				{statText && (
					<div className="space-y-1">
						<div className="flex items-start gap-x-2">
							<div className="font-heading text-[5rem] font-semibold leading-none tracking-[1px] text-white md:text-[6.125rem]">
								<RollingStat {...stat} />
							</div>

							<div className="mt-3 flex size-5 shrink-0 items-center justify-center rounded-full bg-orange text-black">
								<Icon name={direction === "up" ? "arrowUp" : direction === "down" ? "arrowDown" : null} />
							</div>
						</div>

						{support_content && <div className="text-15-med text-white" dangerouslySetInnerHTML={{ __html: support_content }} />}
					</div>
				)}
			</div>

			<div
				className={clsx(
					"flex flex-1 flex-col gap-10 sm:flex-row sm:gap-12 lg:gap-x-0 lg:border-t",
					sectionBackgroundColor === "white" ? "border-gray-100" : "border-white/20"
				)}
			>
				<div className="flex flex-1 flex-col space-y-5 sm:space-y-8 sm:pl-4 lg:justify-center lg:space-y-12 lg:px-6 lg:py-12 xl:space-y-16 xl:pl-20 xl:pr-[4.375rem]">
					<div
						className={clsx("text-quote-small w-full -indent-2", hasMinimalContent ? "max-w-[37.5rem] lg:text-[1.75rem]" : "max-w-[30.875rem]")}
						dangerouslySetInnerHTML={{ __html: quote }}
					/>

					<Author {...author} />
				</div>

				{hasSidebarContent && (
					<div className="flex min-w-44 shrink-0 flex-col justify-between gap-6 sm:gap-8 md:min-w-52 lg:p-12 xl:px-[3.75rem] xl:py-[4.125rem]">
						{(company?.name || company?.stores) && (
							<div className="flex flex-row gap-10 sm:flex-col sm:gap-[1.375rem]">
								{company?.name && (
									<div className="space-y-0.5 sm:space-y-1">
										<div className="text-14 opacity-40">Company</div>
										<div className="text-15-med opacity-90">{company.name}</div>
									</div>
								)}

								{company?.stores && (
									<div className="space-y-0.5 sm:space-y-1">
										<div className="text-14 opacity-40">Stores</div>
										<div className="text-15-med opacity-90">{company.stores}</div>
									</div>
								)}
							</div>
						)}

						{company?.link?.url && (
							<Link href={company?.link?.url}>
								<TextLink link={company?.link} />
							</Link>
						)}
					</div>
				)}
			</div>
		</div>
	);
}
