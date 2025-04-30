import Logo from "~/components/atoms/global/Logo";
import WpImage from "~/components/atoms/media/WpImage";
import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import { m, LazyMotion, domAnimation } from "motion/react";
import clsx from "clsx";
import type { WpOptions } from "~/types/wp";

export default function Footer({ options, pageOptions }: { options: WpOptions; pageOptions: { footer_background_color: "white" | "black" } }) {
	const currentYear = useMemo(() => new Date().getFullYear(), []);
	const { social_links, legal, footer_nav } = options;

	const isDark = pageOptions?.footer_background_color === "black" || !pageOptions;
	const hasLinks = footer_nav?.items?.length > 0;

	return (
		<LazyMotion features={domAnimation}>
			<footer className={clsx("isolate overflow-hidden pb-14 pt-[70px] mdx:pb-[104px]", isDark ? "bg-black" : "bg-white text-black")}>
				<div className="container relative mdx:pt-[76px]">
					<div className="">
						<div className="flex gap-x-[108px] gap-y-8 max-sm:flex-col">
							<Link href="/" aria-label="Back to Home">
								<Logo className="h-[1.73625rem] w-auto" isDark={!isDark} />
							</Link>

							{hasLinks && (
								<nav className="flex gap-x-12">
									{footer_nav?.items?.map(({ heading, links = [] }) => (
										<div key={heading} className="min-w-[158px]">
											<h3 className={clsx("text-13 font-body !leading-[1.5]", isDark ? "text-white/40" : "text-[#808080]")}>{heading}</h3>
											<ul className="mt-[18px] space-y-3">{links?.map(({ link }, index) => <FooterLink link={link} key={`${link.url}-${index}`} />)}</ul>
										</div>
									))}
								</nav>
							)}
						</div>

						<div
							className={clsx(
								"mt-[120px] flex max-w-[833px] items-center justify-between gap-x-4 border-t pt-[22px] max-sm:flex-col max-xs:gap-y-4",
								isDark ? "border-white/[0.16]" : "border-[#E5E5E5]",
								hasLinks && "lg:mt-[220px]"
							)}
						>
							<div className="flex gap-x-4 gap-y-4 max-sm:flex-col lg:gap-x-[86px]">
								<div className="flex gap-x-4 lg:gap-x-[86px]">
									{legal?.links?.map(({ link }, index) => (
										<Link
											href={link?.url}
											key={`${link?.url}-${index}`}
											dangerouslySetInnerHTML={{ __html: link?.title }}
											className={clsx(
												"text-13 transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]",
												isDark ? "text-white/30 hover:text-white" : "text-[#999]"
											)}
										/>
									))}
								</div>

								<div className={clsx("text-13 max-sm:text-balance max-xs:order-last", isDark ? "text-white/30" : "text-[#999]")}>
									&copy; Scotch {currentYear}. <span dangerouslySetInnerHTML={{ __html: legal?.content }} />
								</div>
							</div>

							<div
								className={clsx(
									"hover-blur-group flex shrink-0 divide-x rounded-[3px] ring-1",
									isDark ? "divide-white/20 ring-gray-outline" : "divide-[#EDEDED] ring-[#EDEDED]"
								)}
							>
								<div
									className={clsx(
										"text-13 px-[9px] py-[0.34375rem] transition-opacity duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]",
										isDark ? "text-white/50" : "text-[#333]"
									)}
								>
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
											<WpImage image={link.icon} className={clsx(!isDark && "invert")} />
										</a>
									))}
							</div>
						</div>
					</div>

					{isDark ? (
						<Image
							src="/images/footer.png"
							alt="Footer Background"
							width={949}
							height={963}
							className={clsx(
								"absolute bottom-[-40px] right-[-76px] -z-10 max-w-[500px] mdx:max-w-[680px]",
								hasLinks ? "mdx:bottom-[23px]" : "mdx:bottom-[-101px]"
							)}
						/>
					) : (
						<Image
							src="/images/footer-light.png"
							alt="Footer Background"
							width={613}
							height={613}
							className="absolute bottom-[-40px] right-[-66px] -z-10 max-w-[120%] sm:max-w-[500px] mdx:bottom-[-101px] mdx:max-w-[680px]"
						/>
					)}
				</div>
			</footer>
		</LazyMotion>
	);
}

function FooterLink({ link }) {
	const [isHovered, setIsHovered] = useState(false);

	if (!link.url) return null;

	return (
		<li key={link.url} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
			<Link href={link.url} className="text-15-med flex items-center !leading-[1.5] !tracking-normal">
				{isHovered && (
					<m.div
						layoutId="active-hover"
						className="mr-2 size-[9px] shrink-0 rounded-full bg-orange"
						layout="position"
						transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
					/>
				)}

				<m.span layout="position" transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} dangerouslySetInnerHTML={{ __html: link.title }} />
			</Link>
		</li>
	);
}
