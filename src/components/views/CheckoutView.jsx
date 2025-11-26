import React, { useState } from 'react';
import AnimatedView from '../AnimatedView';
import Card from '../Card';
import Button from '../Button';

const CheckoutView = ({ cartTotal, deliveryMethod, onPlaceOrder, onBack }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    notes: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onPlaceOrder({ ...formData, deliveryMethod, total: cartTotal });
  };

  return (
    <AnimatedView className="p-4 max-w-xl mx-auto">
      <button onClick={onBack} className="text-gray-400 mb-6 hover:text-white flex items-center gap-2">
        ← Back to Cart
      </button>
      
      <h2 className="text-2xl font-bold mb-6">Checkout</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Full Name</label>
            <input
              type="text"
              required
              className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 focus:border-orange-500 focus:outline-none transition-colors"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">Phone Number</label>
            <input
              type="tel"
              required
              className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 focus:border-orange-500 focus:outline-none transition-colors"
              value={formData.phone}
              onChange={e => setFormData({...formData, phone: e.target.value})}
              placeholder="080..."
            />
          </div>

          {deliveryMethod === 'delivery' && (
            <div>
              <label className="block text-sm text-gray-400 mb-1">Delivery Address</label>
              <textarea
                required
                className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 focus:border-orange-500 focus:outline-none transition-colors h-24 resize-none"
                value={formData.address}
                onChange={e => setFormData({...formData, address: e.target.value})}
                placeholder="Enter your full address"
              />
            </div>
          )}

          <div>
            <label className="block text-sm text-gray-400 mb-1">Order Notes (Optional)</label>
            <textarea
              className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 focus:border-orange-500 focus:outline-none transition-colors h-20 resize-none"
              value={formData.notes}
              onChange={e => setFormData({...formData, notes: e.target.value})}
              placeholder="Any special instructions?"
            />
          </div>
        </Card>

        <div className="bg-orange-500/10 border border-orange-500/20 rounded-xl p-4 text-center">
          <p className="text-gray-400 text-sm mb-1">Total to Pay</p>
          <p className="text-3xl font-bold text-orange-500">₦{cartTotal}</p>
        </div>

        <Button type="submit" className="w-full">
          Place Order
        </Button>
      </form>
    </AnimatedView>
  );
};

export default CheckoutView;
