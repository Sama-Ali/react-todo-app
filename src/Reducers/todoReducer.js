import { v4 as uuidv4 } from "uuid";

export const todoReducer = (todosState, action) => {
  switch (action.type) {
    case "addTodo": {
      if (action.payload.newTaskName.trim()) {
        // save the tasks array using variable to be used in localStorage
        const updatedTaks = [
          ...todosState,
          { id: uuidv4(), name: action.payload.newTaskName, isDone: false },
        ];
        localStorage.setItem("tasks", JSON.stringify(updatedTaks));

        return updatedTaks;
      }
      return todosState;
    }
    case "editTodo": {
      const updatedTasks = todosState.map((task) =>
        task.id === action.payload.taskId
          ? { ...task, name: action.payload.taskNameEditing }
          : task
      );
      localStorage.setItem("tasks", JSON.stringify(updatedTasks));
      return updatedTasks;
    }
    case "deleteTodo": {
      const updatedTasks = todosState.filter(
        (task) => task.id !== action.payload.taskToDelete
      );
      localStorage.setItem("tasks", JSON.stringify(updatedTasks));
      return updatedTasks;
    }
    case "toggleTodo": {
      const updatedTasks = todosState.map((task) =>
        task.id === action.payload.taskId
          ? { ...task, isDone: !task.isDone }
          : task
      );
      localStorage.setItem("tasks", JSON.stringify(updatedTasks));
      return updatedTasks;
    }
    case "getTodos": {
      const savedTasks = JSON.parse(localStorage.getItem("tasks"));
      if (savedTasks) {
        return savedTasks;
      }
      return todosState;
    }
    default:
      return todosState;
  }
};
