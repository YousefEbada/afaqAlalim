// import { Switch, Route } from "wouter";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/contexts/language-context";
import { AuthProvider } from "@/contexts/auth-context";
import Landing from "@/pages/landing";
import Home from "@/pages/home";
import Curriculum from "@/pages/curriculum";
import LessonDetail from "@/pages/lesson-detail";
import TeacherDashboard from "@/pages/teacher-dashboard";
import TeacherLessons from "@/pages/teacher-lessons";
import TeacherResources from "@/pages/teacher-resources";
import FileManager from "@/pages/file-manager";
import NotFound from "@/pages/not-found";
import Register from "./pages/register";
import AdminDashboard from "./pages/admin-dashboard";
import ProtectedRoute from "@/components/protectedRoute";
import { HeroSection } from "./components/hero-section";
import TeacherProtectedRoute from "@/components/teacherProtectedRoute";
import AdminProtectedRoute from "@/components/adminProtectedRoute";

function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<Landing />} />
        {/* <Route path="/login" element={<Landing />} /> */}
        <Route path="/register" element={<Register />} />
        <Route path="/curriculum" element={<Curriculum />} />
        <Route path="/curriculum/lesson/:id" element={<LessonDetail />} />
        <Route path="/admin/dashboard" element={
          // <AdminProtectedRoute>
            <AdminDashboard />
          // {/* </AdminProtectedRoute> */}
        } />
        <Route path="/teacher/dashboard" element={
          <TeacherProtectedRoute>
            <TeacherDashboard />
          </TeacherProtectedRoute>
        } />        
        <Route path="/teacher/board" element={
          <TeacherProtectedRoute>
            <TeacherDashboard />
          </TeacherProtectedRoute>
        } />        
        <Route path="/teacher/lessons" element={
          <TeacherProtectedRoute>
            <TeacherLessons />
          </TeacherProtectedRoute>
        } />
        <Route path="/teacher/resources" element={
          <TeacherProtectedRoute>
            <TeacherResources />
          </TeacherProtectedRoute>
        } />
        <Route path="/files" element={<FileManager />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <LanguageProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </LanguageProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
