import { useState, useEffect } from 'react';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setTimeout(() => {
        const mockProducts = {
          cakes: [
            { 
              id: 1, 
              name: 'Chocolate Cake', 
              price: 'Rs.2500',
              image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80'
            },
            { 
              id: 2, 
              name: 'Vanilla Cake', 
              price: 'RS.2200',
              image: 'https://images.unsplash.com/photo-1559620192-032c4bc4674e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80'
            },
            { 
              id: 3, 
              name: 'Red Velvet', 
              price: 'Rs.2800',
              image: 'https://media.istockphoto.com/id/1368072285/photo/red-velvet-cake.jpg?s=612x612&w=0&k=20&c=mtjDK96myy27OHhfD9QXjfZg5j4xu6je35AjdAJNr1Q='
            },
            { 
              id: 4, 
              name: 'Cheesecake', 
              price: '$Rs.300',
              image: 'https://images.unsplash.com/photo-1524351199678-941a58a3df50?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80'
            },
          ],
          cupcakes: [
            { 
              id: 1, 
              name: 'Chocolate Cupcake', 
              price: 'Rs.1400',
              image: 'https://images.unsplash.com/photo-1603532648955-039310d9ed75?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80'
            },
            { 
              id: 2, 
              name: 'Vanilla Cupcake', 
              price: 'Rs.1300',
              image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80'
            },
            { 
              id: 3, 
              name: 'Strawberry Cupcake', 
              price: 'Rs.1450',
              image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80'
            },
            { 
              id: 4, 
              name: 'Lemon Cupcake', 
              price: 'Rs.1350',
              image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDWZ1ijz_pFhLNQjEfMH8XTgkf3kClTH8wHA&s'
            },
          ]
        };
        setProducts(mockProducts);
        setLoading(false);
      }, 2000);
    } catch (error) {
      console.log('Error fetching products', error);
      setLoading(false);
    }
  };

  return { products, loading };
}