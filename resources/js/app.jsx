// import './bootstrap';
// import '../css/app.css';


import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createInertiaApp } from "@inertiajs/react";
import { resolvePageComponent } from "laravel-vite-plugin/inertia-helpers";
import { LaravelReactI18nProvider } from "laravel-react-i18n";

const appName =
    window.document.getElementsByTagName("title")[0]?.innerText || "BPMSYS";

createInertiaApp({
    title: (title) => `${title} | ${appName}`,
    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.jsx`,
            import.meta.glob("./Pages/**/*.jsx")
        ),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(
            <StrictMode>
                <LaravelReactI18nProvider
                    locale={"fr"}
                    fallbackLocale={"en"}
                    files={import.meta.glob("/lang/*.json")}
                >
                    <App {...props} />
                </LaravelReactI18nProvider>
            </StrictMode>
        );
    },
    progress: {
        color: "#057cb3",
        progress: true,
        showSpinner: true,
        includeCSS: true,
    },
});
