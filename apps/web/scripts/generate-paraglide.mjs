/**
 * Write src/paraglide without starting Vite.
 *
 * The folder is generated and gitignored, and only Vite's plugin wrote it — so
 * on a clean checkout (every CI run) `test` and `typecheck` could not find
 * `@/paraglide/*`. Nx runs this before both; see "nx" in package.json.
 */
import { compile } from "@inlang/paraglide-js";
import { paraglideOptions } from "../paraglide.config.mjs";

await compile({
	...paraglideOptions,
	// What the Vite plugin adds in dev, so running the tests beside a dev server
	// rewrites the same files instead of swapping them for a different build.
	outputStructure: "locale-modules",
	isServer: "import.meta.env?.SSR ?? typeof window === 'undefined'",
	cleanOutdir: false,
});
