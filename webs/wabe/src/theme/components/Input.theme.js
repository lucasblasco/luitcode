import { extendTheme } from "@chakra-ui/react";

const InputTheme = extendTheme({
  baseStyle: {
    fontWeight: "bold", // Normally, it is "semibold"
  },
  defaultProps: {
    size: "lg", // default is md
    variant: "flushed", // default is solid
    color: "green",
    autocomplete: false,
  },
});

export default InputTheme;
