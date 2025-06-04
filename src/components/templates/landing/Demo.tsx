import highlightTextContent from "~/utils/highlightTextContent";
import { WpLinkType } from "~/types/wp";
import Logo from "~/components/atoms/global/Logo";
import Author from "~/components/molecules/Author";
import WpImage, { ImageProps } from "~/components/atoms/media/WpImage";
import Button from "~/components/atoms/links/Button";
import Icon from "~/components/atoms/Icon";
import HubspotForm, { HubspotFormProps } from "~/components/atoms/forms/HubspotForm";
import { domAnimation, LazyMotion, m } from "motion/react";
import clsx from "clsx";
import Link from "next/link";
import React, { useState } from "react";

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

type FormContainerProps = {
	form?: FormProps;
	success?: SuccessProps;
	className?: string;
};

function FormContainer({ form, success, className = "" }: FormContainerProps) {
	const [isSubmitted, setIsSubmitted] = useState(false);

	return <div className={className}>{isSubmitted ? <Success {...success} /> : <Form {...form} setIsSubmitted={setIsSubmitted} />}</div>;
}

type FormProps = {
	heading?: string;
	content?: string;
	hubspot_form?: HubspotFormProps;
	setIsSubmitted: (isSubmitted: boolean) => void;
};

function Form({ heading = "", content = "", hubspot_form, setIsSubmitted }: FormProps) {
	return (
		<div className="flex h-full flex-col gap-y-6 rounded-lg bg-gray-10 p-6 md:min-h-[42.5rem] md:rounded-[0.625rem] md:p-8 lg:gap-y-8 lg:p-12 xl:gap-y-9 xl:px-[3.75rem] xl:py-20">
			<div className="space-y-3">
				<h2 className="text-28-heading" dangerouslySetInnerHTML={{ __html: heading }} />

				<p
					className="text-16 w-full text-white/60 md:max-w-[25rem]"
					dangerouslySetInnerHTML={{ __html: highlightTextContent(content, "text-white font-medium") }}
				/>
			</div>

			<HubspotForm {...hubspot_form} onSubmit={() => setIsSubmitted(true)} />

			{/* <FormFields className="flex-1" setIsSubmitted={setIsSubmitted} /> */}
		</div>
	);
}

// type FormFieldsProps = {
// 	className?: string;
// 	setIsSubmitted: (isSubmitted: boolean) => void;
// };

// function FormFields({ className = "", setIsSubmitted }: FormFieldsProps) {
// 	return (
// 		<div className={clsx("flex flex-col gap-y-9", className)}>
// 			<div className="space-y-5 xl:space-y-7">
// 				<Input type="text" name="full_name" placeholder="Full Name" />
// 				<Input type="email" name="email" placeholder="Email address" />
// 				<Input type="text" name="store_name" placeholder="Store name" />
// 				<Input type="tel" name="phone_number" placeholder="Phone number" />
// 				<Select name="State" />

// 				<div className="sch-form-checkbox !mt-7">
// 					<input type="checkbox" name="terms" id="terms" />

// 					<label htmlFor="terms">
// 						I confirm that I agree to Scotch’s{" "}
// 						<Link href="/#" className="underline underline-offset-[3px] transition-colors duration-200 hover:text-white">
// 							Privacy policy
// 						</Link>{" "}
// 						and terms.
// 					</label>
// 				</div>
// 			</div>

// 			<button type="submit" className="mt-auto block w-full" onClick={() => setIsSubmitted(true)}>
// 				<Button button={{ icon: "arrow", size: "large" }} link={{ title: "Talk to sales" }} />
// 			</button>
// 		</div>
// 	);
// }

// function Input({ type = "text", name = "", placeholder = "" }) {
// 	return <input type={type} name={name} placeholder={placeholder} className="sch-form-input" />;
// }

// function Select({ name = "" }) {
// 	return (
// 		<select className="sch-form-select select-default w-full">
// 			<option value="">{name}</option>
// 			<option value="Option 1">Option 1</option>
// 			<option value="Option 2">Option 2</option>
// 			<option value="Option 3">Option 3</option>
// 		</select>
// 	);
// }

type SuccessProps = {
	icon?: ImageProps;
	heading?: string;
	link?: WpLinkType;
	image?: ImageProps;
};

function Success({ icon, heading = "", link, image }: SuccessProps) {
	return (
		<div className="flex h-full flex-col rounded-lg bg-gray-10 md:rounded-[0.625rem]">
			<div className="flex flex-1 flex-col justify-center px-6 py-10 md:p-8 lg:p-12 xl:p-[3.75rem]">
				<div className="flex flex-col items-center text-center">
					{icon?.url && <WpImage image={icon} className="mb-5 w-8 lg:mb-7" />}

					{heading && <h2 className="text-h5 text-gray-40" dangerouslySetInnerHTML={{ __html: highlightTextContent(heading, "text-white block") }} />}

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
