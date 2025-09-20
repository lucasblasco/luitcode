import React from "react";
import { Box } from "@chakra-ui/react";

import GoogleMapReact from "google-map-react";
import { LocationPin } from "./LocationPin";

export const Map = ({ location, zoomLevel }) => {
  return (
    <Box w="100%" height={500} borderRadius="2xl">
      <GoogleMapReact bootstrapURLKeys={{ key: import.meta.env.VITE_GOOGLE_API_KEY }} center={location} defaultZoom={zoomLevel}>
        <LocationPin lat={location.lat} lng={location.lng} text={location.address} />
      </GoogleMapReact>
    </Box>
  );
};
