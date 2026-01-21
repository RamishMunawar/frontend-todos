import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import ViewCardModal from './modals/ViewCardModal';
import EditCardModal from './modals/EditCardModal';
import DeleteConfirmModal from './modals/DeleteConfirmModal';

const Card = ({ card, onUpdate, onDelete, loading }) => {
    const { user } = useAuth();
    const [showViewModal, setShowViewModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    
    // Check if card is assigned by admin (and current user is not admin)
    const isAssignedByAdmin = card.assignedBy && 
                               card.assignedBy.toString() !== user?._id?.toString() && 
                               user?.role !== 'Admin';

    const statusColors = {
        Active: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
        Pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
        Completed: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
    };

    const priorityColors = {
        Low: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
        Medium: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
        High: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    return (
        <>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-4 sm:p-6 border border-gray-100 dark:border-gray-700">
                {/* Header */}
                <div className="flex items-start justify-between mb-3 sm:mb-4 gap-2">
                    <div className="flex-1 min-w-0">
                        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-1 line-clamp-1">
                            {card.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                            {formatDate(card.createdAt)}
                        </p>
                    </div>
                    <span className={`px-2 sm:px-3 py-1 rounded-full text-xs font-medium flex-shrink-0 ${statusColors[card.status]}`}>
                        {card.status}
                    </span>
                </div>

                {/* Image */}
                {card.image && (
                    <div className="mb-3 sm:mb-4 rounded-lg overflow-hidden">
                        <img
                            src={card.image}
                            alt={card.title}
                            className="w-full h-40 sm:h-48 object-cover"
                            onError={(e) => {
                                e.target.style.display = 'none';
                            }}
                        />
                    </div>
                )}

                {/* Description */}
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mb-3 sm:mb-4 line-clamp-2">
                    {card.shortDescription}
                </p>

                {/* Priority and Assigned Badge */}
                <div className="flex flex-wrap items-center gap-2 mb-3 sm:mb-4">
                    <span className={`px-2 sm:px-3 py-1 rounded-full text-xs font-medium ${priorityColors[card.priority]}`}>
                        {card.priority} Priority
                    </span>
                    {isAssignedByAdmin && (
                        <span className="px-2 sm:px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                            <span className="hidden sm:inline">Assigned by Admin</span>
                            <span className="sm:hidden">Admin</span>
                        </span>
                    )}
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <button
                        onClick={() => setShowViewModal(true)}
                        className="flex-1 px-3 sm:px-4 py-2.5 sm:py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors text-sm font-medium"
                        aria-label="View card"
                    >
                        View
                    </button>
                    {isAssignedByAdmin ? (
                        <button
                            onClick={() => setShowEditModal(true)}
                            className="flex-1 px-3 sm:px-4 py-2.5 sm:py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-colors text-sm font-medium"
                            aria-label="Update status"
                            title="You can only update status of admin-assigned tasks"
                        >
                            <span className="hidden sm:inline">Update Status</span>
                            <span className="sm:hidden">Status</span>
                        </button>
                    ) : (
                        <button
                            onClick={() => setShowEditModal(true)}
                            className="flex-1 px-3 sm:px-4 py-2.5 sm:py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-colors text-sm font-medium"
                            aria-label="Edit card"
                            disabled={loading}
                        >
                            Edit
                        </button>
                    )}
                    {!isAssignedByAdmin && (
                        <button
                            onClick={() => setShowDeleteModal(true)}
                            className="flex-1 sm:flex-none px-3 sm:px-4 py-2.5 sm:py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                            aria-label="Delete card"
                            disabled={loading}
                        >
                            Delete
                        </button>
                    )}
                </div>
            </div>

            {/* Modals */}
            {showViewModal && (
                <ViewCardModal
                    card={card}
                    onClose={() => setShowViewModal(false)}
                />
            )}

            {showEditModal && (
                <EditCardModal
                    card={card}
                    onClose={() => setShowEditModal(false)}
                    onUpdate={onUpdate}
                    loading={loading}
                />
            )}

            {showDeleteModal && (
                <DeleteConfirmModal
                    card={card}
                    onClose={() => setShowDeleteModal(false)}
                    onConfirm={onDelete}
                    loading={loading}
                />
            )}
        </>
    );
};

export default Card;
