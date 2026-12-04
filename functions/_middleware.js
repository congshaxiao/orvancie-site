// Redirect the production *.pages.dev host to the custom domain.
// Only the production host orvancie-site.pages.dev is redirected; preview
// deployments (<branch>.orvancie-site.pages.dev) are left alone so previews
// keep working — those are covered by the X-Robots-Tag: noindex rules in
// _headers instead. Only GET/HEAD are redirected so POSTs (e.g. the
// subscribe form at /api/subscribe) are never turned into a GET.
export function onRequest(context) {
  const url = new URL(context.request.url);
  const method = context.request.method;
  if (
    url.hostname === "orvancie-site.pages.dev" &&
    (method === "GET" || method === "HEAD")
  ) {
    return Response.redirect("https://orvancie.com" + url.pathname + url.search, 301);
  }
  return context.next();
}
