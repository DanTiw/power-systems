import { renderRetiredPage } from "../../../../public-site.mjs";

export function GET() {
  const response = renderRetiredPage();
  return new Response(response.body, {
    status: 410,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow, noarchive"
    }
  });
}
