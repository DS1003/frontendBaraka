import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { token, password } = await request.json()

    if (!token || !password) {
      return NextResponse.json({ message: "Token et mot de passe requis" }, { status: 400 })
    }

    if (password.length < 8) {
      return NextResponse.json({ message: "Le mot de passe doit contenir au moins 8 caractères" }, { status: 400 })
    }

    // TODO: Remplacer par votre logique backend
    const backendResponse = await fetch(`${process.env.BACKEND_URL}/api/auth/reset-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ token, password }),
    })

    const data = await backendResponse.json()

    if (!backendResponse.ok) {
      return NextResponse.json(
        { message: data.message || "Erreur lors de la réinitialisation" },
        { status: backendResponse.status },
      )
    }

    return NextResponse.json({
      message: "Mot de passe réinitialisé avec succès",
    })
  } catch (error) {
    console.error("Erreur réinitialisation mot de passe:", error)
    return NextResponse.json({ message: "Erreur serveur" }, { status: 500 })
  }
}
