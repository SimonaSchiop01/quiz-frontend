import {
  Category,
  Container,
  Content,
  QuestionTime,
  QuizDetails,
  QuizTime,
  StyledDivider,
  StyledFormControl,
  TimeBox,
  TimeNumber,
  Title,
} from "./styles";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import { useState } from "react";

function QuizInfo() {
  const [category, setCategory] = useState('biology');

  const handleChange = (event: SelectChangeEvent) => {
    setCategory(event.target.value);
  };

  return (
    <Container>
      <QuizDetails>
        <Title> Quiz Details</Title>
        <Content>
          <Category>
            <div>Category:</div>
            <StyledFormControl sx={{ m: 1, minWidth: 120 }}>
              <Select
                value={category}
                onChange={handleChange}
                displayEmpty
                inputProps={{ "aria-label": "Without label" }}
              >
                <MenuItem value="biology">Biology</MenuItem>
                <MenuItem value={20}>History</MenuItem>
                <MenuItem value={30}>Mathematics</MenuItem>
              </Select>
            </StyledFormControl>
          </Category>
        </Content>
      </QuizDetails>

      <QuestionTime>
        <Title> Question Time Remainig</Title>
        <Content>
          <TimeBox>
            <TimeNumber>00.55</TimeNumber>
              <StyledDivider />
          </TimeBox>
        </Content>
      </QuestionTime>

      <QuizTime>
        <Title> Quiz Time Remaining</Title>
        <Content>
          <TimeBox>
            <TimeNumber>00.24</TimeNumber>
            <StyledDivider/>
          </TimeBox>
        </Content>
      </QuizTime>
    </Container>
  );
}

export default QuizInfo;
