import React, { useEffect } from "react";
import { Text, Stack, Heading, Input, Button, useToast, FormControl, FormErrorMessage } from "@chakra-ui/react";
import { useForm } from "react-hook-form";

import { useMailSender } from "../../../hooks";
import { Section } from "../../../components/section";

export const Contact = () => {
  const {
    register,
    handleSubmit,
    resetField,
    clearErrors,
    formState: { isValid, isDirty, errors },
  } = useForm({ defaultValues: { email: "" } });
  const toast = useToast();
  const { success, send, reset } = useMailSender(import.meta.env.VITE_EMAIL_SENDER_SIMPLE_TEMPLATE_ID);

  useEffect(() => {
    if (success) {
      toast({
        title: "Mensaje enviado",
        description: "Gracias por su mensaje. En la brevedad nos contactaremos.",
        status: "success",
        duration: 5000,
        isClosable: true,
      });
      reset();
    }
  }, [success]);

  const onSubmit = (data) => {
    console.log(isValid, errors);
    if (isValid) {
      send(data);
      resetField("email");
      clearErrors("email");
    }
  };

  return (
    <Section backgroundColor="gray.50" id="contact">
      <Stack py={4} spacing={4} width="full" alignItems="center">
        <Text as="p" textAlign="center" fontSize="sm" fontWeight="bold" color="blackAlpha.700">
          Contactate con nosotros
        </Text>
        <Heading>Contacto</Heading>
        <Stack direction={{ base: "column-reverse", md: "row" }} spacing={10} alignItems="center" justifyContent="space-around" pt={4} w="100%">
          <form onSubmit={handleSubmit(onSubmit)}>
            <Stack direction={{ base: "column", md: "row" }} spacing={10} justifyContent="center">
              <FormControl isInvalid={!isValid && isDirty}>
                <Stack spacing={5}>
                  <Text fontSize="xl">Ingresá tu correo y te contactamos</Text>
                  <Input fontSize="lg" variant="flushed" placeholder="Correo eléctronico" {...register("email")} />
                  {errors && errors.email?.type === "required" && <FormErrorMessage>El correo eléctronico es requerido.</FormErrorMessage>}
                  {errors && errors.email?.type === "pattern" && <FormErrorMessage>El correo eléctronico no es válido.</FormErrorMessage>}
                </Stack>
              </FormControl>
              <Stack justifyContent="flex-end">
                <Button type="submit">Enviar</Button>
              </Stack>
            </Stack>
          </form>
        </Stack>
      </Stack>
    </Section>
  );
};
