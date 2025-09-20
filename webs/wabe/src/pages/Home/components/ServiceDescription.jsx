import React from "react";

import { Stack, Heading, Text, Box, Divider } from "@chakra-ui/react";

export const ServiceDescription = ({ title, description, url, footer }) => {
  return (
    <Stack>
      <Stack direction={{ base: "column", xl: "row" }} justifyContent="space-between" gap={{ base: 10, xl: 4 }}>
        <Stack flex={1} mr={4} gap={{ base: 3, xl: 0 }} justifyContent="space-between">
          <Heading>{title}</Heading>
          <Text as="p" textAlign="justify">
            {description}
          </Text>
          <Stack alignItems="center">
            <Divider />
            <Text as="p" textAlign="center" fontSize="sm" fontWeight={600}>
              {footer}
            </Text>
          </Stack>
        </Stack>
        <Stack flex={1}>
          <Box
            position="relative"
            display="inline-block"
            borderRadius={20}
            bgColor="blackAlpha.100"
            width="100%"
            height={300}
            bgImg={`url(${url})`}
            bgRepeat="no-repeat"
            bgSize="cover"
            _before={{
              position: "absolute",
              content: '""',
              top: "-1.5rem",
              left: "-1.5rem",
              height: "10rem",
              width: "10rem",
              borderRadius: "3rem",
              zIndex: "-1 !import",
              opacity: "0.3",
              bgImg: "linear-gradient(200deg, rgb(24, 107, 232), rgb(24, 107, 232))",
            }}
            _after={{
              position: "absolute",
              content: '""',
              bottom: "-1.5rem",
              right: "-1.5rem",
              height: "10rem",
              width: "10rem",
              borderRadius: "3rem",
              border: "1px solid rgb(24, 107, 232)",
              zIndex: "-1 !import",
              opacity: "0.3",
              bgColor: "transparent",
            }}
          />
        </Stack>
      </Stack>
    </Stack>
  );
};
