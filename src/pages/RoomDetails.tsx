import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { rooms } from '@/data/rooms';
import { Star, Users, Maximize, Check, ChevronLeft, ChevronRight, Calendar, User } from 'lucide-react';

const RoomDetails = () => {
  const { id } = useParams<{ id: string }>();
  const room = rooms.find((r) => r.id === id);

  const [currentImage, setCurrentImage] = useState(0);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);

  if (!room) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="text-center">
            <h1 className="heading-section text-foreground mb-4">Room Not Found</h1>
            <p className="text-muted-foreground mb-6">
              The room you're looking for doesn't exist.
            </p>
            <Link to="/rooms" className="btn-gold">
              Browse All Rooms
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % room.images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + room.images.length) % room.images.length);
  };

  // Calculate nights and total price
  const calculateNights = () => {
    if (checkIn && checkOut) {
      const start = new Date(checkIn);
      const end = new Date(checkOut);
      const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
      return diff > 0 ? diff : 0;
    }
    return 0;
  };

  const nights = calculateNights();
  const totalPrice = nights * room.price;

  return (
    <Layout>
      {/* Breadcrumb */}
      <section className="py-6 bg-muted">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-muted-foreground hover:text-primary transition-smooth">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
            <Link to="/rooms" className="text-muted-foreground hover:text-primary transition-smooth">
              Rooms
            </Link>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
            <span className="text-foreground">{room.name}</span>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Left Column - Room Details */}
            <div className="lg:col-span-2">
              {/* Image Gallery */}
              <div className="relative rounded-xl overflow-hidden mb-8">
                <img
                  src={room.images[currentImage]}
                  alt={room.name}
                  className="w-full h-[400px] md:h-[500px] object-cover"
                />
                
                {/* Navigation Arrows */}
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 flex items-center justify-center hover:bg-background transition-smooth"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 flex items-center justify-center hover:bg-background transition-smooth"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

                {/* Thumbnails */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {room.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImage(index)}
                      className={`w-3 h-3 rounded-full transition-smooth ${
                        index === currentImage ? 'bg-primary' : 'bg-background/60'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Room Info */}
              <div className="mb-8">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < room.rating ? 'text-primary fill-primary' : 'text-muted'
                      }`}
                    />
                  ))}
                  <span className="text-muted-foreground ml-2">({room.rating}.0)</span>
                </div>

                <h1 className="heading-section text-foreground mb-4">{room.name}</h1>

                <div className="flex flex-wrap items-center gap-6 mb-6 text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary" />
                    <span>Up to {room.guests} Guests</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Maximize className="w-5 h-5 text-primary" />
                    <span>{room.size} sq ft</span>
                  </div>
                </div>

                <p className="text-foreground text-lg leading-relaxed mb-6">
                  {room.longDescription}
                </p>
              </div>

              {/* Amenities */}
              <div className="bg-card rounded-xl p-8 border border-border">
                <h2 className="font-heading text-xl font-semibold text-foreground mb-6">
                  Room Amenities
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {room.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Check className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Booking Form */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 bg-card rounded-xl p-8 shadow-medium border border-border">
                <div className="text-center mb-6 pb-6 border-b border-border">
                  <p className="text-muted-foreground text-sm mb-1">Starting from</p>
                  <p className="text-3xl font-heading font-bold text-primary">
                    ₹{room.price.toLocaleString('en-IN')}
                  </p>
                  <p className="text-muted-foreground text-sm">per night</p>
                </div>

                <form className="space-y-4">
                  {/* Check-in */}
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">
                      Check-in Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input
                        type="date"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-smooth"
                      />
                    </div>
                  </div>

                  {/* Check-out */}
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">
                      Check-out Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input
                        type="date"
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        min={checkIn}
                        className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-smooth"
                      />
                    </div>
                  </div>

                  {/* Guests */}
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">
                      Number of Guests
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <select
                        value={guests}
                        onChange={(e) => setGuests(parseInt(e.target.value))}
                        className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-smooth appearance-none"
                      >
                        {[...Array(room.guests)].map((_, i) => (
                          <option key={i + 1} value={i + 1}>
                            {i + 1} {i === 0 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Price Summary */}
                  {nights > 0 && (
                    <div className="bg-muted rounded-lg p-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          ₹{room.price.toLocaleString('en-IN')} × {nights} nights
                        </span>
                        <span className="text-foreground">
                          ₹{(room.price * nights).toLocaleString('en-IN')}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Service fee</span>
                        <span className="text-foreground">₹500</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Taxes</span>
                        <span className="text-foreground">
                          ₹{Math.round(room.price * nights * 0.18).toLocaleString('en-IN')}
                        </span>
                      </div>
                      <hr className="border-border" />
                      <div className="flex justify-between font-semibold">
                        <span className="text-foreground">Total</span>
                        <span className="text-primary">
                          ₹{(totalPrice + 500 + Math.round(totalPrice * 0.18)).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    className="w-full btn-gold"
                  >
                    Confirm Booking
                  </button>
                </form>

                <p className="text-center text-sm text-muted-foreground mt-4">
                  No payment required for this demo
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default RoomDetails;
