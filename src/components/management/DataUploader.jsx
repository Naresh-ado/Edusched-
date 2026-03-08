import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { Upload, FileCheck2, AlertTriangle, Loader2 } from "lucide-react";

export default function DataUploader({ entity, onUploadComplete }) {
    const [isUploading, setIsUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [error, setError] = useState(null);
    const fileInputRef = React.useRef(null);

    const handleFileChange = async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        setIsUploading(true);
        setError(null);
        setProgress(10);

        try {
            setProgress(30);
            // Simulate file processing
            await new Promise(resolve => setTimeout(resolve, 500));

            setProgress(60);
            // Read CSV/Excel file and parse
            const text = await file.text();
            const records = parseCSV(text);

            setProgress(80);
            if (records.length > 0) {
                await entity.bulkCreate(records);
            }

            setProgress(100);
            setTimeout(() => {
                onUploadComplete();
                setIsUploading(false);
                setProgress(0);
            }, 500);

        } catch (e) {
            console.error("Upload failed:", e);
            setError(e.message);
            setIsUploading(false);
            setProgress(0);
        }
    };

    // Simple CSV parser
    function parseCSV(text) {
        const lines = text.trim().split('\n');
        if (lines.length < 2) return [];
        const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
        return lines.slice(1).map(line => {
            const values = line.split(',').map(v => v.trim().replace(/"/g, ''));
            const obj = {};
            headers.forEach((h, i) => {
                obj[h] = values[i] || '';
            });
            return obj;
        });
    }

    return (
        <Card className="clay-card bg-white/60">
            <CardContent className="p-6">
                {isUploading ? (
                    <div className="text-center space-y-4">
                        <Loader2 className="w-8 h-8 mx-auto animate-spin text-blue-500" />
                        <div>
                            <p className="font-semibold text-gray-700 mb-2">Processing file...</p>
                            <Progress value={progress} className="w-full h-2" />
                            <p className="text-xs text-gray-500 mt-1">{progress}% complete</p>
                        </div>
                    </div>
                ) : error ? (
                    <div className="text-center text-red-600 space-y-3">
                        <AlertTriangle className="w-8 h-8 mx-auto" />
                        <div>
                            <p className="font-semibold">Upload Failed</p>
                            <p className="text-sm text-gray-600 mt-1">{error}</p>
                        </div>
                        <Button
                            onClick={() => setError(null)}
                            className="clay-button bg-gradient-to-r from-red-400 to-red-500 text-white hover:from-red-500 hover:to-red-600 px-4 py-2"
                        >
                            Try Again
                        </Button>
                    </div>
                ) : (
                    <div className="text-center space-y-4">
                        <div className="w-12 h-12 mx-auto clay-button bg-gradient-to-r from-blue-400 to-purple-400 text-white rounded-full flex items-center justify-center">
                            <Upload className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-gray-800 mb-2">Bulk Upload Data</h3>
                            <p className="text-sm text-gray-600 mb-4">Import data from CSV files</p>
                        </div>
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            className="hidden"
                            accept=".csv"
                        />
                        <Button
                            onClick={() => fileInputRef.current.click()}
                            className="w-full clay-button bg-gradient-to-r from-blue-400 to-purple-400 text-white hover:from-blue-500 hover:to-purple-500 h-12 font-semibold"
                        >
                            <Upload className="w-4 h-4 mr-2" />
                            Choose File to Upload
                        </Button>
                        <p className="text-xs text-gray-500">
                            Supports CSV (.csv) files
                        </p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
