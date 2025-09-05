import Stack from "@mui/material/Stack";
import "./style.css";
import SingleTask from "./SingleTask";
import AddIcon from "@mui/icons-material/Add";
import { useState, useEffect, useMemo } from "react";
import { useTodo } from "./Contexts/TodoContext";
import { useSnackbar } from "./Contexts/SnackbarContext";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";

export default function TodoCard() {
  const { tasks, dispatch } = useTodo();
  const { handleShowSnackbar } = useSnackbar();
  const [newTaskName, setNewTaskName] = useState("");
  const [activeFilter, setActiveFilter] = useState("الكل"); // Track active filter

  // ==Filter tasks based on selected category==
  const filteredTasks = useMemo(() => {
    if (!tasks || !Array.isArray(tasks)) return [];

    switch (activeFilter) {
      case "المؤجل": // Waiting
        return tasks.filter((task) => !task.isDone);
      case "المنجز": // Done
        return tasks.filter((task) => task.isDone);
      case "الكل": // All
      default:
        return tasks;
    }
  }, [tasks, activeFilter]);

  const handleFilterClick = (filterType) => {
    setActiveFilter(filterType);
  };
  // ==//Filter tasks based on selected category//==

  // ==Add a new task==
  const addTask = () => {
    if (newTaskName.trim()) {
      dispatch({ type: "addTodo", payload: { newTaskName } });
      setNewTaskName(""); // Clear input after adding

      // Show success message
      handleShowSnackbar("تم إضافة المهمة بنجاح");
    }
  };
  // ==//Add a new task//==

  // ==Get the tasks from localStorage==
  useEffect(() => {
    dispatch({ type: "getTodos" });
  }, []);
  // ==//Get the tasks from localStorage//==

  // =========================// Task deleting //=========================
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);

  const deleteClick = (taskId) => {
    setTaskToDelete(taskId);
    // show the delete dialog
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = () => {
    dispatch({ type: "deleteTodo", payload: { taskToDelete } });
    setShowDeleteConfirm(false);
    setTaskToDelete(null);

    // Show success message
    handleShowSnackbar("تم حذف المهمة");
  };

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false);
    setTaskToDelete(null);
  };
  // =========================// Task deleting //=========================
  return (
    <>
      <div className="tasksCard">
        <div>
          <h1>مهامي</h1>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "0 1rem",
          }}
          className="filter-container"
        >
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={{ xs: 1, md: 4 }}
            sx={{ width: { xs: "100%", md: "auto" } }}
          >
            <h4
              className={`orangeOutlinedButton ${
                activeFilter === "المؤجل" ? "active-filter" : ""
              }`}
              onClick={() => handleFilterClick("المؤجل")}
              style={{ cursor: "pointer" }}
            >
              المؤجل ({tasks.filter((task) => !task.isDone).length})
            </h4>
            <h4
              className={`orangeOutlinedButton ${
                activeFilter === "المنجز" ? "active-filter" : ""
              }`}
              onClick={() => handleFilterClick("المنجز")}
              style={{ cursor: "pointer" }}
            >
              المنجز ({tasks.filter((task) => task.isDone).length})
            </h4>
            <h4
              className={`orangeOutlinedButton ${
                activeFilter === "الكل" ? "active-filter" : ""
              }`}
              onClick={() => handleFilterClick("الكل")}
              style={{ cursor: "pointer" }}
            >
              الكل ({tasks.length})
            </h4>
          </Stack>
        </div>

        {/* ==The tasks will be here== */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            flexDirection: "column",
            marginBottom: "2rem",
            marginTop: "2rem",
            maxHeight: "50vh",
            overflowY: "auto",
          }}
        >
          {filteredTasks.map((task) => (
            <SingleTask
              key={task.id}
              taskId={task.id}
              taskName={task.name}
              isDone={task.isDone}
              onDelete={deleteClick}
            />
          ))}
        </div>
        {/* ==// The tasks will be here //==*/}

        {/* ==Add a new task== */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            alignItems: "center",
            margin: "3rem",
          }}
        >
          <AddIcon className=" AddIcon" onClick={addTask} />
          <input
            className="newTaskInput "
            placeholder="مهمة جديدة"
            value={newTaskName}
            onChange={(e) => setNewTaskName(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === "Enter") {
                addTask();
              }
            }}
          />
        </div>
        {/* ==//Add a new task//== */}
      </div>

      {/* ==Delete dialog== */}
      <Dialog
        open={showDeleteConfirm}
        onClose={handleCancelDelete}
        PaperProps={{
          sx: {
            backgroundColor: "#ede8e8",
            border: "3px solid #ff6f61",
            borderRadius: "20px",
            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
            fontFamily: '"El Messiri", sans-serif',
            minWidth: { xs: "300px", sm: "400px" },
            maxWidth: { xs: "90vw", sm: "500px" },
            margin: { xs: "1rem", sm: "auto" },
          },
        }}
      >
        <DialogTitle
          sx={{
            color: "#ff6f61",
            fontFamily: '"El Messiri", sans-serif',
            fontWeight: "bold",
            fontSize: "1.5rem",
            textAlign: "center",
            borderBottom: "2px solid #ff6f61",
          }}
        >
          {"تأكيد الحذف"}
        </DialogTitle>
        <div
          style={{
            color: "#282c34",
            fontFamily: '"El Messiri", sans-serif',
            fontSize: "1.1rem",
            textAlign: "center",
            marginTop: "1rem",
          }}
        >
          هل أنت متأكد أنك تريد حذف هذه المهمة؟
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            padding: ".5rem",
          }}
        >
          <button onClick={handleCancelDelete} className="blueOutlinedButton">
            إلغاء
          </button>
          <button
            onClick={handleConfirmDelete}
            className="orangeOutlinedButton"
          >
            حذف
          </button>
        </div>
      </Dialog>
      {/* ==//Delete dialog//== */}
    </>
  );
}
