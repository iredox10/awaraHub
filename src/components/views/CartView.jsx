import React, { useState } from 'react';
import AnimatedView from '../AnimatedView';
import Card from '../Card';
import Button from '../Button';
import { TruckIcon, HomeIcon } from '../icons';

const CartView = ({ cart, updateQuantity, removeFromCart, onCheckout }) => {
  const [deliveryMethod, setDeliveryMethod] = useState('delivery'); // 'delivery' or 'pickup'
  
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = deliveryMethod === 'delivery' ? 200 : 0;
  const total = subtotal + deliveryFee;

  return (
    <AnimatedView className="p-4 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Your Cart</h2>

      {cart.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <p>Your cart is empty.</p>
        </div>
      ) : (
        <>
          <div className="space-y-4 mb-8">
            {cart.map(item => (
              <Card key={item.id} className="flex items-center justify-between p-3">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-lg bg-gray-700 overflow-hidden">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="font-bold">{item.name}</h3>
                    <p className="text-yellow-400">₦{item.price}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center hover:bg-gray-600"
                  >
                    -
                  </button>
                  <span className="font-bold w-4 text-center">{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center hover:bg-gray-600"
                  >
                    +
                  </button>
                </div>
              </Card>
            ))}
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold mb-3">Delivery Method</h3>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setDeliveryMethod('delivery')}
                className={`p-4 rounded-xl border transition-all flex flex-col items-center gap-2 ${
                  deliveryMethod === 'delivery' 
                    ? 'bg-orange-500/20 border-orange-500 text-orange-500' 
                    : 'bg-gray-800 border-gray-700 text-gray-400'
                }`}
              >
                <TruckIcon className="w-6 h-6" />
                <span className="font-bold">Delivery</span>
                <span className="text-xs">+₦200</span>
              </button>
              
              <button
                onClick={() => setDeliveryMethod('pickup')}
                className={`p-4 rounded-xl border transition-all flex flex-col items-center gap-2 ${
                  deliveryMethod === 'pickup' 
                    ? 'bg-orange-500/20 border-orange-500 text-orange-500' 
                    : 'bg-gray-800 border-gray-700 text-gray-400'
                }`}
              >
                <HomeIcon className="w-6 h-6" />
                <span className="font-bold">Pickup</span>
                <span className="text-xs">Free</span>
              </button>
            </div>
          </div>

          <Card className="mb-8 bg-gray-800/50">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span>₦{subtotal}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Delivery Fee</span>
                <span>₦{deliveryFee}</span>
              </div>
              <div className="border-t border-gray-700 pt-2 mt-2 flex justify-between text-lg font-bold text-white">
                <span>Total</span>
                <span>₦{total}</span>
              </div>
            </div>
          </Card>

          <Button onClick={() => onCheckout({ total, deliveryMethod })} className="w-full">
            Proceed to Checkout
          </Button>
        </>
      )}
    </AnimatedView>
  );
};

export default CartView;
