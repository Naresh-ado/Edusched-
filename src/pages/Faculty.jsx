import React, { useState, useEffect, useCallback } from "react";
import { Faculty } from "@/entities/Faculty";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Users } from "lucide-react";
import DataUploader from "../components/management/DataUploader";
import { useAppContext } from "../components/AppContext";

const FacultyForm = ({ department, onSave }) => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        await Faculty.create({ name, email, department });
        onSave();
        setName("");
        setEmail("");
    };

    return (
        <Card className="clay-card">
            <CardHeader>
                <CardTitle>Add New Faculty to {department}</CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        value={name}
                        onChange={e => setName(e.target.value)}
                        placeholder="Faculty Name"
                        className="w-full p-3 border border-gray-200 rounded-lg bg-white/90 focus:outline-none focus:ring-2 focus:ring-purple-300"
                        required
                    />
                    <input
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="Email Address"
                        type="email"
                        className="w-full p-3 border border-gray-200 rounded-lg bg-white/90 focus:outline-none focus:ring-2 focus:ring-purple-300"
                        required
                    />
                    <Button
                        type="submit"
                        className="w-full clay-button bg-gradient-to-r from-purple-400 to-purple-500 text-white hover:from-purple-500 hover:to-purple-600 h-12 font-semibold"
                    >
                        Add Faculty Member
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
};

export default function FacultyPage() {
    const { selectedDepartment } = useAppContext();
    const [faculty, setFaculty] = useState([]);
    const [showForm, setShowForm] = useState(false);

    const loadFaculty = useCallback(async () => {
        if (selectedDepartment) {
            const data = await Faculty.filter({ department: selectedDepartment });
            setFaculty(data);
            setShowForm(false);
        }
    }, [selectedDepartment]);

    useEffect(() => {
        loadFaculty();
    }, [loadFaculty]);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
                <Users className="w-8 h-8 text-green-600" />
                Faculty Management for {selectedDepartment}
            </h1>

            <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <Card className="clay-card">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle className="text-gray-800">All Faculty Members ({faculty.length})</CardTitle>
                            <Button
                                onClick={() => setShowForm(!showForm)}
                                className="clay-button bg-gradient-to-r from-green-400 to-green-500 text-white hover:from-green-500 hover:to-green-600 px-4 py-2 font-semibold"
                            >
                                <Plus className="w-4 h-4 mr-2" />
                                {showForm ? "Cancel" : "Add Faculty"}
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {faculty.length === 0 ? (
                                    <div className="text-center py-8 text-gray-500">
                                        <Users className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                                        <p>No faculty members found</p>
                                        <p className="text-sm">Add faculty members to get started</p>
                                    </div>
                                ) : (
                                    faculty.map(f => (
                                        <div key={f.id} className="clay-card p-4 bg-white/70 hover:bg-white/80 transition-all duration-200">
                                            <div className="flex justify-between items-center">
                                                <div>
                                                    <p className="font-semibold text-gray-800">{f.name}</p>
                                                    <p className="text-sm text-gray-600">{f.email}</p>
                                                    {f.max_hours_per_week && (
                                                        <p className="text-xs text-purple-600 mt-1">Max: {f.max_hours_per_week} hours/week</p>
                                                    )}
                                                </div>
                                                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                                                    <Users className="w-5 h-5 text-green-600" />
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>
                <div className="space-y-6">
                    {showForm && <FacultyForm department={selectedDepartment} onSave={loadFaculty} />}
                    <DataUploader entity={Faculty} onUploadComplete={loadFaculty} />
                    <p className="text-xs text-gray-500 bg-yellow-50 p-3 rounded-lg">
                        💡 <strong>Tip:</strong> Ensure uploaded files have a 'department' column matching '{selectedDepartment}'.
                    </p>
                </div>
            </div>
        </div>
    );
}
