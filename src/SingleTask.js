import "./style.css";
import CheckIcon from "@mui/icons-material/Check";
import ModeEditIcon from "@mui/icons-material/ModeEdit";
import DeleteIcon from "@mui/icons-material/Delete";
import * as React from "react";
import Stack from "@mui/material/Stack";
import { useState } from "react";
import { TaskContext } from "./Contexts/TaskContext";
import { SnackbarContext } from "./Contexts/SnackbarContext";
import { useContext } from "react";

export default function SingleTask({
  taskId,
  taskName,
  isDone = false,
  onDelete,
}) {
  const { tasks, setTasks } = useContext(TaskContext);
  const { handleShowSnackbar } = useContext(SnackbarContext);
  // ========================= Task status =========================
  const toggleTaskStatus = (taskId) => {
    const updatedTasks = tasks.map((task) =>
      task.id === taskId ? { ...task, isDone: !task.isDone } : task
    );
    setTasks(updatedTasks);

    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };
  // =========================// Task status //=========================

  // ========================= Task editing =========================
  const [taskNameEditing, setTaskNameEditing] = useState(taskName);
  const [showEdit, setShowEdit] = useState(false);

  const editTask = (taskId, taskNameEditing) => {
    setShowEdit(!showEdit);
    const updatedTasks = tasks.map((task) =>
      task.id === taskId ? { ...task, name: taskNameEditing } : task
    );
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));

    // Show success message
    handleShowSnackbar("تم تعديل المهمة");
  };

  const handleCloseEdit = () => {
    setShowEdit(!showEdit);
    setTaskNameEditing(taskName);
  };

  const handleChangeTaskName = (e) => {
    setTaskNameEditing(e.target.value);
  };
  // =========================// Task editing //=========================

  return (
    <>
      <div className="singleTask">
        <div className="taskContent">
          <div>
            <Stack direction="row" spacing={2}>
              <DeleteIcon
                className="taskIcon DeleteIcon"
                onClick={() => onDelete(taskId)}
              />
              <ModeEditIcon
                className="taskIcon"
                style={{
                  color: showEdit ? "ede8e8" : "282c34",
                  backgroundColor: showEdit ? "ff6f61" : "ede8e8",
                  borderColor: showEdit ? "ff6f61" : "282c34",
                }}
                onClick={handleCloseEdit}
              />
              <CheckIcon
                className="taskIcon"
                onClick={() => toggleTaskStatus(taskId)}
                style={{
                  color: isDone ? "ede8e8" : "green",
                  backgroundColor: isDone ? "green" : "ede8e8",
                  borderColor: isDone ? "green" : "green",
                }}
              />
            </Stack>
          </div>
          <div style={{ textDecoration: isDone ? "line-through" : "none" }}>
            <h3>{taskName}</h3>
          </div>
        </div>
        {showEdit ? (
          <div className="editSection">
            <span>
              <input
                type="text"
                className="newTaskInput"
                value={taskNameEditing}
                onChange={handleChangeTaskName}
              />
              <br />
              <button
                className="orangeOutlinedButton"
                onClick={handleCloseEdit}
              >
                إلغاء
              </button>
              <button
                className="orangeOutlinedButton"
                onClick={() => editTask(taskId, taskNameEditing)}
              >
                تعديل
              </button>
            </span>
          </div>
        ) : null}
      </div>

      {/* ==Delete dialog== */}
      {/* <Dialog
        open={showDeleteConfirm}
        onClose={handleCancelDelete}
        PaperProps={{
          sx: {
            backgroundColor: "#ede8e8",
            border: "3px solid #ff6f61",
            borderRadius: "20px",
            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
            fontFamily: '"El Messiri", sans-serif',
            minWidth: "400px",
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
      </Dialog> */}
      {/* ==//Delete dialog//== */}
    </>
  );
}
