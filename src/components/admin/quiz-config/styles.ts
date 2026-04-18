import FormControl from "@mui/material/FormControl";
import { styled } from "@mui/material/styles";

export const Container = styled("div")({
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  flex: "1"
})

export const Specification = styled("div")({
  backgroundColor: "white",
  borderRadius: "10px"
})

export const Title = styled("div")({
  padding:"10px 20px",
  borderBottom:"2px solid rgb(219, 214, 214)",
  fontWeight: "bold"
})

export const SpecificationContent = styled("div")({
  padding: "20px"
})

export const Category = styled("div")({
  display: "flex",
  alignItems: "center",
  border: "3px solid rgb(188, 183, 183)",
  padding: "0px 20px",
  borderRadius: "20px"
})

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

export const TimeLimit = styled("div")({
  backgroundColor: "white",
  borderRadius: "10px"
})

export const TimeLimitContent = styled("div")({
  padding: "20px",
  display: "flex",
  justifyContent: "space-between",
  gap: "10px",
  flexWrap: "wrap"
})

export const Circle = styled("div")({
  width: "50px",
  height: "30px",
  border: "3px solid transparent",
  borderRadius: "15px",
  backgroundColor: "rgb(188, 183, 183)",
  // position: "relative",
  cursor: "pointer",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",

  "&:hover": {
    border: "3px solid black"
  }
})

