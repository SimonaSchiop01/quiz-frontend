import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";

export const Container = styled("div")({
  backgroundColor: "white",
  borderRadius: "10px",
  flex:"1",
  display: "flex",
  flexDirection: "column"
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
  gap: "20px",
  flex: "1",
  minHeight: "0"
})

export const QuestionsBox = styled("div")({
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  flex: "1",
  overflowY: "auto",
  paddingRight: "8px",

  "&::-webkit-scrollbar": {
    width: "4px",
  },
  "&::-webkit-scrollbar-track": {
    background: "transparent",
  },
  "&::-webkit-scrollbar-thumb": {
    background: "rgb(188, 183, 183)",
    borderRadius: "10px",
  },
  "&::-webkit-scrollbar-thumb:hover": {
    background: "rgb(94, 30, 154)",
  },
})

export const QuestionBox = styled("div")({
  border: "1px solid transparent",
  borderRadius: "10px",
  backgroundColor: "rgb(188, 183, 183)",
  padding: "20px",
  height: "120px",
  flexShrink: "0"
})

export const QuestionHeader = styled("div")({
  fontWeight: "bold"
})

export const StyledButton = styled(Button)({
  display: "flex",
  justifyContent: "center",
  gap: "10px",
  borderRadius: "20px",
  color: "black",
  borderColor: "black",
  textTransform: "none",
  fontWeight: "bold"
})