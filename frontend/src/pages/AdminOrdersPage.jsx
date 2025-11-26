import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import orderService from '../services/Orderservice';

const VALID_STATUSES = ['Pending', 'Processing', 'Delivered', 'Shipped','Cancelled'];

const AdminOrdersPage = () => {
    
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [confirmModal, setConfirmModal] = useState({ 
        isOpen: false, 
        orderId: null, 
        newStatus: null 
    });
    const [message, setMessage] = useState(null); 
    const navigate = useNavigate();

    useEffect(() => {
        fetchOrders();
    }, []);

   const fetchOrders = async () => {
    setLoading(true);
    try {
        const response = await orderService.getAllOrders();
        
        const apiData = response.data; 
        
        const ordersArray = apiData && apiData.$values 
            ? apiData.$values 
            : (Array.isArray(apiData) ? apiData : []);
        
        console.log('Fetched orders:', ordersArray);
        setOrders(ordersArray);
        setError(null);
        
    } catch (err) {
        setError('Failed to fetch orders. Check console for details.');
        console.error('Error fetching orders:', err);
    } finally {
        setLoading(false);
    }
};
 
    const showConfirmModal = (orderId, newStatus) => {
        setConfirmModal({
            isOpen: true,
            orderId,
            newStatus,
        });
    };
    
    const handleStatusChangeConfirmed = async () => {
        const { orderId, newStatus } = confirmModal;
        setConfirmModal({ isOpen: false, orderId: null, newStatus: null });

        if (!orderId || !newStatus) return;

        try {
            const updatedOrder = await orderService.updateOrderStatus(orderId, newStatus);
            setOrders(prevOrders => 
                prevOrders.map(order => 
                    order.orderId === orderId ? updatedOrder : order
                )
            );
            setMessage({ type: 'success', text: `Order ${orderId} status updated to ${newStatus}.` });

        } catch (err) {
            setMessage({ type: 'error', text: `Failed to update order ${orderId} status.` });
            console.error('Error updating status:', err);
        }
    };

    if (loading) return <div className="p-4 text-center">Loading orders...</div>;
    if (error) return <div className="p-4 text-danger">Error: {error}</div>;
    if (orders.length === 0) return <div className="p-4 text-muted">No orders found.</div>;

    const getStatusColor = (status) => {
        switch (status) {
            case 'Success':
            case 'Delivered':
                return '#28a745'; 
            case 'Processing':
            case 'Shipped':
                return '#ffc107'; 
            case 'Cancelled':
                return '#dc3545'; 
            default:
                return '#007bff'; 
        }
    };

    return (
        <div className="container-fluid p-4">
            <h2 className="mb-4">Admin Order List <i className="bi bi-cart-check-fill"></i></h2>
            
            {message && (
                <div 
                    className={`alert alert-${message.type === 'success' ? 'success' : 'danger'} alert-dismissible fade show`} 
                    role="alert"
                >
                    {message.text}
                    <button type="button" className="btn-close" onClick={() => setMessage(null)} aria-label="Close"></button>
                </div>
            )}
            
            <div className="table-responsive shadow-sm rounded">
                <table className="table table-hover align-middle bg-white">
                    <thead className="table-light">
                        <tr>
                            <th scope="col" style={{ width: '10%' }}>Order ID</th>
                            <th scope="col" style={{ width: '15%' }}>User ID</th>
                            <th scope="col" style={{ width: '20%' }}>Date</th>
                            <th scope="col" style={{ width: '15%' }}>Total</th>
                            <th scope="col" style={{ width: '15%' }}>Current Status</th>
                            <th scope="col" style={{ width: '25%' }}>Update Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map(order => (
                            <tr
                                key={order.orderId}
                                style={{ cursor: 'pointer' }}
                                onClick={() => navigate(`/admin/dashboard/manage-order/${order.orderId}`)}
                            >
                                <td><span className="fw-bold">{order.orderId}</span></td>
                                <td>{order.userId}</td>
                                <td>{new Date(order.orderDate).toLocaleDateString()}</td>
                                <td><span className="text-success fw-bold">₹{order.totalAmount.toFixed(2)}</span></td>
                                <td>
                                    <span className="badge" style={{ backgroundColor: getStatusColor(order.status), color: 'white' }}>
                                        {order.status}
                                    </span>
                                </td>
                                <td>
                                    <select
                                        className="form-select form-select-sm"
                                        value={order.status}
                                        onChange={(e) => showConfirmModal(order.orderId, e.target.value)}
                                        disabled={order.status === "Cancelled" || order.status === "Delivered"}
                                        onClick={e => e.stopPropagation()} // Prevent row click when changing status
                                    >
                                        {VALID_STATUSES.map(status => (
                                            <option key={status} value={status}>
                                                {status}
                                            </option>
                                        ))}
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {confirmModal.isOpen && (
                <div 
                    style={{
                        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
                        backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050, 
                        display: 'flex', justifyContent: 'center', alignItems: 'center'
                    }}
                >
                    <div className="bg-white p-4 rounded shadow-lg" style={{ maxWidth: '400px', width: '100%' }}>
                        <h5 className="mb-3">Confirm Status Change</h5>
                        <p>Are you sure you want to change order **{confirmModal.orderId}** status to **{confirmModal.newStatus}**?</p>
                        <div className="d-flex justify-content-end gap-2 mt-4">
                            <button 
                                className="btn btn-secondary" 
                                onClick={() => setConfirmModal({ isOpen: false, orderId: null, newStatus: null })}
                            >
                                Cancel
                            </button>
                            <button 
                                className="btn btn-primary" 
                                onClick={handleStatusChangeConfirmed}
                            >
                                Confirm
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminOrdersPage;