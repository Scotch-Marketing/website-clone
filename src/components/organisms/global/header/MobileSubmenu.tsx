import { useHeaderContext } from "~/components/organisms/global/header/Header";
import WpImage from "~/components/atoms/media/WpImage";
import Icon from "~/components/atoms/Icon";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import clsx from "clsx";
import React, { useState } from "react";

type MobileSubmenuProps = {
	navItem: any;
	buttonClasses?: string;
};

export default function MobileSubmenu({ navItem, buttonClasses = "" }: MobileSubmenuProps) {
	const { setIsMobileNavOpen } = useHeaderContext();
	const [isMobileSubmenuOpen, setIsMobileSubmenuOpen] = useState(false);

	// console.log(navItem);

	const transition = { duration: 0.3, ease: [0.5, 0.16, 0.1, 1] };

	const contentInitial = {
		height: 0,
		opacity: 0,
	};

	const contentAnimate = {
		height: "auto",
		opacity: 1,
	};

	return (
		<div>
			<button
				type="button"
				aria-label="Toggle submenu"
				className={clsx("flex items-center gap-x-3 text-left", buttonClasses)}
				onClick={() => setIsMobileSubmenuOpen(!isMobileSubmenuOpen)}
			>
				<div className="flex-1">{navItem?.link?.title}</div>

				<div
					className={clsx("flex size-[1.375rem] shrink-0 items-center justify-center transition-transform duration-200", isMobileSubmenuOpen && "rotate-180")}
				>
					<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 12 7" fill="none" className="w-2.5 text-gray-40">
						<path d="M11 1L6 6L1 1" stroke="currentColor" strokeWidth="1.28" strokeLinecap="square" />
					</svg>
				</div>
			</button>

			<AnimatePresence>
				{/* Todo - border in the correct place */}
				{isMobileSubmenuOpen && (
					<motion.div initial={contentInitial} animate={contentAnimate} exit={contentInitial} transition={transition} className="border-t border-gray-10">
						{navItem?.submenu?.map(({ icon, link }) => (
							<Link key={link?.title} href={link?.url} className="group relative block" onClick={() => setIsMobileNavOpen(false)}>
								<div className="flex items-center gap-x-5 px-2.5 py-4">
									<div className="flex flex-1 items-center gap-x-3">
										<WpImage image={icon} className="w-[1.375rem] shrink-0" />

										<div className="text-[1rem] leading-[1.5] tracking-[0.08px]" dangerouslySetInnerHTML={{ __html: link?.title }} />
									</div>

									<div className="flex size-[1.375rem] shrink-0 items-center justify-center">
										<Icon name="arrowRight" className="w-3.5 -rotate-45" />
									</div>
								</div>
							</Link>
						))}
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}
