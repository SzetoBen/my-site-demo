/**
 * Matcher for content directories.
 * This ensures that routes like /research (which map to research.md)
 * fall through to [...slug] instead of being caught by [directory].
 */
export function match(param) {
	// List of known top-level content directories
	const directories = ['blog', 'docs', 'legal'];
	return directories.includes(param);
}
