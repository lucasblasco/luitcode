import React from "react";
import { Box, Flex, Text, VStack, Icon } from "@chakra-ui/react";
import iconMap from "../../../../helpers/iconMap";

export const ServiceCard = ({ description, icon }) => {
  return (
    <Box
      _hover={{
        transform: "scale(1.05)",
      }}
      backgroundColor="transparent"
      borderRadius="2xl"
      boxShadow="xl"
      overflow="hidden"
      position="relative"
      transition="transform 0.2s ease-in-out"
      width="260px"
      height="150px"
    >
      <Flex flexDir="column" height="100%" padding={4} width="100%">
        <VStack justifyContent="space-between" alignContent="flex-start" alignItems="flex-start" textAlign="left" height="100%">
          <Icon as={iconMap[icon]} h={14} w={14} color="blue.600" />
          <Text fontSize="md" fontWeight={700}>
            {description}
          </Text>
        </VStack>
      </Flex>
    </Box>
  );
};
