import { Html, Head, Main, NextScript } from "next/document";
import Script from "next/script";

export default function Document() {
	return (
		<Html lang="en">
			<Head />
			<body>
				<Main />
				<NextScript />
				{/* Start of HubSpot Embed Code */}
				<Script id="hs-script-loader" src="//js.hs-scripts.com/45913533.js" strategy="afterInteractive" />
				{/* End of HubSpot Embed Code */}
			</body>
		</Html>
	);
}
