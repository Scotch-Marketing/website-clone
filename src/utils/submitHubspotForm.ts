type HubspotFormField = {
	name: string;
	value: string;
};

type SubmitHubspotFormParams = {
	portalId: string;
	formId: string;
	fields: HubspotFormField[];
};

async function submitHubspotForm({ portalId, formId, fields }: SubmitHubspotFormParams) {
	const hutk = typeof document !== "undefined" ? document.cookie.match(/hubspotutk=([^;]+)/)?.[1] : undefined;

	const response = await fetch(`https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formId}`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({
			fields: fields.map((field) => ({
				objectTypeId: "0-1",
				...field,
			})),
			context: {
				pageUri: typeof window !== "undefined" ? window.location.href : "",
				pageName: typeof document !== "undefined" ? document.title : "",
				...(hutk ? { hutk } : {}),
			},
		}),
	});

	if (!response.ok) {
		const errorData = await response.json().catch(() => null);
		throw new Error(errorData?.message || `HubSpot form submission failed: ${response.status}`);
	}

	return response.json();
}

export default submitHubspotForm;
