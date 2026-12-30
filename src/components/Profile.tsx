import Image from "next/image";
import type { ProfileData } from "@/data/profile";

export default function Profile({ name, bio, image }: ProfileData) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="relative flex size-32 items-center justify-center overflow-hidden rounded-full bg-clay shadow-[0_18px_40px_-12px_rgb(120_64_36/0.45),0_4px_10px_-4px_rgb(120_64_36/0.25)] ring-4 ring-white/80 sm:size-36">
        {image ? (
          <Image
            src={image}
            alt={`${name} 프로필 사진`}
            fill
            priority
            sizes="(min-width: 640px) 144px, 128px"
            className="object-cover"
          />
        ) : (
          <span aria-hidden="true" className="text-5xl font-bold text-white sm:text-6xl">
            {Array.from(name)[0]}
          </span>
        )}
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight sm:text-[1.75rem]">{name}</h1>
      <p className="mt-2 break-keep text-[0.95rem] leading-relaxed text-ink-soft">{bio}</p>
    </header>
  );
}
