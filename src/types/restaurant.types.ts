export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  restaurantId: string;
}

export interface Restaurant {
  id: string;
  name: string;
  address: string;
  city: string;
  cuisine: string;
  rating: number;
  dishes: Dish[];
}

export interface OrderItem {
  dish: Dish;
  quantity: number;
}

export interface Order {
  id: string;
  restaurantId: string;
  restaurantName: string;
  items: OrderItem[];
  totalAmount: number;
  deliveryAddress: string;
  estimatedDeliveryTime: string;
  status: 'pending' | 'confirmed' | 'delivered';
  createdAt: Date;
  rating?: number;
}

export interface FilterOptions {
  city?: string;
  dishName?: string;
  cuisine?: string;
}
