import Logo from "~/components/atoms/global/Logo";
import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import { m, LazyMotion, domAnimation } from "motion/react";
import type { WpOptions } from "~/types/wp";

export default function Footer({ options }: { options: WpOptions }) {
	const currentYear = useMemo(() => new Date().getFullYear(), []);
	const { social_links, legal, footer_nav } = options;
	return (
		<LazyMotion features={domAnimation}>
			<footer className="isolate overflow-hidden bg-black pb-14 pt-[70px] mdx:mt-[76px] mdx:pb-[104px]">
				<div className="container relative">
					<div className="">
						<div className="flex gap-x-[108px] gap-y-8 max-sm:flex-col">
							<Link href="/" aria-label="Back to Home">
								<Logo className="h-[1.73625rem] w-auto" />
							</Link>

							{footer_nav?.items?.length > 0 && (
								<nav className="flex gap-x-12">
									{footer_nav?.items?.map(({ heading, links = [] }) => (
										<div key={heading} className="min-w-[158px]">
											<h3 className="text-13 font-body !leading-[1.5] text-white/40">{heading}</h3>
											<ul className="mt-[18px] space-y-3">{links?.map(({ link }) => <FooterLink link={link} />)}</ul>
										</div>
									))}
								</nav>
							)}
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
		</LazyMotion>
	);
}

function FooterLink({ link }) {
	const [isHovered, setIsHovered] = useState(false);
	if (!link.url) return null;
	return (
		<li key={link.url} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
			<Link href={link.url} className="text-15-med flex items-center !leading-[1.5] !tracking-normal text-white">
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
