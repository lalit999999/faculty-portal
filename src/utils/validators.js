export const isPopulated = (data) => {
    if (data === null || data === undefined) return false;
    if (Array.isArray(data)) return data.length > 0;
    if (typeof data === 'object') {
        return Object.values(data).some(val =>
            val !== null && val !== undefined && val !== '' && (Array.isArray(val) ? val.length > 0 : true)
        );
    }
    return !!data;
};