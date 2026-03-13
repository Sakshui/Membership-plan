import AppRouter from "./routers/AppRouter";
import Sidebar from "./components/layouts/Sidebar";
import { useLocation } from "react-router-dom";


const hiddenSidebarRoutes = ["/membership-plan-login"];

const App: React.FC = () => {
  const location = useLocation();
  const hideSidebar = hiddenSidebarRoutes.includes(location.pathname);

  return (<div className="flex h-screen overflow-hidden bg-gray-50 w-full">
    {!hideSidebar && <Sidebar />}
    {/* Main content */}
    <AppRouter children={<></>} />
  </div>);
};

export default App;
