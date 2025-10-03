const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="font-serif text-3xl mb-4">Maison Tao</h3>
            <p className="text-background/70 font-sans text-sm">
              Chinese-French fusion cuisine in the heart of Los Angeles
            </p>
          </div>
          
          <div>
            <h4 className="font-sans font-semibold mb-4 tracking-wide uppercase text-sm">
              Location
            </h4>
            <address className="text-background/70 font-sans text-sm not-italic leading-relaxed">
              1234 Wilshire Boulevard<br />
              Los Angeles, CA 90017<br />
              <a href="tel:+13105551234" className="hover:text-secondary transition-colors">
                (310) 555-1234
              </a>
            </address>
          </div>
          
          <div>
            <h4 className="font-sans font-semibold mb-4 tracking-wide uppercase text-sm">
              Hours
            </h4>
            <div className="text-background/70 font-sans text-sm space-y-1">
              <p>Tuesday - Thursday: 6:00 PM - 10:00 PM</p>
              <p>Friday - Saturday: 6:00 PM - 11:00 PM</p>
              <p>Sunday - Monday: Closed</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-background/20 pt-8 text-center">
          <p className="text-background/60 font-sans text-sm">
            © 2025 Maison Tao. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
