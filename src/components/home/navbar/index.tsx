import { Button, ButtonsContainer, Header } from "./styles"

function Navbar(){
  return(
        <Header>
          <h3>Online Quiz Portal</h3>
          <ButtonsContainer>
            <Button>End Quiz</Button>
            <Button>Submit Quiz</Button>
          </ButtonsContainer>
        </Header>
  )
}

export default Navbar