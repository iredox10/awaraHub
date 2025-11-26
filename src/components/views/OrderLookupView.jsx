import React, { useState } from 'react';
import AnimatedView from '../AnimatedView';
import Card from '../Card';
import Button from '../Button';
import { orders } from '../../data/orders';

const OrderLookupView = ({ onTrack, onBack }) => {
  const [orderId, setOrderId] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple lookup in mock data
    const foundOrder = orders.find(o => o.id === orderId.trim());
    
    if (foundOrder) {
      onTrack(foundOrder);
    } else {
      setError('Order not found. Please check the ID.');
    }
  };

  return (
    <AnimatedView className="flex flex-col items-center justify-center min-h-[60vh] p-4">
      <Card className="w-full max-w-md p-8">
        <h2 className="text-2xl font-bold mb-6 text-center">Track Your Order</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Order ID</label>
            <input
              type="text"
              value={orderId}
              onChange={(e) => {
                setOrderId(e.target.value);
                setError('');
              }}
              placeholder="e.g., ORD-001"
              className="w-full bg-gray-800 border border-gray-700 rounded-xl p-4 text-lg focus:border-orange-500 focus:outline-none transition-colors text-center tracking-widest"
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm text-center">{error}</p>
          )}

          <Button type="submit" className="w-full">
            Track Order
          </Button>
          
          <button 
            type="button"
            onClick={onBack}
            className="w-full text-gray-400 text-sm hover:text-white mt-4"
          >
            Cancel
          </button>
        </form>
      </Card>
    </AnimatedView>
  );
};

export default OrderLookupView;
