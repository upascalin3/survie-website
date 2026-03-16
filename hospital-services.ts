// @/hospital-services.ts
import axios from "axios";

const API_URL = "http://localhost:5000/api";

interface HospitalFormData {
  hospitalName: string;
  streetAddress: string;
  city: string;
  state: string;
  zipCode: string;
  latitude: number | null;
  longitude: number | null;
  insuranceAccepted: {
    cbhi: boolean;
    rama: boolean;
    britam: boolean;
    radiant: boolean;
    sanlam: boolean;
    prime: boolean;
    omr: boolean;
    ecm: boolean;
  };
  customInsurances: string[];
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
  approvalNumber: string;
  approvalDate: string;
  expiryDate: string;
  ministryContact: string;
}

interface ApiResponse {
  message: string;
  hospital_id: number;
}

export const registerHospital = async (
  data: HospitalFormData,
  files: File[]
): Promise<ApiResponse> => {
  const formData = new FormData();

  // Append all form fields
  Object.entries(data).forEach(([key, value]) => {
    if (key === "insuranceAccepted") {
      const insuranceData = value as Record<string, boolean>;
      Object.entries(insuranceData).forEach(([insurance, checked]) => {
        formData.append(insurance, String(checked));
      });
    } else if (key === "customInsurances") {
      const custom = value as string[];
      formData.append(key, custom.join(","));
    } else {
      formData.append(key, value !== null && value !== undefined ? String(value) : "");
    }
  });

  // Append files
  files.forEach((file) => {
    formData.append("files", file);
  });

  // Log the FormData contents for debugging
  console.log("FormData contents:");
  for (const [key, value] of formData.entries()) {
    console.log(`${key}: ${value}`);
  }

  try {
    const response = await axios.post<ApiResponse>(
      `${API_URL}/hospital/register`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    console.log("Response from server:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error in registerHospital:", error);
    if (axios.isAxiosError(error)) {
      console.error("Response data:", error.response?.data);
      console.error("Response status:", error.response?.status);
    }
    throw error;
  }
};