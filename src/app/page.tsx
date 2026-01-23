import { GravityStarsBackground } from "@/components/animate-ui/components/backgrounds/gravity-stars";
import PlayButton from "@/components/ui/play-button";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-background text-foreground overflow-hidden">
      <GravityStarsBackground className="absolute inset-0 z-0" />
      <div className="relative z-10">
        <h1 className="flex  justify-center items-center gap-4 md:gap-6 text-5xl md:text-7xl font-bold tracking-tight mb-6">
          <img
            src="/logo.png"
            alt="Sketchy Logo"
            className="h-20 md:h-42 w-auto object-contain drop-shadow-lg"
          />
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl text-center">
          Draw • Guess • Laugh with friends in real-time multiplayer madness
        </p>

        <PlayButton />
      </div>
    </div>
  );
}
