/* eslint-disable react/prop-types */
import { COHORT } from "./cohortData";
import { trackCtaClick } from "../../lib/ctaEvents";
import "../../assets/css/cohort.css";

export function CohortInterestLink({ section, className = "" }) {
	return (
		<a
			href={COHORT.formUrl}
			target="_blank"
			rel="noopener noreferrer"
			className={`lya-cohort-btn ${className}`}
			onClick={() => trackCtaClick("cohort_interest_form", section)}
		>
			Fill out the interest form
			<span className="visually-hidden"> (opens in a new tab)</span>
		</a>
	);
}

export function CohortFacts({ className = "" }) {
	return (
		<dl className={`lya-cohort-facts ${className}`}>
			{COHORT.facts.map((fact) => (
				<div key={fact.label}>
					<dt>{fact.label}</dt>
					<dd>{fact.value}</dd>
				</div>
			))}
		</dl>
	);
}

export function CohortThemes() {
	return (
		<ul className="lya-cohort-themes">
			{COHORT.themes.map((theme) => (
				<li key={theme}>{theme}</li>
			))}
		</ul>
	);
}
