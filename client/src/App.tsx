import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { BrandProvider } from "./contexts/BrandContext";
import Dashboard from "./pages/Dashboard";
import BrandDetail from "./pages/BrandDetail";
import Tickets from "./pages/Tickets";
import ReviewEngine from "./pages/ReviewEngine";
import EchoChamber from "./pages/EchoChamber";
import Playbooks from "./pages/Playbooks";
import VideoCreative from "./pages/VideoCreative";
import TeachTwin from "./pages/TeachTwin";
import DataAlliance from "./pages/DataAlliance";
import BrandDashboard from "./pages/BrandDashboard";
import Communications from "./pages/Communications";
import MondayTasks from "./pages/MondayTasks";
import CreativeCalendar from "./pages/CreativeCalendar";
import SocialListener from "./pages/SocialListener";
import AssetLibrary from "./pages/AssetLibrary";
import FlagsAlerts from "./pages/FlagsAlerts";
import SettingsPage from "./pages/SettingsPage";
import GapAnalyzer from "./pages/GapAnalyzer";
import DeploymentEngine from "./pages/DeploymentEngine";
import VirtualBundleCreator from "./pages/VirtualBundleCreator";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Dashboard} />
      <Route path={"/brand"} component={BrandDashboard} />
      <Route path={"/brand/:brandId"} component={BrandDetail} />
      <Route path={"/tickets"} component={Tickets} />
      <Route path={"/flags"} component={FlagsAlerts} />
      <Route path={"/reviews"} component={ReviewEngine} />
      <Route path={"/echo"} component={EchoChamber} />
      <Route path={"/playbooks"} component={Playbooks} />
      <Route path={"/video"} component={VideoCreative} />
      <Route path={"/communications"} component={Communications} />
      <Route path={"/tasks"} component={MondayTasks} />
      <Route path={"/calendar"} component={CreativeCalendar} />
      <Route path={"/social"} component={SocialListener} />
      <Route path={"/assets"} component={AssetLibrary} />
      <Route path={"/teach"} component={TeachTwin} />
      <Route path={"/alliance"} component={DataAlliance} />
      <Route path={"/gaps"} component={GapAnalyzer} />
      <Route path={"/deploy"} component={DeploymentEngine} />
      <Route path={"/bundles"} component={VirtualBundleCreator} />
      <Route path={"/settings"} component={SettingsPage} />
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <BrandProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </BrandProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
