import Navbar from "../../components/admin/navbar";
import Question from "../../components/admin/question";
import Questions from "../../components/admin/questions";
import QuizConfig from "../../components/admin/quiz-config";
import { Container, Main } from "./styles";

function Admin () {
  return (
      <Container>
        <Navbar/>

        <Main>
          <Questions/>
          <Question/>
          <QuizConfig/>
        </Main>
      </Container>
  );
};

export default Admin
