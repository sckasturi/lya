import { useEffect, useState } from "react";
import "../../../assets/css/instagram.css";

const PROFILE_URL = "https://www.instagram.com/leverageyouradhd/";

function altText(caption) {
	const text = caption.replace(/\s+/g, " ").trim();
	if (!text) return "Instagram post";
	return text.length > 120 ? `${text.slice(0, 117)}...` : text;
}

function Instagram() {
	const [posts, setPosts] = useState([]);

	useEffect(() => {
		const controller = new AbortController();
		fetch("/api/instagram", { signal: controller.signal })
			.then((response) => {
				if (!response.ok) throw new Error("Instagram feed unavailable");
				return response.json();
			})
			.then((data) => setPosts(data.posts || []))
			.catch(() => {
				// The heading and follow button still work without the feed.
			});
		return () => controller.abort();
	}, []);

	const removePost = (id) =>
		setPosts((current) => current.filter((post) => post.id !== id));

	return (
		<section className="lya-instagram cream-bg" aria-labelledby="lya-instagram-title">
			<div className="container">
				<div className="lya-instagram-header">
					<div>
						<h2 id="lya-instagram-title">Follow along on Instagram</h2>
						<p>@leverageyouradhd</p>
					</div>
					<a
						className="lya-instagram-follow"
						href={PROFILE_URL}
						target="_blank"
						rel="noreferrer"
					>
						Follow on Instagram
					</a>
				</div>

				{posts.length > 0 && (
					<ul className="lya-instagram-grid">
						{posts.map((post) => (
							<li key={post.id}>
								<a href={post.permalink} target="_blank" rel="noreferrer">
									<img
										src={post.image}
										alt={altText(post.caption)}
										loading="lazy"
										decoding="async"
										referrerPolicy="no-referrer"
										onError={() => removePost(post.id)}
									/>
									{post.type === "VIDEO" && (
										<span className="lya-instagram-play">
											<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
												<path d="M3 1.5v11l9-5.5z" fill="currentColor" />
											</svg>
											<span className="visually-hidden">Video</span>
										</span>
									)}
								</a>
							</li>
						))}
					</ul>
				)}
			</div>
		</section>
	);
}

export default Instagram;
