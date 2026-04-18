import {
  AnswersBox,
  Circle,
  Container,
  Content,
  Letter,
  QuestionBox,
  QuestionExplanationBox,
  QuestionImage,
  StyledTextField,
  TextAreaQuestion,
  Title,
  UploadButton,
  VisuallyHiddenInput,
} from "./styles";
import InputAdornment from "@mui/material/InputAdornment";

function Question() {
  return (
    <Container>
      <Title>Question 1</Title>
      <Content>
        <QuestionBox>
          <TextAreaQuestion placeholder="Enter question" multiline />
        </QuestionBox>

        <QuestionImage>
          <div>Choose image to add to this question(optional) </div>
          <UploadButton>
            Add Image
            <VisuallyHiddenInput
              type="file"
              onChange={(event) => console.log(event.target.files)}
            />
          </UploadButton>
        </QuestionImage>

        <AnswersBox>
          <StyledTextField
            placeholder="Enter option 1"
            variant="standard"
            fullWidth
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Circle>
                      <Letter>A</Letter>
                    </Circle>
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <input type="checkbox" />
                  </InputAdornment>
                ),
              } as any,
            }}
          />
           <StyledTextField
            placeholder="Enter option 2"
            variant="standard"
            fullWidth
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Circle>
                      <Letter>B</Letter>
                    </Circle>
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <input type="checkbox" />
                  </InputAdornment>
                ),
              } as any,
            }}
          />
          <StyledTextField
            placeholder="Enter option 3"
            variant="standard"
            fullWidth
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Circle>
                      <Letter>C</Letter>
                    </Circle>
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <input type="checkbox" />
                  </InputAdornment>
                ),
              } as any,
            }}
          />
           <StyledTextField
            placeholder="Enter option 4"
            variant="standard"
            fullWidth
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Circle>
                      <Letter>D</Letter>
                    </Circle>
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <input type="checkbox" />
                  </InputAdornment>
                ),
              } as any,
            }}
          />
        </AnswersBox>

        <QuestionExplanationBox>
          <TextAreaQuestion placeholder="Enter question explanation(optional)"></TextAreaQuestion>
        </QuestionExplanationBox>
      </Content>
    </Container>
  );
}

export default Question;
