import React, { useState, useEffect } from "react";
import { Classroom } from "@/entities/Classroom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2 } from "lucide-react";
import DataUploader from "../components/management/DataUploader";

export default function ClassroomsPage() {
    const [classrooms, setClassrooms] = useState([]);

    useEffect(() => {
        loadClassrooms();
    }, []);

    const loadClassrooms = async () => {
        const data = await Classroom.list();
        setClassrooms(data);
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
                <Building2 /> Classroom Management
            </h1>
            <DataUploader entity={Classroom} onUploadComplete={loadClassrooms} />
            <Card className="clay-card">
                <CardHeader><CardTitle>All Classrooms ({classrooms.length})</CardTitle></CardHeader>
                <CardContent className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {classrooms.length === 0 ? (
                        <div className="col-span-full text-center py-8 text-gray-500">
                            <Building2 className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                            <p>No classrooms found</p>
                            <p className="text-sm">Upload classroom data to get started</p>
                        </div>
                    ) : (
                        classrooms.map(c => (
                            <div key={c.id} className="clay-card p-4 bg-white/50">
                                <p className="font-bold">{c.room_number} <span className="font-normal text-gray-600">({c.building})</span></p>
                                <p className="text-sm">Capacity: {c.capacity}</p>
                                <p className="text-sm">Type: {c.room_type}</p>
                            </div>
                        ))
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
