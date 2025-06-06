import { getSectionColors, getSectionPaddingClasses } from "~/components/molecules/Section";
import LogoBanner, { LogoBannerProps } from "~/components/organisms/LogoBanner";
import clsx from "clsx";

export type PartnersProps = LogoBannerProps;

export default function Partners(props: PartnersProps) {
	return (
		<section className={clsx(getSectionColors("black"), getSectionPaddingClasses({ paddingTop: "extraLarge", paddingBottom: "extraLarge" }))}>
			<div className="container">
				<LogoBanner {...props} />
			</div>
		</section>
	);
}
