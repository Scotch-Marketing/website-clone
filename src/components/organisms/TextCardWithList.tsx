import WpImage from "~/components/atoms/media/WpImage";
import { useSectionContext } from "~/components/molecules/Section";
import highlightTextContent from "~/utils/highlightTextContent";
import clsx from "clsx";

function TextCardWithList(props) {
	const { heading, content, list } = props;
	const { backgroundColor: sectionBackgroundColor } = useSectionContext();

	return (
		<div className="flex flex-col items-start justify-between gap-y-6 rounded-[8px] border-y border-[#4D4D4D] py-8 md:py-20">
			{heading && (
				<h2
					className={clsx("text-h5 w-full max-w-[22.25rem]", sectionBackgroundColor === "white" ? "text-gray-40" : "text-gray-50")}
					dangerouslySetInnerHTML={{
						__html: highlightTextContent(heading, clsx("font-semibold block", sectionBackgroundColor === "white" ? "text-black" : "text-white")),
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
			<ul className="grid grid-cols-1 gap-x-16 gap-y-3 xs:grid-cols-2 xs:gap-y-5">
				{list.map(({ item, icon }, i) => (
					<li key={`list-item-${i}`} className="flex flex-row items-center gap-x-3">
						<WpImage image={icon} />
						<p className="text-16 text-white max-sm:text-balance max-2xs:text-[0.875rem] xs:max-w-[180px]" dangerouslySetInnerHTML={{ __html: item }} />
					</li>
				))}
			</ul>
		</div>
	);
}

export default TextCardWithList;
