export const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return dateStr; // Return as-is if not a valid date
    return date.toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
    });
};

export const formatYear = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return isNaN(date.getTime()) ? dateStr : date.getFullYear();
};