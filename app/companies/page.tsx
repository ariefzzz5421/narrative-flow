import type { Metadata } from "next";
import { PageFrame } from "../components/PageFrame";
import { CompaniesTable } from "../components/CompaniesTable";
import { companyProfiles } from "../../data/narrative";

export const metadata: Metadata = {
  title: "Funded Companies | Narrative Flow",
  description:
    "The startups behind the largest venture rounds — what they build, where they are based, how much they have raised, and who led their biggest rounds.",
};

export default function CompaniesIndex() {
  return (
    <PageFrame>
      <section className="page-intro">
        <div>
          <h1>Where the money landed.</h1>
        </div>
        <div className="intro-copy">
          <p>
            The {companyProfiles.length} companies behind the largest tracked rounds — what each one actually does,
            where it sits, and how much capital has found it. Select a company for its full dossier.
          </p>
        </div>
      </section>
      <CompaniesTable />
    </PageFrame>
  );
}
