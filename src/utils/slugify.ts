export default function generateSlug(text = ""): string {
	if (!text) return "";

	return text
		.toLowerCase()
		.replace(/[^a-z0-9\s-]/g, "")
		.trim()
		.replace(/\s+/g, "-")
		.replace(/--+/g, "-");
}
