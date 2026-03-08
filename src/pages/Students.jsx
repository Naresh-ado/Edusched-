import React, { useState, useEffect, useCallback } from "react";
import { Student } from "@/entities/Student";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap } from "lucide-react";
import DataUploader from "../components/management/DataUploader";
import { useAppContext } from "../components/AppContext";

export default function StudentsPage() {
    const { selectedDepartment, selectedSemester, selectedSection } = useAppContext();
    const [students, setStudents] = useState([]);

    const loadStudents = useCallback(async () => {
        if (selectedDepartment && selectedSemester && selectedSection) {
            const data = await Student.filter({
                department: selectedDepartment,
                semester: selectedSemester,
                section: selectedSection
            });
            setStudents(data);
        } else {
            setStudents([]);
        }
    }, [selectedDepartment, selectedSemester, selectedSection]);

    useEffect(() => {
        loadStudents();
    }, [loadStudents]);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
                <GraduationCap className="w-8 h-8 text-teal-600" />
                Student Management for {selectedDepartment || "..."} - {selectedSemester || "..."} - Section {selectedSection || "..."}
            </h1>

            <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <Card className="clay-card">
                        <CardHeader>
                            <CardTitle className="text-gray-800">All Students ({students.length})</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                {students.length === 0 ? (
                                    <div className="text-center py-8 text-gray-500">
                                        <GraduationCap className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                                        <p>
                                            {selectedDepartment && selectedSemester && selectedSection
                                                ? "No students found for the selected criteria."
                                                : "Please select a Department, Semester, and Section to view students."}
                                        </p>
                                        <p className="text-sm">Upload student data to get started</p>
                                    </div>
                                ) : (
                                    students.map(s => (
                                        <div key={s.id} className="clay-card p-3 bg-white/50 hover:bg-white/70 transition-all duration-200">
                                            <div className="flex justify-between items-center">
                                                <div>
                                                    <p className="font-semibold text-gray-800">{s.name}</p>
                                                    <p className="text-sm text-gray-600">{s.email}</p>
                                                    <p className="text-xs text-teal-600 mt-1">
                                                        Batch: {s.student_batch} | Phone: {s.phone_number || 'Not provided'}
                                                    </p>
                                                </div>
                                                <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center">
                                                    <GraduationCap className="w-5 h-5 text-teal-600" />
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>
                <div>
                    <DataUploader entity={Student} onUploadComplete={loadStudents} />
                    <p className="text-xs text-gray-500 mt-2 bg-yellow-50 p-3 rounded-lg">
                        💡 <strong>Tip:</strong> Ensure uploaded files have 'department', 'semester', and 'section' columns matching the selected filters.
                    </p>
                </div>
            </div>
        </div>
    );
}
