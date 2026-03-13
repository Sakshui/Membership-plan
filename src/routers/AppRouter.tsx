
import Dashboard from "@src/pages/Dashboard";
import NotFound from "@src/pages/NotFound";

import { useLayoutEffect } from "react";
import { Routes, Route } from "react-router-dom";

import MainLayout from "@src/components/layouts/MainLayout";

import { ToastProvider } from "@src/context/ToastContext";

import Cookies from "js-cookie";
import { mainDomain } from "@src/auth/jwtService";
import { UserPermissionProvider } from "@src/context/UserPermissionContext";
import CheckLogin from "@src/auth/CheckLogin";
import { UserLogout } from "@src/auth/UserLogout";
import LoginPage from "@src/pages/LoginPage";
import MembershipsSetup from "@src/pages/MembershipsSetup";
import MembershipsPlans from "@src/pages/MembershipsPlans";
import CreateMembershipsPlans from "@src/pages/CreateMembershipsPlans";
import MembershipsMembers from "@src/pages/MembershipsMembers";
import MembershipsReports from "@src/pages/MembershipsReports";
import MembershipsSettings from "@src/pages/MembershipsSettings";
import MembershipsUICustomization from "@src/pages/MembershipsUICustomization";

interface AppRouterProps {
    children?: React.ReactElement | React.ReactElement[]; // typed as element(s)
}

const AppRouter: React.FC<AppRouterProps> = ({ children }) => {
    useLayoutEffect(() => {
        const xircls_user_token = Cookies.get("xircls_user_token");
        sessionStorage.removeItem('isLoad');
        if (!xircls_user_token && window.location.pathname !== '/membership-plan-login') {
            window.location.replace(`${mainDomain}/merchant/login/`);
        }
    }, [])

    return (<>
        <ToastProvider>
            <UserPermissionProvider>
                <Routes>
                    {/* <Route path="/" element={<MainLayout children={children} />}> */}
                    <Route path="/" element={<MainLayout />}>
                        <Route index element={<Dashboard children={children} />} />
                        <Route path="setup" element={<MembershipsSetup children={children} />} />
                        <Route path="memberships/plan" element={<MembershipsPlans children={children} />} />
                        <Route path="create-plan" element={<CreateMembershipsPlans children={children} />} />
                        <Route path="members" element={<MembershipsMembers children={children} />} />
                        <Route path="reports" element={<MembershipsReports children={children} />} />    
                        <Route path="settings" element={<MembershipsSettings children={children} />} />  
                        <Route path="ui-customization" element={<MembershipsUICustomization children={children} />} />                        
                    </Route>

                    <Route path="/membership-plan-login" element={<LoginPage />} />

                    <Route path="/checkLogin" element={<CheckLogin />} />
                    <Route path="/userLogout" element={<UserLogout />} />
                    <Route path="*" element={<NotFound />} />

                </Routes>

            </UserPermissionProvider>
        </ToastProvider>
    </>);
};

export default AppRouter;