import { styled } from "@mui/material/styles";

export const Container = styled("div")({
  backgroundColor: "white",
  borderRadius: "10px",
  overflow: "hidden",
  flex:"1"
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
  gap:"30px"
})

export const CurrentQuestionContainer = styled("div")({
  display: "flex",
  flexDirection: "column",
  gap: "15px"
})

export const CurrentQuestionTop = styled("div")({
  display: "flex",
  justifyContent: "space-between"
})

export const CurrentQuestionProgressBar = styled("div")({
  borderBottom: "5px solid rgb(188, 183, 183)"
})

export const NumbersContainer = styled("div")({
  display: "flex",
  justifyContent: "space-between",
  gap: "4px",
  flexWrap: "wrap"
})

export const QuestionBall = styled("div")({
  width:"35px",
  height: "35px",
  borderRadius: "50%",
  border:"3px solid rgb(188, 183, 183)",
  position: "relative"
})

export const QuestionBallNumber = styled("div")({
  position:"absolute",
  top:"50%",
  left:"50%",
  transform: "translate(-50%, -50%)"
})