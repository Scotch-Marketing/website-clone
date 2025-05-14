import WpImage from "~/components/atoms/media/WpImage";
import clsx from "clsx";

import { m, useMotionValue, useTransform, useSpring, AnimatePresence, LazyMotion, domAnimation } from "motion/react";
import { useRef, useState } from "react";

function FeatureTabs(props) {
	const { features } = props;
	const [activeItem, setActiveItem] = useState(1);
	if (!features) return null;
	return (
		<LazyMotion features={domAnimation}>
			<div>
				<MobileNav items={features} activeItem={activeItem} setActiveItem={setActiveItem} />
				<FeatureImage items={features} activeItem={activeItem} />
				<Dock items={features} activeItem={activeItem} setActiveItem={setActiveItem} />
			</div>
		</LazyMotion>
	);
}

export default FeatureTabs;

function FeatureImage({ items, activeItem }) {
	const currentItem = items[activeItem];

	return (
		<div className="mx-auto aspect-[850/547] w-full max-w-[53.125rem]" style={{ perspective: "800px" }}>
			<m.div
				animate={{ rotateX: currentItem?.is_angled ? 8 : 0 }}
				transition={{
					duration: 0.6,
					ease: [0.32, 0.72, 0, 1],
				}}
				className="aspect-[850/547] w-full rounded-xl bg-black p-2.5 ring-2 ring-inset ring-gray-light sm:rounded-2xl sm:p-4"
			>
				<AnimatePresence mode="popLayout">
					<m.div
						key={currentItem?.product_shot?.url}
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						transition={{
							duration: 1,
							ease: [0.32, 0.72, 0, 1],
						}}
						className="h-full w-full rounded-lg bg-white"
					>
						<WpImage image={currentItem.product_shot} />
					</m.div>
				</AnimatePresence>
			</m.div>
		</div>
	);
}

function MobileNav({ items, activeItem, setActiveItem }) {
	return (
		<div className="mb-8 flex items-center justify-center gap-x-2 gap-y-2 pt-4 max-2xs:flex-col sm:hidden">
			{items.map((item, index) => (
				<button
					key={`mobile-nav-item-${item.label}`}
					type="button"
					onClick={() => setActiveItem(index)}
					className={clsx(
						"text-15-med rounded-md px-[0.8125rem] py-1.5 ring-1 ring-inset ring-white/[0.16] transition-colors duration-200 max-sm:text-[0.8125rem]",
						activeItem === index ? "bg-gray-10" : "bg-black/[0.84]"
					)}
				>
					{item?.label}
				</button>
			))}
		</div>
	);
}

function Dock({ items, activeItem, setActiveItem }) {
	const mouseX = useMotionValue(Infinity);

	return (
		<m.div
			onMouseMove={(e) => mouseX.set(e.pageX)}
			onMouseLeave={() => mouseX.set(Infinity)}
			className="-mt-6 flex h-16 items-end justify-center gap-x-3 max-sm:hidden"
		>
			{items.map((item, index) => (
				<DockItem mouseX={mouseX} key={`dock-item-${item.label}`} {...item} setActiveItem={setActiveItem} isActive={activeItem === index} index={index} />
			))}
		</m.div>
	);
}

function DockItem({ mouseX, label, icon, active_icon, setActiveItem, index, isActive }) {
	const ref = useRef<HTMLButtonElement>(null);

	const distance = useTransform(mouseX, (val: number) => {
		const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
		return val - bounds.x - bounds.width / 2;
	});

	const activateZone = 80;

	const widthTransform = useTransform(distance, [-activateZone, 0, activateZone], isActive ? [78, 78, 78] : [70, 78, 70]);
	const heightTransform = useTransform(distance, [-activateZone, 0, activateZone], isActive ? [78, 78, 78] : [70, 78, 70]);

	// const widthTransformIcon = useTransform(distance, [-activateZone - 20, 0, activateZone - 20], isActive ? [45, 45, 45] : [20, 45, 40]);
	// const heightTransformIcon = useTransform(distance, [-activateZone - 20, 0, activateZone - 20], isActive ? [45, 45, 45] : [40, 45, 40]);

	const springConfig = {
		mass: 0.3,
		stiffness: 250,
		damping: 20,
		restDelta: 0.001,
		restSpeed: 0.001,
	};

	const width = useSpring(widthTransform, springConfig);
	const height = useSpring(heightTransform, springConfig);

	// const widthIcon = useSpring(widthTransformIcon, springConfig);
	// const heightIcon = useSpring(heightTransformIcon, springConfig);

	return (
		<m.button
			type="button"
			ref={ref}
			style={{ width, height }}
			onMouseEnter={() => setActiveItem(index)}
			className="aspect-square relative flex max-w-[78px] items-center justify-center rounded-2xl bg-gray ring-1 ring-inset ring-white/[0.08]"
		>
			<AnimatePresence mode="wait">
				{isActive && (
					<m.div
						initial={{ opacity: 0, y: 18, x: "-50%" }}
						animate={{ opacity: 1, y: 0, x: "-50%" }}
						exit={{ opacity: 0, y: 4, x: "-50%" }}
						transition={{
							duration: 0.5,
							ease: [0.32, 0.72, 0, 1],
						}}
						className="text-15-med absolute -top-[50px] left-1/2 w-fit -translate-x-1/2 whitespace-pre rounded-md bg-black/[0.84] px-[13px] py-[0.34375rem] text-white ring-1 ring-inset ring-white/[0.07]"
					>
						{label}
					</m.div>
				)}
			</AnimatePresence>

			<m.div initial={{ opacity: 1 }} animate={{ opacity: isActive ? 1 : 0.8 }} className="grid grid-cols-1 grid-rows-1">
				<m.div
					key="active-icon"
					initial={{ opacity: 0 }}
					animate={{ opacity: isActive ? 1 : 0 }}
					transition={{
						duration: 0.3,
						ease: [0.32, 0.72, 0, 1],
					}}
					className="col-start-1 row-start-1 flex items-center justify-center"
				>
					<WpImage image={active_icon} />
				</m.div>
				<m.div
					key="inactive-icon"
					initial={{ opacity: 0 }}
					animate={{ opacity: isActive ? 0 : 1 }}
					transition={{
						duration: 0.3,
						ease: [0.32, 0.72, 0, 1],
					}}
					className="col-start-1 row-start-1 flex items-center justify-center"
				>
					<WpImage image={icon} />
				</m.div>
			</m.div>
		</m.button>
	);
}
