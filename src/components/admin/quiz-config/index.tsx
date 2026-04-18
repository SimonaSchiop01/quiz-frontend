import { useState } from "react";
import {
  Category,
  Circle,
  Container,
  Specification,
  SpecificationContent,
  StyledFormControl,
  TimeLimit,
  TimeLimitContent,
  Title,
} from "./styles";
import styles from "./styles.module.css";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";

function QuizConfig() {
  const [category, setCategory] = useState("biology");

  const handleChange = (event: SelectChangeEvent) => {
    setCategory(event.target.value);
  };

  return (
    <Container>
      <Specification>
        <Title> Specification</Title>
        <SpecificationContent>
          <Category>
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
        </SpecificationContent>
      </Specification>
      <TimeLimit>
        <Title>Time Limit</Title>
        <TimeLimitContent>
          <Circle>
            <div>5s</div>
          </Circle>
          <Circle>
            <div>10s</div>
          </Circle>
        <Circle>
            <div>15s</div>
          </Circle>
          <Circle>
            <div>20s</div>
          </Circle>
          <Circle>
            <div>25s</div>
          </Circle>
          <Circle>
            <div>30s</div>
          </Circle>
          <Circle>
            <div>35s</div>
          </Circle>
          <Circle>
            <div>40s</div>
          </Circle>
          <Circle>
            <div>45s</div>
          </Circle>
          <Circle>
            <div>50s</div>
          </Circle>
          <Circle>
            <div>55s</div>
          </Circle>
          <Circle>
            <div>60s</div>
          </Circle>
        </TimeLimitContent>
      </TimeLimit>
    </Container>
  );
}

export default QuizConfig;
