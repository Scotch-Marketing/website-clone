import WpImage from "~/components/atoms/media/WpImage";
import TextCard from "~/components/molecules/TextCard";

function TextCardWithList(props) {
	const { text_card, list } = props;
	return (
		<div className="flex justify-between gap-y-6 max-mdx:flex-col mdx:items-end">
			<TextCard {...text_card} className="pb-1.5 mdx:max-w-[320px] lg:max-w-[390px]" />

			<ul className="grid gap-x-5 gap-y-4 2xs:grid-cols-3 mdx:gap-x-0 lg:flex xl:gap-x-[45px]">
				{list.map(({ item, icon }, i) => (
					<li key={`list-item-${i}`} className="flex flex-col gap-x-2 gap-y-3 max-2xs:flex-row max-2xs:items-center max-2xs:justify-center">
						<WpImage image={icon} />
						<p className="text-16 text-gray-60 max-sm:text-balance max-2xs:text-[0.875rem] 2xs:max-w-[180px]" dangerouslySetInnerHTML={{ __html: item }} />
					</li>
				))}
			</ul>
		</div>
	);
}

export default TextCardWithList;
