export const postItems = async (task, date) => {
    try {
        const response = await fetch('http://localhost:3000/api/todoitem', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ task, date }),
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || errorData.message || 'Failed to create todo item');
        }
        
        const data = await response.json();
        console.log('Todo item created successfully:', data);
        return data;
    } catch (error) {
        console.error('Error creating todo item:', error);
        throw error;
    }
}   



export const getItems = async () => {
    try {
        const response = await fetch('http://localhost:3000/api/todoitem', {
            method: 'GET',
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || errorData.message || 'Failed to fetch todo items');
        }
        const data = await response.json();
        console.log('Todo items fetched successfully:', data);
        return data;
    } catch (error) {
        console.error('Error fetching todo items:', error);
        throw error;
    }
}

export const deleteItems = async (id) => {
    try {
        const response = await fetch(`http://localhost:3000/api/todoitem/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || errorData.message || 'Failed to delete todo item');
        }
        const data = await response.json();
        console.log('Todo item deleted successfully:', data);
        return data;
    } catch (error) {
        console.error('Error deleting todo item:', error);
        throw error;
    }
}

export const updateItems = async (id) => {
    try {
        const response = await fetch(`http://localhost:3000/api/todoitem/${id}/complete`, {
            method: 'PUT',
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || errorData.message || 'Failed to update todo item');
        }
        const data = await response.json();
        console.log('Todo item updated successfully:', data);
        return data;
    } catch (error) {
        console.error('Error updating todo item:', error);
        throw error;
    }
}

export const editItems = async (id, task, date) => {
    try {
        const response = await fetch(`http://localhost:3000/api/todoitem/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ task, date }),
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || errorData.message || 'Failed to edit todo item');
        }
        const data = await response.json();
        console.log('Todo item edited successfully:', data);
        return data;
    } catch (error) {
        console.error('Error editing todo item:', error);
        throw error;
    }
}