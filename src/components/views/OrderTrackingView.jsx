import React from 'react';
import AnimatedView from '../AnimatedView';
import Card from '../Card';
import { CheckCircleIcon } from '../icons';

const OrderTrackingView = ({ order, onBack }) => {
  const steps = [
    { status: 'Processing', label: 'Order Placed' },
    { status: 'Processing', label: 'Preparing' },
    { status: 'Out for Delivery', label: order.deliveryMethod === 'pickup' ? 'Ready for Pickup' : 'Out for Delivery' },
    { status: 'Delivered', label: order.deliveryMethod === 'pickup' ? 'Picked Up' : 'Delivered' }
  ];

  // Mock current step based on status
  const getCurrentStep = (status) => {
    if (status === 'Processing') return 1;
    if (status === 'Out for Delivery') return 2;
    if (status === 'Delivered') return 3;
    return 0;
  };

  const currentStep = getCurrentStep(order.status);

  return (
    <AnimatedView className="p-4 max-w-xl mx-auto flex flex-col items-center justify-center min-h-[60vh]">
      {onBack && (
        <button onClick={onBack} className="self-start text-gray-400 mb-6 hover:text-white flex items-center gap-2">
          ← Back
        </button>
      )}
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircleIcon className="w-10 h-10 text-green-500" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Order Received!</h2>
        <p className="text-gray-400">Order ID: #{order.id}</p>
      </div>

      <Card className="w-full p-6">
        <div className="relative">
          {/* Progress Line */}
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-700" />
          
          <div className="space-y-8 relative">
            {steps.map((step, index) => {
              const isCompleted = index <= currentStep;
              const isCurrent = index === currentStep;

              return (
                <div key={index} className="flex items-center gap-4">
                  <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors ${
                    isCompleted 
                      ? 'bg-orange-500 border-orange-500 text-white' 
                      : 'bg-gray-900 border-gray-700 text-gray-500'
                  }`}>
                    {isCompleted && <span className="text-xs">✓</span>}
                  </div>
                  <div>
                    <p className={`font-bold ${isCompleted ? 'text-white' : 'text-gray-500'}`}>
                      {step.label}
                    </p>
                    {isCurrent && (
                      <p className="text-xs text-orange-500 animate-pulse">In Progress...</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Card>
    </AnimatedView>
  );
};

export default OrderTrackingView;
