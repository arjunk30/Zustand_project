import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

const initialProducts = [
  {
    id: '1',
    name: 'Cozy Knit Sweater',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1591047139829-d91ae0185987?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NzEyNjZ8MHwxfHNlYXJjaHw1fHxrbml0JTIwc3dlYXRlcnxlbnwwfDB8fHwxNzAzNDQzNjY3fDI&ixlib=rb-4.0.3&q=80&w=1080',
    description: 'A warm and cozy sweater for those chilly days.'
  },
  {
    id: '2',
    name: 'Classic Denim Jeans',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1541099649105-f69dbd508263?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NzEyNjZ8MHwxfHNlYXJjaHw1fHxkZW5pbSUyMGplYW5zfGVufDB8MHx8fDE3MDM0NDM3MjV8Mg&ixlib=rb-4.0.3&q=80&w=1080',
    description: 'Timeless denim jeans for everyday wear.'
  },
  {
    id: '3',
    name: 'Leather Ankle Boots',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1606820842232-a5e12810cd04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NzEyNjZ8MHwxfHNlYXJjaHwxfHxsZWF0aGVyJTIwYW5rbGUlMjBib290c3xlbnwwfDB8fHwxNzAzNDQzNzgwfDI&ixlib=rb-4.0.3&q=80&w=1080',
    description: 'Stylish and comfortable leather boots.'
  },
  {
    id: '4',
    name: 'Cotton T-Shirt',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1576566588028-cd41977e2030?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NzEyNjZ8MHwxfHNlYXJjaHw3fHxjb3R0b24lMjB0LXNoaXJ0fGVufDB8MHx8fDE3MDM0NDM4MjN8Mg&ixlib=rb-4.0.3&q=80&w=1080',
    description: 'Soft cotton t-shirt, perfect for any casual look.'
  },
  {
    id: '5',
    name: 'Stylish Backpack',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1616453913076-a4c3f5904838?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NzEyNjZ8MHwxfHNlYXJjaHwxfHxzdHlsaXNoJTIwYmFja3BhY2t8ZW58MHwwfHw%3D&ixlib=rb-4.0.3&q=80&w=1080',
    description: 'A trendy and spacious backpack for your essentials.'
  },
  {
    id: '6',
    name: 'Running Shoes',
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1542291026-79eed3a2bb72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NzEyNjZ8MHwxfHNlYXJjaHwxfHxydW5uaW5nJTIwc2hvZXN8ZW58MHwwfHw%3D&ixlib=rb-4.0.3&q=80&w=1080',
    description: 'Lightweight running shoes for performance and comfort.'
  },
  {
    id: '7',
    name: 'Winter Coat',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1601077610037-37651c6c138d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NzEyNjZ8MHwxfHNlYXJjaHwxfHx3aW50ZXIlMjBjb2F0fGVufDB8MHx8fA%3D%3D&ixlib=rb-4.0.3&q=80&w=1080',
    description: 'Warm and insulated coat for extreme cold weather.'
  },
  {
    id: '8',
    name: 'Casual Sneakers',
    price: 54.99,
    image: 'https://images.unsplash.com/photo-1595902094892-311451f2518e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NzEyNjZ8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjBzbmVha2Vyc3xlbnwwfDB8fHw%3D&ixlib=rb-4.0.3&q=80&w=1080',
    description: 'Comfortable and stylish sneakers for casual outings.'
  },
];

export const useCartStore = create(
  persist(
    (set, get) => ({
      products: initialProducts, // Our list of available products
      cart: [], // The items currently in the cart

      // Action to add an item to the cart
      addToCart: (productToAdd) => {
        set((state) => {
          const existingItem = state.cart.find((item) => item.id === productToAdd.id);
          if (existingItem) {
            // If item already exists, increase its quantity
            return {
              cart: state.cart.map((item) =>
                item.id === productToAdd.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            };
          } else {
            // If new item, add it with quantity 1
            return {
              cart: [...state.cart, { ...productToAdd, quantity: 1 }],
            };
          }
        });
      },

      // Action to remove an item completely from the cart
      removeFromCart: (productId) => {
        set((state) => ({
          cart: state.cart.filter((item) => item.id !== productId),
        }));
      },

      // Action to increase the quantity of an item in the cart
      increaseQuantity: (productId) => {
        set((state) => ({
          cart: state.cart.map((item) =>
            item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
          ),
        }));
      },

      // Action to decrease the quantity of an item in the cart
      decreaseQuantity: (productId) => {
        set((state) => ({
          cart: state.cart
            .map((item) =>
              item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
            )
            .filter((item) => item.quantity > 0), // Remove item if quantity drops to 0
        }));
      },

      // Action to clear all items from the cart
      clearCart: () => {
        set({ cart: [] });
      },

      // Selector to get the total number of items in the cart (sum of quantities)
      getTotalItems: () => {
        return get().cart.reduce((total, item) => total + item.quantity, 0);
      },

      // Selector to get the total price of all items in the cart
      getTotalPrice: () => {
        return get().cart.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
      },
    }),
    {
      name: 'cart-storage', // unique name
      storage: createJSONStorage(() => localStorage), // define where to store the state
    }
  )
);