export function convertToJson(data: any): string {
  try {
    const parsedData = JSON.parse(data);
    return JSON.stringify(parsedData);
  } catch (error) {
    console.error("Error parsing JSON string:", error);
    return data;
  }
}
