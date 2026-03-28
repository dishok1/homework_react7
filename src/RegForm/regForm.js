import styled from "styled-components";


export const Tittle = styled.h3`
  color: white;
`;

export const Button = styled.button`
  border-radius: 10px;
  color: ${(props) => props.primary || "#fff"};
  background-color: ${(props) => (props.state ? "red" : "blue")};
  cursor: pointer;
`;

export const User = styled.h4`
  color: aqua;
`;

export const Year = styled.p`
  color: aqua;
`;
