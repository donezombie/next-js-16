import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const SESSION_COOKIE = "session";
const LOCALES = routing.locales as readonly string[];
const DEFAULT_LOCALE = routing.defaultLocale;

const intlMiddleware = createMiddleware(routing);

function getLocaleFromPathname(pathname: string): string {
  const segment = pathname.split("/")[1];
  return LOCALES.includes(segment) ? segment : DEFAULT_LOCALE;
}

function stripLocale(pathname: string): string {
  const segment = pathname.split("/")[1];
  if (LOCALES.includes(segment)) {
    return pathname.slice(segment.length + 1) || "/";
  }
  return pathname;
}

/** Build a URL respecting `localePrefix: "as-needed"` — default locale has no prefix */
function localeHref(path: string, locale: string): string {
  if (locale === DEFAULT_LOCALE) return path;
  return `/${locale}${path === "/" ? "" : path}`;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const session = request.cookies.get(SESSION_COOKIE)?.value;
  const isLoggedIn = session === "authenticated";
  const locale = getLocaleFromPathname(pathname);
  const pathWithoutLocale = stripLocale(pathname);

  const isLoginPage = pathWithoutLocale === "/login";

  if (!isLoginPage && !isLoggedIn) {
    return NextResponse.redirect(
      new URL(localeHref("/login", locale), request.url)
    );
  }

  if (isLoginPage && isLoggedIn) {
    return NextResponse.redirect(
      new URL(localeHref("/", locale), request.url)
    );
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
