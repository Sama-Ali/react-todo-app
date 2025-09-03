import "./App.css";
import TodoCard from "./TodoCard";
import "./style.css";
import { TodoProvider } from "./Contexts/TodoContext";
import { SnackbarProvider } from "./Contexts/SnackbarContext";

function App() {
  // const seState(initialTasks);

  return (
    <>
      <SnackbarProvider>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "100vh",
            padding: "20px",
          }}
        >
          <TodoProvider>
            <TodoCard />
          </TodoProvider>
        </div>
      </SnackbarProvider>
      {/* <Routes>
        <Route
          path="/"
          element={
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: "100vh",
                padding: "20px", // avoid touching the edges
              }}
            >
              <TaskContext.Provider value={{ tasks, setTasks }}>
                <TodoCard />
              </TaskContext.Provider>
            </div>
          }
        />
        <Route path="/tasks/:id" element="">
          <Route path="/tasks/done" element="" />
          <Route path="/tasks/waiting" element="" />
        </Route>
      </Routes> */}
    </>
  );
}

export default App;
