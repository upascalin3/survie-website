
"use client";

import { useState, useRef, useEffect } from "react";
import { Calendar, Upload, X } from "lucide-react";

export interface MinistryApprovalFormProps {
  onNext: (data: any, files: File[]) => void;
  onBack: () => void;
}

interface UploadedFile {
  file: File;
  url: string;
}

interface MinistryFormData {
  approvalNumber: string;
  approvalDate: string;
  expiryDate: string;
  ministryContact: string;
}

const MAX_FILES = 3;

export function MinistryApprovalForm({ onNext, onBack }: MinistryApprovalFormProps) {
  const [formData, setFormData] = useState<MinistryFormData>({
    approvalNumber: "",
    approvalDate: "",
    expiryDate: "",
    ministryContact: "",
  });
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      addFiles(newFiles);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files) {
      const newFiles = Array.from(e.dataTransfer.files);
      addFiles(newFiles);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const addFiles = (newFiles: File[]) => {
    const remainingSlots = MAX_FILES - uploadedFiles.length;
    const filesToAdd = newFiles.slice(0, remainingSlots);

    const newUploadedFiles = filesToAdd.map((file) => ({
      file,
      url: URL.createObjectURL(file),
    }));

    setUploadedFiles((prev) => [...prev, ...newUploadedFiles]);
  };

  const removeFile = (index: number) => {
    setUploadedFiles((prev) => {
      const newFiles = prev.filter((_, i) => i !== index);
      URL.revokeObjectURL(prev[index].url);
      return newFiles;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      if (
        !formData.approvalNumber ||
        !formData.approvalDate ||
        !formData.expiryDate ||
        !formData.ministryContact
      ) {
        throw new Error("All fields are required.");
      }

      const approvalDate = new Date(formData.approvalDate);
      const expiryDate = new Date(formData.expiryDate);
      const today = new Date();
      if (isNaN(approvalDate.getTime()) || isNaN(expiryDate.getTime())) {
        throw new Error("Invalid date format.");
      }
      if (approvalDate > today) {
        throw new Error("Approval date cannot be in the future.");
      }
      if (expiryDate <= approvalDate) {
        throw new Error("Expiry date must be after approval date.");
      }

      const files = uploadedFiles.map((uf) => uf.file);

      const submissionData = {
        approvalNumber: formData.approvalNumber,
        approvalDate: formData.approvalDate,
        expiryDate: formData.expiryDate,
        ministryContact: formData.ministryContact,
      };

      onNext(submissionData, files);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An unexpected error occurred";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    return () => {
      uploadedFiles.forEach((file) => URL.revokeObjectURL(file.url));
    };
  }, [uploadedFiles]);

  return (
    <form onSubmit={handleSubmit}>
      <div className="space-y-6">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
            {error}
          </div>
        )}

        <div>
          <h3 className="text-lg font-medium text-gray-800 mb-2">
            Ministry of Health Approval
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Please provide information about your hospital's approval from the
            Ministry of Health.
          </p>
        </div>

        <div>
          <label
            htmlFor="approvalNumber"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Approval Number
          </label>
          <input
            type="text"
            id="approvalNumber"
            name="approvalNumber"
            value={formData.approvalNumber}
            onChange={handleChange}
            placeholder="Enter approval number"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500 text-gray-900"
            required
            disabled={isLoading}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="approvalDate"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Approval Date
            </label>
            <div className="relative">
              <input
                type="date"
                id="approvalDate"
                name="approvalDate"
                value={formData.approvalDate}
                onChange={handleChange}
                className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500 text-gray-900"
                required
                disabled={isLoading}
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Calendar className="h-5 w-5 text-gray-400" />
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor="expiryDate"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Expiry Date
            </label>
            <div className="relative">
              <input
                type="date"
                id="expiryDate"
                name="expiryDate"
                value={formData.expiryDate}
                onChange={handleChange}
                className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500 text-gray-900"
                required
                disabled={isLoading}
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Calendar className="h-5 w-5 text-gray-400" />
              </div>
            </div>
          </div>
        </div>

        <div>
          <label
            htmlFor="ministryContact"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Ministry Contact Person
          </label>
          <input
            type="text"
            id="ministryContact"
            name="ministryContact"
            value={formData.ministryContact}
            onChange={handleChange}
            placeholder="Enter ministry contact person"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500 text-gray-900"
            required
            disabled={isLoading}
          />
        </div>

        <div>
          <h3 className="text-lg font-medium text-gray-800 mb-2">
            Ministry Documents
          </h3>
          <div
            className={`border-2 border-dashed border-gray-300 rounded-md p-6 text-center transition-colors ${
              uploadedFiles.length < MAX_FILES ? "hover:bg-gray-50" : "bg-gray-100"
            }`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
          >
            <input
              type="file"
              id="file-upload"
              ref={fileInputRef}
              multiple
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
              onChange={handleFileChange}
              className="hidden"
              disabled={uploadedFiles.length >= MAX_FILES || isLoading}
            />
            <div>
              <div className="flex justify-center mb-4">
                <Upload className="h-12 w-12 text-gray-400" />
              </div>
              <p className="text-lg font-medium text-gray-700 mb-1">
                Upload ministry documents
              </p>
              <p className="text-sm text-gray-500 mb-4">
                Drag and drop files here or click to select (Max {MAX_FILES} files)
              </p>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploadedFiles.length >= MAX_FILES || isLoading}
                className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Select Files
              </button>
            </div>
          </div>

          {uploadedFiles.length > 0 && (
            <div className="mt-4">
              <h4 className="text-sm font-medium text-gray-700 mb-2">
                Uploaded Files
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {uploadedFiles.map((file, index) => (
                  <div
                    key={index}
                    className="bg-white p-3 rounded-lg shadow-sm border border-gray-200 flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-2">
                      <svg
                        className="h-6 w-6 text-gray-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                      <div className="text-sm">
                        <p className="text-gray-700 font-medium truncate max-w-[150px]">
                          {file.file.name}
                        </p>
                        <p className="text-gray-500">
                          {(file.file.size / 1024).toFixed(1)} KB
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFile(index)}
                      className="text-red-500 hover:text-red-700 p-1"
                      disabled={isLoading}
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
          <p className="text-sm text-gray-500 mt-2">
            Supported formats: PDF, DOC, DOCX, JPG, JPEG, PNG
          </p>
        </div>

        <div className="flex justify-between">
          <button
            type="button"
            onClick={onBack}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={isLoading}
          >
            Back
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={isLoading}
          >
            {isLoading ? "Submitting..." : "Submit"}
          </button>
        </div>
      </div>
    </form>
  );
}
