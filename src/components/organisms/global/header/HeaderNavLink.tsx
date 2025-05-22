import { useHeaderContext } from "~/components/organisms/global/header/Header";
import { WpLinkType } from "~/types/wp";
import HeaderSubmenu, { HeaderSubmenuItemProps } from "~/components/organisms/global/header/HeaderSubmenu";
import clsx from "clsx";
import NextLink from "next/link";
import React from "react";

type HeaderNavLinkProps = {
	link: WpLinkType;
	has_submenu: boolean;
	submenu: HeaderSubmenuItemProps[];
	index: number;
};

export default function HeaderNavLink({ link, has_submenu = false, submenu = [], index }: HeaderNavLinkProps) {
	const { title, url, target = "_self" } = link;
	const { isSubmenuOpen, setIsSubmenuOpen, activeNavItem, setActiveNavItem } = useHeaderContext();

	const isSubmenuActive = isSubmenuOpen && activeNavItem === index;

	const handleClick = () => {
		if (activeNavItem === index) {
			setIsSubmenuOpen(false);
			setActiveNavItem(null);
		} else {
			setIsSubmenuOpen(true);
			setActiveNavItem(index);
		}
	};

	const linkClasses = "text-14 !leading-none tracking-[0.14px] transition-colors duration-200 hover:text-gray-50";

	return (
		<li className="relative flex items-center">
			{has_submenu ? (
				<>
					<button
						type="button"
						aria-label="Toggle submneu drop down"
						className={clsx(linkClasses, isSubmenuActive && "text-gray-50")}
						dangerouslySetInnerHTML={{ __html: title }}
						onClick={handleClick}
					/>

					<HeaderSubmenu submenu={submenu} />
				</>
			) : (
				<NextLink href={url} target={target} className={linkClasses} dangerouslySetInnerHTML={{ __html: title }} />
			)}
		</li>
	);
}
