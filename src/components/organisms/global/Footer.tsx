import Logo from "~/components/atoms/global/Logo";
import WpImage from "~/components/atoms/media/WpImage";
import Link from "next/link";
import Image from "next/image";
import { useMemo } from "react";
import type { WpOptions } from "~/types/wp";

export default function Footer({ options: { social_links, legal } }: { options: WpOptions }) {
	const currentYear = useMemo(() => new Date().getFullYear(), []);

	return (
		<footer className="isolate overflow-hidden bg-black pb-14 pt-[70px] mdx:mt-[76px] mdx:pb-[104px]">
			<div className="container relative">
				<div className="">
					<div className="">
						<Link href="/" aria-label="Back to Home">
							<Logo className="h-[1.73625rem] w-auto" />
						</Link>
					</div>

					<div className="mt-[120px] flex max-w-[833px] items-center justify-between gap-x-4 border-t border-white/[0.16] pt-[22px] max-xs:flex-col max-xs:gap-y-4">
						<div className="text-13 text-white/30 max-sm:text-balance max-xs:order-last">
							&copy; Scotch {currentYear}. <span dangerouslySetInnerHTML={{ __html: legal?.content }} />
						</div>
						{/* <div className="hover-blur-group flex shrink-0 divide-x divide-white/20 rounded-[3px] ring-1 ring-gray-outline">
							<div className="text-13 px-[9px] py-[0.34375rem] text-white/50 transition-opacity duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]">
								Connect with us
							</div>
							{social_links &&
								social_links?.map((link) => (
									<a
										key={`social-link-${link.url}`}
										href={link.url}
										aria-label={link.title}
										target="_blank"
										rel="noopener noreferrer"
										className="flex size-6 items-center justify-center transition-opacity duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
									>
										<WpImage image={link.icon} />
									</a>
								))}
						</div> */}
					</div>
				</div>
				<Image
					src="/images/footer.png"
					alt="Footer Background"
					width={949}
					height={963}
					className="absolute bottom-[-40px] right-[-76px] -z-10 max-w-[500px] mdx:bottom-[-101px] mdx:max-w-[680px]"
				/>
			</div>
		</footer>
	);
}
