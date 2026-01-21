const ViewCardModal = ({ card, onClose }) => {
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
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black bg-opacity-50" onClick={onClose}>
            <div
                className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-2xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4 sm:p-6 flex items-center justify-between z-10">
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Card Details</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-2xl sm:text-3xl leading-none"
                        aria-label="Close modal"
                    >
                        ×
                    </button>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
                    {/* Image */}
                    {card.image && (
                        <div className="rounded-lg overflow-hidden">
                            <img
                                src={card.image}
                                alt={card.title}
                                className="w-full h-64 object-cover"
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                }}
                            />
                        </div>
                    )}

                    {/* Title */}
                    <div>
                        <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                            {card.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                            Created on {formatDate(card.createdAt)}
                        </p>
                    </div>

                    {/* Badges */}
                    <div className="flex gap-2 sm:gap-3 flex-wrap">
                        <span className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium ${statusColors[card.status]}`}>
                            {card.status}
                        </span>
                        <span className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium ${priorityColors[card.priority]}`}>
                            {card.priority} Priority
                        </span>
                    </div>

                    {/* Short Description */}
                    <div>
                        <h4 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-2">Summary</h4>
                        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">
                            {card.shortDescription}
                        </p>
                    </div>

                    {/* Full Description */}
                    <div>
                        <h4 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-2">Description</h4>
                        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 whitespace-pre-wrap">
                            {card.fullDescription}
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <div className="sticky bottom-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-4 sm:p-6">
                    <button
                        onClick={onClose}
                        className="w-full px-4 sm:px-6 py-2.5 sm:py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors font-medium text-sm sm:text-base"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ViewCardModal;
