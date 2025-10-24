export { default } from "next-auth/middleware";

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/avatar/:path*",
    "/assessment/:path*",
    "/bookings/:path*",
  ],
};
