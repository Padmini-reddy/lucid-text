import { ArrowDown } from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-16">
      <div className="max-w-4xl mx-auto text-center animate-fade-in">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground">
          Devarinti Padmini
        </h1>
        <p className="text-xl md:text-2xl text-accent font-medium mb-4">
          Full Stack Developer & AI/ML Enthusiast
        </p>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
          Building scalable web applications and solving real-world problems with innovative technology solutions.
        </p>
        <a
          href="#about"
          className="inline-flex items-center gap-2 text-accent hover:text-accent-glow transition-colors group"
        >
          <span className="font-medium">Explore My Work</span>
          <ArrowDown size={20} className="group-hover:translate-y-1 transition-transform" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
