import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-dish.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div className="mb-6">
          <span className="text-secondary font-sans text-sm tracking-[0.3em] uppercase">
            Los Angeles
          </span>
        </div>

        <h1 className="font-serif text-6xl md:text-8xl font-light text-primary-foreground mb-6 tracking-tight">
          Chef Rick Tao
        </h1>

        <p className="font-serif text-2xl md:text-3xl text-primary-foreground/90 mb-4 italic">
          Where East Meets West
        </p>

        <p className="font-sans text-lg text-primary-foreground/80 mb-12 max-w-2xl mx-auto">
          Chef Rick Tao's innovative Chinese-French fusion cuisine, blending
          centuries of culinary tradition with modern artistry
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="default" size="lg" className="font-sans">
            Reserve a Table
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="font-sans border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
          >
            View Menu
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
