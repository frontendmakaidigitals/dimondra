import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
const baseUrl = "https://dimondra.com/";

// Routes used to have capitalised folders (/About, /Services/HR-Services/...).
// They are all lowercase now; permanently redirect any old-style URL so
// existing links, bookmarks and Google's index keep working.
function lowercaseRedirect(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Files in /public (e.g. /services/talentHero.webp) keep their exact
  // case: lowercasing them would redirect to a file that does not exist.
  if (/\.[a-z0-9]+$/i.test(pathname)) return null;

  let target = pathname;

  if (pathname.startsWith("/dashboard/") || /^\/dashboard\//i.test(pathname)) {
    // Only the section segment is static; later segments may be ids/slugs.
    const parts = pathname.split("/");

    parts[1] = parts[1].toLowerCase();
    if (parts[2]) parts[2] = parts[2].toLowerCase();
    target = parts.join("/");
  } else {
    // Every public page segment is static, so lowercase the whole path.
    target = pathname.toLowerCase();
  }

  if (target === pathname) return null;

  const url = request.nextUrl.clone();

  url.pathname = target;

  return NextResponse.redirect(url, 301);
}

export function middleware(request: NextRequest) {
  const redirect = lowercaseRedirect(request);

  if (redirect) return redirect;

  const { pathname } = request.nextUrl;

  if (!/^\/dashboard(\/|$)/.test(pathname)) return NextResponse.next();

  const token = request.cookies.get("admin-auth")?.value;

  if (!token) {
    const loginUrl = new URL("/login", baseUrl);

    loginUrl.searchParams.set("next", pathname);

    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    // Old capitalised URLs (and mixed-case variants) -> lowercase.
    "/About",
    "/Contact",
    "/Locations/:path*",
    "/Services/:path*",
    "/locations/:path*",
    "/services/:path*",
    "/Dashboard/:path*",
  ],
};
