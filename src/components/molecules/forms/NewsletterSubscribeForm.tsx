import Input from "~/components/atoms/forms/Input";
import Button from "~/components/atoms/links/Button";
import React from "react";
import clsx from "clsx";

export default function NewsletterSubscribeForm() {
	const [status, setStatus] = React.useState<"idle" | "submitting" | "success" | "error">("idle");
	const [message, setMessage] = React.useState("");

	const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();

		const form = event.currentTarget;
		const formData = new FormData(form);
		const email = (formData.get("email") as string | null) || "";
		const trimmedEmail = email.trim();

		if (!trimmedEmail) {
			setMessage("Please enter an email address.");
			setStatus("error");
			return;
		}

		setStatus("submitting");
		setMessage("");

		try {
			const context: Record<string, string> = {
				pageUri: typeof window !== "undefined" ? window.location.href : "",
				pageName: typeof document !== "undefined" ? document.title : "",
			};

			if (typeof document !== "undefined") {
				const match = document.cookie.match(/(?:^|;\s*)hubspotutk=([^;]*)/);
				if (match) {
					const [, hutk] = match;
					if (hutk) {
						context.hutk = hutk;
					}
				}
			}

			const response = await fetch("/api/newsletter-subscribe", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email: trimmedEmail, context }),
			});

			if (response.ok) {
				setMessage("Thanks for subscribing!");
				setStatus("success");
				form.reset();
			} else {
				// eslint-disable-next-line no-console
				console.error("Newsletter subscribe failed with status:", response.status);
				let errorMessage = "Something went wrong. Please try again.";
				try {
					const error = await response.json();
					if (error?.message) {
						errorMessage = error.message;
					}
				} catch {
					// ignore JSON parse errors and use default message
				}
				setMessage(errorMessage);
				setStatus("error");
			}
		} catch (error) {
			// eslint-disable-next-line no-console
			console.error("Newsletter subscribe network error:", error);
			setMessage("Network error. Please try again.");
			setStatus("error");
		}
	};

	return (
		<>
			<form
				onSubmit={handleSubmit}
				className="flex w-full max-w-[29.875rem] items-center justify-between gap-x-8 border-b border-black/10 pb-[0.3125rem] lg:pt-2.5"
			>
				<Input type="email" id="email" placeholder="Your email address" className="text-14 flex-1 py-2" required />

				<button type="submit" aria-label="Subscribe" disabled={status === "submitting"}>
					<Button button={{ icon: "arrow" }} link={{ title: status === "submitting" ? "Submitting..." : "Subscribe" }} />
				</button>
			</form>

			{status !== "idle" && message && (
				<p id="form-message" className={clsx("mt-2 text-sm", status === "success" ? "text-green-600" : "", status === "error" ? "text-red-600" : "")}>
					{message}
				</p>
			)}
		</>
	);
}
