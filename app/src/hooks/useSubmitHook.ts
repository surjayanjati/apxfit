///// Main functional component for the useSubmitHook-------------------------------------/

import { useState } from "react";

export function useSubmitHook() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<boolean>(false);
    const [data, setData] = useState<any>(null);

    async function submit<T>(callFunctions: (data: any) => Promise<T>, submitData: any): Promise<T | null> {
        setLoading(true);
        setError(null);
        setSuccess(false);

        try {
            const response = await callFunctions(submitData);
            setData(response);
            setSuccess(true);
            return response;
        } catch (err: any) {
            const errorMessage = err?.message || 'An error occurred';
            setError(errorMessage);
            setData(null);
            setSuccess(false);
            throw err;
        } finally {
            setLoading(false);
        }
    }

    return { loading, error, success, data, submit, setLoading };
}
