import {Routes, Route} from "react-router-dom";
import Login from "./pages/login"
import StudentDashboard from "./pages/studentDashboard";
import CompanyDashboard from "./pages/companyDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Applications from "./pages/Applications";
import Jobs from "./pages/Jobs";
import MyJobs from "./pages/MyJobs";
import Profile from "./pages/Profile";
import Stats from "./pages/Stats";
import ResumeUpload from "./pages/ResumeUpload";
import ViewResume from "./pages/ViewResume";
import ChangePassword from "./pages/ChangePassword";
import Notifications from "./pages/Notifications";
import ApplicationTimeline from "./pages/ApplicationTimeline";
import ScheduleInterview from "./pages/ScheduleInterview";
import MyInterviews from "./pages/MyInterviews";
import RecommendedJobs from "./pages/RecommendedJobs";
import Register from "./pages/Register";
import CompanyRegister from "./pages/CompanyRegister";

function App(){
  return (
      <Routes>
        <Route path="/" element={<Login />}/>
        <Route path="/login" element={<Login />}/>
        <Route path="/student" element={<ProtectedRoute allowedRole="student"><StudentDashboard/></ProtectedRoute>}/>
        <Route path="/company" element={<ProtectedRoute allowedRole="company"><CompanyDashboard/></ProtectedRoute>}/>
        <Route path="/applications" element={<ProtectedRoute allowedRole="student"><Applications/></ProtectedRoute>}/>
        <Route path="/jobs" element={<Jobs/>}/>
        <Route path="/my-jobs" element={<ProtectedRoute allowedRole="company"><MyJobs/></ProtectedRoute>}/>
        <Route path="/profile" element={<ProtectedRoute><Profile/></ProtectedRoute>}/>
        <Route path="/stats" element={<ProtectedRoute><Stats/></ProtectedRoute>}/>
        <Route path="/resume" element={<ProtectedRoute allowedRole="student"><ResumeUpload/></ProtectedRoute>}/>
        <Route path="/my-resume" element={<ProtectedRoute allowedRole="student"><ViewResume/></ProtectedRoute>}/>
        <Route path="/change-password" element={<ProtectedRoute><ChangePassword/></ProtectedRoute>}/>
        <Route path="/notifications" element={<ProtectedRoute><Notifications/></ProtectedRoute>}/>
        <Route path="/timeline/:id" element={<ProtectedRoute><ApplicationTimeline/></ProtectedRoute>}/>
        <Route path="/schedule-interview/:id" element={<ProtectedRoute><ScheduleInterview/></ProtectedRoute>}/>
        <Route path="/my-interviews" element={<ProtectedRoute><MyInterviews/></ProtectedRoute>}/>
        <Route path="/recommended-jobs" element ={<ProtectedRoute><RecommendedJobs/></ProtectedRoute>}/>
        <Route path="/register" element={<Register />}/>
        <Route path="/company-register" element={<CompanyRegister />}/>
      </Routes>
  );
}

export default App;