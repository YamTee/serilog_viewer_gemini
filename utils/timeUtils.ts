export const convertToIST = (utcTime: string): string => {
    if (!/^\d{2}:\d{2}:\d{2}$/.test(utcTime)) {
        return utcTime; // Return original if format is incorrect
    }
    
    const [hours, minutes, seconds] = utcTime.split(':').map(Number);
    
    // Create a date object with today's date and the UTC time
    const date = new Date();
    date.setUTCHours(hours, minutes, seconds, 0);

    // IST is UTC+5:30
    // Note: JS Date handles the conversion correctly across day boundaries
    const istTime = new Date(date.getTime() + (5.5 * 60 * 60 * 1000));
    
    const istHours = String(istTime.getUTCHours()).padStart(2, '0');
    const istMinutes = String(istTime.getUTCMinutes()).padStart(2, '0');
    const istSeconds = String(istTime.getUTCSeconds()).padStart(2, '0');

    return `${istHours}:${istMinutes}:${istSeconds}`;
};
