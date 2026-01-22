import { Link } from 'react-router-dom';
import { Star, Users, Maximize } from 'lucide-react';

interface RoomCardProps {
  id: string;
  name: string;
  image: string;
  price: number;
  rating: number;
  guests: number;
  size: number;
  description: string;
}

const RoomCard = ({ id, name, image, price, rating, guests, size, description }: RoomCardProps) => {
  return (
    <div className="group bg-card rounded-xl overflow-hidden shadow-soft card-hover border border-border">
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
          ₹{price.toLocaleString('en-IN')}/night
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${i < rating ? 'text-primary fill-primary' : 'text-muted'}`}
            />
          ))}
          <span className="text-sm text-muted-foreground ml-2">({rating}.0)</span>
        </div>

        <h3 className="font-heading text-xl font-semibold text-foreground mb-2">{name}</h3>
        
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{description}</p>

        <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{guests} Guests</span>
          </div>
          <div className="flex items-center gap-1">
            <Maximize className="w-4 h-4" />
            <span>{size} sq ft</span>
          </div>
        </div>

        <Link
          to={`/rooms/${id}`}
          className="block w-full text-center btn-gold"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default RoomCard;
