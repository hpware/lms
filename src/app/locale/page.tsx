import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Index",
};
import ThemeToggle from "@/components/theme";

export default async function Home() {
  return (
    <div>
      <span>Content</span>
      <ThemeToggle />
    </div>
  );
}
