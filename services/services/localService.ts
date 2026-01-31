export function generateMorningBriefing(
    patientName: string,
    schedule: string[]
  ): string {
    const greeting = `Good morning ${patientName}.`;
    const reassurance = "You are safe, cared for, and not alone.";
    const plan =
      schedule.length > 0
        ? `Today includes: ${schedule.join(", ")}.`
        : "Today will be calm and unhurried.";
  
    return `${greeting} ${reassurance} ${plan}`;
  }
  export function parseTaskFromText(text: string) {
    const lower = text.toLowerCase();
  
    const type =
      lower.includes("medicine") || lower.includes("pill")
        ? "MEDICINE"
        : lower.includes("eat") || lower.includes("meal")
        ? "MEAL"
        : lower.includes("doctor") || lower.includes("appointment")
        ? "APPOINTMENT"
        : "OTHER";
  
    const timeMatch = text.match(/(\d{1,2}:\d{2}\s?(AM|PM))/i);
  
    return {
      title: text.slice(0, 40),
      description: text,
      time: timeMatch ? timeMatch[1] : "09:00 AM",
      date: new Date().toISOString().split("T")[0],
      type
    };
  }
    