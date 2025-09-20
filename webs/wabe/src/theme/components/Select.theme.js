import { extendTheme } from "@chakra-ui/react";

const SelectTheme = extendTheme({
  baseStyle: {
    fontWeight: "bold", // Normally, it is "semibold"
  },
  defaultProps: {
    size: "lg", // default is md
    variant: "flushed", // default is solid
    autocomplete: false,
  },
});

export default SelectTheme;
