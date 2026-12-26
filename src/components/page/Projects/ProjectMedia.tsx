"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import LottiePlayer from "@/components/ui/LottiePlayer";
import type { DotLottie } from "@lottiefiles/dotlottie-react";

//
// [SECTION] Content
//

export default function ProjectMedia({
  title,
  animationPath,
  animationPreview,
  animationBackground,
  animationBackgroundColor,
  thumbnailPath,
}: ProjectMediaProps) {
  const [isAnimationLoaded, setIsAnimationLoaded] = useState(false);

  const handleDotLottieRef = useCallback((dotLottie: DotLottie | null) => {
    if (!dotLottie) return;
    if (dotLottie.isLoaded) {
      setIsAnimationLoaded(true);
    } else {
      const onLoad = () => {
        setIsAnimationLoaded(true);
        dotLottie.removeEventListener("load", onLoad);
      };
      dotLottie.addEventListener("load", onLoad);
    }
  }, []);

  if (animationPath) {
    return (
      <AspectRatio
        ratio={16 / 9}
        className="relative bg-black"
        style={{ backgroundColor: animationBackgroundColor || undefined }}
      >
        <LottiePlayer
          src={animationPath}
          previewAlt={`${title} animation preview`}
          autoplay
          loop
          dotLottieRefCallback={handleDotLottieRef}
          containerClassName="absolute inset-0 w-full h-full z-10"
        />
        {!isAnimationLoaded && animationPreview && (
          <Image
            alt=""
            aria-hidden="true"
            width={960}
            height={540}
            className="absolute z-5"
            src={animationPreview}
            priority
          />
        )}
        {animationBackground && (
          <Image
            alt=""
            aria-hidden="true"
            width={960}
            height={540}
            className="absolute"
            src={animationBackground}
            priority
          />
        )}
      </AspectRatio>
    );
  }

  if (thumbnailPath) {
    return (
      <AspectRatio ratio={16 / 9}>
        <Image
          alt={`${title} cover image`}
          className="object-cover"
          src={thumbnailPath}
          fill
          priority
        />
      </AspectRatio>
    );
  }

  return (
    <AspectRatio ratio={16 / 9} className="bg-black relative">
      <span className="absolute left-1/2 top-1/2 -translate-1/2 font-medium text-xl sm:text-2xl text-center">
        This project has no thumbnail yet.
      </span>
    </AspectRatio>
  );
}

//
// [SECTION] Types
//

export interface ProjectMediaProps {
  title: string;
  animationPath?: string | null;
  animationPreview?: string | null;
  animationBackground?: string | null;
  animationBackgroundColor?: string | null;
  thumbnailPath?: string | null;
}
