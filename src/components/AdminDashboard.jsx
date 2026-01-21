import { useState, useEffect, useCallback } from 'react';
import { adminService } from '../services/adminService';
import { cardService } from '../services/cardService';
import { useAuth } from '../contexts/AuthContext';
import Card from './Card';
import EmptyState from './EmptyState';
import SkeletonCard from './SkeletonCard';
import Toast from './Toast';
import AssignTaskModal from './modals/AssignTaskModal';

const AdminDashboard = () => {
    const { user, logout } = useAuth();
    const [activeTab, setActiveTab] = useState('cards'); // 'cards' or 'users'
    
    // Cards state
    const [cards, setCards] = useState([]);
    const [cardsLoading, setCardsLoading] = useState(true);
    
    // Users state
    const [users, setUsers] = useState([]);
    const [usersLoading, setUsersLoading] = useState(true);
    
    const [actionLoading, setActionLoading] = useState(false);
    const [toast, setToast] = useState(null);
    const [showAssignModal, setShowAssignModal] = useState(false);

    // Filters for cards
    const [filters, setFilters] = useState({
        search: '',
        status: '',
        priority: '',
        userId: '',
        sortBy: 'createdAt',
        sortOrder: 'desc',
        page: 1,
        limit: 12
    });

    const [pagination, setPagination] = useState({
        currentPage: 1,
        totalPages: 1,
        totalItems: 0,
        hasNextPage: false,
        hasPrevPage: false
    });

    // Fetch all cards (admin can see all)
    const fetchCards = useCallback(async () => {
        setCardsLoading(true);
        try {
            const response = await adminService.getAllCards(filters);
            setCards(response.data.cards);
            setPagination(response.data.pagination);
        } catch (error) {
            showToast(error.message || 'Failed to fetch cards', 'error');
        } finally {
            setCardsLoading(false);
        }
    }, [filters]);

    // Fetch all users
    const fetchUsers = useCallback(async () => {
        setUsersLoading(true);
        try {
            const response = await adminService.getAllUsers();
            setUsers(response.data);
        } catch (error) {
            showToast(error.message || 'Failed to fetch users', 'error');
        } finally {
            setUsersLoading(false);
        }
    }, []);

    // Fetch users when component mounts or when cards tab becomes active
    useEffect(() => {
        if (activeTab === 'cards' && users.length === 0) {
            fetchUsers();
        } else if (activeTab === 'users') {
            fetchUsers();
        }
    }, [activeTab, fetchUsers, users.length]);

    // Fetch cards when tab changes or filters change
    useEffect(() => {
        if (activeTab === 'cards') {
            fetchCards();
        }
    }, [activeTab, fetchCards]);

    // Toast notification
    const showToast = (message, type = 'success') => {
        setToast({ message, type });
    };

    // Handle update card
    const handleUpdateCard = async (id, cardData) => {
        setActionLoading(true);
        try {
            await cardService.updateCard(id, cardData);
            showToast('Card updated successfully', 'success');
            fetchCards();
        } catch (error) {
            showToast(error.message || 'Failed to update card', 'error');
        } finally {
            setActionLoading(false);
        }
    };

    // Handle delete card
    const handleDeleteCard = async (id) => {
        if (!id) {
            showToast('Invalid card ID', 'error');
            return;
        }
        
        setActionLoading(true);
        try {
            await cardService.deleteCard(id);
            showToast('Card deleted successfully', 'success');
            fetchCards();
        } catch (error) {
            console.error('Delete error:', error);
            showToast(error.message || 'Failed to delete card', 'error');
        } finally {
            setActionLoading(false);
        }
    };

    // Handle update user role
    const handleUpdateRole = async (userId, newRole) => {
        setActionLoading(true);
        try {
            await adminService.updateUserRole(userId, newRole);
            showToast(`User role updated to ${newRole}`, 'success');
            fetchUsers();
        } catch (error) {
            showToast(error.message || 'Failed to update user role', 'error');
        } finally {
            setActionLoading(false);
        }
    };

    // Handle delete user
    const handleDeleteUser = async (userId) => {
        if (!window.confirm('Are you sure you want to delete this user? All their cards will also be deleted.')) {
            return;
        }
        
        setActionLoading(true);
        try {
            await adminService.deleteUser(userId);
            showToast('User deleted successfully', 'success');
            fetchUsers();
            fetchCards(); // Refresh cards too
        } catch (error) {
            showToast(error.message || 'Failed to delete user', 'error');
        } finally {
            setActionLoading(false);
        }
    };

    // Handle assign task
    const handleAssignTask = async (taskData) => {
        setActionLoading(true);
        try {
            // Create card with assigned userId
            await cardService.createCard(taskData);
            showToast('Task assigned successfully', 'success');
            setShowAssignModal(false);
            fetchCards(); // Refresh cards list
        } catch (error) {
            showToast(error.message || 'Failed to assign task', 'error');
        } finally {
            setActionLoading(false);
        }
    };

    // Handle filter changes
    const handleFilterChange = (key, value) => {
        setFilters(prev => ({
            ...prev,
            [key]: value,
            page: 1
        }));
    };

    // Handle pagination
    const handlePageChange = (newPage) => {
        setFilters(prev => ({
            ...prev,
            page: newPage
        }));
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            {/* Header */}
            <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
                <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-3 sm:py-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
                        <div>
                            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
                            {user && (
                                <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
                                    Welcome, {user.name} (Admin)
                                </p>
                            )}
                        </div>
                        <div className="flex items-center gap-2 sm:gap-3">
                            <button
                                onClick={() => setShowAssignModal(true)}
                                className="flex-1 sm:flex-none px-4 sm:px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors font-medium flex items-center justify-center gap-2 text-sm sm:text-base"
                                aria-label="Assign task to user"
                            >
                                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                                <span className="hidden xs:inline">Assign Task</span>
                                <span className="xs:hidden">Assign</span>
                            </button>
                            <button
                                onClick={logout}
                                className="px-3 sm:px-4 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-white rounded-lg transition-colors font-medium text-sm sm:text-base"
                                aria-label="Logout"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Tabs */}
            <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-4 sm:py-6">
                <div className="border-b border-gray-200 dark:border-gray-700 mb-4 sm:mb-6">
                    <nav className="flex space-x-4 sm:space-x-8 overflow-x-auto">
                        <button
                            onClick={() => setActiveTab('cards')}
                            className={`py-3 sm:py-4 px-2 sm:px-1 border-b-2 font-medium text-xs sm:text-sm whitespace-nowrap ${
                                activeTab === 'cards'
                                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                            }`}
                        >
                            All Cards
                        </button>
                        <button
                            onClick={() => setActiveTab('users')}
                            className={`py-3 sm:py-4 px-2 sm:px-1 border-b-2 font-medium text-xs sm:text-sm whitespace-nowrap ${
                                activeTab === 'users'
                                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                            }`}
                        >
                            All Users
                        </button>
                    </nav>
                </div>

                {/* Cards Tab */}
                {activeTab === 'cards' && (
                    <>
                        {/* Filters */}
                        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-3 sm:p-4 mb-4 sm:mb-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 sm:gap-4">
                                <div className="sm:col-span-2 lg:col-span-2">
                                    <label htmlFor="search" className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        Search
                                    </label>
                                    <input
                                        type="text"
                                        id="search"
                                        value={filters.search}
                                        onChange={(e) => handleFilterChange('search', e.target.value)}
                                        placeholder="Search by title, description..."
                                        className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white dark:border-gray-600"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="status" className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        Status
                                    </label>
                                    <select
                                        id="status"
                                        value={filters.status}
                                        onChange={(e) => handleFilterChange('status', e.target.value)}
                                        className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white dark:border-gray-600"
                                    >
                                        <option value="">All Status</option>
                                        <option value="Active">Active</option>
                                        <option value="Pending">Pending</option>
                                        <option value="Completed">Completed</option>
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="priority" className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        Priority
                                    </label>
                                    <select
                                        id="priority"
                                        value={filters.priority}
                                        onChange={(e) => handleFilterChange('priority', e.target.value)}
                                        className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white dark:border-gray-600"
                                    >
                                        <option value="">All Priority</option>
                                        <option value="Low">Low</option>
                                        <option value="Medium">Medium</option>
                                        <option value="High">High</option>
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="userId" className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        User
                                    </label>
                                    <select
                                        id="userId"
                                        value={filters.userId}
                                        onChange={(e) => handleFilterChange('userId', e.target.value)}
                                        className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white dark:border-gray-600"
                                    >
                                        <option value="">All Users</option>
                                        {users.map(u => (
                                            <option key={u._id} value={u._id}>{u.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="sortBy" className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        Sort
                                    </label>
                                    <select
                                        id="sortBy"
                                        value={`${filters.sortBy}-${filters.sortOrder}`}
                                        onChange={(e) => {
                                            const [sortBy, sortOrder] = e.target.value.split('-');
                                            setFilters(prev => ({ ...prev, sortBy, sortOrder }));
                                        }}
                                        className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white dark:border-gray-600"
                                    >
                                        <option value="createdAt-desc">Newest First</option>
                                        <option value="createdAt-asc">Oldest First</option>
                                        <option value="title-asc">Title A-Z</option>
                                        <option value="title-desc">Title Z-A</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Cards Grid */}
                        {cardsLoading ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                                {[...Array(8)].map((_, i) => (
                                    <SkeletonCard key={i} />
                                ))}
                            </div>
                        ) : cards.length === 0 ? (
                            <EmptyState
                                message="No cards found"
                                description="No cards exist in the system"
                            />
                        ) : (
                            <>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                                    {cards.map((card) => (
                                        <Card
                                            key={card._id}
                                            card={card}
                                            onUpdate={handleUpdateCard}
                                            onDelete={handleDeleteCard}
                                            loading={actionLoading}
                                        />
                                    ))}
                                </div>

                                {/* Pagination */}
                                {pagination.totalPages > 1 && (
                                    <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-2">
                                        <button
                                            onClick={() => handlePageChange(pagination.currentPage - 1)}
                                            disabled={!pagination.hasPrevPage}
                                            className="w-full sm:w-auto px-4 sm:px-4 py-2.5 sm:py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base text-gray-700 dark:text-gray-300 font-medium"
                                        >
                                            Previous
                                        </button>
                                        <span className="px-4 py-2 text-sm sm:text-base text-gray-700 dark:text-gray-300 font-medium">
                                            Page {pagination.currentPage} of {pagination.totalPages}
                                        </span>
                                        <button
                                            onClick={() => handlePageChange(pagination.currentPage + 1)}
                                            disabled={!pagination.hasNextPage}
                                            className="w-full sm:w-auto px-4 sm:px-4 py-2.5 sm:py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base text-gray-700 dark:text-gray-300 font-medium"
                                        >
                                            Next
                                        </button>
                                    </div>
                                )}
                            </>
                        )}
                    </>
                )}

                {/* Users Tab */}
                {activeTab === 'users' && (
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
                        {usersLoading ? (
                            <div className="p-6 sm:p-8 text-center">
                                <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
                                <p className="mt-4 text-sm sm:text-base text-gray-600 dark:text-gray-400">Loading users...</p>
                            </div>
                        ) : users.length === 0 ? (
                            <EmptyState
                                message="No users found"
                                description="No users exist in the system"
                            />
                        ) : (
                            <div className="overflow-x-auto -mx-3 sm:mx-0">
                                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                    <thead className="bg-gray-50 dark:bg-gray-700">
                                        <tr>
                                            <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                                Name
                                            </th>
                                            <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider hidden sm:table-cell">
                                                Email
                                            </th>
                                            <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                                Role
                                            </th>
                                            <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                        {users.map((u) => (
                                            <tr key={u._id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                                                <td className="px-3 sm:px-6 py-4 whitespace-nowrap">
                                                    <div className="text-sm font-medium text-gray-900 dark:text-white">{u.name}</div>
                                                    <div className="text-xs text-gray-500 dark:text-gray-400 sm:hidden">{u.email}</div>
                                                </td>
                                                <td className="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 hidden sm:table-cell">
                                                    {u.email}
                                                </td>
                                                <td className="px-3 sm:px-6 py-4 whitespace-nowrap">
                                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                                        u.role === 'Admin' 
                                                            ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                                                            : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                                                    }`}>
                                                        {u.role}
                                                    </span>
                                                </td>
                                                <td className="px-3 sm:px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                    <div className="flex flex-col sm:flex-row gap-1 sm:gap-2">
                                                        {u.role === 'User' ? (
                                                            <button
                                                                onClick={() => handleUpdateRole(u._id, 'Admin')}
                                                                disabled={actionLoading || u._id === user._id}
                                                                className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 disabled:opacity-50 text-left sm:text-center px-2 py-1 rounded hover:bg-blue-50 dark:hover:bg-blue-900/20"
                                                            >
                                                                Make Admin
                                                            </button>
                                                        ) : (
                                                            <button
                                                                onClick={() => handleUpdateRole(u._id, 'User')}
                                                                disabled={actionLoading || u._id === user._id}
                                                                className="text-orange-600 hover:text-orange-900 dark:text-orange-400 dark:hover:text-orange-300 disabled:opacity-50 text-left sm:text-center px-2 py-1 rounded hover:bg-orange-50 dark:hover:bg-orange-900/20"
                                                            >
                                                                Make User
                                                            </button>
                                                        )}
                                                        <button
                                                            onClick={() => handleDeleteUser(u._id)}
                                                            disabled={actionLoading || u._id === user._id}
                                                            className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300 disabled:opacity-50 text-left sm:text-center px-2 py-1 rounded hover:bg-red-50 dark:hover:bg-red-900/20"
                                                        >
                                                            Delete
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Assign Task Modal */}
            {showAssignModal && (
                <AssignTaskModal
                    onClose={() => setShowAssignModal(false)}
                    onSubmit={handleAssignTask}
                    loading={actionLoading}
                    users={users}
                />
            )}

            {/* Toast Notification */}
            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast(null)}
                />
            )}
        </div>
    );
};

export default AdminDashboard;
