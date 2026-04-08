declare global {
	interface Window {
		fbq?: (...args: unknown[]) => void;
	}
}

import highlightTextContent from "~/utils/highlightTextContent";
import submitHubspotForm from "~/utils/submitHubspotForm";
import US_STATES from "~/utils/states";
import { WpLinkType } from "~/types/wp";
import Logo from "~/components/atoms/global/Logo";
import Author from "~/components/molecules/Author";
import WpImage, { ImageProps } from "~/components/atoms/media/WpImage";
import Button from "~/components/atoms/links/Button";
import Icon from "~/components/atoms/Icon";
import { domAnimation, LazyMotion, m } from "motion/react";
import clsx from "clsx";
import Link from "next/link";
import React, { useState, useEffect } from "react";

declare global {
	// eslint-disable-next-line no-unused-vars
	interface Window {
		fbq?: (...args: unknown[]) => void;
	}
}

type DemoProps = {
	text_card: TextCardProps;
	testimonial: TestimonialProps;
	form_container: FormContainerProps;
};

export default function Demo({ text_card, testimonial, form_container }: DemoProps) {
	return (
		<section className="flex h-screen flex-col">
			<div className="container !box-border flex !w-full !max-w-[80rem] flex-1 flex-col justify-center py-10 md:py-16 lg:py-[4.25rem]">
				<div className="relative w-full">
					<div className="relative z-10 flex flex-col gap-16 md:flex-row md:gap-5">
						<div className="flex w-full flex-col gap-y-10 pr-3 sm:gap-y-12 md:w-1/2 md:max-w-[35rem] lg:gap-y-16 lg:pr-4 xl:gap-y-20">
							<Link href="/" aria-label="Back to Home" className="block transition-opacity duration-300 hover:opacity-80">
								<Logo className="w-28" />
							</Link>

							<TextCard {...text_card} className="w-full max-w-[27.625rem]" />

							<Testimonial {...testimonial} />
						</div>

						<FormContainer {...form_container} className="flex-1" />
					</div>

					<LazyMotion features={domAnimation}>
						<m.div
							initial={{ opacity: 0, x: -100 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ stiffness: 60, damping: 20, duration: 1.2 }}
							className="absolute -bottom-44 -left-10 aspect-[470/590] w-96 max-md:hidden xl:-bottom-52 xl:-left-36 xl:w-[29.375rem]"
						>
							<WpImage image={{ url: "/images/demo-bottle.png", alt: "Demo Bottle" }} fill />
						</m.div>
					</LazyMotion>
				</div>
			</div>
		</section>
	);
}

// --- Text Card ---

type TextCardProps = {
	heading: string;
	list?: {
		list_item?: string;
	}[];
	className?: string;
};

function TextCard({ heading, list = [], className }: TextCardProps) {
	return (
		<div className={clsx("space-y-6 md:space-y-8 lg:space-y-12", className)}>
			<h1 className="text-h2" dangerouslySetInnerHTML={{ __html: heading }} />

			{list.length > 0 && (
				<ul className="space-y-3">
					{list.map(
						({ list_item = "" }, index) =>
							list_item && (
								<li key={`listItem-${index}`} className="text-18 flex items-start gap-x-2 text-white sm:gap-x-2.5 lg:gap-x-4">
									<div className="mt-[0.1875rem] flex size-4 shrink-0 items-center justify-center rounded-md bg-orange text-black lg:mt-[0.3125rem]">
										<Icon name="checkMark" />
									</div>

									<span className="flex-1" dangerouslySetInnerHTML={{ __html: list_item }} />
								</li>
							)
					)}
				</ul>
			)}
		</div>
	);
}

// --- Testimonial ---

type TestimonialProps = {
	quote?: string;
	author?: {
		avatar?: ImageProps;
		name?: string;
		job_role?: string;
	};
};

