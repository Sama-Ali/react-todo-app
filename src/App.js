import "./App.css";
import TodoCard from "./TodoCard";
import "./style.css";
import { TaskContext } from "./Contexts/TaskContext";
import { useState } from "react";
import SnackbarComponent from "./SnackbarComponent";
import Fade from "@mui/material/Fade";
import { SnackbarContext } from "./Contexts/SnackbarContext";

function App() {
  const initialTasks = [
    {
      id: "-",
      name: "-",
      isDone: false,
    },
  ];
  const [tasks, setTasks] = useState(initialTasks);
  const [stateSnackbar, setStateSnackbar] = useState({
    open: false,
    Transition: Fade,
    message: "",
  });

  function handleShowSnackbar(message) {
    setStateSnackbar({
      open: true,
      message: message,
    });
    setTimeout(() => {
      setStateSnackbar({
        open: false,
        message: "",
      });
    }, 3000);
  }

  return (
    <>
      <SnackbarContext.Provider value={{ handleShowSnackbar }}>
        <SnackbarComponent
          open={stateSnackbar.open}
          message={stateSnackbar.message}
        />
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "100vh",
            padding: "20px",
          }}
        >
          <TaskContext.Provider value={{ tasks, setTasks }}>
            <TodoCard />
          </TaskContext.Provider>
        </div>
      </SnackbarContext.Provider>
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
