import highlightTextContent from "~/utils/highlightTextContent";
import { useSectionContext } from "~/components/molecules/Section";
import WpImage, { ImageProps } from "~/components/atoms/media/WpImage";
import clsx from "clsx";

type TextCardWithListProps = {
	heading?: string;
	content?: string;
	list?: {
		item?: string;
		icon?: ImageProps;
	}[];
};

export default function TextCardWithList({ heading, content, list }: TextCardWithListProps) {
	const { backgroundColor: sectionBackgroundColor } = useSectionContext();

	// Todo - Remove this (check pricing)

	return (
		<div className="flex flex-col items-start justify-between gap-8 border-y border-[#4D4D4D] py-8 md:flex-row md:gap-12 md:py-20">
			<div className="w-full flex-1 space-y-5 md:max-w-[17.5rem]">
				{heading && (
					<h2
						className={clsx("text-h5", sectionBackgroundColor === "white" ? "text-gray-40" : "text-gray-80")}
						dangerouslySetInnerHTML={{
							__html: highlightTextContent(heading, clsx("block", sectionBackgroundColor === "white" ? "text-black" : "text-white")),
						}}
					/>
				)}

				{content && (
					<p
						className={clsx("text-15 w-full max-w-[22.25rem]", sectionBackgroundColor === "white" ? "text-gray-40" : "text-gray-50")}
						dangerouslySetInnerHTML={{
							__html: highlightTextContent(content, clsx("font-medium", sectionBackgroundColor === "white" ? "text-black" : "text-white")),
						}}
					/>
				)}
			</div>

			<ul className="grid w-full shrink-0 grid-cols-2 gap-x-5 gap-y-5 md:w-3/5 md:max-w-[25.625rem] lg:w-1/2 lg:gap-x-9">
				{list.map(({ item, icon }, index: number) => (
					<li key={`listItem-${index}`} className="flex items-center gap-x-2.5 sm:gap-x-3 lg:gap-x-4">
						<WpImage image={icon} className="w-4 shrink-0" />

						<p className="text-16-med" dangerouslySetInnerHTML={{ __html: item }} />
					</li>
				))}
			</ul>
		</div>
	);
}
