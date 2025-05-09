import React, { createContext, useContext, useState } from "react";

type LegalContextType = {
	activeNavGroup: number;
	setActiveNavGroup: (group: number) => void;
	activeNavLink: number;
	setActiveNavLink: (link: number) => void;
	activeLegalGroup: number;
	setActiveLegalGroup: (group: number) => void;
	activeLegalSection: number;
	setActiveLegalSection: (section: number) => void;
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
	const [activeNavGroup, setActiveNavGroup] = useState(0);
	const [activeNavLink, setActiveNavLink] = useState(0);
	const [activeLegalGroup, setActiveLegalGroup] = useState(0);
	const [activeLegalSection, setActiveLegalSection] = useState(0);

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
			}}
		>
			{children}
		</LegalContext.Provider>
	);
}
