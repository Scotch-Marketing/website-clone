import React from "react";
import { useHubspotForm } from "next-hubspot";

export type HubspotFormProps = {
	portal_id?: string;
	form_id: string;
	className?: string;
	target?: string;
	onSubmit?: () => void;
	region?: string;
	loading?: React.ReactNode;
	errorMessage?: React.ReactNode;
};

export default function HubspotForm({
	portal_id = "45913533",
	form_id,
	target = "hubspot-form",
	className = "",
	onSubmit,
	region = "na1",
	loading,
	errorMessage,
}: HubspotFormProps) {
	const { isFormCreated, isError, error } = useHubspotForm({
		portalId: portal_id,
		formId: form_id,
		target: `#${target}`,
		region,
		onFormSubmitted: onSubmit,
	});

	// Show error for missing required props or HubSpot form errors
	if (!portal_id || !form_id || isError) {
		if (isError) {
			console.error("HubSpot form error:", error);
		}
		return <div className={className}>{errorMessage || <div>Error loading form. Please try again later.</div>}</div>;
	}

	return (
		<div className={className}>
			<div id={target} />
			{!isFormCreated && (loading || <div>Loading...</div>)}
		</div>
	);
}
