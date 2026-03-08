/**
 * Utility: createPageUrl
 * Maps a page name to a URL path for routing.
 */
export function createPageUrl(pageName) {
    const routes = {
        Dashboard: '/dashboard',
        ScheduleGenerator: '/schedule-generator',
        Faculty: '/faculty',
        Classrooms: '/classrooms',
        Subjects: '/subjects',
        Students: '/students',
        Timetable: '/timetable',
        Substitutions: '/substitutions',
        WorkloadViewer: '/workload-viewer',
        MySchedule: '/my-schedule',
        StudentTimetable: '/student-timetable',
    };
    return routes[pageName] || '/dashboard';
}
