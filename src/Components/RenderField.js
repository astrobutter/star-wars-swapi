const renderField = (label, value, format) => {
    if (format == 'date') {
        value = value.toLocaleString("en-IN", {
            timeZone: "Asia/Kolkata",
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
        });
        format = '';
    }
    return (
        <span className="grid grid-cols-[1fr_2fr] sm:grid-cols-[1fr_3fr] gap-2">
            <p className="text-[1rem] font-[500]">{label}: </p>
            <p className="font-[400]">{value}{format ?? format}
            </p>
        </span>
    )
}
export default renderField;