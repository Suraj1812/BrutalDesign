"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  defaultTheme,
  getThemeIconHref,
  getThemeOption,
  isThemeName,
  themeOptions,
  themeStorageKey,
  type ThemeName,
} from "@/lib/themes";

type ThemeContextValue = {
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function applyTheme(theme: ThemeName) {
  document.documentElement.dataset.theme = theme;
  window.localStorage.setItem(themeStorageKey, theme);
}

function upsertMetaTag(
  selector: string,
  attribute: "name" | "property",
  attributeValue: string,
  content: string,
) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, attributeValue);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

function upsertLinkTag(
  selector: string,
  rel: string,
  href: string,
  attributes?: Record<string, string>,
) {
  let element = document.head.querySelector<HTMLLinkElement>(selector);

  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }

  element.setAttribute("href", href);

  if (!attributes) {
    return;
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element?.setAttribute(key, value);
  });
}

function applyThemeMetadata(theme: ThemeName) {
  const activeTheme = getThemeOption(theme);
  const iconHref = getThemeIconHref(theme);

  document.title = activeTheme.meta.title;
  upsertMetaTag(
    'meta[name="application-name"]',
    "name",
    "application-name",
    activeTheme.meta.applicationName,
  );
  upsertMetaTag(
    'meta[name="apple-mobile-web-app-title"]',
    "name",
    "apple-mobile-web-app-title",
    activeTheme.meta.applicationName,
  );
  upsertMetaTag('meta[name="description"]', "name", "description", activeTheme.meta.description);
  upsertMetaTag('meta[name="theme-color"]', "name", "theme-color", activeTheme.meta.themeColor);
  upsertMetaTag('meta[property="og:title"]', "property", "og:title", activeTheme.meta.title);
  upsertMetaTag(
    'meta[property="og:description"]',
    "property",
    "og:description",
    activeTheme.meta.description,
  );
  upsertMetaTag('meta[property="og:site_name"]', "property", "og:site_name", activeTheme.brand.name);
  upsertMetaTag('meta[name="twitter:title"]', "name", "twitter:title", activeTheme.meta.title);
  upsertMetaTag(
    'meta[name="twitter:description"]',
    "name",
    "twitter:description",
    activeTheme.meta.description,
  );
  upsertLinkTag('link[rel="icon"]', "icon", iconHref, { type: "image/svg+xml" });
  upsertLinkTag('link[rel="apple-touch-icon"]', "apple-touch-icon", iconHref, {
    type: "image/svg+xml",
  });
  upsertLinkTag('link[rel="shortcut icon"]', "shortcut icon", iconHref, {
    type: "image/svg+xml",
  });
}

export function ThemeScript() {
  const themeMeta = Object.fromEntries(
    themeOptions.map((theme) => [
      theme.value,
      {
        ...theme.meta,
        brandName: theme.brand.name,
        iconHref: getThemeIconHref(theme.value),
      },
    ]),
  );
  const script = `
    (function () {
      var themeMeta = ${JSON.stringify(themeMeta)};
      function upsertMetaTag(selector, attribute, attributeValue, content) {
        var element = document.head.querySelector(selector);
        if (!element) {
          element = document.createElement("meta");
          element.setAttribute(attribute, attributeValue);
          document.head.appendChild(element);
        }
        element.setAttribute("content", content);
      }
      function upsertLinkTag(selector, rel, href, attributes) {
        var element = document.head.querySelector(selector);
        if (!element) {
          element = document.createElement("link");
          element.setAttribute("rel", rel);
          document.head.appendChild(element);
        }
        element.setAttribute("href", href);
        if (!attributes) {
          return;
        }
        Object.keys(attributes).forEach(function (key) {
          element.setAttribute(key, attributes[key]);
        });
      }
      try {
        var storedTheme = window.localStorage.getItem("${themeStorageKey}");
        var theme = storedTheme === "glass" || storedTheme === "soft" || storedTheme === "neo" ? storedTheme : "${defaultTheme}";
        document.documentElement.dataset.theme = theme;
        var activeTheme = themeMeta[theme] || themeMeta["${defaultTheme}"];
        document.title = activeTheme.title;
        upsertMetaTag('meta[name="application-name"]', "name", "application-name", activeTheme.applicationName);
        upsertMetaTag('meta[name="apple-mobile-web-app-title"]', "name", "apple-mobile-web-app-title", activeTheme.applicationName);
        upsertMetaTag('meta[name="description"]', "name", "description", activeTheme.description);
        upsertMetaTag('meta[name="theme-color"]', "name", "theme-color", activeTheme.themeColor);
        upsertMetaTag('meta[property="og:title"]', "property", "og:title", activeTheme.title);
        upsertMetaTag('meta[property="og:description"]', "property", "og:description", activeTheme.description);
        upsertMetaTag('meta[property="og:site_name"]', "property", "og:site_name", activeTheme.brandName);
        upsertMetaTag('meta[name="twitter:title"]', "name", "twitter:title", activeTheme.title);
        upsertMetaTag('meta[name="twitter:description"]', "name", "twitter:description", activeTheme.description);
        upsertLinkTag('link[rel="icon"]', "icon", activeTheme.iconHref, { type: "image/svg+xml" });
        upsertLinkTag('link[rel="apple-touch-icon"]', "apple-touch-icon", activeTheme.iconHref, { type: "image/svg+xml" });
        upsertLinkTag('link[rel="shortcut icon"]', "shortcut icon", activeTheme.iconHref, { type: "image/svg+xml" });
      } catch (error) {
        document.documentElement.dataset.theme = "${defaultTheme}";
        var fallbackTheme = themeMeta["${defaultTheme}"];
        document.title = fallbackTheme.title;
        upsertMetaTag('meta[name="application-name"]', "name", "application-name", fallbackTheme.applicationName);
        upsertMetaTag('meta[name="apple-mobile-web-app-title"]', "name", "apple-mobile-web-app-title", fallbackTheme.applicationName);
        upsertMetaTag('meta[name="description"]', "name", "description", fallbackTheme.description);
        upsertMetaTag('meta[name="theme-color"]', "name", "theme-color", fallbackTheme.themeColor);
        upsertMetaTag('meta[property="og:title"]', "property", "og:title", fallbackTheme.title);
        upsertMetaTag('meta[property="og:description"]', "property", "og:description", fallbackTheme.description);
        upsertMetaTag('meta[property="og:site_name"]', "property", "og:site_name", fallbackTheme.brandName);
        upsertMetaTag('meta[name="twitter:title"]', "name", "twitter:title", fallbackTheme.title);
        upsertMetaTag('meta[name="twitter:description"]', "name", "twitter:description", fallbackTheme.description);
        upsertLinkTag('link[rel="icon"]', "icon", fallbackTheme.iconHref, { type: "image/svg+xml" });
        upsertLinkTag('link[rel="apple-touch-icon"]', "apple-touch-icon", fallbackTheme.iconHref, { type: "image/svg+xml" });
        upsertLinkTag('link[rel="shortcut icon"]', "shortcut icon", fallbackTheme.iconHref, { type: "image/svg+xml" });
      }
    })();
  `;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeName>(() => {
    if (typeof window === "undefined") {
      return defaultTheme;
    }

    const storedTheme = window.localStorage.getItem(themeStorageKey);

    return isThemeName(storedTheme) ? storedTheme : defaultTheme;
  });

  useEffect(() => {
    applyTheme(theme);
    applyThemeMetadata(theme);
  }, [theme]);

  const value = useMemo(
    () => ({
      theme,
      setTheme,
    }),
    [theme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider.");
  }

  return context;
}
