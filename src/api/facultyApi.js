const BASE_URL = import.meta.env.VITE_API_URL;

export const fetchFacultyProfile = async (email) => {
    const response = await fetch(`${BASE_URL}/faculty/profile?email=${encodeURIComponent(email)}`);
    if (!response.ok) {
        throw new Error(response.status === 404 ? 'Faculty member not found' : 'Server error');
    }
    return response.json();
};