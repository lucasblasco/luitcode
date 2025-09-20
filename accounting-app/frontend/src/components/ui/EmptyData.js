import React from "react";
import styled from "styled-components";
import InboxIcon from "@mui/icons-material/Inbox";
import { MainContent } from "./MainContent";

const Wrapper = styled.div`
  align-items: center;
  display: flex;
  color: #237a4d;
  flex-direction: column;
  justify-items: center;
  margin: 1rem;
`;

const Text = styled.h1`
  color: #237a4d;
  font-size: small;
  text-align: center;
`;

export const EmptyData = () => {
  return (
    <MainContent>
      <Wrapper>
        <InboxIcon />
        <Text>No hay datos</Text>
      </Wrapper>
    </MainContent>
  );
};
