const About = () => {
  return (
    <section className="py-24 px-4 bg-background">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-secondary font-sans text-sm tracking-[0.3em] uppercase mb-4 block">
            The Chef
          </span>
          
          <h2 className="font-serif text-5xl md:text-6xl font-light text-foreground mb-6">
            Rick Tao
          </h2>
          
          <div className="space-y-4 text-muted-foreground font-sans leading-relaxed">
            <p>
              Born in Shanghai and trained in the kitchens of Paris, Chef Rick Tao 
              has spent two decades perfecting the delicate balance between Eastern 
              and Western culinary traditions.
            </p>
            
            <p>
              His innovative approach earned him three Michelin stars in Lyon before 
              he brought his vision to Los Angeles, where Maison Tao has become a 
              destination for those seeking an extraordinary dining experience.
            </p>
            
            <p>
              "Cooking is not about fusion for the sake of novelty," says Chef Tao. 
              "It's about finding the universal language that exists between cultures, 
              the shared human experience of breaking bread together."
            </p>
          </div>
        </div>
        
        <div className="relative">
          <div className="aspect-[3/4] bg-gradient-to-br from-primary/20 to-accent/20 rounded-sm" />
          <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-secondary/20 rounded-sm" />
        </div>
      </div>
    </section>
  );
};

export default About;
