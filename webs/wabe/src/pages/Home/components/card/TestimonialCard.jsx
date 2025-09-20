import React from "react";

import { Box, Stack, Text } from "@chakra-ui/react";

export const TestimonialCard = ({ name, position, company, description, avatar }) => {
  return (
    <Stack minW={300}>
      <Box
        position="relative"
        color="blackAlpha.800"
        backgroundColor="primary.200"
        borderRadius="2xl"
        px={10}
        py={4}
        _before={{
          position: "absolute",
          content: '"“"',
          fontSize: "10rem",
          color: "primary.300",
          top: "-5rem",
          left: "-1rem",
          zIndex: "-1 !import",
        }}
        _after={{
          position: "absolute",
          content: '"”"',
          color: "primary.300",
          fontSize: "10rem",
          bottom: "-10rem",
          right: "-1rem",
          zIndex: "-1 !import",
        }}
      >
        <Text align="justify" fontWeight={600}>
          {description}
        </Text>
      </Box>
      <Stack direction="row" justifyContent="center">
        <Box
          bgImg={`url(${avatar})`}
          borderRadius="50%"
          w="4rem"
          h="4rem"
          opacity="0.9"
          backgroundColor="blackAlpha.700"
          backgroundPosition="center"
          backgroundRepeat="no-repeat"
          backgroundSize="cover"
          border="1px solid blackAlpha.300"
        />
        <Stack spacing={0} alignItems="flex-start" lineHeight={1.3}>
          <Text fontWeight={800} color="blackAlpha.700" textTransform="uppercase">
            {name}
          </Text>
          <Text fontWeight={800} fontSize="sm" color="blackAlpha.500">
            {position}
          </Text>
          <Text fontWeight={800} fontSize="sm" color="blackAlpha.600">
            {company}
          </Text>
        </Stack>
      </Stack>
    </Stack>
  );
};
