/**
 * Mock Integrations
 * Replaces the platform-specific integrations (InvokeLLM, UploadFile, etc.)
 * with local mock implementations that return sample data.
 */

/**
 * Mock InvokeLLM - generates a realistic schedule response
 */
export async function InvokeLLM({ prompt, response_json_schema }) {
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Generate a mock schedule based on available data
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    const timeSlots = ['09:00-10:00', '10:00-11:00', '11:00-12:00', '14:00-15:00', '15:00-16:00'];

    // Return mock data that matches what the components expect
    return {
        schedule: days.slice(0, 3).map((day, i) => ({
            faculty_id: `faculty_${i}`,
            subject_id: `subject_${i}`,
            classroom_id: `classroom_${i}`,
            day,
            time_slot: timeSlots[i % timeSlots.length],
            conflicts: []
        })),
        optimization_score: 87,
        conflicts_detected: [],
        insights: [
            {
                title: 'Schedule Optimization',
                description: 'The generated schedule has been optimized for minimal conflicts.',
                priority: 'low',
                action: 'Review generated timetable'
            }
        ],
        recommendations: [
            'Consider adding more faculty to reduce workload pressure.',
            'Room utilization can be improved by consolidating lab sessions.'
        ],
        substitutes: [
            { faculty_id: 'sub_1', faculty_name: 'Dr. Substitute', confidence_score: 85 }
        ],
        reschedule_slots: ['Monday 14:00-15:00', 'Wednesday 15:00-16:00']
    };
}

/**
 * Mock UploadFile - simulates file upload
 */
export async function UploadFile({ file }) {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { file_url: `local://${file.name}` };
}

/**
 * Mock ExtractDataFromUploadedFile - simulates data extraction
 */
export async function ExtractDataFromUploadedFile({ file_url, json_schema }) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
        status: 'success',
        output: {
            records: []
        }
    };
}

/**
 * Mock SendEmail - simulates email sending
 */
export async function SendEmail({ to, subject, body }) {
    console.log(`[Mock Email] To: ${to}, Subject: ${subject}`);
    console.log(`[Mock Email] Body: ${body}`);
    await new Promise(resolve => setTimeout(resolve, 200));
    return { success: true };
}
