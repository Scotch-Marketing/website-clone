import WpImage from "~/components/atoms/media/WpImage";
import TextCard from "~/components/molecules/TextCard";

function TextCardWithList(props) {
	const { text_card, list } = props;
	return (
		<div className="flex justify-between gap-y-6 max-mdx:flex-col mdx:items-end">
			<TextCard {...text_card} className="max-w-[410px] pb-1.5 mdx:max-w-[320px] lg:max-w-[410px]" />

			<ul className="flex flex-wrap gap-x-5 gap-y-10 mdx:gap-x-0 xl:gap-x-[45px]">
				{list.map(({ item, icon }, i) => (
					<li key={`list-item-${i}`} className="max-xs:w-[calc(50%-10px)]">
						<WpImage image={icon} className="mb-3" />
						<p className="text-16 text-gray-60 xs:max-w-[180px]" dangerouslySetInnerHTML={{ __html: item }} />
					</li>
				))}
			</ul>
		</div>
	);
}

export default TextCardWithList;
