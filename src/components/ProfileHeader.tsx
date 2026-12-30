import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      {profile.photo ? (
        <Image
          src={profile.photo}
          alt={`${profile.name} 프로필 사진`}
          width={208}
          height={208}
          loading="eager"
          className="h-52 w-52 rounded-full object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-52 w-52 items-center justify-center rounded-full bg-accent text-7xl font-bold text-background"
        >
          {profile.name.charAt(0)}
        </div>
      )}
      <h1 className="mt-6 text-2xl font-bold">{profile.name}</h1>
      <p className="mt-2 break-keep text-muted">{profile.bio}</p>
    </header>
  );
}
