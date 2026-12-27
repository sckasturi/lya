import { Link } from "react-router-dom";
import { COHORT } from "./cohortData";
import { CohortFacts, CohortInterestLink } from "./CohortParts";

/** A full-width band on the home page. */
function CohortSection() {
	return (
		<section id="group-coaching" className="lya-cohort-band" aria-labelledby="cohort-heading">
			<div className="container">
				<div className="lya-cohort-split">
					<div>
						<h2 id="cohort-heading">{COHORT.name}</h2>
						<p className="lya-cohort-lead">{COHORT.tagline}.</p>
						<div className="lya-cohort-actions">
							<CohortInterestLink section="home_cohort_section" />
							<Link to="/group-coaching" className="lya-cohort-text-link">
								Learn more
							</Link>
						</div>
					</div>
					<CohortFacts />
				</div>
			</div>
		</section>
	);
}

export default CohortSection;
