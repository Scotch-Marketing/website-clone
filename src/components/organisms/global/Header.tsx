import Logo from "~/components/atoms/global/Logo"; // Set your logo here
import LinkGroup from "~/components/molecules/LinkGroup";
import ScrollHeader from "~/components/organisms/global/ScrollHeader";
import Link from "next/link";
import { useState } from "react";

export default function Header({ options }) {
	const { header_buttons, header_nav } = options;
	const [hasScrolled, setHasScrolled] = useState(false);

	console.log(header_nav?.items);

	return (
		<ScrollHeader className="header-height bg-black" hasScrolled={hasScrolled} setHasScrolled={setHasScrolled}>
			<div className="container h-full">
				<div className="flex h-full items-center justify-between border-b border-white/[0.11]">
					<div className="flex items-center gap-x-10 lg:gap-x-[84px]">
						<Link href="/" aria-label="Back to Home">
							<Logo className="h-[1.7365rem] w-auto" />
						</Link>

						{header_nav?.items?.length > 0 && (
							<nav className="hidden lg:flex lg:items-center lg:gap-x-[47px]">
								{header_nav.items.map(({ link }) => (
									<Link key={link.url} href={link.url} aria-label={link.title} className="text-14 !leading-none !tracking-[0.00875rem] text-white">
										{link.title}
									</Link>
								))}
							</nav>
						)}
					</div>

					<LinkGroup links={header_buttons.links} />
				</div>
			</div>
		</ScrollHeader>
	);
}
