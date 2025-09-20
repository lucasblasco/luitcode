import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Flex, Box, Stack, FormControl, FormLabel, Input, Heading, Select, Button, useToast } from "@chakra-ui/react";

import { useMailSender } from "../../../hooks";

const INPUTS = [
  {
    label: "Nombre y apellido",
    id: "name",
    type: "text",
  },
  {
    label: "Teléfono",
    id: "phone",
    type: "text",
  },
  {
    label: "Correo electrónico",
    id: "email",
    type: "email",
  },
  {
    label: "Tipo de servicio",
    id: "service",
    type: "select",
    items: ["Monitoreo", "Alarmas", "Cámaras"],
  },
  {
    label: "Tipo de inmueble",
    id: "property",
    type: "select",
    items: ["Hogar", "Empresa o comercio", "Industria o rural"],
  },
  {
    label: "Cantidad de ambientes",
    id: "environments",
    type: "text",
  },
];

export const QuotationForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const toast = useToast();
  const { success, send, reset: resetMail } = useMailSender(import.meta.env.VITE_EMAIL_SENDER_QUOTATION_TEMPLATE_ID);

  useEffect(() => {
    if (success) {
      toast({
        title: "Cotización enviada",
        description: "Gracias por su consulta. En la brevedad le enviaremos la respuesta a su correo.",
        status: "success",
        duration: 5000,
        isClosable: true,
      });
      resetMail();
      reset();
    }
  }, [success]);

  const onSubmit = (data) => send(data);

  return (
    <Flex width={{ base: 300, md: 400 }} justifyContent="center" boxShadow="2xl" borderRadius={35} alignItems="flex-end" bgColor="white">
      <Box p={4}>
        <Box textAlign="center">
          <Heading as="h3" size="lg">
            Pedí tu cotización
          </Heading>
        </Box>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Box my={4} textAlign="left">
            <Stack>
              {INPUTS.map((item, index) => {
                return item.type === "select" ? (
                  <FormControl key={index}>
                    <FormLabel htmlFor={item.id}>{item.label}</FormLabel>
                    <Select placeholder=" " size="sm" {...register(item.id)}>
                      {item.items.map((subitem) => (
                        <option key={subitem} value={subitem}>
                          {subitem}
                        </option>
                      ))}
                    </Select>
                  </FormControl>
                ) : (
                  <FormControl key={index}>
                    <FormLabel htmlFor={item.id}>{item.label}</FormLabel>
                    <Input id={item.id} type={item.type} size="sm" {...register(item.id)} />
                  </FormControl>
                );
              })}
            </Stack>
          </Box>
          <Box textAlign="center">
            <Button type="submit">Obtener cotización</Button>
          </Box>
        </form>
      </Box>
    </Flex>
  );
};
