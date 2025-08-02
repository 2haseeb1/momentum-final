// middleware.ts

// This exports the default middleware from NextAuth.js. [2]
// It ensures that all pages in your application are protected by default.
export { auth as middleware } from "@/auth";

// Optionally, you can use a matcher to specify which routes to protect.
// This is more flexible and often recommended. [2]
// export const config = {
//   matcher: [
//     /*
//      * Match all request paths except for the ones starting with:
//      * - api (API routes)
//      * - _next/static (static files)
//      * - _next/image (image optimization files)
//      * - favicon.ico (favicon file)
//      * - sign-in & sign-up (authentication pages)
//      */
//     '/((?!api|_next/static|_next/image|favicon.ico|sign-in|sign-up).*)',
//   ],
// }
