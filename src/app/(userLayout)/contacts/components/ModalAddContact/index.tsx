import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
const formSchema = z.object({
  firstName: z.string().min(1, {
    message: "First name is required",
  }),
  lastName: z.string().min(1, {
    message: "Last name is required",
  }),
  phone: z
    .string()
    .min(10, { message: "Phone number must be at least 10 digits" })
    .max(10, { message: "Phone number must be at most 10 digits" })
    .regex(/^\d{10}$/, {
      message: "Phone number must be a valid 10-digit number",
    }),
});
const ModalAddContact = ({
  open1,
  setOpen1,
}: {
  open1: boolean;
  setOpen1: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
    },
  });
  const onSubmit = (values: z.infer<typeof formSchema>) => {
    console.log(values);
  };
  const handleCancel = () => {
    setOpen1(false);
    form.reset();
  };
  return (
    <Sheet open={open1} onOpenChange={setOpen1}>
      <SheetTrigger asChild />
      <SheetContent side={"bottom"} className="!max-w-full border-0 h-[95%]">
        <SheetTitle className="flex justify-between ">
          <Button onClick={handleCancel}>Cancel</Button>
          <p>New Contact</p>
          <Button
            disabled={!form.formState.isValid}
            className="font-black"
            onClick={form.handleSubmit(onSubmit)}
          >
            Create
          </Button>
        </SheetTitle>
        <div className=" flex justify-center items-center mt-6">
          <Avatar className="size-24 p-2">
            <AvatarImage />
            <AvatarFallback className="text-3xl text-white">
              {form.watch().firstName.slice(0, 1).toLocaleUpperCase() +
                form.watch().lastName.slice(0, 1).toLocaleUpperCase() || "C"}
            </AvatarFallback>
          </Avatar>
          <Form {...form}>
            <form className=" w-full" onSubmit={form.handleSubmit(onSubmit)}>
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel />
                    <Input
                      {...field}
                      placeholder="First Name"
                      className="w-full"
                      type="text"
                      clear
                    />
                    <FormDescription />
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel />
                    <Input
                      {...field}
                      placeholder="Last Name"
                      className="w-full"
                      type="text"
                      clear
                    />
                    <FormDescription />
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel />
                    <Input
                      {...field}
                      placeholder="Phone Number"
                      className="w-full"
                      type="text"
                      clear
                    />
                    <FormDescription />
                    <FormMessage />
                  </FormItem>
                )}
              />
            </form>
          </Form>
        </div>
        <SheetDescription />
      </SheetContent>
    </Sheet>
  );
};

export default ModalAddContact;
