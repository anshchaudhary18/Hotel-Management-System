import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Bed, Users, Shield, Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import heroImage from "@/assets/hero-hotel.jpg";

const Index = () => {
  const features = [
    {
      icon: Bed,
      title: "Luxury Rooms",
      description: "Premium accommodations with modern amenities and stunning views.",
    },
    {
      icon: Users,
      title: "Expert Service",
      description: "24/7 concierge service ensuring your comfort and satisfaction.",
    },
    {
      icon: Shield,
      title: "Safe & Secure",
      description: "Advanced security systems for your peace of mind.",
    },
    {
      icon: Star,
      title: "5-Star Experience",
      description: "Award-winning hospitality and world-class facilities.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Hotel lobby"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center text-primary-foreground">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            Welcome to Grand Hotel
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-150">
            Experience luxury and comfort in the heart of the city
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
            <Link to="/rooms">
              <Button size="lg" variant="secondary" className="shadow-gold">
                Explore Rooms
              </Button>
            </Link>
            <Link to="/booking">
              <Button size="lg" variant="outline" className="bg-background/10 backdrop-blur-sm border-primary-foreground/20 text-primary-foreground hover:bg-background/20">
                Book Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Why Choose Grand Hotel</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover the perfect blend of luxury, comfort, and exceptional service
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="transition-smooth hover:shadow-medium border-border/50">
                  <CardContent className="pt-6 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
                      <Icon className="h-8 w-8 text-accent" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-navy-light text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Experience Luxury?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Book your stay today and enjoy exclusive offers and premium amenities
          </p>
          <Link to="/booking">
            <Button size="lg" variant="secondary" className="shadow-gold">
              Book Your Stay
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2024 Grand Hotel. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
