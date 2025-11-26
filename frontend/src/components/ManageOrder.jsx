import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Orderservice from '../services/Orderservice';

const ManageOrder = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');

useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        const { data: orderDetails } = await Orderservice.getOrderById(orderId);

        setOrder(orderDetails);
        console.log('Order Details:', orderDetails); 
        setStatus(orderDetails.status);
        setError(null);
      } catch (err) {
        setError('Failed to fetch order details.');
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [orderId],[status]);

  const handleStatusChange = async () => {
    setUpdateLoading(true);
    setSuccessMsg('');
    try {
      await Orderservice.updateOrderStatus(orderId, status);
      setSuccessMsg('Order status updated successfully.');
      setOrder(prev => ({ ...prev, status })); 
      setStatus(status);
      setError(null);
    } catch (err) {
      setError('Failed to update order status.');
    } finally {
      setUpdateLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-10 text-gray-600">Loading order details...</div>;
  }

  if (error) {
    return (
      <div className="container mx-auto mt-4">
        <div className="p-4 mb-4 text-sm text-red-700 bg-red-100 rounded-lg border border-red-300" role="alert">
          {error}
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container mx-auto mt-4">
        <div className="p-4 mb-4 text-sm text-yellow-700 bg-yellow-100 rounded-lg border border-yellow-300" role="alert">
          Order not found.
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 my-4 max-w-4xl">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Manage Order #{order.orderId}</h2>
      
      {/* Order Details Card */}
      <div className="bg-white shadow-md rounded-lg overflow-hidden mb-6">
        <div className="p-6">
          <div className="mb-2 text-gray-700">
            <strong className="font-semibold text-gray-900">Date:</strong> {new Date(order.orderDate).toLocaleString()}
          </div>
          <div className="mb-2 text-gray-700">
            <strong className="font-semibold text-gray-900">Status:</strong> 
            <span className="ml-2 px-2.5 py-0.5 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
              {order.status}
            </span>
          </div>
          <div className="mb-2 text-gray-700">
            <strong className="font-semibold text-gray-900">Total Amount:</strong> ₹{order.totalAmount}
          </div>
          <div className="text-gray-700">
            <strong className="font-semibold text-gray-900">User ID:</strong> {order.userId}
          </div>
        </div>
      </div>

      {/* Status Update Section */}
      <div className="mb-6 bg-white shadow-md rounded-lg p-6">
        <label htmlFor="status" className="block text-lg font-medium text-gray-800 mb-2">
          Edit Status
        </label>
        <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4">
          <select
            id="status"
            className="block w-full sm:w-auto px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm disabled:opacity-50"
            value={status}
            onChange={e => setStatus(e.target.value)}
            disabled={updateLoading || order.status === "Cancelled" || order.status === "Delivered"}
          >
            <option value="Pending">Pending</option>
            <option value="Processing">Processing</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>
          <button
            className="mt-3 sm:mt-0 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={handleStatusChange}
            disabled={updateLoading || order.status === "Cancelled" || order.status === "Delivered"}
          >
            {updateLoading ? 'Updating...' : 'Update Status'}
          </button>
        </div>
        {successMsg && (
          <div className="p-4 mt-4 text-sm text-green-700 bg-green-100 rounded-lg border border-green-300" role="alert">
            {successMsg}
          </div>
        )}
      </div>

      {/* Order Items Table */}
      <h4 className="text-2xl font-semibold mb-4 text-gray-800">Order Items</h4>
      <div className="shadow-md sm:rounded-lg overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Book Title</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Author</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Book Price</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price at Purchase</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {order.orderItems?.$values?.map(item => (
              <tr key={item.orderItemId} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {item.book?.title || 'N/A'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                  {item.book?.authorName || 'N/A'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                  {item.book?.categoryName || 'N/A'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                  ₹{item.book?.price || 'N/A'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                  {item.quantity}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                  ₹{item.priceAtPurchase}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                  ₹{item.priceAtPurchase * item.quantity}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageOrder;