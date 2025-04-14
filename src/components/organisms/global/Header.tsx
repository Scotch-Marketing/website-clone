import Logo from "~/components/atoms/global/Logo"; // Set your logo here
import LinkGroup from "~/components/molecules/LinkGroup";
import ScrollHeader from "~/components/organisms/global/ScrollHeader";
import Link from "next/link";
import { useState } from "react";

export default function Header({ options }) {
	const { header_buttons } = options;

	const [hasScrolled, setHasScrolled] = useState(false);

	return (
		<ScrollHeader className="header-height bg-black" hasScrolled={hasScrolled} setHasScrolled={setHasScrolled}>
			<div className="container h-full">
				<div className="flex h-full items-center justify-between border-b border-white/[0.11]">
					<Link href="/" aria-label="Back to Home">
						<Logo className="h-[1.7365rem] w-auto" />
					</Link>

					<LinkGroup links={header_buttons.links} />
				</div>
			</div>
		</ScrollHeader>
	);
}
