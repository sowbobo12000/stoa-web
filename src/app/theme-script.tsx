/**
 * Inline script to prevent FOUC (Flash of Unstyled Content).
 * Reads persisted theme and locale from localStorage and applies them
 * to the document element before the first paint.
 *
 * SECURITY NOTE: This is a hardcoded string constant with no user input.
 * This is the standard Next.js pattern used by next-themes and similar
 * libraries. No dynamic data flows into the script content.
 */

// The script content as a static constant — no dynamic user data.
const THEME_INIT_SCRIPT = [
  "(function(){",
  "try{",
  'var s=localStorage.getItem("stoa-theme");',
  "if(s){var d=JSON.parse(s).state;var t=d&&d.theme;",
  'if(t==="dark"||(t==="system"&&matchMedia("(prefers-color-scheme:dark)").matches)){',
  'document.documentElement.classList.add("dark")',
  "}}else{",
  'document.documentElement.classList.add("dark")',
  "}",
  "}catch(e){",
  'document.documentElement.classList.add("dark")',
  "}",
  'var l=localStorage.getItem("stoa-locale");',
  "if(l){try{var ld=JSON.parse(l).state;",
  "if(ld&&ld.locale)document.documentElement.lang=ld.locale",
  "}catch(e){}}",
  "})()",
].join("");

export function ThemeScript() {
  return (
    <script
      // Safe: THEME_INIT_SCRIPT is a compile-time constant, not user input
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
    />
  );
}
