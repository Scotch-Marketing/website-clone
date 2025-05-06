import { useRouter } from "next/router";

export function getFirstCategory(categories = []) {
	return categories.length > 0 ? categories[0] : null;
}

export function getFormattedDate(dateString: string) {
	// Parse the date from "YYYY-MM-DD HH:MM:SS" format
	const date = new Date(dateString);

	// Format the date to "Month Day, Year"
	const options = { month: "long" as "long" };
	const monthName = date.toLocaleString("en-US", options);
	const day = date.getDate();
	const year = date.getFullYear();

	return `${monthName} ${day}, ${year}`;
}
