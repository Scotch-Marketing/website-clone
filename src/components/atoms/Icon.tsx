import { type SVGProps } from "react";
import type { ICON_MAP, IconName } from "~/assets/icons/icon-map";

export type IconBaseProps = Omit<IconProps, "name">;

export interface IconProps extends SVGProps<SVGSVGElement> {
	name: IconName;
}

function Icon({ name, ...props }: IconProps) {
	if (!name) return null;
	const IconComponent = ICON_MAP[name];
	if (!IconComponent) return null;

	return <IconComponent {...props} />;
}

export default Icon;
