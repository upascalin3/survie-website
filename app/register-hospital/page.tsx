"use client";

import { useState } from "react";
import { HospitalInfoForm } from "@/components/hospital-registration/hospital-info-form";
import { MainUserForm } from "@/components/hospital-registration/main-user-form";
import { MinistryApprovalForm } from "@/components/hospital-registration/ministry-approval-form";

// Interfaces remain unchanged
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
}

interface UserFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
}

interface MinistryFormData {
  approvalNumber: string;
  approvalDate: string;
  expiryDate: string;
  ministryContact: string;
}

export default function RegisterHospital() {
  const [step, setStep] = useState(1);
  const [hospitalData, setHospitalData] = useState<HospitalFormData | null>(null);
  const [mainUserData, setMainUserData] = useState<UserFormData | null>(null);
  const [ministryData, setMinistryData] = useState<MinistryFormData | null>(null);
  const [hospitalFiles, setHospitalFiles] = useState<File[]>([]);
  const [ministryFiles, setMinistryFiles] = useState<File[]>([]);
  const [registrationComplete, setRegistrationComplete] = useState(false);
  const [registrationError, setRegistrationError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleHospitalInfoSubmit = (data: HospitalFormData, files: File[]) => {
    setHospitalData(data);
    setHospitalFiles(files);
    setStep(2);
  };

  const handleMainUserSubmit = (data: UserFormData) => {
    setMainUserData(data);
    setStep(3);
  };

  const handleMinistryInfoSubmit = (data: MinistryFormData, files: File[]) => {
    setMinistryData(data);
    setMinistryFiles(files);
    setRegistrationComplete(true); // Simply mark as complete without backend submission
  };

  const handleBack = () => {
    if (step > 1 && !isLoading) {
      setStep(step - 1);
    }
  };

  if (registrationComplete) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
          <h2 className="text-2xl font-bold text-green-800 mb-4">Registration Complete!</h2>
          <p className="text-green-700 mb-6">
            Your hospital information has been collected successfully.
          </p>
          <button
            onClick={() => (window.location.href = "/")}
            className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={isLoading}
          >
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Hospital Registration</h1>

      {registrationError && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 text-red-700">
          <p className="font-medium">Registration Error</p>
          <p>{registrationError}</p>
        </div>
      )}

      <div className="mb-8">
        <div className="flex items-center">
          <div
            className={`flex items-center justify-center w-10 h-10 rounded-full ${
              step >= 1 ? "bg-gray-800 text-white" : "bg-gray-200 text-gray-600"
            }`}
          >
            1
          </div>
          <div
            className={`flex-1 h-1 mx-2 ${step >= 2 ? "bg-gray-800" : "bg-gray-200"}`}
          ></div>
          <div
            className={`flex items-center justify-center w-10 h-10 rounded-full ${
              step >= 2 ? "bg-gray-800 text-white" : "bg-gray-200 text-gray-600"
            }`}
          >
            2
          </div>
          <div
            className={`flex-1 h-1 mx-2 ${step >= 3 ? "bg-gray-800" : "bg-gray-200"}`}
          ></div>
          <div
            className={`flex items-center justify-center w-10 h-10 rounded-full ${
              step >= 3 ? "bg-gray-800 text-white" : "bg-gray-200 text-gray-600"
            }`}
          >
            3
          </div>
        </div>
        <div className="flex justify-between mt-2">
          <div className="text-sm font-medium text-gray-700">Hospital Information</div>
          <div className="text-sm font-medium text-gray-700">Main User</div>
          <div className="text-sm font-medium text-gray-700">Ministry Approval</div>
        </div>
      </div>

      {step === 1 && <HospitalInfoForm onNext={handleHospitalInfoSubmit} />}
      {step === 2 && (
        <MainUserForm onNext={handleMainUserSubmit} onBack={handleBack} />
      )}
      {step === 3 && (
        <MinistryApprovalForm onNext={handleMinistryInfoSubmit} onBack={handleBack} />
      )}
    </div>
  );
}