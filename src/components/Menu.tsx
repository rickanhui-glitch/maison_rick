import duckImage from "@/assets/duck-dish.jpg";
import dessertImage from "@/assets/dessert-dish.jpg";
import lobsterImage from "@/assets/lobster-dish.jpg";

const menuItems = [
  {
    name: "Canard Cinq-Épices",
    description: "Peking duck breast, French jus, bok choy, five-spice reduction",
    price: "68",
    image: duckImage,
  },
  {
    name: "Homard XO",
    description: "Maine lobster, XO sauce, butter-poached, seasonal vegetables",
    price: "92",
    image: lobsterImage,
  },
  {
    name: "Lotus Macaron",
    description: "French macaron shells, lotus paste, jasmine tea foam",
    price: "24",
    image: dessertImage,
  },
];

const Menu = () => {
  return (
    <section className="py-24 px-4 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-secondary font-sans text-sm tracking-[0.3em] uppercase mb-4 block">
            Signature Dishes
          </span>
          <h2 className="font-serif text-5xl md:text-6xl font-light text-foreground mb-4">
            A Culinary Journey
          </h2>
          <p className="text-muted-foreground font-sans max-w-2xl mx-auto">
            Each dish tells a story of two cultures, meticulously crafted with 
            the finest ingredients and centuries of tradition
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {menuItems.map((item, index) => (
            <div 
              key={index}
              className="group cursor-pointer"
            >
              <div className="aspect-square overflow-hidden rounded-sm mb-6 relative">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <div className="text-center">
                <h3 className="font-serif text-2xl text-foreground mb-2">
                  {item.name}
                </h3>
                <p className="text-muted-foreground font-sans text-sm mb-4 leading-relaxed">
                  {item.description}
                </p>
                <span className="text-secondary font-sans font-semibold">
                  ${item.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
