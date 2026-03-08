import React, { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
    const [selectedDepartment, setSelectedDepartment] = useState('Computer Science');
    const [selectedSemester, setSelectedSemester] = useState('Semester 1');
    const [selectedSection, setSelectedSection] = useState('A');

    // Mock user object for MySchedule page
    const [user] = useState({ email: 'faculty@edusched.com', name: 'Demo User' });
    // User role for StudentTimetable page
    const [userRole] = useState('admin'); // 'admin', 'faculty', or 'student'

    const value = {
        selectedDepartment,
        setSelectedDepartment,
        selectedSemester,
        setSelectedSemester,
        selectedSection,
        setSelectedSection,
        user,
        userRole
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
