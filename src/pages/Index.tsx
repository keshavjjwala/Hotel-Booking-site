import { Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import RoomCard from '@/components/ui/RoomCard';
import { rooms } from '@/data/rooms';
import { Crown, Shield, Utensils, Sparkles, Star, ChevronRight } from 'lucide-react';
import heroPalace from '@/assets/hero-palace.jpg';

const features = [
  {
    icon: Crown,
    title: 'Royal Heritage',
    description: 'Experience the grandeur of Indian royalty in our palace-inspired accommodations.',
  },
  {
    icon: Utensils,
    title: 'Authentic Cuisine',
    description: 'Savor exquisite Indian delicacies prepared by master chefs with traditional recipes.',
  },
  {
    icon: Shield,
    title: 'World-Class Service',
    description: 'Our dedicated staff ensures personalized attention to every detail of your stay.',
  },
  {
    icon: Sparkles,
    title: 'Wellness & Spa',
    description: 'Rejuvenate with ancient Ayurvedic treatments and modern wellness therapies.',
  },
];

const testimonials = [
  {
    name: 'Priya Sharma',
    location: 'Mumbai, India',
    rating: 5,
    text: 'An unforgettable experience! The Maharaja Suite was beyond our expectations. The staff made our anniversary truly special.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
  },
  {
    name: 'Rajesh Mehta',
    location: 'Delhi, India',
    rating: 5,
    text: 'Mahal Palace offers authentic Indian hospitality at its finest. The architecture and attention to detail are remarkable.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
  },
  {
    name: 'Sarah Johnson',
    location: 'London, UK',
    rating: 5,
    text: 'A magical journey into Indian heritage. The cultural experiences and warm hospitality made this trip unforgettable.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
  },
];

const Index = () => {
  const featuredRooms = rooms.slice(0, 3);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroPalace}
            alt="Mahal Palace"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 gradient-hero" />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
          <div className="max-w-4xl mx-auto animate-fade-in">
            <p className="text-primary font-medium mb-4 tracking-widest uppercase text-sm">
              Welcome to Mahal Palace
            </p>
            <h1 className="heading-display text-background mb-6 leading-tight">
              Experience the Royal <br />
              <span className="text-primary">Heritage of India</span>
            </h1>
            <p className="text-lg md:text-xl text-background/80 mb-8 max-w-2xl mx-auto">
              Immerse yourself in the timeless elegance of Indian royalty. 
              Where every moment becomes a cherished memory.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/rooms" className="btn-gold inline-flex items-center justify-center gap-2">
                Explore Our Rooms
                <ChevronRight className="w-5 h-5" />
              </Link>
              <Link to="/about" className="btn-outline-gold border-background/30 text-background hover:bg-background/10 hover:text-background">
                Discover Our Story
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative Element */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Featured Rooms Section */}
      <section className="py-20 md:py-28 bg-background pattern-indian">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <p className="text-primary font-medium mb-2 tracking-widest uppercase text-sm">
              Accommodations
            </p>
            <h2 className="heading-section text-foreground mb-4">
              Our Featured Rooms
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Each room tells a story of Indian heritage, crafted with attention to 
              every detail for an authentic royal experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredRooms.map((room) => (
              <RoomCard key={room.id} {...room} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/rooms" className="btn-outline-gold inline-flex items-center gap-2">
              View All Rooms
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 md:py-28 bg-muted">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <p className="text-primary font-medium mb-2 tracking-widest uppercase text-sm">
              Why Choose Us
            </p>
            <h2 className="heading-section text-foreground mb-4">
              The Mahal Palace Experience
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We blend centuries-old traditions with modern luxury to create 
              an experience that's uniquely Indian and world-class.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-8 text-center shadow-soft card-hover border border-border"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full gradient-gold flex items-center justify-center">
                  <feature.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <p className="text-primary font-medium mb-2 tracking-widest uppercase text-sm">
              Testimonials
            </p>
            <h2 className="heading-section text-foreground mb-4">
              What Our Guests Say
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Hear from travelers who have experienced the magic of Mahal Palace.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-8 shadow-soft border border-border"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < testimonial.rating ? 'text-primary fill-primary' : 'text-muted'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-foreground mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 gradient-maroon relative overflow-hidden">
        <div className="absolute inset-0 pattern-indian opacity-20" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="heading-section text-background mb-6">
              Ready to Experience Royal Luxury?
            </h2>
            <p className="text-background/80 text-lg mb-8">
              Book your stay at Mahal Palace and create memories that last a lifetime. 
              Let us take you on a journey through the grandeur of Indian heritage.
            </p>
            <Link
              to="/rooms"
              className="btn-gold inline-flex items-center gap-2"
            >
              Book Your Stay Now
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
