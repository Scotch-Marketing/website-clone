import WaterMark from "~/components/atoms/global/WaterMark";
import WpImage from "~/components/atoms/media/WpImage";
import LinkGroup from "~/components/molecules/LinkGroup";
import { WpOptions } from "~/types/wp";

function CallToAction({ options: { call_to_action } }: { options: WpOptions }) {
	return (
		<section className="container mdx:pt-8">
			<div className="rounded-md bg-gray-5 ring-1 ring-inset ring-gray-outline max-mdx:text-center">
				<div className="flex max-mdx:flex-col mdx:items-center mdx:gap-x-10 xl:gap-x-[101px]">
					<WpImage image={call_to_action?.image} className="w-full shrink-0 mdx:max-w-[50%] xl:max-w-[618px]" />

					<div className="mt-8 flex flex-col max-mdx:order-first max-mdx:items-center mdx:mt-5 mdx:pr-6">
						<div className="mb-6 self-center text-white mdx:-ml-4 mdx:mb-10 mdx:self-start">
							<WaterMark />
						</div>
						<h4
							className="text-h2 mb-6 max-w-[405px] text-white max-mdx:px-4 max-2xs:text-[1.75rem] lg:mb-[52px]"
							dangerouslySetInnerHTML={{ __html: call_to_action?.heading }}
						/>
						<LinkGroup links={call_to_action?.links} />
					</div>
				</div>
				<div className="text-15 border-t border-gray-outline p-4 text-center text-gray-40" dangerouslySetInnerHTML={{ __html: call_to_action?.foot_note }} />
			</div>
		</section>
	);
}

export default CallToAction;
