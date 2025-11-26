import React, { useState } from 'react';
import AnimatedView from '../AnimatedView';
import Card from '../Card';
import Button from '../Button';
import { customers } from '../../data/customers';

const DashboardView = ({ orders, onUpdateStatus }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [orderFilter, setOrderFilter] = useState('All');

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.phone.includes(searchTerm)
  );

  const filteredOrders = orders.filter(order => 
    orderFilter === 'All' ? true : order.status === orderFilter
  );

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'orders', label: 'Orders' },
    { id: 'customers', label: 'Customers' },
    { id: 'payments', label: 'Payments' },
  ];

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const activeOrdersCount = orders.filter(o => o.status !== 'Delivered' && o.status !== 'Picked Up').length;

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
              <p className="text-3xl font-bold text-white">₦{totalRevenue.toLocaleString()}</p>
            </Card>
            <Card className="p-6 bg-gray-800">
              <h3 className="text-gray-400 mb-2">Active Orders</h3>
              <p className="text-3xl font-bold text-white">{activeOrdersCount}</p>
            </Card>
            <Card className="p-6 bg-gray-800">
              <h3 className="text-gray-400 mb-2">Total Customers</h3>
              <p className="text-3xl font-bold text-white">{customers.length}</p>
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
                  {orders.slice(0, 5).map(order => (
                    <tr key={order.id} className="border-b border-gray-800 last:border-0">
                      <td className="py-3 font-mono text-orange-400">{order.id}</td>
                      <td className="py-3">{order.customer || order.name}</td>
                      <td className="py-3">
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          order.status === 'Delivered' || order.status === 'Picked Up' ? 'bg-green-500/20 text-green-500' :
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

      {activeTab === 'orders' && (
        <div className="space-y-6">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {['All', 'Processing', 'Out for Delivery', 'Delivered', 'Ready for Pickup', 'Picked Up'].map(status => (
              <button
                key={status}
                onClick={() => setOrderFilter(status)}
                className={`px-3 py-1 rounded-full text-sm whitespace-nowrap transition-colors ${
                  orderFilter === status 
                    ? 'bg-orange-500 text-white' 
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {filteredOrders.map(order => (
              <Card key={order.id} className="p-4">
                <div className="flex flex-col md:flex-row justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-mono text-orange-400 font-bold">{order.id}</span>
                      <span className="text-gray-500 text-sm">• {order.date}</span>
                    </div>
                    <h3 className="font-bold text-lg mb-1">{order.customer || order.name}</h3>
                    <p className="text-gray-400 text-sm mb-2">{order.phone}</p>
                    <div className="text-sm text-gray-300">
                      {Array.isArray(order.items) ? order.items.join(', ') : order.items}
                    </div>
                    {order.deliveryMethod === 'delivery' && order.address && (
                      <p className="text-sm text-gray-400 mt-2">📍 {order.address}</p>
                    )}
                    {order.notes && (
                      <p className="text-sm text-yellow-500/80 mt-1">📝 Note: {order.notes}</p>
                    )}
                  </div>

                  <div className="flex flex-col items-end justify-between gap-4">
                    <div className="text-right">
                      <p className="text-2xl font-bold text-white">₦{order.total}</p>
                      <p className="text-xs text-gray-400 uppercase">{order.deliveryMethod}</p>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 justify-end">
                      {order.status === 'Processing' && (
                        <Button 
                          onClick={() => onUpdateStatus(order.id, order.deliveryMethod === 'pickup' ? 'Ready for Pickup' : 'Out for Delivery')}
                          className="py-2 px-4 text-sm"
                        >
                          {order.deliveryMethod === 'pickup' ? 'Ready for Pickup' : 'Dispatch'}
                        </Button>
                      )}
                      {(order.status === 'Out for Delivery' || order.status === 'Ready for Pickup') && (
                        <Button 
                          onClick={() => onUpdateStatus(order.id, order.deliveryMethod === 'pickup' ? 'Picked Up' : 'Delivered')}
                          className="py-2 px-4 text-sm bg-green-600 hover:bg-green-700 border-none"
                        >
                          Complete Order
                        </Button>
                      )}
                      <div className={`px-3 py-2 rounded-lg text-sm font-bold ${
                          order.status === 'Delivered' || order.status === 'Picked Up' ? 'bg-green-500/20 text-green-500' :
                          order.status === 'Processing' ? 'bg-yellow-500/20 text-yellow-500' :
                          'bg-blue-500/20 text-blue-500'
                        }`}>
                        {order.status}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
            {filteredOrders.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                No orders found with status "{orderFilter}"
              </div>
            )}
          </div>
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
    </AnimatedView>
  );
};

export default DashboardView;
