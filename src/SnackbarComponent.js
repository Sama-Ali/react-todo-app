import Snackbar from "@mui/material/Snackbar";
import Slide from "@mui/material/Slide";

function SlideTransition(props) {
  return <Slide {...props} direction="up" />;
}

export default function SnackbarContext({ open, message }) {
  return (
    <>
      <Snackbar
        open={open}
        onClose={() => {}}
        slots={{ transition: SlideTransition }}
        message={message}
        key={message}
        autoHideDuration={3000}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        sx={{
          "& .MuiSnackbarContent-root": {
            backgroundColor: "green",
            color: "white",
            fontSize: "1rem",
            fontWeight: "bold",
            textAlign: "right !important",
            borderRadius: "1rem",
            width: "5rem",
          },
        }}
      />
    </>
  );
}
