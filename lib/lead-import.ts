export interface ImportResponse {
    success: boolean;

    total: number;

    imported: number;

    updated: number;

    duplicates: number;

    failed: number;

    error_report_url?: string;
}

export async function importLeads(
    formData: FormData,
): Promise<ImportResponse> {

    const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/leads/import`,
        {
            method: "POST",
            body: formData,
        },
    );

    if (!response.ok) {
        throw new Error(
            "Failed to import leads.",
        );
    }

    return response.json();
}