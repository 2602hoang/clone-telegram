"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar";
import { userInfo } from "@/src/app/(userLayout)/settings/data";
import QRCode from "qrcode";
export const QR_THEMES = {
  classic: {
    name: "Classic",
    primaryColor: "#000000",
    backgroundColor: "#ffffff",
    cornerSquareColor: "#000000",
    cornerDotColor: "#000000",
  },
  midnight: {
    name: "Midnight",
    primaryColor: "#ffffff",
    backgroundColor: "#0f172a",
    cornerSquareColor: "#64748b",
    cornerDotColor: "#94a3b8",
  },
  forest: {
    name: "Forest",
    primaryColor: "#166534",
    backgroundColor: "#f0fdf4",
    cornerSquareColor: "#15803d",
    cornerDotColor: "#22c55e",
  },
  sunset: {
    name: "Sunset",
    primaryColor: "#9a3412",
    backgroundColor: "#fff7ed",
    cornerSquareColor: "#c2410c",
    cornerDotColor: "#ea580c",
  },
  ocean: {
    name: "Ocean",
    primaryColor: "#0e7490",
    backgroundColor: "#ecfeff",
    cornerSquareColor: "#0891b2",
    cornerDotColor: "#06b6d4",
  },
  berry: {
    name: "Berry",
    primaryColor: "#9d174d",
    backgroundColor: "#fdf2f8",
    cornerSquareColor: "#be185d",
    cornerDotColor: "#ec4899",
  },
  royal: {
    name: "Royal",
    primaryColor: "#4338ca",
    backgroundColor: "#eef2ff",
    cornerSquareColor: "#4f46e5",
    cornerDotColor: "#6366f1",
  },
  amber: {
    name: "Amber",
    primaryColor: "#92400e",
    backgroundColor: "#fffbeb",
    cornerSquareColor: "#b45309",
    cornerDotColor: "#f59e0b",
  },
};

export type QRThemeName = keyof typeof QR_THEMES;

type QRCodeTheme = {
  primaryColor?: string;
  backgroundColor?: string;
  cornerSquareColor?: string;
  cornerDotColor?: string;
  imageSize?: number;
};

interface QRCodeProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
  size?: number;
  themeName?: QRThemeName;
  theme?: QRCodeTheme;
  logo?: string;
  use3DLogo?: boolean;
  avatar?: string;
  errorCorrectionLevel?: "L" | "M" | "Q" | "H";
}

export function QRCodeMe({
  value,
  size = 200,
  themeName = "classic",
  theme: customTheme = {},
  logo,
  use3DLogo = false,
  avatar,
  errorCorrectionLevel = "H",
  className,
  ...props
}: QRCodeProps) {
  const qrRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const loadQRCode = async () => {
      try {
        const baseTheme = QR_THEMES[themeName] || QR_THEMES.classic;
        const {
          primaryColor = baseTheme.primaryColor,
          backgroundColor = baseTheme.backgroundColor,
          imageSize = 0.3,
        } = customTheme;

        // Tạo QR code dưới dạng Data URL
        const qrCodeUrl = await QRCode.toDataURL(value, {
          width: size,
          margin: 2,
          color: {
            dark: primaryColor, // Màu của QR code
            light: backgroundColor, // Màu nền
          },
          errorCorrectionLevel,
        });

        // Hiển thị QR code
        if (qrRef.current) {
          qrRef.current.innerHTML = ""; // Xóa nội dung cũ
          const img = document.createElement("img");
          img.src = qrCodeUrl;
          img.alt = "QR Code";
          img.style.width = `${size}px`;
          img.style.height = `${size}px`;
          qrRef.current.appendChild(img);

          if (logo) {
            const logoImg = document.createElement("img");
            logoImg.src = logo;
            logoImg.alt = "Logo";
            logoImg.style.position = "absolute";
            logoImg.style.top = "50%";
            logoImg.style.left = "50%";
            logoImg.style.transform = "translate(-50%, -50%)";
            logoImg.style.width = `${size * imageSize}px`;
            logoImg.style.height = `${size * imageSize}px`;
            logoImg.style.borderRadius = "8px";
            qrRef.current.appendChild(logoImg);

            if (use3DLogo) {
              logoImg.style.filter =
                "drop-shadow(0px 4px 6px rgba(0, 0, 0, 0.5))";
              logoImg.style.transform =
                "translate(-50%, -50%) translateY(-2px)";
            }
          }
        }
      } catch (error) {
        console.error("Failed to load QR code:", error);
      }
    };

    loadQRCode();
  }, [
    value,
    size,
    themeName,
    customTheme,
    logo,
    use3DLogo,
    errorCorrectionLevel,
  ]);

  return (
    <div className={cn("relative inline-block", className)} {...props}>
      {avatar && (
        <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 z-10">
          <Avatar className="size-20">
            <AvatarImage src={avatar} />
            <AvatarFallback>
              {userInfo.firstName.slice(0, 1) + userInfo.lastName.slice(0, 1)}
            </AvatarFallback>
          </Avatar>
        </div>
      )}
      <div
        ref={qrRef}
        className={cn(
          "inline-block rounded-lg overflow-hidden shadow-md",
          avatar && "mt-10"
        )}
      />
    </div>
  );
}
