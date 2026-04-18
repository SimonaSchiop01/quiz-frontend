import Divider from "@mui/material/Divider";
import FormControl from "@mui/material/FormControl";
import { styled } from "@mui/material/styles";

export const Container = styled("div")({
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  flex: "1",
});

export const QuizDetails = styled("div")({
  backgroundColor: "white",
  borderRadius: "10px",
});

export const QuestionTime = styled("div")({
  backgroundColor: "white",
  borderRadius: "10px",
});

export const QuizTime = styled("div")({
  backgroundColor: "white",
  borderRadius: "10px",
});

export const Title = styled("div")({
  padding: "10px 20px",
  borderBottom: "2px solid rgb(219, 214, 214)",
  fontWeight: "bold",
});

export const Content = styled("div")({
  padding: "20px",
});

export const Category = styled("div")({
  display: "flex",
  alignItems: "center",
  border: "3px solid rgb(188, 183, 183)",
  padding: "10px 20px",
  borderRadius: "20px",
});

export const StyledFormControl = styled(FormControl)({
  margin: "0 !important",
  flex: "1",

  "& .MuiOutlinedInput-notchedOutline": {
    border: "none",
  },
  "& .MuiInputBase-root": {
    width: "100%",
  },
});

export const TimeBox = styled("div")({
  border: "3px solid rgb(188, 183, 183)",
  borderRadius: "10px",
  padding: "20px",
});

export const TimeNumber = styled("div")({
  fontSize: "40px",
  fontWeight: "bold",
  textAlign: "center"
})

export const StyledDivider = styled(Divider)({
    borderColor: "rgb(188, 183, 183)",
    borderWidth: "2px"
})