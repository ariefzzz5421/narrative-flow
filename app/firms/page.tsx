import type { Metadata } from "next";
import { PageFrame } from "../components/PageFrame";
import { PlayersBoard } from "../components/PlayersBoard";
import { researchFirms } from "../../data/narrative";

export const metadata: Metadata = {
  title: "Firms | Narrative Flow",
  description: "The venture firms moving global capital — AUM, latest fundraises, sector focus and the mega-rounds they lead.",
};

export default function FirmsIndex() {
  return (
    <PageFrame>
      <section className="page-intro">
        <div>
          <h1>The players behind the flow.</h1>
        </div>
        <div className="intro-copy">
          <p>
            {researchFirms.length} firms tracked with verified scale figures — disclosed AUM where the firm
            publishes one, the latest fundraise where it does not. The two are never blended.
          </p>
        </div>
      </section>
      <PlayersBoard limit={researchFirms.length} />
    </PageFrame>
  );
}
