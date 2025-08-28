import  { useState } from 'react';
import { ShoppingCart, MapPin, Clock, Star, Plus, Minus, CreditCard, X } from 'lucide-react';

const restaurants = [
  { id: 1, name: "Italian Bistro", rating: 4.8, time: "25-30 min", image: "https://images.unsplash.com/photo-1647482770207-06bfdc9458a9?ixid=M3w3MjUzNDh8MHwxfHNlYXJjaHwxfHxmb29kJTIwZGVsaXZlcnklMjByZXN0YXVyYW50JTIwbWVhbHxlbnwwfHx8fDE3NTYzNDAzMzR8MA&ixlib=rb-4.1.0&fit=fillmax&h=300&w=400" },
  { id: 2, name: "Burger Palace", rating: 4.6, time: "20-25 min", image: "https://images.unsplash.com/photo-1647482770207-4e8f5ba7b33e?ixid=M3w3MjUzNDh8MHwxfHNlYXJjaHwyfHxmb29kJTIwZGVsaXZlcnklMjByZXN0YXVyYW50JTIwbWVhbHxlbnwwfHx8fDE3NTYzNDAzMzR8MA&ixlib=rb-4.1.0&fit=fillmax&h=300&w=400" },
  { id: 3, name: "Asian Kitchen", rating: 4.9, time: "30-35 min", image: "https://images.unsplash.com/photo-1647482770349-cd97ebde313c?ixid=M3w3MjUzNDh8MHwxfHNlYXJjaHwzfHxmb29kJTIwZGVsaXZlcnklMjByZXN0YXVyYW50JTIwbWVhbHxlbnwwfHx8fDE3NTYzNDAzMzR8MA&ixlib=rb-4.1.0&fit=fillmax&h=300&w=400" }
];

const menuItems = [
  { id: 1, name: "Margherita Pizza", price: 16.99, restaurant: "Italian Bistro", image: "https://images.unsplash.com/photo-1647482770214-45ac3b15d70c?ixid=M3w3MjUzNDh8MHwxfHNlYXJjaHw0fHxmb29kJTIwZGVsaXZlcnklMjByZXN0YXVyYW50JTIwbWVhbHxlbnwwfHx8fDE3NTYzNDAzMzR8MA&ixlib=rb-4.1.0&fit=fillmax&h=300&w=400" },
  { id: 2, name: "Classic Burger", price: 12.99, restaurant: "Burger Palace", image: "https://images.unsplash.com/photo-1647482770208-529bdb28b3d6?ixid=M3w3MjUzNDh8MHwxfHNlYXJjaHw1fHxmb29kJTIwZGVsaXZlcnklMjByZXN0YXVyYW50JTIwbWVhbHxlbnwwfHx8fDE3NTYzNDAzMzR8MA&ixlib=rb-4.1.0&fit=fillmax&h=300&w=400" },
  { id: 3, name: "Pad Thai", price: 14.99, restaurant: "Asian Kitchen", image: "https://images.unsplash.com/photo-1647482770231-0efa17132429?ixid=M3w3MjUzNDh8MHwxfHNlYXJjaHw2fHxmb29kJTIwZGVsaXZlcnklMjByZXN0YXVyYW50JTIwbWVhbHxlbnwwfHx8fDE3NTYzNDAzMzR8MA&ixlib=rb-4.1.0&fit=fillmax&h=300&w=400" }
];

