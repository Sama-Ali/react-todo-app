import { createContext, useState, useContext } from "react";
import SnackbarComponent from "../SnackbarComponent";
import Fade from "@mui/material/Fade";

const SnackbarContext = createContext({});

export const SnackbarProvider = ({ children }) => {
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
    <SnackbarContext.Provider value={{ stateSnackbar, handleShowSnackbar }}>
      <SnackbarComponent
        open={stateSnackbar.open}
        message={stateSnackbar.message}
      />
      {children}
    </SnackbarContext.Provider>
  );
};

export const useSnackbar = () => {
  return useContext(SnackbarContext);
};
