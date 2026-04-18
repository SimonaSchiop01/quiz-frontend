import Navbar from "../../components/home/navbar";
import { Container, Main} from "./styles";
import TestProgress from "../../components/home/test-progress";
import CurrentQuestion from "../../components/home/current-question";
import QuizInfo from "../../components/home/quiz-info";

function Home(){
  return (
    <Container>
       <Navbar/>
        <Main>
          <TestProgress/>
          <CurrentQuestion/>
          <QuizInfo/>
        </Main>
    </Container>
  );
};

export default Home
