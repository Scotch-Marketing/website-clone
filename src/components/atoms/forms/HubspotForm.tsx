import React, { useEffect } from "react";

// TODO - Improve???

export type HubspotFormProps = {
	heading?: string;
	portal_id?: string;
	form_id?: string;
	className?: string;
	target?: string;
	onSubmit?: () => void;
};

export default function HubspotForm({
	heading = "",
	portal_id = "45913533",
	form_id = "",
	target = "hubspot-form",
	className = "",
	onSubmit,
}: HubspotFormProps) {
	useEffect(() => {
		const checkAndCreateForm = () => {
			if (!portal_id || !form_id || !window.hbspt) return;

			window.hbspt.forms.create({
				region: "na1",
				portalId: portal_id,
				formId: form_id,
				target: `#${target}`,
				// onFormReady: ($form) => {
				// 	// setHubspotFormLoaded?.(true);
				// },
				onFormSubmitted() {
					onSubmit();
				},
			});
		};

		const intervalId = setInterval(() => {
			if (window.hbspt) {
				checkAndCreateForm();
				clearInterval(intervalId);
			}
		}, 100);

		return () => clearInterval(intervalId);
	}, [form_id, target]);

	if (!portal_id || !form_id) return null;

	return (
		<div className="space-y-7">
			{heading && <div className="text-16">{heading}</div>}

			<div className={className}>
				<div id={target} />
			</div>
		</div>
	);
}
