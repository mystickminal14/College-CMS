import { Navigate, useLocation, type RouteObject } from "react-router-dom";
import { lazy, type ComponentType, type ReactNode } from "react";

import PageLoader from "../website/pages/home/components/Loader";
import useMe from "../login/hooks/useMe";
import { getHomeRoute } from "../login/utils/homeRoute";
import type { PermissionNameType } from "../login/model/permission";

// Admin pages load only when opened, so website visitors do not download the CMS.
// The router fetches them before rendering. Do not switch these to React.lazy: it can delay the
// first commit, and the Tiptap editors destroy themselves if not mounted straight away.
const page = (load: () => Promise<{ default: ComponentType }>) => async () => ({ Component: (await load()).default });

const LoginPage = lazy(() => import("../login/page/LoginPage"));
const NotFoundPage = lazy(() => import("../components/NoRouteFound"));

// ------------------ ROUTE PERMISSIONS ------------------
const routePermissions: Record<string, PermissionNameType | null> = {

  "course": "COURSES",
  "course-details/:id": "COURSES",
  "course-details/:key/add/:id": "COURSES",
  "course-details/add/:id": "COURSES",
  "course-details/edit/:id": "COURSES",
  "hero-section": "HERO_SECTION",
  "popup": "POPUP",
  "administation/notice": "NOTICE",
  "visitor": "VISITOR",
  "administation/contact": "CONTACT",
  "students/planner": "ACADEMIC_PLANNER",
  "students/fee-planner": "FEE_PLANNER",
  "students/downloads": "DOWNLOADS",
  "user": "USERS",
  "alumni/screen": "ALUMNI",
  "alumni/form": "ALMUNI_FORM",
  "faq": "FAQ",
  "media/blogs": "BLOGS",
  "media/seo": "BLOGS",
  "students/planner-course": "PLANNER_COURSE",
  "administation/achievement": "ACHIEVEMENT",
  "media/news": "NEWS",
  "media/connect": "CONNECT",
  "media/gallery": "GALLERY",
  "administation/recognition": "RECOGNITION",
  "teams": "TEAMS",
  "administation/holiday": "HOLIDAY",
  "admission/scholarship": "SCHOLARSHIP",
  "admission/intake": "INTAKE",
  "admission/docs": "DOCUMENTS",
  "media/journals": "JOURNALS",
  "media/journals/:id": "JOURNALS",
  "media/blogs/edit/:id": "BLOGS",
  "media/blogs/add": "BLOGS",
  "media/editorial-board": "EDITORIAL_BOARD",
  "job-vacancy/vacancy": "VACANCY",
  "job-vacancy/applicant/:vacancyId": "VACANCY",
  "course-registration": "COURSE_REGISTRATION",
  "clubs": "CLUBS",
};

// ------------------ PROTECTED ROUTE ------------------
const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { data: meData, isLoading, isError } = useMe();
  const location = useLocation();

  // ------------------ Loader while fetching ------------------
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="w-12 h-12 border-4 border-blue-500 border-dashed rounded-full animate-spin" />
      </div>
    );
  }

  if (isError) return <Navigate to="/admin/auth" replace />;
  if (!meData) return null; // fallback, though loader handles fetch

  const currentPath = location.pathname.replace(/^\/app\//, "");

  // Match the route
  const matchedRoute = Object.keys(routePermissions).find(route => {
    // Handle dynamic route segments like :id
    if (route.includes(":")) {
      const baseRoute = route.split("/:")[0];
      return currentPath.startsWith(baseRoute);
    }
    return route === currentPath;
  });

  const requiredPermission = matchedRoute ? routePermissions[matchedRoute] : null;

  if (requiredPermission && !meData.data?.permissions.includes(requiredPermission)) {
    return <NotFoundPage />;
  }

  if (!matchedRoute) return <NotFoundPage />;

  return children;
};

// ------------------ LOGIN ROUTE ------------------
const LoginRoute = () => {
  const { data } = useMe();
  if (data) return <Navigate to={getHomeRoute(data.data?.permissions)} replace />;
  return <LoginPage />;
};

