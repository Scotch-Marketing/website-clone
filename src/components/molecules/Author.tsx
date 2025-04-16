import WpImage from "~/components/atoms/media/WpImage";
import clsx from "clsx";

function Author(props) {
	const { name = "", role = "", avatar, isCentered = false } = props;

	return (
		<div className={clsx("flex items-center gap-x-6", isCentered && "justify-center")}>
			<WpImage image={avatar} className="w-[38px] overflow-hidden rounded-lg" />
			<div className="space-y-[1px]">
				{name && <div className="text-14-med text-white/90" dangerouslySetInnerHTML={{ __html: name }} />}
				{role && <div className="text-14 text-white/40" dangerouslySetInnerHTML={{ __html: role }} />}
			</div>
		</div>
	);
}

export default Author;
