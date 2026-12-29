import { Link } from "react-router-dom";
import logo from "../../../assets/campaign/lbef-apu.webp";
import { APPLY_URL, BUTTON, FOCUS, WRAP } from "./ui";

/**
 * Logo and Apply button only, so the page keeps visitors on the campaign. Phones have Apply in the bottom bar.
 * Clear over the hero, then solid once the page scrolls (see campaign.css).
 */
const CampaignNav = ({ onApply }: { onApply: () => void }) => (
  <header className="campaign-nav sticky top-0 z-50 -mb-18 text-white">
    <div className={`${WRAP} flex h-18 items-center justify-between gap-6`}>
      <Link to="/" className={`rounded-lg bg-white px-3 py-2 ${FOCUS}`}>
        {/* The logo has dark lettering, so it needs a white background. */}
        <img src={logo} alt="LBEF College, in academic collaboration with Asia Pacific University of Technology & Innovation" width="720" height="223" className="h-11 w-auto" />
      </Link>
      <a href={APPLY_URL} target="_blank" rel="noopener noreferrer" onClick={onApply} className={`${BUTTON} !hidden !min-h-11 bg-[#F5F7FA] !px-5 text-[#080B18] md:!inline-flex`}>Apply now</a>
    </div>
  </header>
);

export default CampaignNav;
