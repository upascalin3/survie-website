
import axios from 'axios';

export async function registerHospital(data: any, files: File[]) {
  const formData = new FormData();

  // Log form data
  console.log("Form data to send:", data);
  for (const [key, value] of Object.entries(data)) {
    const formattedValue =
      value === undefined || value === null
        ? ''
        : typeof value === 'object'
        ? JSON.stringify(value)
        : String(value);
    formData.append(key, formattedValue);
    console.log(`Appending to FormData: ${key} = ${formattedValue}`);
  }

  // Log files
  console.log(`Files to send: ${files.map(f => f.name).join(', ')}`);
  files.forEach((file, index) => {
    formData.append('files', file, file.name.includes('ministry') ? `ministry_${file.name}` : file.name);
  });

  try {
    const response = await axios.post('http://localhost:5000/api/register-hospital', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    console.log("API response:", response.data);
    return response.data;
  } catch (error: any) {
    console.error("Error sending data to backend:", error.message);
    if (error.response) {
      console.error("Response error:", error.response.data);
      throw new Error(error.response.data.error || 'Failed to register hospital');
    } else if (error.request) {
      console.error("No response received:", error.request);
      throw new Error('No response from server');
    } else {
      console.error("Request setup error:", error.message);
      throw new Error('Failed to set up request');
    }
  }
}
