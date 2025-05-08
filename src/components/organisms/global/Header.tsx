import useBreakpointCrossed from "~/hooks/useBreakpointCrossed";
import { GlobalContext } from "~/utils/context";
import Logo from "~/components/atoms/global/Logo";
import Link from "~/components/atoms/links/Link";
import ScrollHeader from "~/components/organisms/global/ScrollHeader";
import clsx from "clsx";
import NextLink from "next/link";
import React, { useContext, useState } from "react";

export default function Header({ isDark }: { isDark: boolean }) {
	const [context] = useContext(GlobalContext);
	const { options = {} } = context || {};
	const { header_buttons = { links: [] }, header_nav = { items: [] } } = options;

	const [hasScrolled, setHasScrolled] = useState(false);

	const isBreakpointCrossed = useBreakpointCrossed(1024);

	const headerLinks =
		header_buttons?.links?.length > 0
			? header_buttons.links.map((item, index) => ({
					link: {
						link: item.link.link,
						type: item.link.type,
						button: {
							...item.link.button,
							background_color: isDark
								? index === header_buttons.links.length - 1
									? "white"
									: "black"
								: index === header_buttons.links.length - 1
									? "black"
									: "white",
						},
						textClassName: index !== header_buttons.links.length - 1 && "!font-normal",
					},
				}))
			: [];

	return (
		<ScrollHeader
			className={clsx("header-height", isDark ? "bg-black text-white" : "bg-white text-black")}
			hasScrolled={hasScrolled}
			setHasScrolled={setHasScrolled}
		>
			<div className="container h-full">
				<div className={clsx("flex h-full items-center justify-between border-b", isDark ? "border-white/[0.11]" : "border-gray-lightest")}>
					<div className="flex items-center gap-x-10 lg:gap-x-[84px]">
						<NextLink href="/" aria-label="Back to Home">
							<Logo className="h-[1.7365rem] w-auto transition-opacity duration-300 hover:opacity-80" isDark={!isDark} />
						</NextLink>

						{header_nav?.items?.length > 0 && (
							<nav className="hidden lg:flex lg:items-center lg:gap-x-12">
								{header_nav.items.map(({ link }) => (
									<NextLink
										key={link.url}
										href={link.url}
										aria-label={link.title}
										className="text-14 !leading-none tracking-[0.14px] transition-colors duration-200 hover:text-orange"
									>
										{link.title}
									</NextLink>
								))}
							</nav>
						)}
					</div>

					{isBreakpointCrossed ? (
						<BurgerIcon />
					) : (
						headerLinks.length > 0 && (
							<div className="flex items-center gap-x-3">
								{headerLinks.map(({ link }, index: number) => (
									<Link key={`headerLink-${index}`} {...link} />
								))}
							</div>
						)
					)}
				</div>
			</div>
		</ScrollHeader>
	);
}

function BurgerIcon() {
	return (
		<div className="w-6">
			<svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path d="M4 5H21" stroke="currentColor" />
				<path d="M4 12H21" stroke="currentColor" />
				<path d="M4 19H21" stroke="currentColor" />
			</svg>
		</div>
	);
}
