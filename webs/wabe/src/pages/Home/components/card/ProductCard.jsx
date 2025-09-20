import React from "react";
import { Box, Flex, Text, VStack, useBreakpointValue } from "@chakra-ui/react";

export const ProductCard = ({ title, description, url, topOffset }) => {
  const variant = useBreakpointValue({ md: "0", lg: topOffset });
  return (
    <Box
      _hover={{
        transform: "scale(1.05)",
      }}
      backgroundImage={url}
      backgroundPosition="center center"
      backgroundSize="cover"
      borderRadius="2xl"
      boxShadow="2xl"
      height="300px"
      overflow="hidden"
      position="relative"
      top={variant}
      transition="transform 0.2s ease-in-out"
      width="250px"
    >
      <Flex flexDir="column" height="100%" width="100%">
        <VStack alignItems="flex-start" marginTop="auto" height="20%" textAlign="left" backgroundColor="blackAlpha.600" backdropFilter={"blur(5px)"} width="100%" spacing={0}>
          <Text color="white" fontSize="md" fontWeight={700} px={4} pt={2}>
            {title}
          </Text>
          <Text color="white" fontSize="sm" fontWeight={300} px={4}>
            {description}
          </Text>
        </VStack>
      </Flex>
    </Box>
  );
};
