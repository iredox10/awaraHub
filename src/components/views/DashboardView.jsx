import React, { useState } from 'react';
import AnimatedView from '../AnimatedView';
import Card from '../Card';
import { orders as initialOrders } from '../../data/orders';
import { customers } from '../../data/customers';

const DashboardView = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.phone.includes(searchTerm)
  );

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'orders', label: 'Orders' },
    { id: 'customers', label: 'Customers' },
    { id: 'payments', label: 'Payments' },
  ];

  return (
    <AnimatedView className="p-4 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Admin Dashboard</h2>

      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
              activeTab === tab.id 
                ? 'bg-orange-500 text-white' 
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-6 bg-gradient-to-br from-orange-500/20 to-yellow-500/20">
              <h3 className="text-gray-400 mb-2">Total Revenue</h3>
              <p className="text-3xl font-bold text-white">₦45,200</p>
            </Card>
            <Card className="p-6 bg-gray-800">
              <h3 className="text-gray-400 mb-2">Active Orders</h3>
              <p className="text-3xl font-bold text-white">12</p>
            </Card>
            <Card className="p-6 bg-gray-800">
              <h3 className="text-gray-400 mb-2">Total Customers</h3>
              <p className="text-3xl font-bold text-white">148</p>
            </Card>
          </div>

          <Card className="p-6">
            <h3 className="text-xl font-bold mb-4">Recent Orders</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-gray-400 border-b border-gray-700">
                    <th className="pb-3">Order ID</th>
                    <th className="pb-3">Customer</th>
                    <th className="pb-3">Status</th>
                    <th className="pb-3">Total</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {initialOrders.map(order => (
                    <tr key={order.id} className="border-b border-gray-800 last:border-0">
                      <td className="py-3 font-mono text-orange-400">{order.id}</td>
                      <td className="py-3">{order.customer}</td>
                      <td className="py-3">
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          order.status === 'Delivered' ? 'bg-green-500/20 text-green-500' :
                          order.status === 'Processing' ? 'bg-yellow-500/20 text-yellow-500' :
                          'bg-blue-500/20 text-blue-500'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3">₦{order.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'customers' && (
        <div className="space-y-6">
          <input
            type="text"
            placeholder="Search by name or phone..."
            className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 focus:border-orange-500 focus:outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCustomers.map(customer => (
              <Card key={customer.id} className="p-4">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center text-xl font-bold text-gray-400">
                    {customer.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold">{customer.name}</h3>
                    <p className="text-sm text-gray-400">{customer.email}</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm text-gray-300">
                  <p>📞 {customer.phone}</p>
                  <p>🛍️ {customer.totalOrders} Orders</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'payments' && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-4">
            <span className="text-4xl">💸</span>
          </div>
          <h3 className="text-xl font-bold mb-2">OPay Integration</h3>
          <p className="text-gray-400 max-w-md">
            Payment gateway integration is coming soon. This module will handle transaction history and settlements.
          </p>
        </div>
      )}
      
      {activeTab === 'orders' && (
         <div className="text-center py-20 text-gray-400">
           <p>Full order management view would go here.</p>
         </div>
      )}
    </AnimatedView>
  );
};

export default DashboardView;
