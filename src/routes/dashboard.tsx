import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MessageSquareText, LogOut, Sparkles } from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
});

function Dashboard() {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/login" });
  }, [user, loading, navigate]);

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center text-muted-foreground">
        Loading…
      </div>
    );
  }

  const name =
    (user.user_metadata?.full_name as string | undefined) ?? user.email?.split("@")[0] ?? "Student";
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <main className="min-h-screen" style={{ background: "var(--gradient-soft)" }}>
      <header className="container mx-auto flex items-center justify-between px-6 py-6">
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/favicon.png"
            alt="StudyMate"
            className="h-9 w-9 rounded-lg object-cover"
          />
          <span className="text-lg font-semibold tracking-tight">StudyMate</span>
        </Link>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 rounded-full border bg-card px-2 py-1 pr-3 transition hover:shadow-[var(--shadow-elegant)]">
              <Avatar className="h-8 w-8">
                <AvatarFallback
                  className="text-primary-foreground text-xs font-semibold"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  {initials}
                </AvatarFallback>
              </Avatar>
              <span className="hidden text-sm font-medium sm:inline">{name}</span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="flex flex-col">
                <span className="font-medium">{name}</span>
                <span className="text-xs font-normal text-muted-foreground">{user.email}</span>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={async () => {
                await signOut();
                navigate({ to: "/" });
              }}
            >
              <LogOut className="mr-2 h-4 w-4" /> Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </header>

      <section className="container mx-auto px-6 py-10">
        <div className="mb-2 inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          Ready when you are
        </div>
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Welcome, {name} 👋</h1>
        <p className="mt-2 max-w-xl text-muted-foreground">
          Stuck on a problem? Need a concept explained? Open the chat and ask anything.
        </p>

        <div className="mt-8">
          <Link
            to="/chat"
            className="group block max-w-xl rounded-2xl border bg-card p-6 transition hover:shadow-[var(--shadow-elegant)]"
          >
            <div
              className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-primary-foreground"
              style={{ background: "var(--gradient-primary)" }}
            >
              <MessageSquareText className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-semibold">Open AI Chatbot</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Ask anything about homework, math, science, history, languages.
            </p>
            <Button className="mt-5">Start chatting</Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
