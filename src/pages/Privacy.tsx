import { LegalPage } from "../components/LegalPage";
import { PRIVACY } from "../data/legal";

export default function Privacy() {
  return (
    <LegalPage
      path="/privacy"
      title="Privacy Policy"
      intro="What we collect when you get in touch, why we keep it, and what you can ask us to do with it. No tracking tools, no selling of details."
      sections={PRIVACY}
    />
  );
}
