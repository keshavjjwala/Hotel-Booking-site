import { useState } from 'react';
import Layout from '@/components/layout/Layout';
import RoomCard from '@/components/ui/RoomCard';
import { rooms } from '@/data/rooms';
import { SlidersHorizontal } from 'lucide-react';

const Rooms = () => {
  const [priceFilter, setPriceFilter] = useState<string>('all');
  const [guestsFilter, setGuestsFilter] = useState<string>('all');
  const [ratingFilter, setRatingFilter] = useState<string>('all');

  const filteredRooms = rooms.filter((room) => {
    if (priceFilter !== 'all') {
      if (priceFilter === 'budget' && room.price > 15000) return false;
      if (priceFilter === 'mid' && (room.price < 15000 || room.price > 20000)) return false;
      if (priceFilter === 'luxury' && room.price < 20000) return false;
    }
    if (guestsFilter !== 'all') {
      const guests = parseInt(guestsFilter);
      if (room.guests < guests) return false;
    }
    if (ratingFilter !== 'all') {
      const rating = parseInt(ratingFilter);
      if (room.rating < rating) return false;
    }
    return true;
  });

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-muted pattern-indian">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <p className="text-primary font-medium mb-2 tracking-widest uppercase text-sm">
            Accommodations
          </p>
          <h1 className="heading-display text-foreground mb-4">
            Our Rooms & Suites
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From intimate heritage rooms to expansive royal suites, each accommodation 
            is designed to transport you to an era of regal splendor.
          </p>
        </div>
      </section>

      {/* Filters & Rooms */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          {/* Filters */}
          <div className="bg-card rounded-xl p-6 mb-10 shadow-soft border border-border">
            <div className="flex items-center gap-2 mb-4">
              <SlidersHorizontal className="w-5 h-5 text-primary" />
              <h2 className="font-heading font-semibold text-lg">Filter Rooms</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Price Filter */}
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Price Range
                </label>
                <select
                  value={priceFilter}
                  onChange={(e) => setPriceFilter(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-smooth"
                >
                  <option value="all">All Prices</option>
                  <option value="budget">Under ₹15,000</option>
                  <option value="mid">₹15,000 - ₹20,000</option>
                  <option value="luxury">Above ₹20,000</option>
                </select>
              </div>

              {/* Guests Filter */}
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Guests
                </label>
                <select
                  value={guestsFilter}
                  onChange={(e) => setGuestsFilter(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-smooth"
                >
                  <option value="all">Any</option>
                  <option value="2">2+ Guests</option>
                  <option value="4">4+ Guests</option>
                  <option value="6">6+ Guests</option>
                </select>
              </div>

              {/* Rating Filter */}
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Rating
                </label>
                <select
                  value={ratingFilter}
                  onChange={(e) => setRatingFilter(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-smooth"
                >
                  <option value="all">All Ratings</option>
                  <option value="4">4+ Stars</option>
                  <option value="5">5 Stars Only</option>
                </select>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <p className="text-muted-foreground mb-6">
            Showing {filteredRooms.length} of {rooms.length} rooms
          </p>

          {/* Rooms Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredRooms.map((room) => (
              <RoomCard key={room.id} {...room} />
            ))}
          </div>

          {filteredRooms.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">
                No rooms match your filters. Please try different criteria.
              </p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Rooms;
