import React from "react";
import { Stack, Box, Container } from "@chakra-ui/react";

export const Section = ({
  backgroundColor = "white",
  backgroundIsImage = false,
  backgroundImage = null,
  hasGradientEffect = false,
  position = "center center",
  backgroundSize = "cover",
  paddingY = 20,
  id = null,
  children,
}) => {
  return (
    <Stack height="auto" overflow="hidden" position="relative" id={id}>
      <Box
        backgroundColor={backgroundColor}
        backgroundImage={backgroundIsImage ? `url(${backgroundImage})` : "none"}
        backgroundPosition={position}
        backgroundSize={backgroundSize}
        backgroundRepeat="no-repeat"
        height="100%"
        width="100%"
      >
        <Box
          bgGradient={hasGradientEffect ? "linear(to-r, blackAlpha.600, transparent)" : "none"}
          paddingX={{ base: 4, md: 8 }}
          // paddingY={[20, 30, 40, 60, 150]}
          paddingY={paddingY}
        >
          <Container maxWidth="container.xl">{children}</Container>
        </Box>
      </Box>
    </Stack>
  );
};
