import LandingPage, { landingMetadata } from "@/app/components/landing/LandingPage";

export const revalidate = 60;
export const metadata = landingMetadata("running-music");

export default function Page() {
  return <LandingPage id="running-music" />;
}
