import TodoItem from "./TodoItem";

const TodoItems = ({ todoItems, onDeleteClick, onCompleteClick, onEditClick }) => {
  console.log('TodoItems rendering with items:', todoItems);
  return (
    <div className="space-y-4 mt-6">
      {todoItems.map((item, index) => (
        <div
          key={item._id}
          className="animate-slideIn"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <TodoItem
            id={item._id}
            todoDate={item.date}
            todoName={item.task}
            completed={item.completed}
            onDeleteClick={onDeleteClick}
            onCompleteClick={onCompleteClick}
            onEditClick={onEditClick}
          />
        </div>
      ))}
    </div>
  );
};

export default TodoItems;
