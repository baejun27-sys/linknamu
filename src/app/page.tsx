import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="relative mx-auto min-h-dvh w-full max-w-md px-8 pb-16 pt-14">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>
      <ProfileHeader profile={profile} />
      <ul className="mt-12 space-y-4">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard link={link} />
          </li>
        ))}
      </ul>
    </main>
  );
}
