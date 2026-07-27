import Script from "next/script";

const THEME_SCRIPT = `
(function () {
  try {
    var theme = localStorage.getItem("stonerip-theme") || "onyx";
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {}
})();
`;

export default function ThemeScript() {
  return <Script id="theme-script" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />;
}
