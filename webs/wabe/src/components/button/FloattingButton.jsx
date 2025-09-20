import React from "react";
import { Stack, Button, Icon, Link } from "@chakra-ui/react";
import iconMap from "../../helpers/iconMap";

export const FloattingButton = ({ onClick, name, url, right = 20, bottom = 20, color }) => {
  return (
    <Button
      backgroundColor="whatsapp"
      boxShadow="lg"
      color="white"
      position="fixed"
      right={{ base: `${right}px`, xl: `${right * 2}px`, "2xl": `${right * 3}px` }}
      bottom={{ base: `${bottom}px`, xl: `${bottom * 2}px`, "2xl": `${bottom * 3}px` }}
      height={58}
      p={3}
      rounded="full"
      onClick={onClick}
    >
      <Stack isInline alignItems="center">
        <Link href={url} isExternal>
          <Icon as={iconMap[name]} height={8} width={8} />
        </Link>
      </Stack>
    </Button>
  );
};
