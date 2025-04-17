import "~/assets/styles/globals.scss";

import Header from "~/components/organisms/global/Header";
import Footer from "~/components/organisms/global/Footer";
import CallToAction from "~/components/organisms/global/CallToAction";
import React from "react";
import { GoogleTagManager } from "@next/third-parties/google";
import localFont from "next/font/local";
import { Inter } from "next/font/google";

import Script from "next/script";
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
	if (!pageProps?.options) {
		return null;
	}

	return (
		<>
			{/* eslint-disable-next-line react/no-unknown-property */}
			<style jsx global>{`
				:root {
					--font-mori: ${mori.style.fontFamily};
					--font-inter: ${inter.style.fontFamily};
			`}</style>

			<Header options={pageProps.options} pageOptions={pageProps.page?.page_options} />
			<div className="header-padding" />
			<Component {...pageProps} />

			<CallToAction options={pageProps.options} pageOptions={pageProps.page?.page_options} />
			<Footer options={pageProps.options} pageOptions={pageProps.page?.page_options} />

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
		</>
	);
}
