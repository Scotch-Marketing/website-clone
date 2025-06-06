import WpImage from "~/components/atoms/media/WpImage";

function List(props) {
	const { list } = props;
	return (
		<ul className="flex flex-wrap justify-center gap-x-5 gap-y-2.5 pt-6 lg:pb-6 lg:pt-12 xl:gap-x-[68px]">
			{list.map(({ item, icon }, i) => (
				<li key={`list-item-${i}`} className="flex items-center gap-x-1.5 sm:gap-x-3">
					<WpImage image={icon} />
					<p className="text-16 !tracking-[-0.16px] text-white/60" dangerouslySetInnerHTML={{ __html: item }} />
				</li>
			))}
		</ul>
	);
}

export default List;
