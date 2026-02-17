import React from "react";
import "./App.css";
import FadeUp from "./components/FadeUp";
import landingImage from "./assets/hero.webp";
import leftImage from "./assets/swf image.webp";
import rightImage from "./assets/swf.svg";
import Countdown from "./components/Countdown";
import ImageSection from "./components/ImageSection";
import ContactSection from "./components/ContactSection";
import SectionFour from "./assets/section 4.webp";
import SectionFive from "./assets/df.webp";
import SectionSix from "./assets/growth.webp";
import SectionSeven from "./assets/section7.webp";
import SectionEight from "./assets/section 8.webp";
import SectionNine from "./assets/Flags.webp";
import SectionTen from "./assets/section 10.webp";
import SectionEleven from "./assets/section 11.svg";
import partnerLogo1 from "./assets/ftr1.png";
import partnerLogo2 from "./assets/ftr2.png";
import partnerLogo3 from "./assets/ftr3.png";
import partnerLogo4 from "./assets/ftr4.png";
import partnerLogo5 from "./assets/ftr5.png";
import globehead from "./assets/globeheading.webp";
import ImageAccordion from "./components/ImageAccordion";
import dayOneImg from "./assets/dayone.svg";
import dayTwoImg from "./assets/daytwo.svg";
import dayThreeImg from "./assets/daythree.svg";
import dayFourImg from "./assets/dayfour.svg";
  import Globe from "./components/Globe";
import Map from "./components/Map";

function App() {
  const targetDate = "2026-01-3T00:00:00";
  const rightText =
    "The G20 SWF Summit brings together senior leaders from sovereign wealth funds, public pension funds, multilateral institutions, family offices, and policymakers for a high-trust, information-driven dialogue.\n\n" +
    "Hosted in Dallas during the United States G20 presidency year, the G20 SWF Summit provides a neutral, institutional forum to examine how long-term capital can support global stability, resilience, and economic transformation-across traditional and emerging asset classes.";
  const summitText =
    "The Summit brings together a curated group of senior decision-makers, including:";
  return (
    <div className="App">
      <img src={landingImage} alt="Landing Page" className="full-page-image" />
      <FadeUp>
        <a
          href="https://swfi.swoogo.com/swfg20summit2026/begin?reg_type_id=1068547"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="cta-button btnmargin">
            REQUEST AN INVITATION
          </button>
        </a>
      </FadeUp>

      <FadeUp>
        <Countdown targetDate={targetDate} />
      </FadeUp>

      <ImageSection
        leftImage={leftImage}
        rightImage={rightImage}
        rightText={rightText}
      />

      <img src={SectionFour} alt="section 4" className="section-6-image" />
      <FadeUp>
        <img src={SectionFive} alt="section 5" className="section-5-image" />
      </FadeUp>
      <img src={SectionSix} alt="section 6" className="section-6-image" />

      <FadeUp>
        <img src={SectionSeven} alt="section 7" className="section-5-image" />
      </FadeUp>
      <FadeUp>
        <img src={SectionEight} alt="section 8" className="section-5-image" />
      </FadeUp>
      <FadeUp>
        <ImageAccordion
          items={[
            {
              image: dayOneImg,
              content: (
                <>
                  <p>
                    <strong>WELCOME DINNER</strong>
                  </p>
                  <p>
                    A high-level dinner to build trust and visibility among
                    senior global investors, positioning Texas within the G20
                    capital dialogue.
                  </p>
                </>
              ),
            },
            {
              image: dayTwoImg,
              content: (
                <>
                  <p>
                    <strong>PROOF SUMMIT DAY ONE</strong>
                  </p>
                  <p>
                    A forum introducing digital assets into the G20 agenda
                    through regulatory-aligned frameworks.
                  </p>

                  <p className="accordion-text">
                    <strong>SWFI LEADERS ROUNDTABLE</strong>
                  </p>
                  <p>
                    A closed-door roundtable for public fund leaders to address
                    long-term capital allocation, resilience, and geo-aligned
                    investment strategies.
                  </p>

                  <p className="accordion-text">
                    <strong>WORKING DINNER</strong>
                  </p>
                  <p>
                    Invitation-only dinners convening small groups for focused,
                    topic-led dialogue and relationship building.
                  </p>
                </>
              ),
            },
            {
              image: dayThreeImg,
              content: (
                <>
                  <p>
                    <strong>PROOF SUMMIT DAY TWO</strong>
                  </p>
                  <p>
                    PROOF sessions continue, focused on advanced use cases,
                    cross-border implementation, and charter endorsements.
                  </p>
                </>
              ),
            },
            {
              image: dayFourImg,
              content: (
                <>
                  <p>
                    <strong>G20 FAMILY OFFICE ROUNDTABLE (FORT)</strong>
                  </p>
                  <p>
                    Positions family offices as long-term stewards of capital
                    within the G20 ecosystem, linking wealth, values, and
                    intergenerational responsibility.
                  </p>
                </>
              ),
            },
          ]}
        />
      </FadeUp>
      <FadeUp>
        <a
          href="https://swfi.swoogo.com/swfg20summit2026/begin?reg_type_id=1068547"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="cta-button">REQUEST AN INVITATION</button>
        </a>
      </FadeUp>
       <div className="map-container">
        <img src={globehead} alt="section-5-image" className="globec" />

        <Map />
      </div>

      <div className="globe-container">
        <img src={globehead} alt="section-5-image" className="globec" />

        <Globe />
      </div>
      <FadeUp>
        <img src={SectionNine} alt="section 9" className="section-5-image" />
      </FadeUp>

      <img src={SectionTen} alt="section 10" className="section-6-image" />

      <FadeUp>
        <span className="sumitText">{summitText}</span>
      </FadeUp>

      <FadeUp>
        <img src={SectionEleven} alt="section 11" className="section-5-image" />
      </FadeUp>

      <ContactSection
        email="chris@swfinstitute.org"
        socialLinks={{
          linkedin:
            "https://www.linkedin.com/company/sovereign-wealth-fund-institute-inc-/",
          twitter: "https://x.com/swfinstitute",
          youtube: "https://www.youtube.com/@Familyofficeroundtable/",
          facebook: "https://www.facebook.com/institutionalinvestorsSWFI/",
        }}
        partnerLogos={[
          { src: partnerLogo3, alt: "Partner 1", link: "https://fort.global/" },
          {
            src: partnerLogo5,
            alt: "Partner 1",
            link: "https://www.swfinstitute.org/",
          },
          {
            src: partnerLogo1,
            alt: "Partner 1",
            link: "https://goodfellows.gwc.events/good-fellows-awards/",
          },
          { src: partnerLogo2, alt: "Partner 1", link: "https://gwc.events/" },
          {
            src: partnerLogo4,
            alt: "Partner 1",
            link: "https://swfsummit.com/",
          },
        ]}
      />
    </div>
  );
}

export default App;
