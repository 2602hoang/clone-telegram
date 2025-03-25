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
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { cn } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronLeft, MessageCircleMore } from "lucide-react";
import Link from "next/link";
import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
const formSchema = z.object({
  otp: z
    .string()
    .min(1, {
      message: "OTP is required",
    })
    .max(6, {
      message: "OTP must be 6 digits",
    })
    .regex(/^\d{6}$/, {
      message: "OTP must be exactly 6 digits",
    }),
});
const VerifyPage = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      otp: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      form.reset();
      console.log(values);
      window.location.href = "/chats";
    } catch (error) {
      console.error("Form submission error", error);
    }
  }
  return (
    <>
      <div className="absolute top-0 left-0 right-0 h-20 w-full flex items-center justify-between ">
        <Link
          href={"/login"}
          className={cn(
            "dark:hover:bg-transparent",
            "inline-flex items-center right-to-left justify-baseline gap-0 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[0px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
            "justify-baseline h-12  shadow-none hover:bg-transparent hover:cursor-pointer text-blue-500"
          )}
        >
          <ChevronLeft className="size-8" />
          Back
        </Link>
      </div>

      <div className="grid mt-20 place-items-center place-content-center  ">
        <MessageCircleMore className="size-28 focus-in" />
        <h1 className="font-bold text-3xl mt-4 focus-in">Enter Code</h1>
        <p className="font-normal mt-5 text-md focus-in ">
          We&lsquo;ve sent an SMS with an activation code to
        </p>
        <p className="font-normal mt-0 text-md focus-in">your phone .....</p>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="grid place-content-center place-items-center"
          >
            <FormField
              control={form.control}
              name="otp"
              render={({ field }) => (
                <FormItem className="grid place-items-center place-content-center top-to-bot ">
                  <FormLabel />

                  <FormControl>
                    <InputOTP maxLength={6} {...field}>
                      <InputOTPGroup>
                        <InputOTPSlot index={0} />
                        <InputOTPSlot index={1} />
                        <InputOTPSlot index={2} />
                      </InputOTPGroup>
                      <InputOTPGroup>
                        <InputOTPSlot index={3} />
                        <InputOTPSlot index={4} />
                        <InputOTPSlot index={5} />
                      </InputOTPGroup>
                    </InputOTP>
                  </FormControl>
                  <FormDescription />
                  <FormMessage />
                </FormItem>
              )}
            />
            {form.formState.isValid && (
              <Button type="submit" className="bot-to-top">
                Submit
              </Button>
            )}
          </form>
        </Form>
      </div>
    </>
  );
};

export default VerifyPage;
