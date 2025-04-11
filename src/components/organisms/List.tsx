import WpImage from "~/components/atoms/media/WpImage";

function List(props) {
	const { list } = props;
	return (
		<ul className="flex flex-wrap justify-center gap-x-5 gap-y-4 py-6 xl:gap-x-[68px]">
			{list.map(({ item, icon }, i) => (
				<li key={`list-item-${i}`} className="flex items-center gap-x-2 xs:gap-x-3">
					<WpImage image={icon} />
					<p className="text-16 text-white/60 max-2xs:text-[0.875rem]" dangerouslySetInnerHTML={{ __html: item }} />
				</li>
			))}
		</ul>
	);
}

export default List;
