import { LegalPage } from "../components/LegalPage";
import { TERMS } from "../data/legal";

export default function Terms() {
  return (
    <LegalPage
      path="/terms"
      title="Terms and Conditions"
      intro="The simple ground rules for using this website and for working with HAMI ESTUDIO. We have kept them short and written them the way we would explain them to a client."
      sections={TERMS}
    />
  );
}
