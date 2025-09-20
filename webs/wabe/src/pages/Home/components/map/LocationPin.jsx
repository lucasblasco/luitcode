import React from "react";
import { Box, Icon, Text } from "@chakra-ui/react";
import { HiLocationMarker } from "react-icons/hi";

export const LocationPin = ({ text }) => {
  return (
    <Box alignItems="center" w={150} color="blue.900">
      <Icon as={HiLocationMarker} h={12} w={12} />
      <Text fontWeight={600}>{text}</Text>
    </Box>
  );
};
