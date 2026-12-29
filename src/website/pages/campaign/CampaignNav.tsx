import { Link } from "react-router-dom";
import logoWhite from "../../../assets/campaign/lbef-white.webp";
import { APPLY_URL, BUTTON, FOCUS, WRAP } from "./ui";

/**
 * Logo and Apply button only, so the page keeps visitors on the campaign. Phones have Apply in the bottom bar.
 * Clear over the hero, then solid once the page scrolls (see campaign.css).
 */
const CampaignNav = ({ onApply }: { onApply: () => void }) => (
  <header className="campaign-nav sticky top-0 z-50 -mb-18 text-white">
    <div className={`${WRAP} flex h-18 items-center justify-between gap-6`}>
      <Link to="/" aria-label="LBEF College home" className={`rounded ${FOCUS}`}>
        <img src={logoWhite} alt="LBEF College" width="268" height="125" className="h-12 w-auto" />
      </Link>
      <a href={APPLY_URL} target="_blank" rel="noopener noreferrer" onClick={onApply} className={`${BUTTON} !hidden !min-h-11 bg-[#F5F7FA] !px-5 text-[#080B18] md:!inline-flex`}>Apply now</a>
    </div>
  </header>
);

export default CampaignNav;