// ------------------ ADMIN ROUTES ------------------
export const adminRoutes: RouteObject[] = [
  { path: "/admin", element: <Navigate to="/admin/auth" replace /> },
  { path: "/admin/auth", element: <LoginRoute /> },
  {
    path: "/app",
    hydrateFallbackElement: <PageLoader />,
    lazy: async () => {
      const { default: AppLayout } = await import("../components/layout/AppLayout");
      return { element: <ProtectedRoute><AppLayout /></ProtectedRoute> };
    },
    children: [
      { path: "course", lazy: page(() => import("../pages/courses/CousePage")) },
      { path: "course-details/:id", lazy: page(() => import("../pages/courses/CourseDetails")) },
      { path: "course-details/add/:id", lazy: page(() => import("../pages/add-course/AddCourseDetailsPage")) },
      { path: "course-details/:key/add/:id", lazy: page(() => import("../pages/add-course/AddCourseDetailsPage")) },
      { path: "course-details/edit/:id", lazy: page(() => import("../pages/add-course/EditCourseDetailsPage")) },
      { path: "administation/notice", lazy: page(() => import("../pages/notices/NoticesPage")) },
      { path: "visitor", lazy: page(() => import("../pages/visitor-book/VisitorBookPage")) },
      { path: "administation/contact", lazy: page(() => import("../pages/contact/ContactTable")) },
      { path: "students/planner", lazy: page(() => import("../pages/academic-planner/AcademicPlanner")) },
      { path: "students/planner-course", lazy: page(() => import("../pages/planner-course/PlannerCourse")) },
      { path: "hero-section", lazy: page(() => import("../pages/hero-section/HeroSectIonPage")) },
      { path: "popup", lazy: page(() => import("../pages/popup/PopupPage")) },

      { path: "students/fee-planner", lazy: page(() => import("../pages/fee-planner/FeePlanner")) },
      { path: "students/downloads", lazy: page(() => import("../pages/handbook/DownloadsPage")) },
      { path: "user", lazy: page(() => import("../pages/users/UserTable")) },
      { path: "alumni/screen", lazy: page(() => import("../pages/alumni/AlumniPage")) },

      { path: "administation/achievement", lazy: page(() => import("../pages/achivement/Achivement")) },
      { path: "admission/scholarship", lazy: page(() => import("../pages/scholarship/ScholarPage")) },
      { path: "faq", lazy: page(() => import("../pages/Faq/FaqPAge")) },

      { path: "media/news", lazy: page(() => import("../pages/news/NewsPage")) },
      { path: "media/connect", lazy: page(() => import("../pages/lbef-connect/LbefConnect")) },
      { path: "media/gallery", lazy: page(() => import("../pages/gallery/GalleryPage")) },
      { path: "administation/recognition", lazy: page(() => import("../pages/recognitions/RecognitionPage")) },
      { path: "teams", lazy: page(() => import("../pages/our-teams/OurTeam")) },
      { path: "administation/holiday", lazy: page(() => import("../pages/holiday/HolidayPage")) },
      { path: "admission/intake", lazy: page(() => import("../pages/intake-calender/IntakePage")) },
      { path: "admission/docs", lazy: page(() => import("../pages/docs-required/DocsPage")) },
      { path: "media/journals", lazy: page(() => import("../pages/journal/JournalPage")) },
      { path: "media/journals/:id", lazy: page(() => import("../pages/journal/JournalDetails")) },
      { path: "media/editorial-board", lazy: page(() => import("../pages/editorial-board/EditorialBoard")) },
      { path: "media/blogs", lazy: page(() => import("../pages/blogs/BlogsPage")) },
      { path: "media/blogs/add", lazy: page(() => import("../pages/blogs/components/AddBlogPage")) },
      { path: "media/blogs/edit/:id", lazy: page(() => import("../pages/blogs/components/EditPage")) },
      { path: "media/seo", lazy: page(() => import("../pages/page-seo/PageSeoPage")) },

      { path: "job-vacancy/vacancy", lazy: page(() => import("../pages/job-vacancy/vacancy/VacancyPage")) },
      { path: "job-vacancy/applicant/:vacancyId", lazy: page(() => import("../pages/job-vacancy/applicant/ApplicantPage")) },

      { path: "course-registration", lazy: page(() => import("../pages/course-registration/CourseRegistrationPage")) },
      { path: "clubs", lazy: page(() => import("../pages/clubs/ClubsPage")) },

      // Catch-all unknown routes inside /app
      { path: "*", element: <NotFoundPage /> },
    ],
  },

  // Catch-all unknown routes
  { path: "*", element: <NotFoundPage /> },
];
