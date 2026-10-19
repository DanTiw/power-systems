import { NextResponse } from "next/server";

const legacyRoutes = new Map([
  ["/low-voltage-panel", "/products/low-voltage-panel/"],
  ["/low-voltage-panel/", "/products/low-voltage-panel/"],
  ["/products/motor-control-centre/", "/products/mcc-panels-manufacturer/"],
  ["/products/string-combiner-box", "/products/string-combiner-box/"],
  ["/products/string-monitoring-box/", "/products/string-monitoring-box-manufacturer-in-india/"]
]);

export function proxy(request) {
  const { pathname } = request.nextUrl;
  const legacyDestination = legacyRoutes.get(pathname);
  if (legacyDestination) {
    return NextResponse.redirect(new URL(legacyDestination, request.url), 308);
  }

  const isAsset = /\.[a-z0-9]+$/i.test(pathname) || pathname.startsWith("/.well-known/");
  if (pathname !== "/" && !pathname.endsWith("/") && !isAsset) {
    const canonicalUrl = request.nextUrl.clone();
    canonicalUrl.pathname = `${pathname}/`;
    return NextResponse.redirect(canonicalUrl, 308);
  }

  return NextResponse.next();
}
