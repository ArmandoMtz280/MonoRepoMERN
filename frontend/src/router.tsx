import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import DashboardView from "./views/DashboardView";
import CreateProjectsView from "./views/projects/CreateProjectsView"
import EdithProjectView from "./views/projects/EdithProjectView";
import ProjectDetailsView from "./views/projects/ProjectDetailsView";
import AuthLayout from "./layouts/AuthLayout";
import LoginView from "./views/auth/LoginView";
import RegisterView from "./views/auth/RegisterView";

export default function Router() {
    return(
        <BrowserRouter>
           <Routes>
              <Route element={<AppLayout />}>
                 <Route path="/" element={<DashboardView />} index/>
                 <Route path="/projects/create" element={<CreateProjectsView />}/>
                 <Route path="/projects/:projectId" element={<ProjectDetailsView />}/>
                 <Route path="/projects/:projectId/edit" element={<EdithProjectView />}/>
              </Route>
              <Route element={<AuthLayout />}>
                 <Route path="/auth/login" element={<LoginView />}></Route>
                 <Route path="/auth/register" element={<RegisterView />}></Route>
              </Route>
           </Routes>
        </BrowserRouter>
    );
}