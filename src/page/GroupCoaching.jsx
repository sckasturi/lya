import { useEffect } from "react";
import { Link } from "react-router-dom";
import PhotoImg from "../assets/images/lya/sudhita-about.webp";
import { COHORT } from "../components/cohort/cohortData";
import { CohortFacts, CohortInterestLink, CohortThemes } from "../components/cohort/CohortParts";

/** Standalone, shareable cohort page. Not published yet; see src/router/index.jsx. */
function GroupCoaching() {
	useEffect(() => {
		const previous = document.title;
		document.title = "Thriving with ADHD Group Coaching - Leverage Your ADHD";
		return () => {
			document.title = previous;
		};
	}, []);

	return (
		<div className="lya-cohort-page cream-bg">
			<section className="lya-cohort-hero">
				<div className="container">
					<h1>{COHORT.name}</h1>
					<p className="lya-cohort-lead">{COHORT.tagline}.</p>
					<CohortInterestLink section="cohort_page_hero" />
					<CohortFacts className="lya-cohort-facts--row" />
				</div>
			</section>

			<section className="lya-cohort-block lya-cohort-block--tinted" aria-labelledby="cohort-explore">
				<div className="container">
					<h2 id="cohort-explore">What we&apos;ll explore together</h2>
					<CohortThemes />
				</div>
			</section>

			<section className="lya-cohort-block" aria-labelledby="cohort-fit">
				<div className="container">
					<h2 id="cohort-fit">Is this cohort for you?</h2>
					<div className="lya-cohort-fit">
						<div className="lya-cohort-card">
							<h3>It&apos;s a good fit if</h3>
							<ul>
								<li>You&apos;re of South Asian origin</li>
								<li>You&apos;re a young professional, roughly 25 to 35</li>
								<li>ADHD is getting in your way</li>
							</ul>
						</div>
						<div className="lya-cohort-card lya-cohort-card--plain">
							<h3>Looking for something else?</h3>
							<p>
								If you&apos;re not of South Asian origin, or you&apos;re further along in your career,
								you can still work with Sudhita.
							</p>
							<p>
								<Link to="/#lya-scheduler">Book a free consultation</Link> or email{" "}
								<a href={`mailto:${COHORT.email}`}>{COHORT.email}</a>.
							</p>
						</div>
					</div>
				</div>
			</section>

			<section className="lya-cohort-block navy-bg" aria-labelledby="cohort-coach">
				<div className="container lya-cohort-coach">
					<img src={PhotoImg} alt="Sudhita Kasturi" loading="lazy" decoding="async" />
					<div>
						<h2 id="cohort-coach">Your coach, Sudhita Kasturi</h2>
						<p>
							Sudhita is a certified and credentialed ADHD Life Coach. She facilitates ADDA&apos;s South
							Asian Virtual Peer Support Group and is committed to raising awareness about ADHD,
							especially in underserved populations.
						</p>
						<CohortInterestLink section="cohort_page_coach" />
					</div>
				</div>
			</section>
		</div>
	);
}

export default GroupCoaching;
