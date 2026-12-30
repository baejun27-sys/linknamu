import LinkList from "@/components/LinkList";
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
      <LinkList links={links} />
    </main>
  );
}
