import { extendTheme } from "@chakra-ui/react";

const ButtonTheme = extendTheme({
  baseStyle: {
    paddingX: 12,
    paddingY: 2,
    borderRadius: "lg",
    fontWeight: 600,
  },
  variants: {
    solid: {
      bg: "primary.500",
      color: "white",
      _hover: {
        bg: "primary.600",
      },
    },
  },
});

export default ButtonTheme;
