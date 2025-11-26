import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
// NOTE: These components/services are assumed to exist in your environment.
import '../CSS/styles.css';
import services from '../services/Authservice';
import Orderservice from '../services/Orderservice.js';
import bookService from '../services/Bookservice.js';

function getTopDeliveredUsers(users, orders, count = 10) {
    if (!Array.isArray(orders) || !Array.isArray(users) || users.length === 0) return [];

    const userDeliveredCounts = orders
        .filter(order => order.status && order.status.toLowerCase() === "delivered")
        .reduce((acc, order) => {
            const userId = order.userId;
            if (userId) {
                acc[userId] = (acc[userId] || 0) + 1;
            }
            return acc;
        }, {});

    const userMap = users.reduce((map, user) => {
        const id = user.userId || user.nameid || user.id;
        const name = user.name || user.email;
        if (id) {
            map[id] = name || `User ${id}`;
        }
        return map;
    }, {});

    const topUsers = Object.entries(userDeliveredCounts)
        .map(([userId, deliveredCount]) => ({
            name: userMap[userId] || `User ID ${userId} (Name Not Found)`,
            score: deliveredCount,
            userId: userId
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, count);

    return topUsers;
}

export default function Dashboard() {
    const [users, setUsers] = useState([]);
    const [orders, setOrders] = useState([]);
    const [books, setBooks] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchallUsers = async () => {
            try {
                const usersData = await services.getAllUsers();
                const filterUsers = usersData.$values
                    ? usersData.$values.filter(user => user.role && user.role.toLowerCase() !== 'admin')
                    : [];
                setUsers(filterUsers);
            } catch (error) {
                console.error('Error fetching users in Dashboard:', error);
            }
        }

        const fetchallOrders = async () => {
            try {
                const ordersData = await Orderservice.getAllOrders();
                setOrders(ordersData.data.$values || []);
            } catch (error) {
                console.error('Error fetching orders in Dashboard:', error);
            }
        }

        const getallbooksAdmin = async () => {
            try {
                const booksData = await bookService.getallBooksAdmin();
                setBooks(booksData.data.$values || []);
            } catch (error) {
                console.error('Error fetching books for admin in Dashboard:', error);
            }
        };

        fetchallUsers();
        fetchallOrders();
        getallbooksAdmin();
    }, []);

    function getTotalDeliveredSales(orders) {
        if (!Array.isArray(orders)) return 0;
        return orders
            .filter(order => order.status && order.status.toLowerCase() === "delivered")
            .reduce((sum, order) => sum + (order.totalAmount || 0), 0);
    }

    const totalDeliveredSales = getTotalDeliveredSales(orders).toFixed(2);

    function getRecentOrders(orders) {
        if (!Array.isArray(orders)) return [];
        return [...orders].sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));
    }

    const topUsers = getTopDeliveredUsers(users, orders, 10);
    const recentOrders = getRecentOrders(orders);
    const lowStockBooks = books.filter(book => book.stockQuantity < 5);

    const scrollStyle = {
        overflowY: 'auto',
        scrollbarWidth: 'thin'
    };

    return (
        <div className="container-fluid p-3 d-flex flex-column" style={{ height: '100vh', overflow: 'hidden' }}>
            
            <div className="row g-3 mb-3 flex-shrink-0">
                <div className="col-md-3">
                    <Link to="/admin/dashboard/manage-books" className="text-decoration-none">
                        <div className="card kpi-card shadow-sm">
                            <div className="card-body d-flex align-items-center">
                                <div className="icon me-3 bg-primary text-white">
                                    <i className="bi bi-box-seam"></i>
                                </div>
                                <div>
                                    <div className="fw-semibold">{books.length}</div>
                                    <div className="small text-muted">Books</div>
                                </div>
                            </div>
                        </div>
                    </Link>
                </div>

                <div className="col-md-3">
                    <Link to="/admin/delivered-sales" className="text-decoration-none">
                        <div className="card kpi-card shadow-sm clickable-card">
                            <div className="card-body d-flex align-items-center">
                                <div className="icon me-3 bg-success text-white">
                                    <i className="bi bi-graph-up-arrow"></i>
                                </div>
                                <div>
                                    <div className="fw-semibold">{`₹${totalDeliveredSales}`}</div>
                                    <div className="small text-muted">Total Sales (Delivered)</div>
                                </div>
                            </div>
                        </div>
                    </Link>
                </div>

                <div className="col-md-3">
                    <div className="card kpi-card shadow-sm">
                        <div className="card-body d-flex align-items-center">
                            <div className="icon me-3 bg-danger text-white">
                                <i className="bi bi-people-fill"></i>
                            </div>
                            <div>
                                <div className="fw-semibold">{users.length}</div>
                                <div className="small text-muted">Total Customers</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-3">
                    <Link to={"/admin/orders"} className="text-decoration-none">
                        <div className="card kpi-card shadow-sm clickable-card">
                            <div className="card-body d-flex align-items-center">
                                <div className="icon me-3 bg-info text-white">
                                    <i className="bi bi-basket"></i>
                                </div>
                                <div>
                                    <div className="fw-semibold">{orders.length}</div>
                                    <div className="small text-muted">Total Orders</div>
                                </div>
                            </div>
                        </div>
                    </Link>
                </div>
            </div>

            <div className="row g-3 flex-grow-1" style={{ overflow: 'hidden', minHeight: 0 }}>
                
                <div className="col-lg-8 h-100">
                    <div className="card shadow-sm h-100">
                        <div className="card-header bg-white sticky-top">
                            <div className="d-flex justify-content-between align-items-center">
                                <span className="fw-bold">Recent & Pending Orders</span>
                                <span className="badge bg-primary">{orders.length} Total</span>
                            </div>
                        </div>
                        <div className="card-body p-2" style={scrollStyle}>
                            {recentOrders.length > 0 ? (
                                <div className="table-responsive">
                                    <table className="table table-hover align-middle">
                                        <thead className="table-light sticky-top" style={{top: '-10px'}}>
                                            <tr>
                                                <th>ID</th>
                                                <th>Date</th>
                                                <th>Customer</th>
                                                <th>Status</th>
                                                <th>Amount</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {recentOrders.map((order) => (
                                                <tr key={order.orderId}>
                                                    <td>#{order.orderId}</td>
                                                    <td>{new Date(order.orderDate).toLocaleDateString()}</td>
                                                    <td>
                                                        <small className="text-muted">User {order.userId}</small>
                                                    </td>
                                                    <td>
                                                        <span className={`badge ${
                                                            order.status.toLowerCase() === 'delivered' ? 'bg-success' : 
                                                            order.status.toLowerCase() === 'cancelled' ? 'bg-danger' : 
                                                            'bg-warning text-dark'
                                                        }`}>
                                                            {order.status}
                                                        </span>
                                                    </td>
                                                    <td>₹{order.totalAmount.toFixed(2)}</td>
                                                    <td>
                                                        <button 
                                                            className="btn btn-sm btn-outline-primary"
                                                            onClick={() => navigate(`/admin/dashboard/manage-order/${order.orderId}`)}
                                                        >
                                                            Manage
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <div className="d-flex justify-content-center align-items-center h-100 text-muted">
                                    No orders found
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="col-lg-4 h-100 d-flex flex-column gap-3">
                    
                    <div className="card shadow-sm" style={{ flex: 1, overflow: 'hidden' }}>
                        <div className="card-header bg-white">
                            <span className="fw-bold">Top Customers (Delivered)</span>
                        </div>
                        <div className="card-body" style={scrollStyle}>
                            {topUsers.length > 0 ? (
                                topUsers.map((user, idx) => (
                                    <div key={user.userId} className="d-flex align-items-center mb-3 pb-2 border-bottom">
                                        <img
                                            src={`https://i.pravatar.cc/36?img=${(idx + 1) + 10}`}
                                            className="rounded-circle me-3"
                                            alt=""
                                            width="36"
                                            height="36"
                                        />
                                        <div className="flex-grow-1 text-truncate">
                                            <div className="fw-semibold text-dark">{user.name}</div>
                                            <div className="small text-muted">ID: {user.userId}</div>
                                        </div>
                                        <span className="badge bg-primary rounded-pill">{user.score}</span>
                                    </div>
                                ))
                            ) : (
                                <div className="text-muted text-center py-3">No data available.</div>
                            )}
                        </div>
                    </div>

                    <div className="card shadow-sm" style={{ flex: 1, overflow: 'hidden' }}>
                        <div className="card-header bg-white d-flex justify-content-between align-items-center">
                            <span className="fw-bold text-danger">Low Stock Alert</span>
                            <span className="badge bg-danger">{lowStockBooks.length}</span>
                        </div>
                        <div className="card-body" style={scrollStyle}>
                            {lowStockBooks.length > 0 ? (
                                lowStockBooks.map((book) => (
                                    <div key={book.bookId} className="d-flex align-items-center mb-2 p-2 rounded border border-light bg-light">
                                        <div className="me-3 text-center">
                                            <span className="badge bg-danger d-block mb-1">{book.stockQuantity}</span>
                                            <small className="text-muted" style={{fontSize: '0.7rem'}}>Left</small>
                                        </div>
                                        <div className="flex-grow-1 text-truncate">
                                            <div className="fw-semibold text-dark text-truncate" title={book.title}>
                                                {book.title}
                                            </div>
                                            <small className="text-muted">Price: ₹{book.price}</small>
                                        </div>
                                        <Link to={`/admin/dashboard/edit-book/${book.bookId}`} className="btn btn-xs btn-outline-danger ms-2">
                                            Stock
                                        </Link>
                                    </div>
                                ))
                            ) : (
                                <div className="d-flex flex-column justify-content-center align-items-center h-100 text-success">
                                    <i className="bi bi-check-circle fs-3 mb-2"></i>
                                    <div>Stock levels are good!</div>
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}