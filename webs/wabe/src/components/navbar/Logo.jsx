import React from "react";
import { Box, Link } from "@chakra-ui/react";

const URL_IMAGE = "https://res.cloudinary.com/blascolucas/image/upload/w_220,c_fill,f_auto/v1677332302/wabe/wabe_logo.png";

export const Logo = ({ width, height }) => {
  return (
    <Link href="/">
      <Box bgImg={`url(${URL_IMAGE})`} backgroundSize="contain" backgroundPosition="center" backgroundRepeat="no-repeat" height={height} width={width} />
    </Link>
  );
};
