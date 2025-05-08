import useBreakpointCrossed from "~/hooks/useBreakpointCrossed";
import Icon from "~/components/atoms/Icon";
import WpImage, { ImageProps } from "~/components/atoms/media/WpImage";
import { AnimatePresence, domAnimation, LazyMotion, m } from "motion/react";
import clsx from "clsx";
import React, { useState } from "react";

type TextLinkAssetSwitcherProps = {
	heading?: string;
	items?: {
		label?: string;
		image?: ImageProps;
	}[];
};

export default function TextLinkAssetSwitcher({ heading = "", items = [] }: TextLinkAssetSwitcherProps) {
	const [activeItem, setActiveItem] = useState<number>(0);
	const isMobile = useBreakpointCrossed(768);

	const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
		setActiveItem(parseInt(event.target.value, 10));
	};

	if (items.length === 0) return null;

	return (
		<div className="flex flex-col rounded-[0.625rem] bg-gray-5 md:flex-row">
			<div className="flex w-full shrink-0 flex-col justify-between gap-y-5 px-6 pt-6 md:w-1/3 md:gap-y-10 md:p-8 lg:p-14">
				<h2 className="text-h4 text-white" dangerouslySetInnerHTML={{ __html: heading }} />

				{isMobile ? (
					<select onChange={handleChange} className="form-select-bordered form-select w-full">
						{items.map(({ label }, index) => (
							<option key={`mobileNavLabel-${index}`} value={index}>
								{label}
							</option>
						))}
					</select>
				) : (
					<ul className="space-y-2.5 lg:space-y-4">
						{items.map(({ label }, index) => (
							<li key={`navLabel-${index}`}>
								<button
									type="button"
									aria-label="Switch asset nav link"
									className="group inline-flex items-center gap-x-1.5"
									onClick={() => setActiveItem(index)}
								>
									{label && (
										<span
											className={clsx(
												"text-18 text-[#FCFCFC] transition-opacity duration-300 group-hover:opacity-75",
												activeItem === index ? "!opacity-100" : "opacity-50"
											)}
											dangerouslySetInnerHTML={{ __html: label }}
										/>
									)}

									<span
										className={clsx(
											"w-4 shrink-0 text-orange transition-[transform,opacity] duration-300 group-hover:translate-x-0 group-hover:opacity-100",
											activeItem === index ? "translate-x-0 opacity-100" : "-translate-x-0.5 opacity-0"
										)}
									>
										<Icon name="arrowRight" />
									</span>
								</button>
							</li>
						))}
					</ul>
				)}
			</div>

			<LazyMotion features={domAnimation}>
				<div className="flex flex-1 items-center">
					<AnimatePresence mode="popLayout">
						{items.map(
							({ image }, index) =>
								activeItem === index && (
									<m.div
										key={`asset-${index}`}
										initial={{ opacity: 0, x: -32 }}
										animate={{ opacity: 1, x: 0 }}
										exit={{ opacity: 0, x: 32 }}
										transition={{
											type: "spring",
											stiffness: 250,
											damping: 40,
											mass: 0.6,
										}}
										className="will-change-transform"
									>
										<WpImage image={image} />
									</m.div>
								)
						)}
					</AnimatePresence>
				</div>
			</LazyMotion>
		</div>
	);
}
