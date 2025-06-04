import "~/assets/styles/globals.scss";

import useRouteHash from "~/hooks/useRouteHash";
import { GlobalContext } from "~/utils/context";
import Header from "~/components/organisms/global/header/Header";
import Footer from "~/components/organisms/global/Footer";
import CallToAction from "~/components/organisms/global/CallToAction";
import Script from "next/script";
import localFont from "next/font/local";
import { Inter } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import { HubspotProvider } from "next-hubspot";
import React, { useState, useEffect } from "react";
import type { WpOptions, WpPage } from "~/types/wp";

type MyAppProps = {
	Component: React.ComponentType<any>;
	pageProps: { options: WpOptions; page: WpPage };
};

const mori = localFont({
	src: [
		{ path: "../assets/fonts/PPMoriRegular.woff2", weight: "400" },
		{ path: "../assets/fonts/PPMoriSemiBold.woff2", weight: "600" },
	],
	variable: "--font-mori",
	display: "swap",
});

const inter = Inter({ subsets: ["latin"] });

export default function MyApp({ Component, pageProps }: MyAppProps) {
	const [context, setContext] = useState(pageProps);
	const headerBackgroundColor = pageProps?.page?.page_options?.header_background_color;
	const footerBackgroundColor = pageProps?.page?.page_options?.footer_background_color;
	const bodyBackgroundColor = pageProps?.page?.page_options?.body_background_color || "black";
	const excludeHeader = pageProps?.page?.page_options?.exclude_header;
	const excludeFooter = pageProps?.page?.page_options?.exclude_footer;

	const [isDarkHeader, setIsDarkHeader] = useState(headerBackgroundColor === "black");
	const [isDarkFooter, setIsDarkFooter] = useState(footerBackgroundColor === "black");

	useEffect(() => {
		setIsDarkHeader(headerBackgroundColor === "black");
		setIsDarkFooter(footerBackgroundColor === "black");

		document.body.style.backgroundColor = bodyBackgroundColor;
	}, [headerBackgroundColor, footerBackgroundColor, bodyBackgroundColor]);

	useRouteHash();

	if (!pageProps?.options) {
		return null;
	}

	return (
		<HubspotProvider strategy="lazyOnload">
			<GlobalContext.Provider value={[context, setContext]}>
				{/* eslint-disable-next-line react/no-unknown-property */}
				<style jsx global>{`
					:root {
						--font-mori: ${mori.style.fontFamily};
						--font-inter: ${inter.style.fontFamily};
					}
				`}</style>

				{!excludeHeader && (
					<>
						<Header isDark={isDarkHeader} />

						<div className="header-padding" />
					</>
				)}

				<Component {...pageProps} />

				{!excludeFooter && (
					<>
						<CallToAction isDark={isDarkFooter} />

						<Footer isDark={isDarkFooter} />
					</>
				)}

				{process.env.NEXT_PUBLIC_GTM_ID ? <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM_ID} /> : null}

				<Script
					id="QA"
					strategy="lazyOnload"
					dangerouslySetInnerHTML={{
						__html: `(function(k,s) {
        		s=document.createElement('script');s.module=true;s.async=true;
        		s.src="https://cdn.feedbucket.app/assets/feedbucket.js";
        		s.dataset.feedbucket=k;document.head.appendChild(s);
    			})('2CpCKNLk0CbZFHr0FSkI')`,
					}}
				/>
			</GlobalContext.Provider>
		</HubspotProvider>
	);
}
