import { useState } from 'react';

export const useFaculty = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const getProfile = async (email) => {
        if (!email) return;
        setLoading(true);
        setError(null);
        try {
            // Using the exact URL format from your script
            const response = await fetch(`https://admin.nitp.ac.in/api/faculty?type=${email}`);
            if (!response.ok) throw new Error("Faculty profile not found");

            const result = await response.json();
            setData(result);
        } catch (err) {
            setError(err.message);
            setData(null);
        } finally {
            setLoading(false);
        }
    };

    return { data, loading, error, getProfile };
};