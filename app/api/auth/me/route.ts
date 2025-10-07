import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "")

    if (!token) {
      return NextResponse.json({ message: "Token manquant" }, { status: 401 })
    }

    // TODO: Remplacer par votre logique backend
    const backendResponse = await fetch(`${process.env.BACKEND_URL}/api/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    const data = await backendResponse.json()

    if (!backendResponse.ok) {
      return NextResponse.json({ message: data.message || "Token invalide" }, { status: backendResponse.status })
    }

    return NextResponse.json({
      user: data.user,
    })
  } catch (error) {
    console.error("Erreur lors de la vérification du token:", error)
    return NextResponse.json({ message: "Erreur serveur" }, { status: 500 })
  }
}
