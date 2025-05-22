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

	const handleMouseEnter = () => {
		if (!has_submenu) return;
		setIsSubmenuOpen(true);
		setActiveNavItem(index);
	};

	const handleMouseLeave = () => {
		if (!has_submenu) return;
		setIsSubmenuOpen(false);
		setActiveNavItem(null);
	};

	const handleFocus = () => {
		if (!has_submenu) return;
		setIsSubmenuOpen(true);
		setActiveNavItem(index);
	};

	const handleBlur = (e: React.FocusEvent) => {
		if (!has_submenu || e.currentTarget.contains(e.relatedTarget as Node)) return;
		setIsSubmenuOpen(false);
		setActiveNavItem(null);
	};

	const handleKeyDown = (e: React.KeyboardEvent) => {
		if (!has_submenu || (e.key !== "Enter" && e.key !== " ")) return;
		e.preventDefault();
		setIsSubmenuOpen(true);
		setActiveNavItem(index);
	};

	const linkClasses = "text-14 !leading-none tracking-[0.14px] transition-colors duration-200 hover:text-gray-50";

	return (
		<li
			role={has_submenu ? "menuitem" : undefined}
			aria-haspopup={has_submenu ? "true" : undefined}
			className="relative flex items-center"
			onMouseEnter={handleMouseEnter}
			onMouseLeave={handleMouseLeave}
			onFocus={handleFocus}
			onBlur={handleBlur}
		>
			{has_submenu ? (
				<>
					<button
						type="button"
						className={clsx(linkClasses, isSubmenuActive && "text-gray-50")}
						dangerouslySetInnerHTML={{ __html: title }}
						onKeyDown={handleKeyDown}
						aria-label={title}
						aria-expanded={isSubmenuActive}
					/>

					<HeaderSubmenu submenu={submenu} />
				</>
			) : (
				<NextLink href={url} target={target} className={linkClasses} dangerouslySetInnerHTML={{ __html: title }} />
			)}
		</li>
	);
}
