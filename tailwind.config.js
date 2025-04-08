const defaultTheme = require("tailwindcss/defaultTheme");

module.exports = {
	content: ["./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			colors: {
				gray: "#141413",
				"light-gray": "#868686",
			},
			fontFamily: {
				heading: ["var(--font-mori)", ...defaultTheme.fontFamily.sans],
				body: ["var(--font-inter)", ...defaultTheme.fontFamily.sans],
			},
			screens: {
				"3xs": "320px",
				"2xs": "360px",
				xs: "400px",
				mdx: "880px",
			},
		},
	},
	plugins: [require("@tailwindcss/typography"), require("@tailwindcss/aspect-ratio"), require("@tailwindcss/forms")],
};
