import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Sparkles, MessageSquareText } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user) navigate({ to: "/dashboard" });
  }, [user, loading, navigate]);

  return (
    <main className="min-h-screen" style={{ background: "var(--gradient-soft)" }}>
      <header className="container mx-auto flex items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <img
            src="/favicon.png"
            alt="StudyMate"
            className="h-9 w-9 rounded-lg object-cover"
          />
          <span className="text-lg font-semibold tracking-tight">StudyMate</span>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/login">
            <Button variant="ghost">Log in</Button>
          </Link>
          <Link to="/signup">
            <Button>Get started</Button>
          </Link>
        </div>
      </header>

      <section className="container mx-auto grid gap-12 px-6 py-16 md:grid-cols-2 md:py-28">
        <div className="flex flex-col justify-center">
          <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Powered by AI
          </div>
          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Your AI study buddy,{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "var(--gradient-primary)" }}
            >
              available 24/7
            </span>
          </h1>
          <p className="mt-5 max-w-lg text-lg text-muted-foreground">
            Ask anything about homework, concepts, or topics you're stuck on. StudyMate explains it
            simply, step-by-step.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/signup">
              <Button size="lg" className="shadow-[var(--shadow-elegant)]">
                Start learning free
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline">
                I already have an account
              </Button>
            </Link>
          </div>
        </div>

        <div className="relative">
          <div
            className="absolute -inset-6 rounded-3xl opacity-30 blur-3xl"
            style={{ background: "var(--gradient-hero)" }}
          />
          <div className="relative rounded-2xl border bg-card p-6 shadow-[var(--shadow-elegant)]">
            <div className="mb-4 flex items-center gap-2">
              <MessageSquareText className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">Live chat preview</span>
            </div>
            <div className="space-y-3 text-sm">
              <div className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-tr-sm bg-primary px-4 py-2 text-primary-foreground">
                Explain photosynthesis like I'm 12.
              </div>
              <div className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-muted px-4 py-2">
                Sure! Plants take sunlight, water, and air, and turn them into food (sugar) and
                oxygen. Think of leaves as tiny solar-powered kitchens 🌿☀️
              </div>
              <div className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-tr-sm bg-primary px-4 py-2 text-primary-foreground">
                What's the chemical equation?
              </div>
              <div className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-muted px-4 py-2">
                6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
