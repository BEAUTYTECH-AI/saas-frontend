import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

// Rutas privadas que requieren sesión válida.
// Cualquier ruta que empiece con estos prefijos será protegida.
const PROTECTED_ROUTES = ["/dashboard"];

/**
 * Middleware de autenticación.
 *
 * Implementa el patrón `updateSession` de @supabase/ssr:
 * 1. Crea un server client con acceso a las cookies del request.
 * 2. Llama a `supabase.auth.getUser()` para validar el token contra el
 *    servidor de Supabase Auth (no confiar en `getSession()` porque
 *    solo lee cookies y puede estar desincronizado).
 * 3. Si el token fue refrescado, escribe las nuevas cookies en la response.
 * 4. Redirige a /login si no hay usuario en ruta protegida.
 */
export async function middleware(request: NextRequest) {
  // Response inicial — se reemplaza si Supabase refresca el token y
  // necesita escribir nuevas cookies.
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          // Actualizar las cookies tanto en el request (para lecturas
          // posteriores dentro del mismo middleware) como en la response
          // (para que el navegador las reciba).
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) => {
            supabaseResponse.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  // IMPORTANTE: no ejecutar código entre createServerClient y getUser().
  // Cualquier await intermedio rompe el refresh de tokens.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;

  // Ruta privada sin sesión → redirigir a login
  const isProtectedRoute = PROTECTED_ROUTES.some((route) =>
    pathname.startsWith(route)
  );

  if (!user && isProtectedRoute) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/login";
    return NextResponse.redirect(loginUrl);
  }

  // Usuario autenticado en /login → redirigir a dashboard
  if (user && pathname === "/login") {
    const dashboardUrl = request.nextUrl.clone();
    dashboardUrl.pathname = "/dashboard";
    return NextResponse.redirect(dashboardUrl);
  }

  // IMPORTANTE: devolver `supabaseResponse` tal cual para preservar las
  // cookies de sesión refrescadas por Supabase.
  return supabaseResponse;
}

export const config = {
  // Ejecutar en todas las rutas excepto assets estáticos y APIs internas.
  // Esto garantiza que el refresh de token ocurra en cada navegación.
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
