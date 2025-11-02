import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Restaurant, FilterOptions } from '../types/restaurant.types';

export const useRestaurantsStore = defineStore('restaurants', () => {
  const restaurants = ref<Restaurant[]>([
    {
      id: '1',
      name: 'Potato Paradise',
      address: '123 Main St',
      city: 'Manila',
      cuisine: 'American',
      rating: 4.5,
      dishes: [
        {
          id: 'd1',
          name: 'Classic Baked Potato',
          description: 'Fluffy baked potato with butter and sour cream',
          price: 250,
          category: 'Main',
          restaurantId: '1'
        },
        {
          id: 'd2',
          name: 'Loaded Fries',
          description: 'Crispy fries topped with cheese, bacon, and green onions',
          price: 180,
          category: 'Appetizer',
          restaurantId: '1'
        },
        {
          id: 'd3',
          name: 'Sweet Potato Pie',
          description: 'Homemade sweet potato pie with whipped cream',
          price: 150,
          category: 'Dessert',
          restaurantId: '1'
        }
      ]
    },
    {
      id: '2',
      name: 'Spud Central',
      address: '456 Oak Ave',
      city: 'Quezon City',
      cuisine: 'Asian Fusion',
      rating: 4.2,
      dishes: [
        {
          id: 'd4',
          name: 'Mashed Potato Bowl',
          description: 'Creamy mashed potatoes with gravy and vegetables',
          price: 220,
          category: 'Main',
          restaurantId: '2'
        },
        {
          id: 'd5',
          name: 'Potato Spring Rolls',
          description: 'Crispy spring rolls filled with seasoned potatoes',
          price: 160,
          category: 'Appetizer',
          restaurantId: '2'
        }
      ]
    },
    {
      id: '3',
      name: 'The Tuber House',
      address: '789 Elm Blvd',
      city: 'Manila',
      cuisine: 'Mediterranean',
      rating: 4.8,
      dishes: [
        {
          id: 'd6',
          name: 'Garlic Roasted Potatoes',
          description: 'Herb-roasted baby potatoes with garlic and olive oil',
          price: 200,
          category: 'Side',
          restaurantId: '3'
        },
        {
          id: 'd7',
          name: 'Potato Gnocchi',
          description: 'Handmade potato gnocchi with marinara sauce',
          price: 280,
          category: 'Main',
          restaurantId: '3'
        },
        {
          id: 'd8',
          name: 'Hasselback Potatoes',
          description: 'Thinly sliced potatoes baked to perfection',
          price: 190,
          category: 'Side',
          restaurantId: '3'
        }
      ]
    },
    {
      id: '4',
      name: 'Fry Station',
      address: '321 Pine St',
      city: 'Makati',
      cuisine: 'Fast Food',
      rating: 4.0,
      dishes: [
        {
          id: 'd9',
          name: 'Curly Fries',
          description: 'Seasoned curly fries with special dipping sauce',
          price: 120,
          category: 'Appetizer',
          restaurantId: '4'
        },
        {
          id: 'd10',
          name: 'Potato Wedges',
          description: 'Thick-cut potato wedges with herbs',
          price: 140,
          category: 'Appetizer',
          restaurantId: '4'
        }
      ]
    }
  ]);

  const filters = ref<FilterOptions>({});

  const filteredRestaurants = computed(() => {
    let result = restaurants.value;

    if (filters.value.city) {
      result = result.filter(r => 
        r.city.toLowerCase().includes(filters.value.city!.toLowerCase())
      );
    }

    if (filters.value.dishName) {
      result = result.filter(r =>
        r.dishes.some(d =>
          d.name.toLowerCase().includes(filters.value.dishName!.toLowerCase())
        )
      );
    }

    if (filters.value.cuisine) {
      result = result.filter(r =>
        r.cuisine.toLowerCase().includes(filters.value.cuisine!.toLowerCase())
      );
    }

    return result;
  });

  const getRestaurantById = (id: string) => {
    return restaurants.value.find(r => r.id === id);
  };

  const setFilters = (newFilters: FilterOptions) => {
    filters.value = { ...newFilters };
  };

  const clearFilters = () => {
    filters.value = {};
  };

  return {
    restaurants,
    filters,
    filteredRestaurants,
    getRestaurantById,
    setFilters,
    clearFilters
  };
});
