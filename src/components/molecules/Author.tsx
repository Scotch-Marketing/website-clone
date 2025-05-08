import { useSectionContext } from "~/components/molecules/Section";
import WpImage from "~/components/atoms/media/WpImage";
import clsx from "clsx";
import React from "react";

function Author(props) {
	const { name = "", role = "", avatar, isCentered = false } = props;
	const hasAvatar = avatar?.url;

	const { backgroundColor: sectionBackgroundColor } = useSectionContext();

	return (
		<div className={clsx("flex flex-col items-center gap-2 md:flex-row md:gap-4 lg:gap-x-6", isCentered && "justify-center")}>
			{hasAvatar && <WpImage image={avatar} className="w-[2.375rem] shrink-0 overflow-hidden rounded-lg" />}

			<div className={clsx("flex-1 text-center md:space-y-px", hasAvatar && "md:text-left")}>
				{name && (
					<div
						className={clsx("text-14-med", sectionBackgroundColor === "white" ? "text-gray-10" : "text-white/90")}
						dangerouslySetInnerHTML={{ __html: name }}
					/>
				)}

				{role && (
					<div className={clsx("text-14", sectionBackgroundColor === "white" ? "text-gray-50" : "text-white/40")} dangerouslySetInnerHTML={{ __html: role }} />
				)}
			</div>
		</div>
	);
}

export default Author;
