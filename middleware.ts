import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"
import { Database } from "@/types/database"

/** Préfixes des routes sous `app/(gestion)/…` (les parenthèses ne sont pas dans l’URL). */
const GESTION_PREFIXES = [
  "/dashboard",
  "/chantiers",
  "/planning",
  "/equipe",
  "/conges",
  "/devis",
  "/factures",
  "/clients",
] as const

function isGestionPath(pathname: string): boolean {
  return GESTION_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  )
}

function isPublicPath(pathname: string): boolean {
  if (pathname === "/login" || pathname.startsWith("/login/")) return true
  if (pathname === "/register" || pathname.startsWith("/register/")) return true
  if (pathname.startsWith("/auth/")) return true
  return false
}

function copyCookies(from: NextResponse, to: NextResponse) {
  from.cookies.getAll().forEach((cookie) => {
    to.cookies.set(cookie.name, cookie.value, cookie)
  })
}

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value)
          })
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) => {
            supabaseResponse.cookies.set(name, value, options)
          })
        },
      },
    }
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const pathname = request.nextUrl.pathname

  if (!user && !isPublicPath(pathname)) {
    if (pathname.startsWith("/api")) {
      const res = NextResponse.json({ error: "Unauthorized" }, { status: 401 })
      copyCookies(supabaseResponse, res)
      return res
    }
    const redirect = NextResponse.redirect(new URL("/login", request.url))
    copyCookies(supabaseResponse, redirect)
    return redirect
  }

  if (user) {
    const { data: utilisateur } = await supabase
      .from("utilisateurs")
      .select("role")
      .eq("id", user.id)
      .single()

    if (
      utilisateur?.role === "employé" &&
      isGestionPath(pathname)
    ) {
      const redirect = NextResponse.redirect(new URL("/", request.url))
      copyCookies(supabaseResponse, redirect)
      return redirect
    }
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}
