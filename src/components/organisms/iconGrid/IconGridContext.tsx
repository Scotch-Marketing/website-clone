import { IconGridProps } from "~/components/organisms/iconGrid/types";
import React, { createContext, useContext, useRef } from "react";

type IconGridContextType = {
	sectionRef: React.RefObject<HTMLDivElement>;
	layout: IconGridProps["options"]["layout"];
};

const IconGridContext = createContext<IconGridContextType | null>(null);

export function IconGridProvider({ children, layout }: { children: React.ReactNode; layout: IconGridProps["options"]["layout"] }) {
	const sectionRef = useRef<HTMLDivElement>(null);

	return <IconGridContext.Provider value={{ sectionRef, layout }}>{children}</IconGridContext.Provider>;
}

export const useIconGridContext = () => {
	const context = useContext(IconGridContext);

	if (!context) {
		throw new Error("useIconGridContext must be used within an IconGridProvider");
	}
	return context;
};
