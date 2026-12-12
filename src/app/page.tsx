import Index from "@/screens/Index";
import { portfolioMetadata } from "@/lib/metadata";

export const metadata = portfolioMetadata({
  path: "/",
  title: "Sahil Regonda, Software Engineer",
  description: "Software engineer and computer science student at the University of Toronto.",
  image: "home",
});

export default function Page() {
  return <Index />;
}
