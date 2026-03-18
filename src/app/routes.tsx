import { createBrowserRouter } from "react-router";
import { Root } from "./pages/Root";
import { HomePage } from "./pages/HomePage";
import { RiskTestPage } from "./pages/RiskTestPage";
import { ResultsPage } from "./pages/ResultsPage";
import { RecommendationsPage } from "./pages/RecommendationsPage";
import { ResourcesPage } from "./pages/ResourcesPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: "risk-test", Component: RiskTestPage },
      { path: "results", Component: ResultsPage },
      { path: "recommendations", Component: RecommendationsPage },
      { path: "resources", Component: ResourcesPage },
    ],
  },
]);
