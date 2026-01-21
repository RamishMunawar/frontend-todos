import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';

const EditCardModal = ({ card, onClose, onUpdate, loading }) => {
    const { user } = useAuth();
    
    // Check if card is assigned by admin (and current user is not admin)
    const isAssignedByAdmin = card.assignedBy && 
                               card.assignedBy.toString() !== user?._id?.toString() && 
                               user?.role !== 'Admin';
    const [formData, setFormData] = useState({
        title: '',
        shortDescription: '',
        fullDescription: '',
        status: 'Pending',
        priority: 'Medium',
        image: ''
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (card) {
            setFormData({
                title: card.title || '',
                shortDescription: card.shortDescription || '',
                fullDescription: card.fullDescription || '',
                status: card.status || 'Pending',
                priority: card.priority || 'Medium',
                image: card.image || ''
            });
        }
    }, [card]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validate = () => {
        const newErrors = {};

        // If assigned by admin, only validate status
        if (isAssignedByAdmin) {
            // No validation needed for status only update
            setErrors(newErrors);
            return true;
        }

        // Full validation for self-created cards
        if (!formData.title.trim()) {
            newErrors.title = 'Title is required';
        } else if (formData.title.length > 100) {
            newErrors.title = 'Title cannot exceed 100 characters';
        }

        if (!formData.shortDescription.trim()) {
            newErrors.shortDescription = 'Short description is required';
        } else if (formData.shortDescription.length > 200) {
            newErrors.shortDescription = 'Short description cannot exceed 200 characters';
        }

        if (!formData.fullDescription.trim()) {
            newErrors.fullDescription = 'Full description is required';
        } else if (formData.fullDescription.length > 2000) {
            newErrors.fullDescription = 'Full description cannot exceed 2000 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            // If assigned by admin, only send status update
            if (isAssignedByAdmin) {
                onUpdate(card._id, { status: formData.status });
            } else {
                // Send all fields (validation ensures they're not empty)
                const updateData = {
                    title: formData.title.trim(),
                    shortDescription: formData.shortDescription.trim(),
                    fullDescription: formData.fullDescription.trim(),
                    status: formData.status,
                    priority: formData.priority,
                    image: formData.image.trim() || null
                };
                onUpdate(card._id, updateData);
            }
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black bg-opacity-50" onClick={onClose}>
            <div
                className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-2xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4 sm:p-6 flex items-center justify-between z-10">
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                        {isAssignedByAdmin ? 'Update Status' : 'Edit Card'}
                    </h2>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-2xl sm:text-3xl leading-none"
                        aria-label="Close modal"
                        disabled={loading}
                    >
                        ×
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4">
                    {isAssignedByAdmin && (
                        <div className="bg-purple-50 dark:bg-purple-900 border border-purple-200 dark:border-purple-700 text-purple-700 dark:text-purple-200 px-4 py-3 rounded mb-4">
                            <p className="text-sm">
                                <strong>Note:</strong> This task was assigned by admin. You can only update the status.
                            </p>
                        </div>
                    )}

                    {/* Title */}
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Title {!isAssignedByAdmin && <span className="text-red-500">*</span>}
                        </label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white dark:border-gray-600 ${
                                errors.title ? 'border-red-500' : 'border-gray-300'
                            }`}
                            placeholder="Enter card title"
                            maxLength={100}
                            disabled={loading || isAssignedByAdmin}
                            readOnly={isAssignedByAdmin}
                        />
                        {errors.title && <p className="mt-1 text-sm text-red-500">{errors.title}</p>}
                    </div>

                    {/* Short Description */}
                    <div>
                        <label htmlFor="shortDescription" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Short Description {!isAssignedByAdmin && <span className="text-red-500">*</span>}
                        </label>
                        <textarea
                            id="shortDescription"
                            name="shortDescription"
                            value={formData.shortDescription}
                            onChange={handleChange}
                            rows={3}
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white dark:border-gray-600 ${
                                errors.shortDescription ? 'border-red-500' : 'border-gray-300'
                            }`}
                            placeholder="Enter short description (max 200 characters)"
                            maxLength={200}
                            disabled={loading || isAssignedByAdmin}
                            readOnly={isAssignedByAdmin}
                        />
                        <p className="mt-1 text-xs text-gray-500">{formData.shortDescription.length}/200</p>
                        {errors.shortDescription && <p className="mt-1 text-sm text-red-500">{errors.shortDescription}</p>}
                    </div>

                    {/* Full Description */}
                    <div>
                        <label htmlFor="fullDescription" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Full Description {!isAssignedByAdmin && <span className="text-red-500">*</span>}
                        </label>
                        <textarea
                            id="fullDescription"
                            name="fullDescription"
                            value={formData.fullDescription}
                            onChange={handleChange}
                            rows={6}
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white dark:border-gray-600 ${
                                errors.fullDescription ? 'border-red-500' : 'border-gray-300'
                            }`}
                            placeholder="Enter full description (max 2000 characters)"
                            maxLength={2000}
                            disabled={loading || isAssignedByAdmin}
                            readOnly={isAssignedByAdmin}
                        />
                        <p className="mt-1 text-xs text-gray-500">{formData.fullDescription.length}/2000</p>
                        {errors.fullDescription && <p className="mt-1 text-sm text-red-500">{errors.fullDescription}</p>}
                    </div>

                    {/* Status and Priority */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="status" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Status
                            </label>
                            <select
                                id="status"
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white dark:border-gray-600"
                                disabled={loading}
                            >
                                <option value="Pending">Pending</option>
                                <option value="Active">Active</option>
                                <option value="Completed">Completed</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="priority" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Priority
                            </label>
                            <select
                                id="priority"
                                name="priority"
                                value={formData.priority}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white dark:border-gray-600"
                                disabled={loading || isAssignedByAdmin}
                            >
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                            </select>
                        </div>
                    </div>

                    {/* Image URL */}
                    {!isAssignedByAdmin && (
                        <div>
                            <label htmlFor="image" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Image URL (Optional)
                            </label>
                            <input
                                type="url"
                                id="image"
                                name="image"
                                value={formData.image}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white dark:border-gray-600"
                                placeholder="https://example.com/image.jpg"
                                disabled={loading}
                            />
                        </div>
                    )}

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="w-full sm:flex-1 px-4 sm:px-6 py-2.5 sm:py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition-colors font-medium dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600 text-sm sm:text-base"
                            disabled={loading}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="w-full sm:flex-1 px-4 sm:px-6 py-2.5 sm:py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
                            disabled={loading}
                        >
                            {loading ? 'Updating...' : isAssignedByAdmin ? 'Update Status' : 'Update Card'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditCardModal;
