import useBreakpointCrossed from "~/hooks/useBreakpointCrossed";
import React, { createContext, useContext, useState } from "react";

type LegalContextType = {
	activeNavGroup: number | null;
	setActiveNavGroup: (group: number | null) => void;
	activeNavLink: number;
	setActiveNavLink: (link: number) => void;
	activeLegalGroup: number;
	setActiveLegalGroup: (group: number) => void;
	activeLegalSection: string;
	setActiveLegalSection: (section: string) => void;
	isManualScrolling: boolean;
	setIsManualScrolling: (isScrolling: boolean) => void;
	isBreakpointCrossed: boolean;
};

const LegalContext = createContext<LegalContextType | undefined>(undefined);

export function useLegalContext() {
	const context = useContext(LegalContext);

	if (context === undefined) {
		throw new Error("useLegalContext must be used within a LegalProvider");
	}
	return context;
}

export function LegalProvider({ children }: { children: React.ReactNode }) {
	const [activeNavGroup, setActiveNavGroup] = useState<number | null>(null);
	const [activeNavLink, setActiveNavLink] = useState(0);
	const [activeLegalGroup, setActiveLegalGroup] = useState(0);
	const [activeLegalSection, setActiveLegalSection] = useState("");
	const [isManualScrolling, setIsManualScrolling] = useState(true);

	const isBreakpointCrossed = useBreakpointCrossed(1024);

	return (
		<LegalContext.Provider
			value={{
				activeNavGroup,
				setActiveNavGroup,
				activeNavLink,
				setActiveNavLink,
				activeLegalGroup,
				setActiveLegalGroup,
				activeLegalSection,
				setActiveLegalSection,
				isManualScrolling,
				setIsManualScrolling,
				isBreakpointCrossed,
			}}
		>
			{children}
		</LegalContext.Provider>
	);
}
