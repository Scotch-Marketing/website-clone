import { GlobalContext } from "~/utils/context";
import Logo from "~/components/atoms/global/Logo";
import WpImage from "~/components/atoms/media/WpImage";
import { m, LazyMotion, domAnimation } from "motion/react";
import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useContext, useMemo, useState } from "react";

export default function Footer({ isDark }: { isDark: boolean }) {
	const [context] = useContext(GlobalContext);
	const { options = {} } = context || {};
	const { social_links, social_links_label = "", legal, footer_nav } = options;

	const hasLinks = footer_nav?.items?.length > 0;
	const hasSocialLinks = social_links?.length > 0;

	const currentYear = useMemo(() => new Date().getFullYear(), []);

	const router = useRouter();
	const isHomepage = router.asPath === "/";

	return (
		<LazyMotion features={domAnimation}>
			<footer className={clsx("isolate overflow-hidden pb-16 pt-16 md:pt-24 lg:pb-[6.25rem] xl:pt-[4.75rem]", isDark ? "bg-black" : "bg-white text-black")}>
				<div className="container relative xl:pt-[4.375rem]">
					<div className="flex flex-col gap-x-20 gap-y-8 sm:flex-row md:gap-x-[6.75rem]">
						<Link href="/" aria-label="Back to Home">
							<Logo className={clsx("h-7 w-auto", !isHomepage && "transition-opacity duration-300 hover:opacity-80")} isDark={!isDark} />
						</Link>

						{hasLinks && (
							<nav className="flex gap-x-8 md:gap-x-12">
								{footer_nav?.items?.map(({ heading, links = [] }) => (
									<div key={heading} className="space-y-[1.125rem] max-sm:flex-1 sm:min-w-[9.875rem]">
										<div className={clsx("text-13", isDark ? "text-white/40" : "text-[#808080]")} dangerouslySetInnerHTML={{ __html: heading }} />

										<ul className="space-y-3">{links?.map(({ link }, index) => <FooterLink link={link} key={`footerNavLink-${index}`} />)}</ul>
									</div>
								))}
							</nav>
						)}
					</div>

					<div
						className={clsx(
							"mt-16 flex max-w-[52.125rem] flex-col items-center justify-between gap-6 border-t pt-[1.375rem] md:mt-24 md:flex-row md:gap-12",
							isDark ? "border-white/[0.16]" : "border-[#E5E5E5]",
							hasLinks && "xl:mt-[13.625rem]"
						)}
					>
						<div className="flex max-w-[36.875rem] flex-1 items-center justify-center gap-x-6 gap-y-4 text-center max-lg:flex-wrap md:justify-between md:text-left">
							{legal?.links?.length > 0 &&
								legal?.links?.map(({ link }, index) => (
									<Link
										href={link?.url}
										key={`${link?.url}-${index}`}
										dangerouslySetInnerHTML={{ __html: link?.title }}
										className={clsx("text-13 transition-colors duration-200", isDark ? "text-white/30 hover:text-white" : "text-gray-50 hover:text-black")}
									/>
								))}

							<div className={clsx("text-13 w-full md:w-auto", isDark ? "text-white/30" : "text-gray-50")}>
								&copy; Scotch {currentYear}. <span dangerouslySetInnerHTML={{ __html: legal?.content }} />
							</div>
						</div>

						{hasSocialLinks && (
							<div
								className={clsx(
									"flex shrink-0 divide-x rounded-[0.1875rem] border",
									isDark ? "divide-white/[.16] border-white/[.16] bg-black" : "divide-gray-100 border-gray-100 bg-white"
								)}
							>
								{social_links_label && (
									<div
										className={clsx("text-13 my-auto px-3 py-2 !leading-none md:px-[0.5625rem] md:py-1", isDark ? "text-white/50" : "text-gray-20")}
										dangerouslySetInnerHTML={{ __html: social_links_label }}
									/>
								)}

								<div className={clsx("flex divide-x", isDark ? "divide-white/[.16]" : "divide-gray-100")}>
									{social_links?.map((link) => (
										<Link
											key={`socialLink-${link.url}`}
											href={link.url}
											target="_blank"
											aria-label={link.title}
											rel="noopener noreferrer"
											className="flex size-7 h-full items-center justify-center transition-opacity duration-300 hover:opacity-70 md:size-6"
										>
											<WpImage image={link.icon} className={clsx("h-3 w-auto", !isDark && "invert")} />
										</Link>
									))}
								</div>
							</div>
						)}
					</div>

					{isDark ? (
						<Image
							src="/images/footer.png"
							alt="Footer Background"
							width={949}
							height={963}
							className={clsx(
								"absolute bottom-0 left-1/2 -z-10 max-w-[500px] max-lg:opacity-50 max-md:-translate-x-1/2 max-sm:hidden md:-right-28 md:left-auto lg:bottom-[-40px] lg:right-[-76px] lg:max-w-[680px]",
								hasLinks ? "lg:bottom-[23px]" : "lg:bottom-[-101px]"
							)}
						/>
					) : (
						<Image
							src="/images/footer-light.png"
							alt="Footer Background"
							width={613}
							height={613}
							className="absolute -bottom-32 left-1/2 -z-10 max-w-[500px] max-lg:opacity-20 max-md:-translate-x-1/2 max-sm:hidden md:-right-32 md:left-auto lg:bottom-[-101px] lg:right-[-66px] lg:max-w-[680px]"
						/>
					)}
				</div>
			</footer>
		</LazyMotion>
	);
}

function FooterLink({ link }) {
	const router = useRouter();
	const [isHovered, setIsHovered] = useState(false);

	const isActive = router.asPath.startsWith(link?.url);

	if (!link?.url) return null;

	return (
		<li className="text-15-med">
			<Link href={link.url} className="relative inline-block" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
				<m.div
					className="absolute left-0 top-1/2 -mt-1 size-[0.5625rem] origin-center rounded-full bg-orange"
					animate={{
						opacity: isHovered || isActive ? 1 : 0,
						scale: isHovered || isActive ? 1 : 0.4,
					}}
					transition={{
						visualDuration: 0.3,
						type: "spring",
						bounce: 0.4,
					}}
				/>

				<div
					className={clsx("transition-transform duration-200", (isHovered || isActive) && "translate-x-[1.1875rem]")}
					dangerouslySetInnerHTML={{ __html: link.title }}
				/>
			</Link>
		</li>
	);
}
