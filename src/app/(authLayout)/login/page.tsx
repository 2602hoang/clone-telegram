"use client";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { PhoneInput } from "@/components/ui/input-phone";
import { cn } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { isValidPhoneNumber } from "react-phone-number-input";
import Image from "next/image";
const formSchema = z.object({
  phoneNumber: z
    .string()
    .min(1, {
      message: "Phone number is required",
    })
    .refine((val) => isValidPhoneNumber(val), {
      message: "Invalid phone number",
    }),
});
const Login = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    try {
      console.log(values);
      window.location.href = "/verify";
    } catch (error) {
      console.error("Form submission error", error);
    }
  };
  return (
    <div className="grid h-screen place-items-center ">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-8 max-w-3xl mx-auto py-10 px-5"
        >
          <FormField
            control={form.control}
            name="phoneNumber"
            render={({ field }) => (
              <FormItem className="flex flex-col top-to-bot text-center items-center justify-center">
                <div className="grid place-items-center place-content-center  ">
                  <Image
                    width={140}
                    height={140}
                    src="/images/phone-tele.png"
                    alt="phone"
                    className="bg-transparent"
                  />
                  <h1 className="font-bold text-3xl mt-6">Your Phone</h1>
                  <p className="font-normal mt-5 text-md">
                    Please confirm your country code
                  </p>
                  <p className="font-normal mt-0 text-md">
                    and enter your phone number
                  </p>
                </div>
                <FormLabel />
                <FormControl className="w-full flex justify-center">
                  <PhoneInput
                    placeholder="Your phone number"
                    {...field}
                    defaultCountry="VN"
                  />
                </FormControl>
                <FormDescription />
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            disabled={!form.formState.isValid}
            type="submit"
            className={cn(
              `bg-blue-500 text-white w-full h-12 bot-to-top`,
              form.formState.isValid &&
                `animate-bg-shine border-[1px] rounded-lg shadow bg-[length:200%_100%] tracking-wide duration-[2200ms]`,
              form.formState.isValid &&
                "bg-[linear-gradient(110deg,#3B82F6,45%,#93C5FD,55%,#3B82F6)]  border-blue-300"
            )}
          >
            Continiue
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default Login;
