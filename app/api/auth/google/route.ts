import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    // Redirige vers le backend Google OAuth
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001"
  return NextResponse.redirect(`${backendUrl}/api/auth/google`)
  } catch (error) {
    console.error("Erreur OAuth Google:", error)
    return NextResponse.json({ message: "Erreur lors de l'authentification Google" }, { status: 500 })
  }
}
