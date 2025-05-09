import React, { createContext, useContext, useState, useCallback, useEffect } from "react";

type LegalContextType = {
	activeNavGroup: number | null;
	setActiveNavGroup: (groupIndex: number | null) => void;
	activeLegalSection: number | null;
	setActiveLegalSection: (globalIndex: number, groupIndex: number, sectionIndex: number) => void;
	getGlobalSectionIndex: (groupIndex: number) => number;
	sectionCountByGroup: number[];
};

const LegalContext = createContext<LegalContextType | undefined>(undefined);

export function LegalProvider({ children, totalSections = 0 }) {
	const [activeNavGroup, setActiveNavGroup] = useState<number | null>(null);
	const [activeLegalSection, setActiveLegalSectionState] = useState<number | null>(null);
	const [sectionCountByGroup, setSectionCountByGroup] = useState<number[]>([]);

	// Separate state for tracking if active section was set by scrolling
	const [sectionSetByScroll, setSectionSetByScroll] = useState(false);

	// Calculate global section index based on group index
	const getGlobalSectionIndex = useCallback(
		(groupIndex: number): number => sectionCountByGroup.slice(0, groupIndex).reduce((sum, count) => sum + count, 0),
		[sectionCountByGroup]
	);

	// Set active section by global index
	const setActiveLegalSection = useCallback((globalIndex: number, groupIndex: number, sectionIndex: number) => {
		setActiveLegalSectionState(globalIndex);
		setSectionSetByScroll(true);

		// Don't auto-update the active group when section changes due to scrolling
		// This keeps the navigation state separate from the content visibility state
	}, []);

	// Register section counts when component mounts
	// This should be called by each LegalGroup when it mounts
	const registerSectionCounts = useCallback((groupIndex: number, count: number) => {
		setSectionCountByGroup((prev) => {
			const newCounts = [...prev];
			newCounts[groupIndex] = count;
			return newCounts;
		});
	}, []);

	return (
		<LegalContext.Provider
			value={{
				activeNavGroup,
				setActiveNavGroup,
				activeLegalSection,
				setActiveLegalSection,
				getGlobalSectionIndex,
				sectionCountByGroup,
				registerSectionCounts,
			}}
		>
			{children}
		</LegalContext.Provider>
	);
}

export function useLegalContext() {
	const context = useContext(LegalContext);
	if (context === undefined) {
		throw new Error("useLegalContext must be used within a LegalProvider");
	}
	return context;
}
