import HomeHero from "../components/HomeHero";
import Marquee from "../components/Marquee";
import HomeIntro from "../sections/home/HomeIntro";
import HomeELoader from "../sections/home/HomeELoader";
import HomeCapabilities from "../sections/home/HomeCapabilities";
import HomeGallery from "../sections/home/HomeGallery";
import HomeContactCta from "../sections/home/HomeContactCta";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Home() {
  usePageMeta({
    title: "Electric Mobility & Precision Engineering",
    description:
      "MECHNIDO is an electric mobility and precision engineering enterprise in Coimbatore, India. Explore the MECHNIDO E-Loader, manufacturing capabilities and the company story.",
    path: "/",
  });

  return (
    <div className="page page--home">
      <HomeHero />
      <Marquee
        items={[
          "Electric mobility",
          "Precision engineering",
          "Coimbatore · India",
          "Est. 2018",
          "Shaping the future",
          "Driving the world",
        ]}
      />
      <HomeIntro />
      <HomeELoader />
      <HomeCapabilities />
      <HomeGallery />
      <HomeContactCta />
    </div>
  );
}
