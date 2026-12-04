import { NextResponse } from "next/server";

const legacyRoutes = new Map([
  ["/low-voltage-panel", "/products/low-voltage-panel/"],
  ["/low-voltage-panel/", "/products/low-voltage-panel/"],
  ["/products/motor-control-centre/", "/products/mcc-panels-manufacturer/"],
  ["/products/string-combiner-box", "/products/"],
  ["/products/string-combiner-box/", "/products/"],
  ["/products/string-monitoring-box/", "/products/"],
  ["/products/string-monitoring-box-manufacturer-in-india", "/products/"],
  ["/products/string-monitoring-box-manufacturer-in-india/", "/products/"],
  ["/products/disconnect-box", "/products/"],
  ["/products/disconnect-box/", "/products/"],
  ["/products/dc-distribution-board", "/products/distribution-box/"],
  ["/products/dc-distribution-board/", "/products/distribution-box/"],
  ["/products/ac-distribution-board", "/products/distribution-box/"],
  ["/products/ac-distribution-board/", "/products/distribution-box/"],
  ["/products/automatic-power-factor-correction", "/products/apfc-panel/"],
  ["/products/automatic-power-factor-correction/", "/products/apfc-panel/"],
  ["/products/thyristor-based-apfc-panel", "/products/apfc-panel/"],
  ["/products/thyristor-based-apfc-panel/", "/products/apfc-panel/"],
  ["/products/pdd-panel", "/products/pdb-panel/"],
  ["/products/pdd-panel/", "/products/pdb-panel/"]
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
