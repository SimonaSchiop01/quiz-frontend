import { styled } from "@mui/material/styles";
import TextField from "@mui/material/TextField";

export const Container = styled("div")({
  backgroundColor: "white",
  borderRadius: "10px",
  overflow: "hidden",
  flex: "2",
  display: "flex",
  flexDirection: "column",
});

export const Title = styled("div")({
  padding: "10px 20px",
  borderBottom: "2px solid rgb(219, 214, 214)",
  fontWeight: "bold",
});

export const Content = styled("div")({
  display: "flex",
  flexDirection: "column",
  padding: "20px",
  gap: "20px",
  flex: "1",
});

export const QuestionBox = styled("div")({
  border: "3px solid rgb(219, 214, 214)",
  borderRadius: "10px",
});

export const TextAreaQuestion = styled(TextField)({
  width: "100%",
  height: "100%",

  "& .MuiInputBase-root": {
    height: "100%",
    padding: "20px"
  },

  "& .MuiInputBase-input": {
    height: "100%",
  },

  "& .MuiInput-underline:before": {
    borderBottom: "none",
  },
  "& .MuiInput-underline:after": {
    borderBottom: "none",
  },
});

export const QuestionImage = styled("div")({
  backgroundColor: "rebeccapurple",
  borderRadius: "10px",
  padding: "10px 20px",
  color: "white",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "10px",
});

export const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

export const UploadButton = styled("label")({
  padding: "6px 12px",
  borderRadius: "5px",
  backgroundColor: "white",
  cursor: "pointer",
  fontSize: "14px",
  color: "black",
});

export const AnswersBox = styled("div")({
  display: "flex",
  flexDirection: "column",
  gap: "20px",
});

// export const Answer = styled("div")({
//   display: "flex",
//   justifyContent: "space-between",
//   alignItems: "center",
//   padding: "10px 20px",
//   border: "3px solid rgb(188, 183, 183)",
//   borderRadius: "5px",
//   gap: "10px",

//   "&:hover":{
//       cursor:"pointer"
//   }
// })

// export const AnswerLeft = styled("div")({
//   display: "flex",
//   alignItems: "center",
//   gap: "5px",
//   flex: "1"
// })

export const Circle = styled("div")({
  height: "25px",
  width: "25px",
  backgroundColor: "rgb(188, 183, 183)",
  borderRadius: "50%",
  position: "relative",
});

export const Letter = styled("div")({
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  fontWeight: "bold",
});

export const TextBox = styled("div")({
  flex: "1",
});

export const StyledTextField = styled(TextField)({
  flex: "1",

  "& .MuiInputBase-root": {
    padding: "10px 20px",
    border: "3px solid rgb(188, 183, 183)",
    borderRadius: "5px",
  },
  "& .MuiInput-underline:before": { borderBottom: "none" },
  "& .MuiInput-underline:after": { borderBottom: "none" },
  "& .MuiInput-underline:hover:before": { borderBottom: "none !important" },
});

export const QuestionExplanationBox = styled("div")({
  border: "3px solid rgb(219, 214, 214)",
  borderRadius: "10px",
  flex: "1",
  // overflow: hidden;
});
