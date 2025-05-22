import { useHeaderContext } from "~/components/organisms/global/header/Header";
import MobileSubmenu from "~/components/organisms/global/header/MobileSubmenu";
import { HeaderSubmenuItemProps } from "~/components/organisms/global/header/HeaderSubmenu";
import Icon from "~/components/atoms/Icon";
import { m, LazyMotion, domAnimation } from "motion/react";
import { useLockBodyScroll } from "@uidotdev/usehooks";
import Link from "next/link";
import React from "react";
import type { WpHeaderNav, WpLinkType } from "~/types/wp";

type MobileNavProps = {
	header_nav: WpHeaderNav;
};

export default function MobileNav({ header_nav }: MobileNavProps) {
	const { setIsMobileNavOpen } = useHeaderContext();

	// useLockBodyScroll();

	return (
		<LazyMotion features={domAnimation}>
			<m.div
				key="mobileNav"
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				exit={{ opacity: 0 }}
				transition={{
					duration: 0.3,
					ease: "easeInOut",
				}}
				className="fixed inset-x-0 top-[var(--header-height)] z-50 flex h-[calc(100vh-var(--header-height))] w-full flex-col gap-y-16 overflow-scroll bg-black lg:hidden"
			>
				<div className="w-full flex-1">
					<div className="container">
						<nav>
							<ul>
								{header_nav?.items?.map((navItem, index) => (
									<m.li
										key={navItem?.link?.title}
										initial={{ opacity: 0, x: -40 }}
										animate={{ opacity: 1, x: 0 }}
										exit={{ opacity: 0, x: -40 }}
										transition={{
											delay: 0.06 * index,
											type: "spring",
											stiffness: 100,
											damping: 20,
										}}
										className="overflow-hidden border-b border-gray-10 will-change-transform"
									>
										<MobileNavLink navItem={navItem} />
									</m.li>
								))}
							</ul>
						</nav>
					</div>
				</div>

				<div className="w-full border-t border-gray-10">
					<div className="container">
						<div className="grid grid-cols-2 gap-x-3.5 py-6">
							<Link
								href="/#"
								className="block rounded-full bg-gray-10 p-3 text-center text-[0.9375rem] font-medium leading-[1.4] tracking-[0.3px] text-white"
								onClick={() => setIsMobileNavOpen(false)}
							>
								<span dangerouslySetInnerHTML={{ __html: "Login" }} />
							</Link>

							<Link
								href="/book-a-demo/"
								className="block rounded-full bg-white p-3 text-center text-[0.9375rem] font-medium leading-[1.4] tracking-[0.3px] text-gray-10"
								onClick={() => setIsMobileNavOpen(false)}
							>
								<span dangerouslySetInnerHTML={{ __html: "Book a demo" }} />
							</Link>
						</div>
					</div>
				</div>
			</m.div>
		</LazyMotion>
	);
}

type MobileNavLinkProps = {
	navItem: {
		link: WpLinkType;
		has_submenu?: boolean;
		sub_menu?: HeaderSubmenuItemProps[];
	};
};

function MobileNavLink({ navItem }: MobileNavLinkProps) {
	const { setIsMobileNavOpen } = useHeaderContext();
	const { has_submenu = false, link } = navItem;

	const classes = "w-full py-6 text-[1rem] leading-[1.5] tracking-[0.08px]";

	return has_submenu ? (
		<MobileSubmenu navItem={navItem} buttonClasses={classes} />
	) : (
		<Link href={link?.url} target={link?.target} className="flex items-center gap-x-5" onClick={() => setIsMobileNavOpen(false)}>
			<div className={classes} dangerouslySetInnerHTML={{ __html: link?.title }} />

			<div className="flex size-[1.375rem] shrink-0 items-center justify-center rounded-full bg-white/20 text-white">
				<Icon name="arrowRight" className="w-3.5 -rotate-45" />
			</div>
		</Link>
	);
}
