const retiredPaths = new Set([
  "/17637-2/",
  "/about-365-service/",
  "/افزونه-رصد-بازدیدکنندگان/",
  "/نصب-ویندوز-در-ارومیه/",
  "/توتون-فروشی-هادی-ارومیه/",
  "/نصب-کولر-گازی-ایران-رادیاتور-لاهیجان/",
]);

export async function onRequest(context) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(context.request.url).pathname);
  } catch {
    return context.next();
  }

  if (!pathname.endsWith("/")) pathname += "/";
  if (retiredPaths.has(pathname)) {
    return new Response("410 Gone - This page has been permanently removed.", {
      status: 410,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "X-Robots-Tag": "noindex",
      },
    });
  }

  return context.next();
}
