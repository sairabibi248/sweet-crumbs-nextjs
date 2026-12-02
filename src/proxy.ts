import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const user = request.cookies.get("user");

  if (!user) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const response = NextResponse.next();
  response.headers.set("x-user", user.value);
  return response;
}

export const config = {
  matcher: ["/", "/inventory/:path*", "/orders/:path*", "/recipes/:path*"],
};