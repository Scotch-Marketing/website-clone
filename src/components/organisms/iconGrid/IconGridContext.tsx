import React, { createContext, useContext, useRef } from "react";

type IconGridContextType = {
	sectionRef: React.RefObject<HTMLDivElement>;
};

const IconGridContext = createContext<IconGridContextType | null>(null);

export function IconGridProvider({ children }: { children: React.ReactNode }) {
	const sectionRef = useRef<HTMLDivElement>(null);

	return <IconGridContext.Provider value={{ sectionRef }}>{children}</IconGridContext.Provider>;
}

export const useIconGridContext = () => {
	const context = useContext(IconGridContext);

	if (!context) {
		throw new Error("useIconGridContext must be used within an IconGridProvider");
	}
	return context;
};
