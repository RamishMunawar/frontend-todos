import { useState, useEffect, useCallback } from 'react';
import { cardService } from '../services/cardService';
import { useAuth } from '../contexts/AuthContext';
import Card from './Card';
import AddCardModal from './modals/AddCardModal';
import EmptyState from './EmptyState';
import SkeletonCard from './SkeletonCard';
import Toast from './Toast';

const Dashboard = () => {
    const { user, logout } = useAuth();
    const [cards, setCards] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAddModal, setShowAddModal] = useState(false);
    const [actionLoading, setActionLoading] = useState(false);
    const [toast, setToast] = useState(null);

    // Filters and pagination
    const [filters, setFilters] = useState({
        search: '',
        status: '',
        priority: '',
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

    // Fetch cards
    const fetchCards = useCallback(async () => {
        setLoading(true);
        try {
            const response = await cardService.getCards(filters);
            setCards(response.data.cards);
            setPagination(response.data.pagination);
        } catch (error) {
            showToast(error.message || 'Failed to fetch cards', 'error');
        } finally {
            setLoading(false);
        }
    }, [filters]);

    useEffect(() => {
        fetchCards();
    }, [fetchCards]);

    // Toast notification
    const showToast = (message, type = 'success') => {
        setToast({ message, type });
    };

    // Handle add card
    const handleAddCard = async (cardData) => {
        setActionLoading(true);
        try {
            const response = await cardService.createCard(cardData);
            showToast('Card created successfully', 'success');
            setShowAddModal(false);
            fetchCards(); // Refresh list
        } catch (error) {
            showToast(error.message || 'Failed to create card', 'error');
        } finally {
            setActionLoading(false);
        }
    };

    // Handle update card
    const handleUpdateCard = async (id, cardData) => {
        setActionLoading(true);
        try {
            await cardService.updateCard(id, cardData);
            showToast('Card updated successfully', 'success');
            fetchCards(); // Refresh list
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
            fetchCards(); // Refresh list
        } catch (error) {
            console.error('Delete error:', error);
            showToast(error.message || 'Failed to delete card', 'error');
        } finally {
            setActionLoading(false);
        }
    };

    // Handle filter changes
    const handleFilterChange = (key, value) => {
        setFilters(prev => ({
            ...prev,
            [key]: value,
            page: 1 // Reset to first page on filter change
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
                            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Card Dashboard</h1>
                            {user && (
                                <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
                                    Welcome, {user.name}
                                </p>
                            )}
                        </div>
                        <div className="flex items-center gap-2 sm:gap-3">
                            <button
                                onClick={() => setShowAddModal(true)}
                                className="flex-1 sm:flex-none px-4 sm:px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors font-medium flex items-center justify-center gap-2 text-sm sm:text-base"
                                aria-label="Add new card"
                            >
                                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                                <span className="hidden xs:inline">Add Card</span>
                                <span className="xs:hidden">Add</span>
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

            {/* Filters */}
            <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-4 sm:py-6">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-3 sm:p-4 mb-4 sm:mb-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
                        {/* Search */}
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

                        {/* Status Filter */}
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

                        {/* Priority Filter */}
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

                        {/* Sort */}
                        <div>
                            <label htmlFor="sortBy" className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Sort By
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
                                <option value="priority-desc">High Priority First</option>
                                <option value="priority-asc">Low Priority First</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Cards Grid */}
                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                        {[...Array(8)].map((_, i) => (
                            <SkeletonCard key={i} />
                        ))}
                    </div>
                ) : cards.length === 0 ? (
                    <EmptyState
                        message="No cards found"
                        description={filters.search || filters.status || filters.priority
                            ? "Try adjusting your filters"
                            : "Get started by creating your first card"}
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
            </div>

            {/* Add Card Modal */}
            {showAddModal && (
                <AddCardModal
                    onClose={() => setShowAddModal(false)}
                    onSubmit={handleAddCard}
                    loading={actionLoading}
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

export default Dashboard;
