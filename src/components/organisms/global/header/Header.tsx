import useBreakpointCrossed from "~/hooks/useBreakpointCrossed";
import { GlobalContext } from "~/utils/context";
import Logo from "~/components/atoms/global/Logo";
import Link from "~/components/atoms/links/Link";
import ScrollHeader from "~/components/organisms/global/header/ScrollHeader";
import HeaderNavLink from "~/components/organisms/global/header/HeaderNavLink";
import MobileNav from "~/components/organisms/global/header/MobileNav";
import { AnimatePresence, LazyMotion, domAnimation, m } from "motion/react";
import clsx from "clsx";
import { useRouter } from "next/router";
import NextLink from "next/link";
import React, { createContext, useContext, useEffect, useState } from "react";

// Todo - Tidy up Header submenu and mobile nav

type HeaderProps = {
	isDark?: boolean;
};

type HeaderContextType = {
	isDark: boolean;
	isHeaderVisible: boolean;
	setIsHeaderVisible: (isHeaderVisible: boolean) => void;
	isSubmenuOpen: boolean;
	setIsSubmenuOpen: (isSubmenuOpen: boolean) => void;
	activeNavItem: number | null;
	setActiveNavItem: (activeNavItem: number | null) => void;
	handleCloseSubmenu: () => void;
	isMobileNavOpen: boolean;
	setIsMobileNavOpen: (isMobileNavOpen: boolean) => void;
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

	const [hasScrolled, setHasScrolled] = useState(false);
	const [isHeaderVisible, setIsHeaderVisible] = useState(true);
	const [isSubmenuOpen, setIsSubmenuOpen] = useState(false);
	const [activeNavItem, setActiveNavItem] = useState(null);
	const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

	const handleCloseSubmenu = () => {
		setIsSubmenuOpen(false);
		setActiveNavItem(null);
	};

	const router = useRouter();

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
					},
				}))
			: [];

	const isHomepage = router.asPath === "/";

	return (
		<HeaderContext.Provider
			value={{
				isDark,
				isHeaderVisible,
				setIsHeaderVisible,
				isSubmenuOpen,
				setIsSubmenuOpen,
				activeNavItem,
				setActiveNavItem,
				handleCloseSubmenu,
				isMobileNavOpen,
				setIsMobileNavOpen,
			}}
		>
			<ScrollHeader
				className={clsx("h-[var(--header-height)]", isDark || isMobileNavOpen ? "bg-black text-white" : "bg-white text-black")}
				hasScrolled={hasScrolled}
				setHasScrolled={setHasScrolled}
			>
				<div className="container h-full">
					<div
						className={clsx(
							"flex h-full justify-between border-b transition-colors duration-300",
							isDark || isMobileNavOpen ? "border-white/[0.11]" : "border-gray-lightest"
						)}
					>
						<div className="flex gap-x-10 lg:gap-x-[84px]">
							<NextLink href="/" aria-label="Back to Home" className="block self-center" onClick={() => setIsMobileNavOpen(false)}>
								<Logo
									className={clsx("h-[1.7365rem] w-auto", !isHomepage && "transition-opacity duration-300 hover:opacity-80")}
									isDark={!isDark && !isMobileNavOpen}
								/>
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
							<HeaderBurgerButton />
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

			<AnimatePresence>{isMobileNavOpen && <MobileNav header_nav={header_nav} />}</AnimatePresence>
		</HeaderContext.Provider>
	);
}

function HeaderBurgerButton() {
	const { isMobileNavOpen, setIsMobileNavOpen } = useHeaderContext();

	const iconProps = {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: 0.15 },
	};

	return (
		<LazyMotion features={domAnimation}>
			<button type="button" aria-label="Toggle Mobile Navigation" className="w-6" onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}>
				<AnimatePresence mode="wait">
					{isMobileNavOpen ? (
						<m.svg key="close" width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...iconProps}>
							<path d="M19.875 4.125L4.125 19.875" stroke="white" strokeWidth="1.2" strokeLinecap="square" strokeLinejoin="round" />
							<path d="M19.875 19.875L4.125 4.125" stroke="white" strokeWidth="1.2" strokeLinecap="square" strokeLinejoin="round" />
						</m.svg>
					) : (
						<m.svg key="menu" width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...iconProps}>
							<path d="M4 5H21" stroke="currentColor" />
							<path d="M4 12H21" stroke="currentColor" />
							<path d="M4 19H21" stroke="currentColor" />
						</m.svg>
					)}
				</AnimatePresence>
			</button>
		</LazyMotion>
	);
}
