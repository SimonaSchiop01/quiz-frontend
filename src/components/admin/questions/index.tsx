import { Container, Content, QuestionBox, QuestionHeader, QuestionsBox, StyledButton, Title } from "./styles"
import AddIcon from '@mui/icons-material/Add';

function Questions(){
  return(
  <Container>
            <Title>Questions(1453)</Title>

            <Content>
              <QuestionsBox>
                <QuestionBox>
                  <QuestionHeader>1 - Complete</QuestionHeader>
                  <div></div>
                </QuestionBox>
                 <QuestionBox>
                  <QuestionHeader>2 - Incomplete</QuestionHeader>
                  <div></div>
                </QuestionBox>
                  <QuestionBox>
                  <QuestionHeader>3 - Incomplete</QuestionHeader>
                  <div></div>
                </QuestionBox>
                  <QuestionBox>
                  <QuestionHeader>4 - Incomplete</QuestionHeader>
                  <div></div>
                </QuestionBox>
                   <QuestionBox>
                   <QuestionHeader>5 - Incomplete</QuestionHeader>
                  <div></div>
                </QuestionBox>
                  <QuestionBox>
                  <QuestionHeader>6 - Incomplete</QuestionHeader>
                  <div></div>
                </QuestionBox>
                  <QuestionBox>
                  <QuestionHeader>7 - Incomplete</QuestionHeader>
                  <div></div>
                </QuestionBox>
              </QuestionsBox>

              <StyledButton variant="outlined">
                <AddIcon/>
                <div>Add Question</div>
              </StyledButton>
            </Content>
         </Container>
  )
}

export default Questions