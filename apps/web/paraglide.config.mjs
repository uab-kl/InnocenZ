/**
 * Paraglide's compiler options, in one place: vite.config.ts and
 * scripts/generate-paraglide.mjs both write src/paraglide, and must agree.
 *
 * @type {import("@inlang/paraglide-js").CompilerOptions}
 */
export const paraglideOptions = {
	project: "./project.inlang",
	outdir: "./src/paraglide",
	strategy: ["url", "baseLocale"],
	urlPatterns: [
		{
			pattern: ":protocol://:domain(.*)::port?/:path(.*)?",
			localized: [
				["en", ":protocol://:domain(.*)::port?/en/:path(.*)?"],
				["cn", ":protocol://:domain(.*)::port?/cn/:path(.*)?"],
			],
		},
	],
};
