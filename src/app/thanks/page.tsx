import type { Metadata } from "next";

import FreeNotePage from "../checkout/page";

export const metadata: Metadata = {
  title: "Corder is free",
  description: "Corder has no paid plans. Download it for your Mac and start recording.",
  alternates: { canonical: "/thanks/" },
  robots: { index: false, follow: false },
};

/**
 * /thanks -- was the Paddle success page. Older Mac app builds and old
 * checkout links may still land here, so it shows the same "Corder is
 * free" note as /checkout instead of a 404.
 */
export default FreeNotePage;
