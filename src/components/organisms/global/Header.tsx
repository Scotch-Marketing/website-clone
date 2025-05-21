import useBreakpointCrossed from "~/hooks/useBreakpointCrossed";
import { GlobalContext } from "~/utils/context";
import Logo from "~/components/atoms/global/Logo";
import Link from "~/components/atoms/links/Link";
import ScrollHeader from "~/components/organisms/global/ScrollHeader";
import HeaderNavLink from "~/components/organisms/global/HeaderNavLink";
import clsx from "clsx";
import router from "next/router";
import NextLink from "next/link";
import React, { createContext, useContext, useEffect, useState } from "react";

type HeaderProps = {
	isDark?: boolean;
};

type HeaderContextType = {
	isDark: boolean;
	isSubmenuOpen: boolean;
	setIsSubmenuOpen: (isSubmenuOpen: boolean) => void;
	activeNavItem: number | null;
	setActiveNavItem: (activeNavItem: number | null) => void;
	handleCloseSubmenu: () => void;
	// handleCloseMobileNav: () => void;
	// showMobileNav: boolean;
	// setShowMobileNav: (showMobileNav: boolean) => void;
};

const HeaderContext = createContext<HeaderContextType | null>(null);

export function useHeaderContext() {
	const context = useContext(HeaderContext);
	if (context === undefined) {
		throw new Error("useHeaderContext must be used within a Header");
	}
	return context;
}

export default function Header({ isDark = false }: HeaderProps) {
	const [context] = useContext(GlobalContext);
	const { options = {} } = context || {};
	const { header_buttons = { links: [] }, header_nav = { items: [] } } = options;

	const [isSubmenuOpen, setIsSubmenuOpen] = useState(false);
	const [activeNavItem, setActiveNavItem] = useState(null);
	const [hasScrolled, setHasScrolled] = useState(false);

	const handleCloseSubmenu = () => {
		setIsSubmenuOpen(false);
		setActiveNavItem(null);
	};

	useEffect(() => {
		router.events.on("routeChangeStart", handleCloseSubmenu);

		return () => {
			router.events.off("routeChangeStart", handleCloseSubmenu);
		};
	}, [router]);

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
		<HeaderContext.Provider
			value={{
				isDark,
				isSubmenuOpen,
				setIsSubmenuOpen,
				activeNavItem,
				setActiveNavItem,
				handleCloseSubmenu,
				// handleCloseMobileNav,
				// showMobileNav,
				// setShowMobileNav,
			}}
		>
			<ScrollHeader
				className={clsx("header-height", isDark ? "bg-black text-white" : "bg-white text-black")}
				hasScrolled={hasScrolled}
				setHasScrolled={setHasScrolled}
			>
				<div className="container h-full">
					<div className={clsx("flex h-full justify-between border-b", isDark ? "border-white/[0.11]" : "border-gray-lightest")}>
						<div className="flex gap-x-10 lg:gap-x-[84px]">
							<NextLink href="/" aria-label="Back to Home" className="block self-center">
								<Logo className="h-[1.7365rem] w-auto transition-opacity duration-300 hover:opacity-80" isDark={!isDark} />
							</NextLink>

							{header_nav?.items?.length > 0 && (
								<nav className="hidden lg:flex">
									<ul className="flex list-none gap-x-12">
										{header_nav.items.map(({ link, has_submenu, submenu = [] }, index: number) => (
											<HeaderNavLink key={link?.title} link={link} has_submenu={has_submenu} submenu={submenu} index={index} />
										))}
									</ul>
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
		</HeaderContext.Provider>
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
