import { FoodItem, Category } from '../types';

export const categories: Category[] = [
  {
    id: '1',
    name: 'Pizza',
    image: 'https://images.pexels.com/photos/1146760/pexels-photo-1146760.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: '2',
    name: 'Burgers',
    image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: '3',
    name: 'Sushi',
    image: 'https://images.pexels.com/photos/2098085/pexels-photo-2098085.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: '4',
    name: 'Pasta',
    image: 'https://images.pexels.com/photos/1527603/pexels-photo-1527603.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: '5',
    name: 'Salads',
    image: 'https://images.pexels.com/photos/1213710/pexels-photo-1213710.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: '6',
    name: 'Desserts',
    image: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  }
];

export const foodItems: FoodItem[] = [
  {
    id: '1',
    name: 'Margherita Pizza',
    description: 'Classic delight with 100% real mozzarella cheese and a signature tomato sauce',
    price: 12.99,
    image: 'https://images.pexels.com/photos/1146760/pexels-photo-1146760.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Pizza',
    rating: 4.5,
    reviews: 128,
    popular: true
  },
  {
    id: '2',
    name: 'Double Cheese Burger',
    description: 'Premium quality beef patties with double cheese, lettuce, tomato, and our special sauce',
    price: 10.99,
    image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Burgers',
    rating: 4.7,
    reviews: 213,
    popular: true
  },
  {
    id: '3',
    name: 'Dragon Roll Sushi',
    description: 'Premium sushi roll with eel, crab, and avocado topped with thinly sliced avocado',
    price: 15.99,
    image: 'https://images.pexels.com/photos/2098085/pexels-photo-2098085.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Sushi',
    rating: 4.8,
    reviews: 95,
    popular: true
  },
  {
    id: '4',
    name: 'Spaghetti Carbonara',
    description: 'Italian pasta with crispy pancetta, eggs, parmesan cheese, and black pepper',
    price: 13.99,
    image: 'https://images.pexels.com/photos/1527603/pexels-photo-1527603.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Pasta',
    rating: 4.6,
    reviews: 152,
    popular: false
  },
  {
    id: '5',
    name: 'Caesar Salad',
    description: 'Fresh romaine lettuce with parmesan cheese, croutons, and Caesar dressing',
    price: 8.99,
    image: 'https://images.pexels.com/photos/1213710/pexels-photo-1213710.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Salads',
    rating: 4.3,
    reviews: 87,
    popular: false
  },
  {
    id: '6',
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with a molten center, served with vanilla ice cream',
    price: 7.99,
    image: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Desserts',
    rating: 4.9,
    reviews: 176,
    popular: true
  },
  {
    id: '7',
    name: 'Pepperoni Pizza',
    description: 'Classic pizza topped with spicy pepperoni and 100% real mozzarella cheese',
    price: 14.99,
    image: 'https://images.pexels.com/photos/4109111/pexels-photo-4109111.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Pizza',
    rating: 4.6,
    reviews: 145,
    popular: true
  },
  {
    id: '8',
    name: 'Chicken Burger',
    description: 'Grilled chicken breast with lettuce, tomato, and our special sauce',
    price: 9.99,
    image: 'https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Burgers',
    rating: 4.4,
    reviews: 112,
    popular: false
  }
];