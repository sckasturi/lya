import { COHORT } from "./cohortData";
import { CohortFacts, CohortInterestLink } from "./CohortParts";

/** Takes the scheduler's place in "What I offer" when group coaching is picked. */
function CohortPanel() {
	return (
		<div className="lya-cohort-panel">
			<h3>{COHORT.name}</h3>
			<p>{COHORT.tagline}.</p>
			<CohortFacts />
			<CohortInterestLink section="offerings_cohort_panel" />
		</div>
	);
}

export default CohortPanel;
