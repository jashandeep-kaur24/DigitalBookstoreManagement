import React, { useState, useEffect } from 'react';
import orderService from '../services/Orderservice';

const DeliveredSalesPage = () => {
    const [deliveredOrders, setDeliveredOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDeliveredOrders = async () => {
            setLoading(true);
            try {
                const response = await orderService.getAllOrders();
            
                const ordersArray = response.data && response.data.$values
                    ? response.data.$values
                    : (Array.isArray(response.data) ? response.data : []);

                const filteredOrders = ordersArray.filter(
                    order => order.status && order.status.toLowerCase() === 'delivered'
                );

                setDeliveredOrders(filteredOrders);
                setError(null);
            } catch (err) {
                setError('Failed to fetch delivered orders. Check console for details.');
                console.error('Error fetching delivered orders:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchDeliveredOrders();
    }, []);

    const getStatusColor = () => {
        return '#28a745'; 
    };

    if (loading) return <div className="p-4 text-center">Loading delivered sales data...</div>;
    if (error) return <div className="p-4 text-danger">Error: {error}</div>;

    const totalSales = deliveredOrders.reduce((sum, order) => sum + (order.totalAmount || 0), 0).toFixed(2);

    return (
        <div className="container-fluid p-4">
            <h2 className="mb-4">Delivered Sales Report <i className="bi bi-graph-up-arrow"></i></h2>
            <div className="mb-4 p-3 bg-light rounded shadow-sm">
                <h4 className="mb-0 text-success">Total Sales (Delivered): **₹{totalSales}**</h4>
                <p className="text-muted mb-0">Total delivered orders: <span className="fw-bold">{deliveredOrders.length}</span></p>
            </div>


            {deliveredOrders.length === 0 ? (
                <div className="alert alert-info" role="alert">
                    No orders with 'Delivered' status found.
                </div>
            ) : (
                <div className="table-responsive shadow-sm rounded">
                    <table className="table table-hover align-middle bg-white">
                        <thead className="table-light">
                            <tr>
                                <th scope="col" style={{ width: '15%' }}>Order ID</th>
                                <th scope="col" style={{ width: '20%' }}>User ID</th>
                                <th scope="col" style={{ width: '20%' }}>Date</th>
                                <th scope="col" style={{ width: '15%' }}>Total Amount</th>
                                <th scope="col" style={{ width: '15%' }}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {deliveredOrders.map(order => (
                                <tr key={order.orderId}>
                                    <td><span className="fw-bold">{order.orderId}</span></td>
                                    <td>{order.userId}</td>
                                    <td>{new Date(order.orderDate).toLocaleDateString()}</td>
                                    <td><span className="text-success fw-bold">₹{order.totalAmount.toFixed(2)}</span></td>
                                    <td>
                                        <span className="badge" style={{ backgroundColor: getStatusColor(), color: 'white' }}>
                                            {order.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default DeliveredSalesPage;