function Testimonial({ quote = "", author = {} }: TestimonialProps) {
	if (!quote) return null;

	return (
		<div className="space-y-6 border-t border-gray-20 pt-6 md:pt-8 lg:space-y-10 lg:px-8 lg:py-12 xl:space-y-16 xl:px-10 xl:py-[3.375rem]">
			{quote && <p className="text-20 !leading-[1.45] text-white md:!leading-[1.3]" dangerouslySetInnerHTML={{ __html: quote }} />}

			<Author {...author} />
		</div>
	);
}

// --- Form Container (3-step flow) ---

type DemoFormData = {
	firstname: string;
	lastname: string;
	email: string;
	phone: string;
	company: string;
	state: string;
};

type FormStep = "form" | "sms-optin" | "success";

type FormContainerProps = {
	form?: {
		heading?: string;
		content?: string;
		hubspot_form?: { portal_id?: string; form_id: string };
	};
	success?: SuccessProps;
	className?: string;
};

function FormContainer({ form, success, className = "" }: FormContainerProps) {
	const [step, setStep] = useState<FormStep>("form");

	useEffect(() => {
		const param = new URLSearchParams(window.location.search).get("step");
		if (param === "sms-optin" || param === "success") setStep(param);
	}, []);
	const [formData, setFormData] = useState<DemoFormData>({
		firstname: "",
		lastname: "",
		email: "",
		phone: "",
		company: "",
		state: "",
	});

	return (
		<div className={className}>
			{step === "form" && (
				<DemoForm
					heading={form?.heading}
					content={form?.content}
					hubspot_form={form?.hubspot_form}
					formData={formData}
					setFormData={setFormData}
					onComplete={() => setStep("sms-optin")}
				/>
			)}
			{step === "sms-optin" && <SmsOptIn email={formData.email} onComplete={() => setStep("success")} onSkip={() => setStep("success")} />}
			{step === "success" && <Success {...success} firstname={formData.firstname} />}
		</div>
	);
}

// --- Helpers ---

const TRACKING_PARAMS = ["utm_source", "utm_campaign", "utm_medium", "utm_content", "utm_term", "gclid", "fbclid"];

function getTrackingParams(): { name: string; value: string }[] {
	if (typeof window === "undefined") return [];
	const params = new URLSearchParams(window.location.search);
	return TRACKING_PARAMS.map((key) => {
		const value = params.get(key) || sessionStorage.getItem(key);
		return value ? { name: key, value } : null;
	}).filter(Boolean);
}

function formatPhoneNumber(value: string): string {
	const digits = value.replace(/\D/g, "");
	if (digits.length <= 3) return digits;
	if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
	return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
}

// --- Demo Form ---

type DemoFormProps = {
	heading?: string;
	content?: string;
	hubspot_form?: { portal_id?: string; form_id: string };
	formData: DemoFormData;
	setFormData: React.Dispatch<React.SetStateAction<DemoFormData>>;
	onComplete: () => void;
};

function DemoForm({ heading = "", content = "", hubspot_form, formData, setFormData, onComplete }: DemoFormProps) {
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [errors, setErrors] = useState<Partial<Record<keyof DemoFormData, string>>>({});
	const [submitError, setSubmitError] = useState("");

	const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
		const { name, value } = e.target;
		const formattedValue = name === "phone" ? formatPhoneNumber(value) : value;
		setFormData((prev) => ({ ...prev, [name]: formattedValue }));
		if (errors[name as keyof DemoFormData]) {
			setErrors((prev) => {
				const next = { ...prev };
				delete next[name as keyof DemoFormData];
				return next;
			});
		}
	};

	const validate = (): boolean => {
		const newErrors: Partial<Record<keyof DemoFormData, string>> = {};
		if (!formData.firstname.trim()) newErrors.firstname = "First name is required";
		if (!formData.lastname.trim()) newErrors.lastname = "Last name is required";
		if (!formData.email.trim()) newErrors.email = "Email is required";
		else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Please enter a valid email";
		const phoneDigits = formData.phone.replace(/\D/g, "");
		if (!phoneDigits) newErrors.phone = "Phone number is required";
		else if (phoneDigits.length < 10) newErrors.phone = "Please enter a valid 10-digit phone number";
		if (!formData.company.trim()) newErrors.company = "Store name is required";
		if (!formData.state) newErrors.state = "Please select a state";
		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!validate()) return;

		setIsSubmitting(true);
		setSubmitError("");

		try {
			await submitHubspotForm({
				portalId: hubspot_form?.portal_id || "45913533",
				formId: "e6dde3aa-f437-4b7f-a877-07bb70db68a1",
				fields: [
					{ name: "firstname", value: formData.firstname },
					{ name: "lastname", value: formData.lastname },
					{ name: "email", value: formData.email },
					{ name: "phone", value: formData.phone },
					{ name: "company", value: formData.company },
					{ name: "state", value: formData.state },
					...getTrackingParams(),
				],
			});
			if (typeof window !== "undefined" && typeof window.fbq === "function") {
				window.fbq("track", "Lead");
			}
			onComplete();
		} catch {
			setSubmitError("Something went wrong. Please try again.");
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<form
			onSubmit={handleSubmit}
			className="flex h-full flex-col gap-y-6 rounded-lg bg-gray-10 p-6 md:min-h-[42.5rem] md:rounded-[0.625rem] md:p-8 lg:gap-y-8 lg:p-12 xl:gap-y-9 xl:px-[3.75rem] xl:py-20"
		>
			<div className="space-y-3">
				<h2 className="text-28-heading" dangerouslySetInnerHTML={{ __html: heading }} />

				<p
					className="text-16 w-full text-white/60 md:max-w-[25rem]"
					dangerouslySetInnerHTML={{ __html: highlightTextContent(content, "text-white font-medium") }}
				/>
			</div>

			<div className="flex flex-1 flex-col gap-y-5 xl:gap-y-7">
				<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:gap-7">
					<FormField label="First Name" name="firstname" value={formData.firstname} onChange={handleChange} error={errors.firstname} required />
					<FormField label="Last Name" name="lastname" value={formData.lastname} onChange={handleChange} error={errors.lastname} required />
				</div>

				<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:gap-7">
					<FormField label="Email" name="email" type="email" value={formData.email} onChange={handleChange} error={errors.email} required />
					<FormField label="Phone Number" name="phone" type="tel" value={formData.phone} onChange={handleChange} error={errors.phone} required />
				</div>

				<FormField label="Store name" name="company" value={formData.company} onChange={handleChange} error={errors.company} required />

				<div>
					<label htmlFor="state" className="text-14 mb-1 block text-white/60">
						State<span className="text-orange">*</span>
					</label>
					<select id="state" name="state" value={formData.state} onChange={handleChange} className="sch-form-select select-default w-full">
						<option value="">Please Select</option>
						{US_STATES.map((s) => (
							<option key={s.value} value={s.value}>
								{s.label}
							</option>
						))}
					</select>
					{errors.state && <p className="mt-1 text-xs text-orange">{errors.state}</p>}
				</div>

				{submitError && <p className="text-sm text-orange">{submitError}</p>}

				<button type="submit" disabled={isSubmitting} className="mt-auto block w-full disabled:cursor-not-allowed disabled:opacity-50">
					<Button button={{ icon: "arrow", size: "large" }} link={{ title: isSubmitting ? "Submitting..." : "Book Your Demo" }} />
				</button>
			</div>
		</form>
	);
}

// --- Form Field ---

function FormField({
	label,
	name,
	type = "text",
	value,
	onChange,
	error,
	required,
}: {
	label: string;
	name: string;
	type?: string;
	value: string;
	onChange: (_e: React.ChangeEvent<HTMLInputElement>) => void;
	error?: string;
	required?: boolean;
}) {
	return (
		<div>
			<label htmlFor={name} className="text-14 mb-1 block text-white/60">
				{label}
				{required && <span className="text-orange">*</span>}
			</label>
			<input id={name} type={type} name={name} value={value} onChange={onChange} className="sch-form-input" />
			{error && <p className="mt-1 text-xs text-orange">{error}</p>}
		</div>
	);
}

