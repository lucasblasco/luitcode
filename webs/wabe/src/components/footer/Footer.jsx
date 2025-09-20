import React from "react";
import { Stack, Text, Link, Icon, Divider } from "@chakra-ui/react";
import { Section } from "../section";
import { Logo } from "../navbar/Logo";
import iconMap from "../../helpers/iconMap";

export const Footer = () => {
  return (
    <Section>
      <Stack direction={{ base: "column-reverse", md: "row" }} justifyContent="space-around" w="100%" h="100%" spacing={2} width="full">
        <Stack justifyContent="space-between" pt={{ base: 3, md: 0 }}>
          <Stack alignItems="center">
            <Logo height={40} width={60} />
            <Divider backgroundColor="gray.500" />
          </Stack>
          <Stack alignItems="center">
            <Text fontSize={{ base: "xs", md: "md" }}>Todos los derechos reservados &copy; Wabe seguridad, 2023</Text>
          </Stack>
        </Stack>

        <Stack alignItems={{ base: "center", md: "start" }}>
          <Stack direction="row" alignItems="center">
            <Icon as={iconMap["marker"]} h={5} w={5} />
            <Text>{import.meta.env.VITE_CLIENT_ADDRESS}</Text>
          </Stack>
          <Stack direction="row" alignItems="center">
            <Icon as={iconMap["marker"]} h={5} w={5} />
            <Text>{import.meta.env.VITE_CLIENT_OTHER_ADDRESS}</Text>
          </Stack>
          <Stack direction="row" alignItems="center">
            <Icon as={iconMap["email"]} h={5} w={5} />
            <Link href={`mailto:${import.meta.env.VITE_CLIENT_EMAIL}`}>{import.meta.env.VITE_CLIENT_EMAIL}</Link>
          </Stack>
          <Stack direction="row" alignItems="center">
            <Icon as={iconMap["phone"]} h={4} w={4} />
            <Link href={`tel:+${import.meta.env.VITE_CLIENT_PHONE}`}>{import.meta.env.VITE_CLIENT_PHONE_VIEW} - Ventas</Link>
          </Stack>
          <Stack direction="row" alignItems="center">
            <Icon as={iconMap["phone"]} h={4} w={4} />
            <Link href={`tel:+${import.meta.env.VITE_CLIENT_PHONE_SUPPORT}`}>{import.meta.env.VITE_CLIENT_PHONE_SUPPORT_VIEW} - Soporte técnico</Link>
          </Stack>
          <Stack direction="row" alignItems="center">
            <Icon as={iconMap["instagram"]} h={5} w={5} />
            <Link isExternal href={import.meta.env.VITE_INSTAGRAM_URL}>
              Seguinos en instagram
            </Link>
          </Stack>
        </Stack>
      </Stack>
    </Section>
  );
};
