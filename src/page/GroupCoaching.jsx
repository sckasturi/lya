import { useEffect } from "react";
import { Link } from "react-router-dom";
import CheckImg from "../assets/images/icon/check.svg";
import PhotoImg from "../assets/images/lya/sudhita-about.webp";
import { COHORT } from "../components/cohort/cohortData";
import { CohortFacts, CohortInterestLink, CohortThemes } from "../components/cohort/CohortParts";

const CURRICULUM = [
	{ week: "Week 1", topic: "ADHD and Activation" },
	{ week: "Week 2", topic: "Planning and Productivity" },
	{ week: "Week 3", topic: "Connection and Confidence" },
	{ week: "Week 4", topic: "Balance and Boundaries" },
	{ week: "Weeks 5 & 6", topic: "Cohort-Selected Deep Dives" },
];

const WHO_CAN_JOIN = [
	{ title: "South Asian", note: "By origin" },
	{ title: "Young professionals", note: "Roughly 25 to 35" },
	{ title: "With ADHD", note: "No formal diagnosis needed" },
];

const FOR_YOU = [
	"Understand their neurotype and how to work with it",
	"Build sustainable systems so details are not missed",
	"Identify energy chargers and dischargers to establish work-life balance",
	"Share and learn with others in a safe, non-judgmental environment",
	"Shift from Efforting to Effortless",
];

const NOT_FOR_YOU = [
	"Are unwilling to acknowledge their different wiring",
	"Only want quick tips and tricks to survive the season",
	"Prefer a frenetic pace and their current work-life balance",
	"Prefer solo learning over contributing in a group setting",
	"Are already happy with where they are and what they are doing",
];

/** Standalone, shareable cohort page. */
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

			<section className="lya-cohort-block" aria-labelledby="cohort-curriculum">
				<div className="container lya-cohort-curriculum">
					<div>
						<h2 id="cohort-curriculum">Core curriculum</h2>
						<p>
							A blend of practical ADHD education with evidence-based ADHD tools and strategies to move from
							reactive overwhelm to responsive execution.
						</p>
						<p className="lya-cohort-disclaimer">Curriculum is subject to change.</p>
					</div>
					<ol>
						{CURRICULUM.map((item) => (
							<li key={item.week}>
								<span>{item.week}</span>
								<strong>{item.topic}</strong>
							</li>
						))}
					</ol>
				</div>
			</section>

			<section className="lya-cohort-block lya-cohort-block--tinted" aria-labelledby="cohort-fit">
				<div className="container">
					<h2 id="cohort-fit">Is this cohort for you?</h2>
					<div className="lya-cohort-fit">
						<div className="lya-cohort-card">
							<h3>This is for people who want to:</h3>
							<ul>
								{FOR_YOU.map((item) => (
									<li key={item}>{item}</li>
								))}
							</ul>
						</div>
						<div className="lya-cohort-card lya-cohort-card--plain">
							<h3>This is not for people who:</h3>
							<ul>
								{NOT_FOR_YOU.map((item) => (
									<li key={item}>{item}</li>
								))}
							</ul>
						</div>
					</div>
				</div>
			</section>

			<section className="lya-cohort-block lya-cohort-join teal-bg" aria-labelledby="cohort-join">
				<div className="container">
					<h2 id="cohort-join">Who can join</h2>
					<ul>
						{WHO_CAN_JOIN.map((item) => (
							<li key={item.title}>
								<img src={CheckImg} alt="" width="32" height="32" />
								<strong>{item.title}</strong>
								{item.note && <span>{item.note}</span>}
							</li>
						))}
					</ul>
					<p>
						Not you? You can still <Link to="/#lya-scheduler">book a free consultation</Link>.
					</p>
				</div>
			</section>

			<section className="lya-cohort-block navy-bg" aria-labelledby="cohort-coach">
				<div className="container lya-cohort-coach">
					<img src={PhotoImg} alt="Sudhita Kasturi" loading="lazy" decoding="async" />
					<div>
						<h2 id="cohort-coach">About Sudhita &amp; Leverage Your ADHD</h2>
						<p>
							Traditional professional training fails neurodivergent people because it treats executive
							dysfunction as a behavioral problem rather than a neurological reality.
						</p>
						<p>
							Sudhita Kasturi, founder of Leverage Your ADHD, coaches high-achieving professionals
							globally, leveraging her background as an educator, entrepreneur, and program director.
						</p>
						<div className="lya-cohort-actions">
							<CohortInterestLink section="cohort_page_coach" />
							<Link to="/#about-sudhita" className="lya-cohort-text-link">
								Learn about Sudhita
							</Link>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
}

export default GroupCoaching;
