import maxWidthProps from "~/hooks/maxWidthProps";
import { useSectionContext } from "~/components/molecules/Section";
import Author from "~/components/molecules/Author";
import TextLink from "~/components/atoms/links/TextLink";
import Icon from "~/components/atoms/Icon";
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

	return (
		<div className="mx-auto flex w-full max-w-[38.625rem] flex-col items-center space-y-8 border-t border-gray-outline pt-[3.625rem]">
			<div className="text-quote mx-auto text-center" {...quoteMaxWidthStyle} dangerouslySetInnerHTML={{ __html: quote }} />

			<Author {...author} isCentered />
		</div>
	);
}

function ExtendedTestimonial({ acf: { quote, author, stat, company } }) {
	const direction = stat?.direction;
	const { backgroundColor: sectionBackgroundColor } = useSectionContext();

	return (
		<div className="flex gap-x-5 gap-y-8 max-lg:flex-col">
			<div className="flex w-full shrink-0 flex-col justify-between gap-y-6 rounded-[0.625rem] bg-gray-5 p-6 md:px-[28px] md:pb-[27px] md:pt-[29px] lg:max-w-[289px] xl:min-h-[378px]">
				<div className="text-15-med !leading-[1.5] !tracking-normal text-white/70" dangerouslySetInnerHTML={{ __html: stat?.content }} />

				<div className="space-y-1">
					<div className="flex">
						<div
							className="font-heading text-[5rem] font-semibold leading-none tracking-[0.04em] text-white md:text-[6.1249375rem]"
							dangerouslySetInnerHTML={{ __html: stat?.stat }}
						/>

						<div className="ml-1 mt-4 flex size-5 items-center justify-center rounded-full bg-orange">
							<Icon name={direction === "up" ? "arrowUp" : direction === "down" ? "arrowDown" : null} className="text-black" />
						</div>
					</div>

					<div className="text-15-med !leading-[1.5] !tracking-normal text-white" dangerouslySetInnerHTML={{ __html: stat?.support_content }} />
				</div>
			</div>

			<div
				className={clsx(
					"flex flex-1 justify-between gap-x-20 gap-y-10 border-t max-lg:pt-8 max-sm:flex-col",
					sectionBackgroundColor === "white" ? "border-gray-100" : "border-white/20"
				)}
			>
				<div className="pt-8 lg:pl-10 xl:pl-20 xl:pt-[97px]">
					<div className="mb-6 max-w-[493px] -indent-1.5 font-heading text-[1.25rem] leading-[1.3] md:mb-[63px]" dangerouslySetInnerHTML={{ __html: quote }} />

					<Author {...author} />
				</div>

				<div className="flex flex-1 flex-col justify-between gap-x-6 gap-y-6 lg:pb-[60px] lg:pl-[51px] lg:pt-[67px]">
					<div className="flex flex-col gap-x-10 gap-y-[22px] 2xs:flex-row">
						{company?.name && (
							<div>
								<div className="text-14 mb-1 opacity-40">Company</div>
								<div className="text-15-med opacity-90">{company?.name}</div>
							</div>
						)}

						{company?.stores && (
							<div>
								<div className="text-14 mb-1 opacity-40">Stores</div>
								<div className="text-15-med opacity-90">{company?.stores}</div>
							</div>
						)}
					</div>

					<Link href={company?.link?.url}>
						<TextLink link={company?.link} />
					</Link>
				</div>
			</div>
		</div>
	);
}
