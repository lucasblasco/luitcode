import { extendTheme, theme } from "@chakra-ui/react";

import ButtonTheme from "./components/Button.theme";
import InputTheme from "./components/Input.theme";
import SelectTheme from "./components/Select.theme";
import TextTheme from "./components/Text.theme";

export default extendTheme({
  styles: {
    global: {
      "*": {
        boxSizing: "border-box",
      },
      body: {
        minHeight: "100vh",
        color: "black",
        margin: 0,
      },
    },
  },
  fonts: {
    body: "Raleway, system-ui, sans-serif",
  },
  colors: {
    primary: {
      ...theme.colors.blue,
      100: "#7CCAF0",
    },
    black: "#363663",
    whatsapp: "#128C7E",
  },
  components: {
    Button: ButtonTheme,
    Text: TextTheme,
    Input: InputTheme,
    Select: SelectTheme,
  },
});
