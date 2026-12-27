import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import DashboardView from "./views/DashboardView";
import CreateProjectsView from "./views/projects/CreateProjectsView"
import EdithProjectView from "./views/projects/EdithProjectView";
import ProjectDetailsView from "./views/projects/ProjectDetailsView";
import AuthLayout from "./layouts/AuthLayout";
import LoginView from "./views/auth/LoginView";
import RegisterView from "./views/auth/RegisterView";
import ConfirmAccountView from "./views/auth/ConfirmAccountView";
import RequestNewCodeView from "./views/auth/RequestNewCodeView";
import ForgotPasswordView from "./views/auth/ForgotPasswordView";
import NewPasswordView from "./views/auth/NewPasswordView";
import ProjectTeamView from "./views/projects/ProjectTeamView";

export default function Router() {
    return(
        <BrowserRouter>
           <Routes>
              <Route element={<AppLayout />}>
                 <Route path="/" element={<DashboardView />} index/>
                 <Route path="/projects/create" element={<CreateProjectsView />}/>
                 <Route path="/projects/:projectId" element={<ProjectDetailsView />}/>
                 <Route path="/projects/:projectId/edit" element={<EdithProjectView />}/>
                 <Route path="/projects/:projectId/team" element={<ProjectTeamView />}/>
              </Route>
              <Route element={<AuthLayout />}>
                 <Route path="/auth/login" element={<LoginView />}></Route>
                 <Route path="/auth/register" element={<RegisterView />}></Route>
                 <Route path="/auth/confirm-account" element={<ConfirmAccountView />}></Route>
                 <Route path="/auth/request-code" element={<RequestNewCodeView />}></Route>
                 <Route path="/auth/forgot-password" element={<ForgotPasswordView />}></Route>
                 <Route path="/auth/new-password" element={<NewPasswordView />}></Route>
              </Route>
           </Routes>
        </BrowserRouter>
    );
}