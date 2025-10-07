import ProtectedRoute from "@/components/auth/protected-route"
import ProfileForm from "@/components/profile/profile-form"

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <div className="container mx-auto py-8 px-4">
        <ProfileForm />
      </div>
    </ProtectedRoute>
  )
}
