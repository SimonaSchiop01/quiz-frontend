import { styled } from "@mui/material/styles";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

export const Container = styled("div")({
  backgroundColor: "white",
  borderRadius: "10px",
  overflow: "hidden",
  flex:"2",
  display:"flex",
  flexDirection:"column"
})

export const Title = styled("div")({
  padding:"10px 20px",
  borderBottom:"2px solid rgb(219, 214, 214)",
  fontWeight: "bold"
})

export const Content = styled("div")({
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  gap:"30px",
  flex:"1"
})

export const QuestionBox = styled("div")({
  border: "3px solid rgb(219, 214, 214)",
  flex: "1",
  borderRadius: "10px",
  overflow: "hidden"
})

export const TextAreaQuestion = styled(TextField)({
  width: "100%",
  height: "100%",

  "& .MuiInputBase-root": {
    height: "100%",
    padding: "20px",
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

export const AnswersBox = styled("div")({
  display: "flex",
  flexDirection: "column",
  gap: "20px"
})

export const Answer = styled("div")({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "10px 20px",
  border: "3px solid rgb(188, 183, 183)",
  borderRadius: "5px",

  "&:hover":{
      cursor:"pointer"
  }
})

export const Circle = styled("div")({
  height: "25px",
  width: "25px",
  backgroundColor: "rgb(188, 183, 183)",
  borderRadius: "50%",
  position: "relative"
})

export const Letter = styled("div")({
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  fontWeight: "bold"
})

export const AnswerLeft = styled("div")({
  display: "flex",
  alignItems: "center",
  gap: "5px"
})

export const ButtonsBox = styled("div")({
  display: "flex",
  justifyContent: "space-between"
})

export const StyledButton = styled(Button)({
  borderRadius:"20px",
  color:"black",
  borderColor:"black"
})