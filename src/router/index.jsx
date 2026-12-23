import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import LayoutThree from "../components/layout/LayoutThree.jsx";
import Layout from "../components/layout/index.jsx";

const Handout = lazy(() => import("../page/Handout.jsx"));
const UnOverwhelmGuide = lazy(() => import("../page/UnOverwhelmGuide.jsx"));
const HomeThree = lazy(() => import("../page/home/HomeThree.jsx"));
const PrivacyPolicy = lazy(() => import("../page/PrivacyPolicy.jsx"));
const Resources = lazy(() => import("../page/Resources.jsx"));
const CurriculumVitae = lazy(() => import("../page/CurriculumVitae.jsx"));
const Talk = lazy(() => import("../page/Talk.jsx"));
const ErrorPage = lazy(() => import("../error-page"));

function RouteFallback() {
	return null;
}

// Saved but not published: opens on the dev server only. To launch it, turn this
// into a normal route, link to it, and add it to public/sitemap.xml.
const GroupCoaching = import.meta.env.DEV ? lazy(() => import("../page/GroupCoaching.jsx")) : null;
const unpublishedRoutes = GroupCoaching
	? [
			{
				path: "/group-coaching",
				element: (
					<Suspense fallback={<RouteFallback />}>
						<GroupCoaching />
					</Suspense>
				),
			},
		]
	: [];

export const router = createBrowserRouter([
	{
		path: "/handout",
		element: (
			<Suspense fallback={<RouteFallback />}>
				<Handout />
			</Suspense>
		),
	},
	{
		path: "/un-overwhelm-guide",
		element: (
			<Suspense fallback={<RouteFallback />}>
				<UnOverwhelmGuide />
			</Suspense>
		),
	},
	{
		path: "/",
		element: <Layout />,
		children: [
			{
				// QR-code landing page for talks: no site header/footer or auto popup.
				path: "/talk",
				element: (
					<Suspense fallback={<RouteFallback />}>
						<Talk />
					</Suspense>
				),
			},
			{
				path: "/",
				element: <LayoutThree />,
				children: [
					{
						path: "/",
						element: (
							<Suspense fallback={<RouteFallback />}>
								<HomeThree />
							</Suspense>
						),
					},
					{
						path: "/resources",
						element: (
							<Suspense fallback={<RouteFallback />}>
								<Resources />
							</Suspense>
						),
					},
					{
						path: "/curriculum-vitae",
						element: (
							<Suspense fallback={<RouteFallback />}>
								<CurriculumVitae />
							</Suspense>
						),
					},
					{
						path: "/privacy-policy",
						element: (
							<Suspense fallback={<RouteFallback />}>
								<PrivacyPolicy />
							</Suspense>
						),
					},
					...unpublishedRoutes,
					{
						path: "*",
						element: (
							<Suspense fallback={<RouteFallback />}>
								<ErrorPage />
							</Suspense>
						),
					},
				],
			},
		],
	},
]);
