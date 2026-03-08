import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './Layout';
import Dashboard from './pages/Dashboard';
import ScheduleGenerator from './pages/ScheduleGenerator';
import FacultyPage from './pages/Faculty';
import ClassroomsPage from './pages/Classrooms';
import SubjectsPage from './pages/Subjects';
import StudentsPage from './pages/Students';
import TimetablePage from './pages/Timetable';
import SubstitutionsPage from './pages/Substitutions';
import WorkloadViewer from './pages/WorkloadViewer';
import MySchedulePage from './pages/MySchedule';
import StudentTimetablePage from './pages/StudentTimetable';

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
            <Route path="/schedule-generator" element={<Layout><ScheduleGenerator /></Layout>} />
            <Route path="/faculty" element={<Layout><FacultyPage /></Layout>} />
            <Route path="/classrooms" element={<Layout><ClassroomsPage /></Layout>} />
            <Route path="/subjects" element={<Layout><SubjectsPage /></Layout>} />
            <Route path="/students" element={<Layout><StudentsPage /></Layout>} />
            <Route path="/timetable" element={<Layout><TimetablePage /></Layout>} />
            <Route path="/substitutions" element={<Layout><SubstitutionsPage /></Layout>} />
            <Route path="/workload-viewer" element={<Layout><WorkloadViewer /></Layout>} />
            <Route path="/my-schedule" element={<Layout><MySchedulePage /></Layout>} />
            <Route path="/student-timetable" element={<Layout><StudentTimetablePage /></Layout>} />
        </Routes>
    );
}
