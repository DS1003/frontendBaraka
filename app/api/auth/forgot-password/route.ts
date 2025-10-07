import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()

    if (!email) {
      return NextResponse.json({ message: "Email requis" }, { status: 400 })
    }

    // TODO: Remplacer par votre logique backend
    const backendResponse = await fetch(`${process.env.BACKEND_URL}/api/auth/forgot-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    })

    const data = await backendResponse.json()

    if (!backendResponse.ok) {
      return NextResponse.json(
        { message: data.message || "Erreur lors de l'envoi de l'email" },
        { status: backendResponse.status },
      )
    }

    return NextResponse.json({
      message: "Email de réinitialisation envoyé",
    })
  } catch (error) {
    console.error("Erreur mot de passe oublié:", error)
    return NextResponse.json({ message: "Erreur serveur" }, { status: 500 })
  }
}
