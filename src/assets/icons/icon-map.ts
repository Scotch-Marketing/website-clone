import dynamic from "next/dynamic";

import { type ComponentType } from "react";
import type { IconBaseProps, IconProps } from "~/components/atoms/Icon";

export type IconComponent = ComponentType<Partial<IconProps>>;

const createDynamicIcon = (importPath: string) => dynamic<IconBaseProps>(() => import(`./icons/${importPath}`), { ssr: false });

export const ICON_MAP = {
	arrowRight: createDynamicIcon("ArrowRight"),
	arrowDown: createDynamicIcon("ArrowDown"),
	arrowUp: createDynamicIcon("ArrowUp"),
	arrowExternal: createDynamicIcon("ArrowExternal"),
	caret: createDynamicIcon("Caret"),
	checkMark: createDynamicIcon("CheckMark"),
	magnifyingGlass: createDynamicIcon("MagnifyingGlass"),
	facebook: createDynamicIcon("Facebook"),
	linkedin: createDynamicIcon("LinkedIn"),
	x: createDynamicIcon("X"),
} as const;

export type IconName = keyof typeof ICON_MAP;
