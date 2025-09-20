import React from "react";

import { FloattingButton } from "../components/button";
import { Layout } from "../components/layout";
import { Aboutme, Banner, Service, Product, Testimonials, Location, Contact, Partner } from "./Home";

const Index = () => {
  const handleWhatsappClick = () => {};

  return (
    <Layout>
      <Banner />
      <Partner />
      <Service />
      <Aboutme />
      <Product />
      {/* <Testimonials /> */}
      <Location />
      <Contact />

      {/* <FloattingButton name="instagram" bottom={90} /> */}
      <FloattingButton name="whatsapp" url={import.meta.env.VITE_WHATSAPP_URL} onClick={handleWhatsappClick} />
    </Layout>
  );
};

export default Index;
