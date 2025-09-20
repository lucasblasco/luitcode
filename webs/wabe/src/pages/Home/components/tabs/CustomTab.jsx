import React from "react";

import { Box, Tab, Icon } from "@chakra-ui/react";
import iconMap from "../../../../helpers/iconMap";

export const CustomTab = ({ icon }) => {
  return (
    <Tab>
      <Box
        as="span"
        p={4}
        bgColor="blue.600"
        color="blue.100"
        borderRadius={50}
        _hover={{ bgColor: "blue.300", color: "white", cursor: "pointer" }}
        lineHeight="none"
      >
        <Icon as={iconMap[icon]} h={7} w={7} />
      </Box>
    </Tab>
  );
};
