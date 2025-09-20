import React from "react";
import styled, { createGlobalStyle } from "styled-components";
import { MainContent } from "./MainContent";

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-items: center;
  align-items: center;
  padding: 2rem;
  height: 100%;
`;

const Dots = styled.div`
  display: flex;
  justify-content: center;
`;

const Styles = createGlobalStyle`
  .dot {  display: inline-block;
    width: 10px;
    height: 10px;
    background: #237a4d;
    border-radius: 10px;
    position: relative;
    margin-left: 6px;
  }

  .dot__title {
      color: #237a4d;
  }

  .dot__image {
    height: 100px;
  }
`;

export const Loading = () => {
  return (
    <MainContent sx={{ margin: "auto" }}>
      <Styles />
      <Wrapper>
        <img
          className="dot__image animate__animated animate__jello animate__fast animate__infinite"
          src="/assets/logo_app.png"
          alt="Logo accounting app"
        />
        <h1 className="dot__title animate__animated animate__jello animate__fast animate__infinite">Cargando</h1>
        <Dots>
          <div className="dot animate__animated animate__bounceInDown animate__fast animate__infinite"></div>
          <div className="dot animate__animated animate__bounceInDown animate__fast animate__infinite animate__delay-2s"></div>
          <div className="dot animate__animated animate__bounceInDown animate__fast animate__infinite animate__delay-3s"></div>
          <div className="dot animate__animated animate__bounceInDown animate__fast animate__infinite animate__delay-4s"></div>
          <div className="dot animate__animated animate__bounceInDown animate__fast animate__infinite animate__delay-5s"></div>
        </Dots>
      </Wrapper>
    </MainContent>
  );
};
