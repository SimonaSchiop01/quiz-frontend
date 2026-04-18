import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";

export const Header = styled("header")({
  display:"flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding:"10px 30px",
  backgroundColor: "white"
})

export const ButtonsContainer = styled("div")({
  display: "flex",
  gap: "10px"
})

export const StyledButton = styled(Button)({
  borderRadius:"20px",
  color:"black",
  borderColor:"black",
  textTransform: "none"
})
