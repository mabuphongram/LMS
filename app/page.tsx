'use client'
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/themeToggle";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
export default function Home() {

  const router = useRouter();

  const {
    data: session,
    // isPending, //loading state
    // error, //error object
    // refetch //refetch the session
  } = authClient.useSession()

  //sign out
  async function signOut () {
    await authClient.signOut({
  fetchOptions: {
    onSuccess: () => {
      router.push("/login"); // redirect to login page
    },
  },
});

toast.success("Successfully signed out");
  }

  return (
    <div className="p-24">
      <h1 className="text-blue"> Welcome to My LMS project</h1>
      <ThemeToggle />
      {
        session ? (
          <div>
            <p>{session.user.name}</p>
            <Button onClick={signOut}>Logout</Button>
          </div>

        ) : (
          <Button onClick={()=>router.push('/login')}>Login</Button>
        )
      }
    </div>
  )
}
