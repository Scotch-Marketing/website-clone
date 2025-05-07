import Logo from "~/components/atoms/global/Logo"; // Set your logo here
import LinkGroup from "~/components/molecules/LinkGroup";
import ScrollHeader from "~/components/organisms/global/ScrollHeader";
import Link from "next/link";
import { useState, useEffect } from "react";
import clsx from "clsx";

export default function Header({ options, pageOptions }) {
	const { header_buttons, header_nav } = options;
	const [hasScrolled, setHasScrolled] = useState(false);

	const [isDark, setIsDark] = useState(pageOptions?.header_background_color === "black" || !pageOptions);

	useEffect(() => {
		setIsDark(pageOptions?.header_background_color === "black" || !pageOptions);
	}, [pageOptions]);

	const headerLinks = {
		links: header_buttons.links.map((item) => ({
			link: {
				link: item.link.link,
				type: item.link.type,
				button: {
					...item.link.button,
					background_color: isDark ? "white" : "black",
				},
			},
		})),
	};

	return (
		<ScrollHeader
			className={clsx("header-height", isDark ? "bg-black text-white" : "bg-white text-black")}
			hasScrolled={hasScrolled}
			setHasScrolled={setHasScrolled}
		>
			<div className="container h-full">
				<div className={clsx("flex h-full items-center justify-between border-b", isDark ? "border-white/[0.11]" : "border-gray-lightest")}>
					<div className="flex items-center gap-x-10 lg:gap-x-[84px]">
						<Link href="/" aria-label="Back to Home">
							<Logo className="h-[1.7365rem] w-auto" isDark={!isDark} />
						</Link>

						{header_nav?.items?.length > 0 && (
							<nav className="hidden lg:flex lg:items-center lg:gap-x-[47px]">
								{header_nav.items.map(({ link }) => (
									<Link key={link.url} href={link.url} aria-label={link.title} className="text-14 !leading-none !tracking-[0.00875rem]">
										{link.title}
									</Link>
								))}
							</nav>
						)}
					</div>

					<LinkGroup {...headerLinks} />
				</div>
			</div>
		</ScrollHeader>
	);
}
