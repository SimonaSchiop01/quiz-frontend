import Checkbox from "@mui/material/Checkbox";
import {
  Answer,
  AnswerLeft,
  AnswersBox,
  ButtonsBox,
  Circle,
  Container,
  Content,
  Letter,
  QuestionBox,
  StyledButton,
  TextAreaQuestion,
  Title,
} from "./styles";


function CurrentQuestion() {
  return (
    <Container>
      <Title>Question 1</Title>
      <Content>
        <QuestionBox>
          <TextAreaQuestion
            placeholder="Întrebare pentru tine"
            multiline
          />
        </QuestionBox>
        <AnswersBox>
          <Answer>
            <AnswerLeft>
              <Circle>
                <Letter>A</Letter>
              </Circle>
              <div>Mitocondria</div>
            </AnswerLeft>
            <label>
              <Checkbox/>
            </label>
          </Answer>
          <Answer>
            <AnswerLeft>
              <Circle>
                <Letter>A</Letter>
              </Circle>
              <div>Mitocondria</div>
            </AnswerLeft>
            <label>
              <Checkbox/>
            </label>
          </Answer>
         <Answer>
            <AnswerLeft>
              <Circle>
                <Letter>A</Letter>
              </Circle>
              <div>Mitocondria</div>
            </AnswerLeft>
            <label>
              <Checkbox/>
            </label>
          </Answer>
          <Answer>
            <AnswerLeft>
              <Circle>
                <Letter>A</Letter>
              </Circle>
              <div>Mitocondria</div>
            </AnswerLeft>
            <label>
              <Checkbox/>
            </label>
          </Answer>
        </AnswersBox>
        <ButtonsBox>
          <StyledButton variant="outlined">Previous</StyledButton>
          <StyledButton variant="outlined">Next Question</StyledButton>
        </ButtonsBox>
      </Content>
    </Container>
  );
}

export default CurrentQuestion;
