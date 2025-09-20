import React from "react";
import { Flex, Stack } from "@chakra-ui/react";

import { Navbar } from "../navbar";
import { Footer } from "../footer";

export const Layout = ({ children }) => {
  return (
    <Stack>
      <Navbar />

      <Flex flexDir="column" width="full">
        {children}

        <Footer />
      </Flex>
    </Stack>
  );
};
