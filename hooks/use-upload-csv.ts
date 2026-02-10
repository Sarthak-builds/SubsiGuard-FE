'use client';

import { useMutation } from '@tanstack/react-query';
import { uploadFile, ApiError } from '@/lib/api';
import { toast } from 'sonner';

interface UploadResponse {
    file_id: string;
    filename: string;
    preview_rows: Record<string, unknown>[];
    total_rows: number;
}

export function useUploadCsv() {
    return useMutation<UploadResponse, ApiError, File>({
        mutationFn: async (file: File) => {
            // For now, we'll mock the response since the backend might not be ready
            // In a real scenario, this would call uploadFile(file)

            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 1500));

            return {
                file_id: `file_${Date.now()}`,
                filename: file.name,
                preview_rows: Array(5).fill(0).map((_, i) => ({
                    id: i + 1,
                    beneficiary_name: `Beneficiary ${i + 1}`,
                    scheme: 'PM-KISAN',
                    amount: 2000,
                    state: 'Uttar Pradesh',
                    status: 'Pending',
                    risk_score: Math.floor(Math.random() * 100)
                })),
                total_rows: 15420
            };

            // Uncomment when backend is ready:
            // const response = await uploadFile(file);
            // return response as UploadResponse;
        },
        onSuccess: (data) => {
            toast.success('File uploaded successfully', {
                description: `${data.filename} (${data.total_rows} records) ready for analysis.`
            });
        },
        onError: (error) => {
            toast.error('Upload failed', {
                description: error.message
            });
        }
    });
}
