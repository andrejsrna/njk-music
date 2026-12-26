import LandingPage, { landingMetadata } from "@/app/components/landing/LandingPage";

export const revalidate = 60;
export const metadata = landingMetadata("rap-beats");

export default function Page() {
  return <LandingPage id="rap-beats" />;
}
