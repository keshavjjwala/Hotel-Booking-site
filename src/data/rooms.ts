export interface Room {
  id: string;
  name: string;
  image: string;
  images: string[];
  price: number;
  rating: number;
  guests: number;
  size: number;
  description: string;
  longDescription: string;
  amenities: string[];
}

export const rooms: Room[] = [
  {
    id: 'maharaja-suite',
    name: 'Maharaja Suite',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800',
    images: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800',
    ],
    price: 25000,
    rating: 5,
    guests: 4,
    size: 1200,
    description: 'Experience royal grandeur in our opulent Maharaja Suite with palace-inspired interiors.',
    longDescription: 'Step into a realm of unparalleled luxury with our Maharaja Suite. This magnificent accommodation features hand-carved furniture, silk drapes, and intricate Rajasthani artwork. The suite includes a separate living area, a private balcony overlooking manicured gardens, and a marble bathroom with a sunken tub.',
    amenities: ['King Size Bed', 'Private Balcony', 'Living Room', 'Marble Bathroom', 'Butler Service', 'Mini Bar', 'Wi-Fi', 'Room Service'],
  },
  {
    id: 'royal-heritage-room',
    name: 'Royal Heritage Room',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
    images: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800',
    ],
    price: 15000,
    rating: 5,
    guests: 2,
    size: 600,
    description: 'A blend of traditional Rajasthani art with modern amenities for the discerning traveler.',
    longDescription: 'Our Royal Heritage Room celebrates the rich artistic heritage of India. Adorned with traditional miniature paintings, hand-woven textiles, and antique furnishings, this room offers an authentic cultural experience without compromising on modern comforts.',
    amenities: ['Queen Size Bed', 'Traditional Decor', 'Rain Shower', 'Work Desk', 'Wi-Fi', 'Room Service', 'Tea Maker', 'Safe'],
  },
  {
    id: 'garden-view-deluxe',
    name: 'Garden View Deluxe',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
    images: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
    ],
    price: 12000,
    rating: 4,
    guests: 2,
    size: 450,
    description: 'Wake up to serene garden views in this elegantly appointed deluxe room.',
    longDescription: 'The Garden View Deluxe room offers a peaceful retreat with stunning views of our Mughal-inspired gardens. The room features contemporary design elements infused with Indian aesthetics, creating a harmonious blend of comfort and culture.',
    amenities: ['Queen Size Bed', 'Garden View', 'Bathtub', 'Wi-Fi', 'Room Service', 'Mini Fridge', 'Tea Maker', 'Safe'],
  },
  {
    id: 'haveli-family-suite',
    name: 'Haveli Family Suite',
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800',
    images: [
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
    ],
    price: 20000,
    rating: 5,
    guests: 6,
    size: 900,
    description: 'Spacious family accommodation inspired by traditional Indian havelis.',
    longDescription: 'The Haveli Family Suite is perfect for families seeking space and heritage charm. Designed after traditional Indian havelis, it features interconnected rooms, a spacious living area, and specially curated children\'s amenities while maintaining the grandeur of palatial living.',
    amenities: ['2 King Size Beds', 'Living Area', 'Kids Corner', 'Two Bathrooms', 'Dining Space', 'Wi-Fi', 'Room Service', 'Butler Service'],
  },
  {
    id: 'courtyard-suite',
    name: 'Courtyard Suite',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800',
    images: [
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
    ],
    price: 18000,
    rating: 5,
    guests: 3,
    size: 750,
    description: 'Private courtyard suite with traditional jharokha windows and water features.',
    longDescription: 'Experience the romance of old India in our Courtyard Suite. Featuring a private courtyard with a flowing fountain, traditional jharokha windows, and hand-painted frescoes, this suite transports you to an era of refined elegance and timeless beauty.',
    amenities: ['King Size Bed', 'Private Courtyard', 'Jharokha Windows', 'Rain Shower', 'Wi-Fi', 'Room Service', 'Mini Bar', 'Safe'],
  },
  {
    id: 'lakeside-pavilion',
    name: 'Lakeside Pavilion',
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800',
    images: [
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800',
    ],
    price: 22000,
    rating: 5,
    guests: 2,
    size: 850,
    description: 'Romantic pavilion-style suite overlooking the serene palace lake.',
    longDescription: 'The Lakeside Pavilion offers an unparalleled romantic setting with panoramic views of our palace lake. This exclusive accommodation features floor-to-ceiling windows, a private deck for sunset viewing, and an indoor-outdoor bathroom concept that connects you with nature.',
    amenities: ['King Size Bed', 'Lake View', 'Private Deck', 'Outdoor Bathtub', 'Wi-Fi', 'Room Service', 'Mini Bar', 'Telescope'],
  },
];
