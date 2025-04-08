import Logo from "~/components/atoms/global/Logo"; // Set your logo here
import { useState } from "react";

import dynamic from "next/dynamic";
import { Squash as Hamburger } from "hamburger-react"; // Pick your hamburger style
import Link from "next/link";
import type { WpOptions } from "~/types/wp";

const MobileNav = dynamic(() => import("~/components/organisms/global/MobileNav"));

export default function Header({ options }: { options: WpOptions }) {
	const { header_nav } = options;
	const [showMobileNav, setShowMobileNav] = useState(false);

	return (
		<>
			<header className="sticky inset-x-0 top-0 z-50 h-16 w-full bg-white lg:h-20">
				<div className="container h-full">
					<div className="flex h-full items-center justify-between space-x-12">
						{/* Left Hand Side */}
						<div className="flex space-x-12">
							{/* Logo */}
							<div className="w-24 cursor-pointer lg:w-28">
								<Link href="/" aria-label="Back to Home">
									<Logo />
								</Link>
							</div>

							{/* Header nav */}
							<div className="hidden flex-auto flex-col lg:flex">
								<nav className="flex space-x-6">
									{/* Add header nav items here */}
									{header_nav?.items?.map((item, index) => (
										<div key={index}>
											<Link href={item?.link?.url} target={item?.link?.target}>
												<span dangerouslySetInnerHTML={{ __html: item?.link?.title }} />
											</Link>
										</div>
									))}
								</nav>
							</div>
						</div>

						{/* Right Hand Side */}
						<div>
							{/* Hamburger */}
							<div>
								<div
									className="-mr-[15px] lg:hidden"
									onClick={() => setShowMobileNav(!showMobileNav)}
									onKeyUp={({ key }) => {
										if (key === "Enter") {
											setShowMobileNav(!showMobileNav);
										}
									}}
									role="button"
									tabIndex={0}
								>
									<Hamburger
										size={18}
										toggled={showMobileNav}
										label={`${showMobileNav ? "Hide menu" : "Show menu"}`}
										aria-expanded={showMobileNav}
										aria-controls="menu"
									/>
								</div>
							</div>
						</div>
					</div>
				</div>
			</header>

			{/* Mobile Nav */}
			<MobileNav showMobileNav={showMobileNav} header_nav={header_nav} setShowMobileNav={setShowMobileNav} />
		</>
	);
}
