"use client";

import dynamic from "next/dynamic";
import { cn } from "@/lib/client/utils";
import wasmUrl from "@lottiefiles/dotlottie-web/dotlottie-player.wasm";
import type { DotLottieReactProps } from "@lottiefiles/dotlottie-react";

//
// [SECTION] Content
//

const DotLottieReact = dynamic(
  () =>
    import("@lottiefiles/dotlottie-react").then((mod) => {
      mod.setWasmUrl(wasmUrl);
      return mod.DotLottieReact;
    }),
  { ssr: false },
);

export default function LottiePlayer({
  className,
  containerClassName,
  autoplay = true,
  loop = true,
  previewAlt = "Animation preview",
  style,
  dotLottieRefCallback,
  ...props
}: LottiePlayerProps) {
  return (
    <div
      role="img"
      aria-label={previewAlt}
      className={cn("relative flex items-center justify-center", containerClassName)}
    >
      <DotLottieReact
        autoplay={autoplay}
        loop={loop}
        style={style}
        dotLottieRefCallback={dotLottieRefCallback}
        className={cn("w-full h-full object-contain", className)}
        {...props}
      />
    </div>
  );
}

//
// [SECTION] Types
//

export interface LottiePlayerProps extends DotLottieReactProps {
  previewAlt?: string;
  containerClassName?: string;
}
