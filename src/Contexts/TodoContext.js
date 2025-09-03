import { createContext, useContext, useReducer } from "react";
import { todoReducer } from "../Reducers/todoReducer";

export const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
  // const [the state to be passed to the context users , the reducer function that will be used to update the state] = useReducer(the reducer function, the initial state);
  const [tasks, dispatch] = useReducer(todoReducer, []);
  return (
    <TodoContext.Provider value={{ tasks, dispatch }}>
      {children}
    </TodoContext.Provider>
  );
};

export const useTodo = () => {
  return useContext(TodoContext);
};
