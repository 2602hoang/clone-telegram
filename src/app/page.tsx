"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-cube";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
const Home = () => {
  return (
    <div className="flex flex-col justify-between h-full px-3">
      <div className="flex mb-auto flex-col mt-20  justify-between h-96 items-center">
        <Swiper
          spaceBetween={50}
          slidesPerView={1}
          navigation
          modules={[Pagination]}
          pagination={{ clickable: true }}
          effect="cube"
          cubeEffect={{
            shadow: true,
            slideShadows: true,
            shadowOffset: 20,
            shadowScale: 0.94,
          }}
        >
          <SwiperSlide className="!grid !place-content-center !place-items-center ">
            <Image
              src="/images/telegram.png"
              width={50}
              height={50}
              alt="Telegram"
              className="!size-20 roll-l-t-r"
            />
            <h2 className="text-2xl font-bold mt-7 mb-3">Telegram</h2>
            <p className="text-sx font-normal">
              The world&#39;s <span className="font-bold">fastest</span>{" "}
              messaging app.
            </p>
            <p className="text-sx font-normal">
              It is <span className="font-bold">free</span> and{" "}
              <span className="font-bold">Secure</span>
            </p>
          </SwiperSlide>
          <SwiperSlide className="!grid !place-content-center !place-items-center ">
            <Image
              src="/images/telegram.png"
              width={50}
              height={50}
              alt="Telegram"
              className="!size-20 roll-l-t-r"
            />
            <h2 className="text-2xl font-bold mt-7 mb-3">Telegram</h2>
            <p className="text-sx font-normal">
              The world&#39;s <span className="font-bold">fastest</span>{" "}
              messaging app.
            </p>
            <p className="text-sx font-normal">
              It is <span className="font-bold">free</span> and{" "}
              <span className="font-bold">Secure</span>
            </p>
          </SwiperSlide>
          <SwiperSlide className="!grid !place-content-center !place-items-center ">
            <Image
              src="/images/telegram.png"
              width={50}
              height={50}
              alt="Telegram"
              className="!size-20"
            />
            <h2 className="text-2xl font-bold mt-7 mb-3">Telegram</h2>
            <p className="text-sx font-normal">
              The world&#39;s <span className="font-bold">fastest</span>{" "}
              messaging app.
            </p>
            <p className="text-sx font-normal">
              It is <span className="font-bold">free</span> and{" "}
              <span className="font-bold">Secure</span>
            </p>
          </SwiperSlide>
          <SwiperSlide className="!grid !place-content-center !place-items-center ">
            <Image
              src="/images/telegram.png"
              width={50}
              height={50}
              alt="Telegram"
              className="!size-20"
            />
            <h2 className="text-2xl font-bold mt-7 mb-3">Telegram</h2>
            <p className="text-sx font-normal">
              The world&#39;s <span className="font-bold">fastest</span>{" "}
              messaging app.
            </p>
            <p className="text-sx font-normal">
              It is <span className="font-bold">free</span> and{" "}
              <span className="font-bold">Secure</span>
            </p>
          </SwiperSlide>
          <SwiperSlide className="!grid !place-content-center !place-items-center ">
            <Image
              src="/images/telegram.png"
              width={50}
              height={50}
              alt="Telegram"
              className="!size-20"
            />
            <h2 className="text-2xl font-bold mt-7 mb-3">Telegram</h2>
            <p className="text-sx font-normal">
              The world&#39;s <span className="font-bold">fastest</span>{" "}
              messaging app.
            </p>
            <p className="text-sx font-normal">
              It is <span className="font-bold">free</span> and{" "}
              <span className="font-bold">Secure</span>
            </p>
          </SwiperSlide>
          <SwiperSlide className="!grid !place-content-center !place-items-center ">
            <Image
              src="/images/telegram.png"
              width={50}
              height={50}
              alt="Telegram"
              className="!size-20"
            />
            <h2 className="text-2xl font-bold mt-7 mb-3">Telegram</h2>
            <p className="text-sx font-normal">
              The world&#39;s <span className="font-bold">fastest</span>{" "}
              messaging app.
            </p>
            <p className="text-sx font-normal">
              It is <span className="font-bold">free</span> and{" "}
              <span className="font-bold">Secure</span>
            </p>
          </SwiperSlide>
        </Swiper>
      </div>
      <div className=" mt-[230px] bot-to-top">
        <Button
          className={cn(
            "bg-blue-500 text-white w-full h-12 ",
            "animate-bg-shine border-[1px] rounded-lg shadow bg-[length:200%_100%] tracking-wide duration-[2200ms]",
            "bg-[linear-gradient(110deg,#3B82F6,45%,#93C5FD,55%,#3B82F6)]  border-blue-300"
          )}
        >
          <Link href="/login">Start Messaging</Link>
        </Button>
      </div>
    </div>
  );
};

export default Home;
