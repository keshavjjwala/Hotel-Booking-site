import Layout from '@/components/layout/Layout';
import { Heart, Award, Users, History } from 'lucide-react';

const values = [
  {
    icon: Heart,
    title: 'Atithi Devo Bhava',
    description: 'Guest is God - we embrace this ancient Indian philosophy in every interaction.',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'We pursue perfection in every detail, from the finest linens to culinary artistry.',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'We support local artisans and communities, preserving traditional crafts.',
  },
  {
    icon: History,
    title: 'Heritage',
    description: 'We are custodians of history, preserving and sharing India\'s rich cultural legacy.',
  },
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-muted pattern-indian">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <p className="text-primary font-medium mb-2 tracking-widest uppercase text-sm">
            Our Story
          </p>
          <h1 className="heading-display text-foreground mb-4">
            About Mahal Palace
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A legacy of hospitality rooted in centuries of royal tradition, 
            where every guest is welcomed as family.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800"
                alt="Palace Interior"
                className="rounded-xl shadow-medium w-full h-[400px] object-cover"
              />
            </div>
            <div>
              <p className="text-primary font-medium mb-2 tracking-widest uppercase text-sm">
                Est. 1892
              </p>
              <h2 className="heading-section text-foreground mb-6">
                A Palace with a Story
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Mahal Palace stands as a testament to the grandeur of Indian royalty. 
                  Originally built in 1892 by Maharaja Ranjit Singh as a summer retreat, 
                  this architectural marvel has witnessed over a century of history.
                </p>
                <p>
                  In 1975, the royal family opened its doors to travelers seeking an 
                  authentic Indian experience. Today, the palace has been meticulously 
                  restored, blending the opulence of its heritage with contemporary luxury.
                </p>
                <p>
                  Every corridor tells a story. From the hand-painted frescoes depicting 
                  scenes from the Ramayana to the antique chandeliers imported from Belgium, 
                  each element has been preserved to offer guests a journey through time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <p className="text-primary font-medium mb-2 tracking-widest uppercase text-sm">
              Our Values
            </p>
            <h2 className="heading-section text-foreground mb-4">
              What We Stand For
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our values are rooted in the timeless principles of Indian hospitality, 
              guiding every aspect of the Mahal Palace experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-8 text-center shadow-soft border border-border card-hover"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full gradient-gold flex items-center justify-center">
                  <value.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <p className="text-primary font-medium mb-2 tracking-widest uppercase text-sm">
                Our Team
              </p>
              <h2 className="heading-section text-foreground mb-6">
                Meet the Family
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  At Mahal Palace, we believe that true hospitality comes from the heart. 
                  Our team is not just staff – they are the custodians of a tradition that 
                  dates back generations.
                </p>
                <p>
                  From our experienced chefs who have perfected family recipes passed down 
                  through generations, to our housekeeping team trained in the art of 
                  traditional Indian homemaking, every member brings authentic warmth to 
                  your stay.
                </p>
                <p>
                  Many of our team members are from families that have served the palace 
                  for decades, carrying forward a legacy of service excellence that makes 
                  Mahal Palace truly special.
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800"
                alt="Hotel Staff"
                className="rounded-xl shadow-medium w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 gradient-maroon relative overflow-hidden">
        <div className="absolute inset-0 pattern-indian opacity-20" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '130+', label: 'Years of Heritage' },
              { number: '50+', label: 'Luxury Rooms' },
              { number: '10K+', label: 'Happy Guests' },
              { number: '4.9', label: 'Guest Rating' },
            ].map((stat, index) => (
              <div key={index}>
                <p className="text-4xl md:text-5xl font-heading font-bold text-primary mb-2">
                  {stat.number}
                </p>
                <p className="text-background/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
