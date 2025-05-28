const defaultTheme = require("tailwindcss/defaultTheme");

module.exports = {
	content: ["./src/**/*.{js,ts,jsx,tsx}"],
	safelist: ["xl:block"],
	theme: {
		extend: {
			colors: {
				gray: {
					DEFAULT: "#141413",
					5: "#111111",
					10: "#1A1A1A",
					20: "#333333",
					30: "#3E3E3E",
					40: "#666666",
					50: "#999999",
					60: "#A5A5A5",
					80: "#CCCCCC",
					100: "#EDEDED",
					outline: "#292929",
					light: "#868686",
					lightest: "#FAFAFA",
				},
				orange: "#F54900",
			},
			fontFamily: {
				heading: ["var(--font-mori)", ...defaultTheme.fontFamily.sans],
				body: ["var(--font-inter)", ...defaultTheme.fontFamily.sans],
			},
			screens: {
				"2xs": "360px",
				xs: "400px",
				mdx: "880px",
				"2xl": "1440px",
			},
			spacing: {
				88: "5.5rem",
				164: "10.25rem",
			},
		},
	},
	plugins: [require("@tailwindcss/typography"), require("@tailwindcss/aspect-ratio"), require("@tailwindcss/forms")],
};
