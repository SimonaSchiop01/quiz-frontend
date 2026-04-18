import { ButtonsContainer, Header, StyledButton } from "./styles"

function Navbar(){
  return(
  <Header>
          <h3>Quiz Creator</h3>
          <ButtonsContainer>
            <StyledButton variant="outlined">Cancel</StyledButton>
            <StyledButton variant="outlined">Save</StyledButton>
          </ButtonsContainer>
        </Header>
  )
}

export default Navbar