import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function useScrollTop() {
	const location = useLocation();

	useEffect(() => {
		const hash = location.hash?.replace(/^#/, "") || "";

		if (hash) {
			// Home page sections load lazily and push the target down, so keep
			// re-aiming until things settle, or until the visitor scrolls.
			let lastTop = null;
			const scrollToHash = () => {
				const target = document.getElementById(hash);
				if (!target) return;
				const top = Math.round(target.getBoundingClientRect().top + window.scrollY);
				if (top === lastTop) return;
				lastTop = top;
				target.scrollIntoView({ behavior: "smooth" });
			};
			const interval = window.setInterval(scrollToHash, 150);
			const stop = () => window.clearInterval(interval);
			const timer = window.setTimeout(stop, 3000);
			const userEvents = ["wheel", "touchstart", "keydown", "pointerdown"];
			userEvents.forEach((name) => window.addEventListener(name, stop, { once: true, passive: true }));
			return () => {
				stop();
				window.clearTimeout(timer);
				userEvents.forEach((name) => window.removeEventListener(name, stop));
			};
		}

		window.scrollTo({
			top: 0,
			left: 0,
			behavior: "auto",
		});
	}, [location.pathname, location.hash]);
}
