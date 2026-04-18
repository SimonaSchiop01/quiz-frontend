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

export const Button = styled("button")({
  padding:"8px 16px",
  borderRadius: "20px",
  borderColor:"rgb(188, 183, 183)",
  backgroundColor: "white",
  '&:hover': {
  color:"white",
  backgroundColor: "rgb(94, 30, 154)",
  cursor:"pointer"
  }
})