// --- SMS Opt-In ---

type SmsOptInProps = {
	email: string;
	onComplete: () => void;
	onSkip: () => void;
};

function SmsOptIn({ email, onComplete, onSkip }: SmsOptInProps) {
	const [consent, setConsent] = useState(false);
	const [isSubmitting, setIsSubmitting] = useState(false);

	const handleSubmit = async () => {
		if (!consent) return;
		setIsSubmitting(true);

		try {
			await submitHubspotForm({
				portalId: "45913533",
				formId: "746ad3fc-01fb-4c89-8bd6-25d69199d0d8",
				fields: [
					{ name: "email", value: email },
					{ name: "sms_opt_in_status", value: "subscribed" },
				],
			});
		} catch {
			// SMS opt-in is non-critical; proceed regardless
		}

		onComplete();
	};

	return (
		<div className="flex h-full flex-col items-center justify-center gap-y-6 rounded-lg bg-gray-10 p-6 text-center md:min-h-[42.5rem] md:rounded-[0.625rem] md:p-8 lg:gap-y-8 lg:p-12 xl:px-[3.75rem] xl:py-20">
			<div className="w-full max-w-md space-y-8">
				<div className="space-y-3">
					<h2 className="text-28-heading">Do you like to text?</h2>
					<p className="text-16 text-white/60">Schedule your demo and speak to a Scotch expert via SMS.</p>
				</div>

				<div className="sch-form-checkbox text-left">
					<input type="checkbox" id="sms-consent" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
					{/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
					<label htmlFor="sms-consent">I agree to receive SMS from Scotch POS about demo scheduling. Message frequency may vary. Msg &amp; data rates may apply. Reply STOP to opt out or HELP for assistance. <a href="https://scotchpos.com/privacy-policy/">Privacy Policy</a> and <a href="https://scotchpos.com/terms-and-conditions/">Terms &amp; Conditions</a>.</label>
				</div>

				<div className="space-y-4">
					<button
						type="button"
						onClick={handleSubmit}
						disabled={!consent || isSubmitting}
						className="block w-full disabled:cursor-not-allowed disabled:opacity-50"
					>
						<Button button={{ icon: "arrow", size: "large" }} link={{ title: isSubmitting ? "Submitting..." : "Opt in to SMS" }} />
					</button>

					<button type="button" onClick={onSkip} className="text-14 w-full text-white/60 transition-colors duration-200 hover:text-white">
						No thanks
					</button>
				</div>
			</div>
		</div>
	);
}

// --- Success ---

type SuccessProps = {
	icon?: ImageProps;
	heading?: string;
	link?: WpLinkType;
	image?: ImageProps;
	firstname?: string;
};

function Success({ icon, heading = "", link, image, firstname }: SuccessProps) {
	const personalizedHeading = firstname ? heading.replace("{{name}}", firstname) : heading;

	return (
		<div className="flex h-full flex-col rounded-lg bg-gray-10 md:rounded-[0.625rem]">
			<div className="flex flex-1 flex-col justify-center px-6 py-10 md:p-8 lg:p-12 xl:p-[3.75rem]">
				<div className="flex flex-col items-center text-center">
					{icon?.url && <WpImage image={icon} className="mb-5 w-8 lg:mb-7" />}

					{personalizedHeading && (
						<h2
							className="text-h5 text-gray-40"
							dangerouslySetInnerHTML={{ __html: highlightTextContent(personalizedHeading, "text-white block") }}
						/>
					)}

					{link?.url && (
						<Link href={link.url} className="mt-5 inline-block lg:mt-7">
							<Button button={{ background_color: "gray-10", icon: "arrow" }} link={{ title: link.title }} />
						</Link>
					)}
				</div>
			</div>

			{image?.url && (
				<div className="pl-6 md:pl-8 lg:pl-12 xl:pl-[3.75rem]">
					<WpImage image={image} />
				</div>
			)}
		</div>
	);
}
