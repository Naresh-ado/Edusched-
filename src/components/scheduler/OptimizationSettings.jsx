import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Settings2 } from "lucide-react";

const semesterOptions = [
    "Semester 1", "Semester 2", "Semester 3", "Semester 4",
    "Semester 5", "Semester 6", "Semester 7", "Semester 8"
];

const departmentOptions = [
    "Computer Science", "Mathematics", "Physics", "Chemistry",
    "Biology", "English", "History", "Economics", "Psychology", "Engineering"
];

export default function OptimizationSettings({ settings, setSettings }) {
    const handleSettingChange = (key, value) => {
        setSettings(prev => ({ ...prev, [key]: value }));
    };

    const handleSemesterChange = (semester, checked) => {
        const newSemesters = checked
            ? [...settings.semesters, semester]
            : settings.semesters.filter(s => s !== semester);
        handleSettingChange('semesters', newSemesters);
    };

    const handleDepartmentChange = (department, checked) => {
        const newDepartments = checked
            ? [...settings.departments, department]
            : settings.departments.filter(d => d !== department);
        handleSettingChange('departments', newDepartments);
    };

    return (
        <Card className="clay-card">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Settings2 className="w-5 h-5 text-purple-600" />
                    Optimization Settings
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <Label className="text-base font-medium">Select Semesters (up to 8)</Label>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                        {semesterOptions.map((semester) => (
                            <div key={semester} className="flex items-center space-x-2">
                                <Checkbox
                                    id={semester}
                                    checked={settings.semesters.includes(semester)}
                                    onCheckedChange={(checked) => handleSemesterChange(semester, checked)}
                                />
                                <Label htmlFor={semester} className="text-sm">{semester}</Label>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <Label className="text-base font-medium">Select Departments</Label>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                        {departmentOptions.map((department) => (
                            <div key={department} className="flex items-center space-x-2">
                                <Checkbox
                                    id={department}
                                    checked={settings.departments.includes(department)}
                                    onCheckedChange={(checked) => handleDepartmentChange(department, checked)}
                                />
                                <Label htmlFor={department} className="text-sm">{department}</Label>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <Label htmlFor="preferences">Prioritize Faculty Preferences</Label>
                            <p className="text-sm text-gray-500">Consider preferred time slots and constraints</p>
                        </div>
                        <Switch
                            id="preferences"
                            checked={settings.prioritizePreferences}
                            onCheckedChange={(checked) => handleSettingChange('prioritizePreferences', checked)}
                        />
                    </div>

                    <div className="flex items-center justify-between">
                        <div>
                            <Label htmlFor="utilization">Maximize Room Utilization</Label>
                            <p className="text-sm text-gray-500">Optimize classroom usage efficiency</p>
                        </div>
                        <Switch
                            id="utilization"
                            checked={settings.maximizeUtilization}
                            onCheckedChange={(checked) => handleSettingChange('maximizeUtilization', checked)}
                        />
                    </div>

                    <div className="flex items-center justify-between">
                        <div>
                            <Label htmlFor="conflicts">Minimize Conflicts</Label>
                            <p className="text-sm text-gray-500">Prioritize conflict-free scheduling</p>
                        </div>
                        <Switch
                            id="conflicts"
                            checked={settings.minimizeConflicts}
                            onCheckedChange={(checked) => handleSettingChange('minimizeConflicts', checked)}
                        />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
