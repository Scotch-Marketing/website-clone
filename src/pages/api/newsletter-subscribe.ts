import type { NextApiRequest, NextApiResponse } from "next";

const PORTAL_ID = "45913533";
const FORM_GUID = "6b073306-98e4-49f6-92e1-37eff487cf39";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
	if (req.method !== "POST") {
		return res.status(405).json({ message: "Method not allowed" });
	}

	const { email, context } = req.body as { email?: string; context?: Record<string, string> };

	if (!email || typeof email !== "string" || !email.trim()) {
		return res.status(400).json({ message: "Email is required." });
	}

	const payload = {
		fields: [
			{
				objectTypeId: "0-1",
				name: "email",
				value: email.trim(),
			},
		],
		context: context || {},
	};

	try {
		const response = await fetch(`https://api.hsforms.com/submissions/v3/integration/submit/${PORTAL_ID}/${FORM_GUID}`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(payload),
		});

		const data = await response.json().catch(() => ({}));

		if (!response.ok) {
			// Log HubSpot error response for debugging on the server
			// eslint-disable-next-line no-console
			console.error("HubSpot submission failed:", {
				status: response.status,
				body: data,
			});
			return res.status(response.status).json({ message: data?.message || "HubSpot submission failed." });
		}

		return res.status(200).json({ message: "Thanks for subscribing!" });
	} catch (error) {
		// eslint-disable-next-line no-console
		console.error("Network error submitting to HubSpot:", error);
		return res.status(500).json({ message: "Network error submitting to HubSpot." });
	}
}
