import "~/assets/styles/globals.scss";

import Header from "~/components/organisms/global/Header";
import Footer from "~/components/organisms/global/Footer";
import React from "react";
import { GoogleTagManager } from "@next/third-parties/google";

import type { WpOptions, WpPage } from "~/types/wp";

type MyAppProps = {
	Component: React.ComponentType<any>;
	pageProps: { options: WpOptions; page: WpPage };
};

export default function MyApp({ Component, pageProps }: MyAppProps) {
	if (!pageProps?.options) {
		return null;
	}

	return (
		<div>
			{/* Header */}
			<Header options={pageProps.options} />

			{/* Page Content */}
			<Component {...pageProps} />

			{/* Footer */}
			<Footer options={pageProps.options} />

			{/* GTM */}
			{process.env.NEXT_PUBLIC_GTM_ID ? <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM_ID} /> : null}
		</div>
	);
}
