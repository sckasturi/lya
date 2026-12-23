import { useState } from "react";
import Accordion from "./Accordion";
import Content from "./Content";
import CalendlyEmbed from "../contact/CalendlyEmbed";
import CohortPanel from "../../cohort/CohortPanel";

function OurOfferings() {
	const [format, setFormat] = useState("individual");
	const showCohort = format === "group";

	const handleOpen = (id) => {
		if (id === "collapseOne") setFormat("individual");
		if (id === "collapseTwo") setFormat("group");
	};

	return (
		<div className="section aximo-section-padding lya-offerings-section">
			<div className="container">
				<div className="lya-offerings-title">
					<Content />
				</div>
				<div className="row g-5 align-items-start">
					<div className="col-lg-6 lya-offerings-left">
						<Accordion onOpen={handleOpen} />
					</div>
					<div className="col-lg-6">
						<div className="aximo-form-wrap2 white-bg" id="lya-scheduler">
							<div className="lya-offer-switch" role="group" aria-label="Coaching format">
								<button
									type="button"
									aria-pressed={!showCohort}
									onClick={() => setFormat("individual")}
								>
									One-on-one
								</button>
								<button
									type="button"
									aria-pressed={showCohort}
									onClick={() => setFormat("group")}
								>
									Group cohort
								</button>
							</div>
							{/* Hidden rather than unmounted, so switching back doesn't reload Calendly */}
							<div hidden={showCohort}>
								<CalendlyEmbed />
							</div>
							{showCohort && <CohortPanel />}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default OurOfferings;
