import WaterMark from "~/components/atoms/global/WaterMark";
import WpImage from "~/components/atoms/media/WpImage";
import LinkGroup from "~/components/molecules/LinkGroup";
import { WpOptions } from "~/types/wp";
import clsx from "clsx";

function CallToAction({ options: { call_to_action }, pageOptions }: { options: WpOptions; pageOptions: { footer_background_color: "white" | "black" } }) {
	const isDark = pageOptions?.footer_background_color === "black" || !pageOptions;

	return (
		<section className={clsx("mdx:pt-8", isDark ? "bg-black" : "bg-white")}>
			<div className="container">
				<div className={clsx("rounded-md ring-1 ring-inset max-mdx:text-center", isDark ? "bg-gray-5 ring-gray-outline" : "bg-[#FAFAFA] ring-[#FAFAFA]")}>
					<div className="flex max-mdx:flex-col mdx:items-center mdx:gap-x-10 xl:gap-x-[101px]">
						<WpImage image={call_to_action?.image} className="w-full shrink-0 mdx:max-w-[50%] xl:max-w-[618px]" />

						<div className="mt-8 flex flex-col max-mdx:order-first max-mdx:items-center mdx:mt-5 mdx:pr-6">
							<div className="mb-6 self-center text-white mdx:mb-10 mdx:self-start">
								<WaterMark isDark={!isDark} />
							</div>
							<h4
								className={clsx("text-h2 mb-6 max-w-[420px] max-mdx:px-4 max-2xs:text-[1.75rem] lg:mb-[52px]", isDark ? "text-white" : "text-black")}
								dangerouslySetInnerHTML={{ __html: call_to_action?.heading }}
							/>
							<LinkGroup links={call_to_action?.links} />
						</div>
					</div>
					<div
						className={clsx(
							"text-15 border-t p-4 text-center",
							isDark ? "border-gray-outline text-gray-40" : "text-cta-overwrite border-[#EDEDED] text-gray-40"
						)}
						dangerouslySetInnerHTML={{ __html: call_to_action?.foot_note }}
					/>
				</div>
			</div>
		</section>
	);
}

export default CallToAction;
