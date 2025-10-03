import { Button } from "@/components/ui/button";

const Reservation = () => {
  return (
    <section className="py-24 px-4 bg-gradient-to-br from-primary to-accent text-primary-foreground">
      <div className="max-w-4xl mx-auto text-center">
        <span className="text-secondary font-sans text-sm tracking-[0.3em] uppercase mb-4 block">
          Experience
        </span>
        
        <h2 className="font-serif text-5xl md:text-6xl font-light mb-6">
          Book Your Table
        </h2>
        
        <p className="text-primary-foreground/90 font-sans text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
          Reservations are highly recommended. Our intimate dining room seats just 
          40 guests, ensuring each evening is an exclusive culinary experience.
        </p>
        
        <div className="space-y-4">
          <Button 
            size="lg" 
            className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-sans px-12"
          >
            Make a Reservation
          </Button>
          
          <p className="text-primary-foreground/70 font-sans text-sm">
            Dinner service: Tuesday - Saturday, 6:00 PM - 10:00 PM
          </p>
        </div>
      </div>
    </section>
  );
};

export default Reservation;
