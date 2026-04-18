import { Container, Content, CurrentQuestionContainer, CurrentQuestionProgressBar, CurrentQuestionTop, NumbersContainer, QuestionBall, QuestionBallNumber, Title } from "./styles";

function TestProgress() {
  return (
    <Container>
      <Title>Test Progress</Title>
      <Content>
        <CurrentQuestionContainer>
          <CurrentQuestionTop>
            <div>Question 1/10</div>
            <div>10%</div>
          </CurrentQuestionTop>
          <CurrentQuestionProgressBar></CurrentQuestionProgressBar>
        </CurrentQuestionContainer>
        <NumbersContainer>
          <QuestionBall>
            <QuestionBallNumber>1</QuestionBallNumber>
          </QuestionBall>
           <QuestionBall>
            <QuestionBallNumber>2</QuestionBallNumber>
          </QuestionBall>
           <QuestionBall>
            <QuestionBallNumber>3</QuestionBallNumber>
          </QuestionBall>
           <QuestionBall>
            <QuestionBallNumber>4</QuestionBallNumber>
          </QuestionBall>
           <QuestionBall>
            <QuestionBallNumber>5</QuestionBallNumber>
          </QuestionBall>
           <QuestionBall>
            <QuestionBallNumber>6</QuestionBallNumber>
          </QuestionBall>
           <QuestionBall>
            <QuestionBallNumber>7</QuestionBallNumber>
          </QuestionBall>
           <QuestionBall>
            <QuestionBallNumber>8</QuestionBallNumber>
          </QuestionBall>
        </NumbersContainer>
      </Content>
    </Container>
  );
}

export default TestProgress;
