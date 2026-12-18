import Image from "next/image";
import type { ProfileData } from "@/data/profile";

export default function Profile({ name, bio, image }: ProfileData) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="relative flex size-36 items-center justify-center overflow-hidden rounded-full bg-emerald-800 ring-4 ring-white sm:size-44">
        {image ? (
          <Image
            src={image}
            alt={`${name} 프로필 사진`}
            fill
            priority
            sizes="(min-width: 640px) 176px, 144px"
            className="object-cover"
          />
        ) : (
          <span aria-hidden="true" className="text-5xl font-bold text-white sm:text-6xl">
            {Array.from(name)[0]}
          </span>
        )}
      </div>
      <h1 className="mt-5 text-2xl font-bold sm:text-3xl">{name}</h1>
      <p className="mt-2 break-keep text-stone-600">{bio}</p>
    </header>
  );
}