function App() {
  const [cart, setCart] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [currentView, setCurrentView] = useState('restaurants');
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  const addToCart = (item) => {
    const existing = cart.find(c => c.id === item.id);
    if (existing) {
      setCart(cart.map(c => c.id === item.id ? {...c, quantity: c.quantity + 1} : c));
    } else {
      setCart([...cart, {...item, quantity: 1}]);
    }
  };

  const updateQuantity = (id, change) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQuantity = item.quantity + change;
        return newQuantity > 0 ? {...item, quantity: newQuantity} : null;
      }
      return item;
    }).filter(Boolean));
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const processPayment = async () => {
    try {
      const response = await fetch('', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: Math.round(total * 100),
          currency: 'usd',
          payment_method_types: ['card']
        })
      });
      
      if (response.ok) {
        alert('Payment successful! Your order is being prepared.');
        setCart([]);
        setShowCheckout(false);
      }
    } catch (error) {
      alert('Payment processing is currently unavailable. Please try again later.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-orange-600">QuickEats</h1>
          <div className="flex items-center space-x-4">
            <div className="flex items-center text-gray-600">
              <MapPin className="w-4 h-4 mr-1" />
              <span className="text-sm">New York, NY</span>
            </div>
            <button 
              onClick={() => setShowCheckout(true)}
              className="relative bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Cart ({cart.length})
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {currentView === 'restaurants' && (
          <>
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Restaurants near you</h2>
              <p className="text-gray-600">Choose from top-rated restaurants</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {restaurants.map(restaurant => (
                <div 
                  key={restaurant.id}
                  onClick={() => {
                    setSelectedRestaurant(restaurant);
                    setCurrentView('menu');
                  }}
                  className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow cursor-pointer overflow-hidden"
                >
                  <img src={restaurant.image} alt={restaurant.name} className="w-full h-48 object-cover" />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{restaurant.name}</h3>
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-400 mr-1" />
                        <span>{restaurant.rating}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        <span>{restaurant.time}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Popular dishes</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {menuItems.map(item => (
                  <div key={item.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
                    <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
                    <div className="p-6">
                      <h3 className="text-lg font-semibold mb-1">{item.name}</h3>
                      <p className="text-gray-600 text-sm mb-3">{item.restaurant}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xl font-bold text-orange-600">${item.price}</span>
                        <button 
                          onClick={() => addToCart(item)}
                          className="bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center"
                        >
                          <Plus className="w-4 h-4 mr-1" />
                          Add
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {currentView === 'menu' && selectedRestaurant && (
          <div>
            <button 
              onClick={() => setCurrentView('restaurants')}
              className="mb-6 text-orange-600 hover:text-orange-700"
            >
              ← Back to restaurants
            </button>
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{selectedRestaurant.name}</h2>
              <div className="flex items-center text-gray-600">
                <Star className="w-4 h-4 text-yellow-400 mr-1" />
                <span className="mr-4">{selectedRestaurant.rating}</span>
                <Clock className="w-4 h-4 mr-1" />
                <span>{selectedRestaurant.time}</span>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {menuItems.filter(item => item.restaurant === selectedRestaurant.name).map(item => (
                <div key={item.id} className="bg-white rounded-xl shadow-sm p-6 flex">
                  <img src={item.image} alt={item.name} className="w-24 h-24 rounded-lg object-cover mr-4" />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-2">{item.name}</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-orange-600">${item.price}</span>
                      <button 
                        onClick={() => addToCart(item)}
                        className="bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center"
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {showCheckout && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full max-h-screen overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Your Order</h2>
                <button onClick={() => setShowCheckout(false)}>
                  <X className="w-6 h-6" />
                </button>
              </div>

              {cart.length === 0 ? (
                <p className="text-gray-600 text-center py-8">Your cart is empty</p>
              ) : (
                <>
                  <div className="space-y-4 mb-6">
                    {cart.map(item => (
                      <div key={item.id} className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold">{item.name}</h3>
                          <p className="text-gray-600">${item.price}</p>
                        </div>
                        <div className="flex items-center space-x-3">
                          <button 
                            onClick={() => updateQuantity(item.id, -1)}
                            className="bg-gray-200 p-1 rounded"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span>{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, 1)}
                            className="bg-gray-200 p-1 rounded"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-4 mb-6">
                    <div className="flex justify-between text-xl font-bold">
                      <span>Total: ${total.toFixed(2)}</span>
                    </div>
                  </div>

                  <button 
                    onClick={processPayment}
                    className="w-full bg-orange-600 text-white py-3 rounded-lg flex items-center justify-center"
                  >
                    <CreditCard className="w-5 h-5 mr-2" />
                    Pay ${total.toFixed(2)}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
 