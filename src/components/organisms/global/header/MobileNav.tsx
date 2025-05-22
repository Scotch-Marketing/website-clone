import { GlobalContext } from "~/utils/context";
import { useHeaderContext } from "~/components/organisms/global/header/Header";
import { HeaderSubmenuItemProps } from "~/components/organisms/global/header/HeaderSubmenu";
import Icon from "~/components/atoms/Icon";
import { m, LazyMotion, domAnimation } from "motion/react";
import { useLockBodyScroll } from "@uidotdev/usehooks";
import Link from "next/link";
import dynamic from "next/dynamic";
import clsx from "clsx";
import React, { useContext } from "react";
import type { WpLinkType } from "~/types/wp";

const MobileSubmenu = dynamic(() => import("~/components/organisms/global/header/MobileSubmenu"));

export default function MobileNav() {
	const [context] = useContext(GlobalContext);
	const { options = {} } = context || {};
	const { header_buttons = { links: [] }, header_nav = { items: [] } } = options;

	const { setIsMobileNavOpen } = useHeaderContext();

	useLockBodyScroll();

	const headerLinks = header_buttons?.links?.length > 0 ? header_buttons.links.map((item: { link: { link: WpLinkType } }) => item.link.link) : [];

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
				className="fixed inset-x-0 top-[var(--header-height)] z-50 flex h-[calc(100dvh-var(--header-height))] w-full flex-col gap-y-16 overflow-scroll bg-black lg:hidden"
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
							{headerLinks.map(({ url, title, target = "_self" }, index) => (
								<Link
									key={title}
									href={url}
									target={target}
									className={clsx(
										"block rounded-full p-3 text-center text-[0.9375rem] font-medium leading-[1.4] tracking-[0.3px]",
										index === 0 ? "bg-gray-10 text-white" : "bg-white text-gray-10"
									)}
									onClick={() => setIsMobileNavOpen(false)}
								>
									<span dangerouslySetInnerHTML={{ __html: title }} />
								</Link>
							))}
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
