"use client";

import type React from "react";
import { useState, useRef, useCallback, useEffect } from "react";
import Script from "next/script";
import { Search, X } from "lucide-react";

interface HospitalInfoFormProps {
  onNext: (data: any, files: File[]) => void;
}

interface InsuranceAccepted {
  cbhi: boolean;
  rama: boolean;
  britam: boolean;
  radiant: boolean;
  sanlam: boolean;
  prime: boolean;
  omr: boolean;
  ecm: boolean;
}

interface UploadedFile {
  file: File;
  url: string;
}

interface InsuranceAttachment {
  name: string;
  files: UploadedFile[];
}

const MAX_FILES = 6;
const MAX_INSURANCE_ATTACHMENTS = 10;

declare global {
  interface Window {
    google: any;
  }
}

export function HospitalInfoForm({ onNext }: HospitalInfoFormProps) {
  const [formData, setFormData] = useState({
    hospitalName: "",
    streetAddress: "",
    city: "",
    state: "",
    zipCode: "",
    latitude: null as number | null,
    longitude: null as number | null,
    insuranceAccepted: {
      cbhi: false,
      rama: false,
      britam: false,
      radiant: false,
      sanlam: false,
      prime: false,
      omr: false,
      ecm: false,
    } as InsuranceAccepted,
  });

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isOtherChecked, setIsOtherChecked] = useState(false);
  const [otherInsurance, setOtherInsurance] = useState<string>("");
  const [customInsurances, setCustomInsurances] = useState<string[]>([]);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [insuranceAttachments, setInsuranceAttachments] = useState<InsuranceAttachment[]>([]);
  const [newAttachmentName, setNewAttachmentName] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mapError, setMapError] = useState<string | null>(null);

  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<google.maps.Map | null>(null);
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const markerRef = useRef<google.maps.Marker | null>(null);

  // Replace with your Google Maps API key
  const apiKey: string = "AIzaSyDYv8vuhD6Yvs_jKpeSFVaxj8XsWFAaaLY";

  const initMap = useCallback(() => {
    if (!window.google || !mapRef.current) {
      setMapError("Google Maps API failed to load or map container is missing.");
      return;
    }

    try {
      mapInstance.current = new window.google.maps.Map(mapRef.current, {
        center: { lat: -1.9403, lng: 29.8739 }, // Default center (Rwanda)
        zoom: 8,
        mapTypeId: window.google.maps.MapTypeId.ROADMAP,
      });

      const input = document.getElementById("map-search") as HTMLInputElement;
      if (!input) {
        setMapError("Search input element not found.");
        return;
      }

      autocompleteRef.current = new window.google.maps.places.Autocomplete(input);

      const autocomplete = autocompleteRef.current;
      autocomplete?.addListener("place_changed", () => {
        const place = autocomplete?.getPlace();

        if (place?.geometry && place.geometry.location) {
          const location = place.geometry.location;
          const lat = location.lat();
          const lng = location.lng();

          setFormData((prev) => ({
            ...prev,
            latitude: lat,
            longitude: lng,
            hospitalName: place.name || prev.hospitalName,
            streetAddress: place.formatted_address || prev.streetAddress,
          }));

          mapInstance.current?.setCenter({ lat, lng });
          mapInstance.current?.setZoom(15);

          if (markerRef.current) {
            markerRef.current.setMap(null);
          }

          markerRef.current = new window.google.maps.Marker({
            position: { lat, lng },
            map: mapInstance.current,
            title: place.name,
          });
        } else {
          setMapError("No geometry available for the selected place.");
        }
      });

      mapInstance.current?.addListener("click", (e: google.maps.MapMouseEvent) => {
        if (e.latLng) {
          const lat = e.latLng.lat();
          const lng = e.latLng.lng();

          setFormData((prev) => ({
            ...prev,
            latitude: lat,
            longitude: lng,
          }));

          if (markerRef.current) {
            markerRef.current.setMap(null);
          }

          markerRef.current = new window.google.maps.Marker({
            position: { lat, lng },
            map: mapInstance.current,
            title: "Selected Location",
          });

          mapInstance.current?.panTo({ lat, lng });
        } else {
          setMapError("No coordinates available for this click event.");
        }
      });
    } catch (err) {
      setMapError("Failed to initialize map: " + (err instanceof Error ? err.message : "Unknown error"));
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      if (name === "other") {
        setIsOtherChecked(checked);
      } else {
        setFormData((prev) => ({
          ...prev,
          insuranceAccepted: {
            ...prev.insuranceAccepted,
            [name]: checked,
          },
        }));
      }
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleOtherInsuranceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setOtherInsurance(e.target.value);
  };

  const handleOtherInsuranceSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && otherInsurance.trim()) {
      e.preventDefault();
      setCustomInsurances((prev) => [...prev, otherInsurance.trim()]);
      setOtherInsurance("");
    }
  };

  const removeCustomInsurance = (index: number) => {
    setCustomInsurances((prev) => prev.filter((_, i) => i !== index));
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

  const handleInsuranceAttachmentNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewAttachmentName(e.target.value);
  };

  const addInsuranceAttachment = () => {
    if (newAttachmentName.trim() && insuranceAttachments.length < MAX_INSURANCE_ATTACHMENTS) {
      setInsuranceAttachments((prev) => [
        ...prev,
        { name: newAttachmentName.trim(), files: [] },
      ]);
      setNewAttachmentName("");
    }
  };

  const removeInsuranceAttachment = (index: number) => {
    setInsuranceAttachments((prev) => {
      const newAttachments = [...prev];
      newAttachments[index].files.forEach((file) => URL.revokeObjectURL(file.url));
      newAttachments.splice(index, 1);
      return newAttachments;
    });
  };

  const handleInsuranceFileChange = (
    attachmentIndex: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      addInsuranceFiles(attachmentIndex, newFiles);
    }
  };

  const handleInsuranceDrop = (
    attachmentIndex: number,
    e: React.DragEvent<HTMLDivElement>
  ) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files) {
      const newFiles = Array.from(e.dataTransfer.files);
      addInsuranceFiles(attachmentIndex, newFiles);
    }
  };

  const addInsuranceFiles = (attachmentIndex: number, newFiles: File[]) => {
    setInsuranceAttachments((prev) => {
      const newAttachments = [...prev];
      const attachment = newAttachments[attachmentIndex];
      const remainingSlots = MAX_FILES - attachment.files.length;
      const filesToAdd = newFiles.slice(0, remainingSlots);

      const newUploadedFiles = filesToAdd.map((file) => ({
        file,
        url: URL.createObjectURL(file),
      }));

      attachment.files = [...attachment.files, ...newUploadedFiles];
      return newAttachments;
    });
  };

  const removeInsuranceFile = (attachmentIndex: number, fileIndex: number) => {
    setInsuranceAttachments((prev) => {
      const newAttachments = [...prev];
      const attachment = newAttachments[attachmentIndex];
      URL.revokeObjectURL(attachment.files[fileIndex].url);
      attachment.files = attachment.files.filter((_, i) => i !== fileIndex);
      return newAttachments;
    });
  };

  useEffect(() => {
    return () => {
      uploadedFiles.forEach((file) => URL.revokeObjectURL(file.url));
      insuranceAttachments.forEach((attachment) =>
        attachment.files.forEach((file) => URL.revokeObjectURL(file.url))
      );
    };
  }, [uploadedFiles, insuranceAttachments]);

  const handleSearch = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      if (
        !formData.hospitalName ||
        !formData.streetAddress ||
        !formData.city ||
        !formData.state ||
        !formData.zipCode
      ) {
        throw new Error("All required fields must be filled.");
      }

      const insuranceFiles: File[] = [];
      insuranceAttachments.forEach((attachment) => {
        attachment.files.forEach((file) => {
          insuranceFiles.push(file.file);
        });
      });

      const allFiles: File[] = [
        ...uploadedFiles.map((uf) => uf.file),
        ...insuranceFiles,
      ];

      const submissionData = {
        hospitalName: formData.hospitalName,
        streetAddress: formData.streetAddress,
        city: formData.city,
        state: formData.state,
        zipCode: formData.zipCode,
        latitude: formData.latitude,
        longitude: formData.longitude,
        insuranceAccepted: formData.insuranceAccepted,
        customInsurances,
      };

      onNext(submissionData, allFiles);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An unexpected error occurred";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Script
        src={`https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`}
        strategy="afterInteractive"
        onLoad={initMap}
        onError={() => setMapError("Failed to load Google Maps API. Please check your API key or network connection.")}
      />
      <div className="space-y-6">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
            {error}
          </div>
        )}
        {mapError && (
          <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded relative">
            {mapError}
          </div>
        )}

        <div>
          <label
            htmlFor="hospitalName"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Hospital Name
          </label>
          <input
            type="text"
            id="hospitalName"
            name="hospitalName"
            value={formData.hospitalName}
            onChange={handleChange}
            placeholder="Enter hospital name"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500 text-gray-900"
            required
            disabled={isLoading}
          />
        </div>

        <div>
          <h3 className="text-lg font-medium text-gray-800 mb-2">
            Hospital Location
          </h3>
          <div className="space-y-4">
            <div>
              <label
                htmlFor="streetAddress"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Street Address
              </label>
              <input
                type="text"
                id="streetAddress"
                name="streetAddress"
                value={formData.streetAddress}
                onChange={handleChange}
                placeholder="Enter street address"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500 text-gray-900"
                required
                disabled={isLoading}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="city"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  City
                </label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="City"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500 text-gray-900"
                  required
                  disabled={isLoading}
                />
              </div>

              <div>
                <label
                  htmlFor="state"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  State/Province
                </label>
                <input
                  type="text"
                  id="state"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="State"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500 text-gray-900"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="zipCode"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                ZIP/Postal Code
              </label>
              <input
                type="text"
                id="zipCode"
                name="zipCode"
                value={formData.zipCode}
                onChange={handleChange}
                placeholder="ZIP code"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500 text-gray-900"
                required
                disabled={isLoading}
              />
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium text-gray-800 mb-2">
            Location on Map
          </h3>
          <div className="mb-4">
            <div className="relative">
              <input
                type="text"
                id="map-search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for any location"
                className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500 text-gray-900 placeholder-gray-500"
                disabled={isLoading}
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <button
                type="button"
                onClick={handleSearch}
                className="absolute inset-y-0 right-0 px-3 py-2 bg-gray-800 text-white rounded-r-md hover:bg-gray-700"
                disabled={isLoading}
              >
                Search
              </button>
            </div>
          </div>

          <div className="h-64 bg-gray-100 rounded-md overflow-hidden relative">
            {mapError ? (
              <div className="w-full h-full flex items-center justify-center text-red-500">
                {mapError}
              </div>
            ) : (
              <div ref={mapRef} className="w-full h-full" />
            )}
          </div>

          {formData.latitude && formData.longitude && !mapError && (
            <div className="mt-2 text-sm text-gray-500">
              Selected Coordinates: Latitude: {formData.latitude.toFixed(6)},
              Longitude: {formData.longitude.toFixed(6)}
            </div>
          )}
          <p className="text-sm text-gray-500 mt-2">
            Search for any location or click on the map to select a custom
            location
          </p>
        </div>

        <div>
          <h3 className="text-lg font-medium text-gray-800 mb-2">
            Insurance Accepted
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {Object.entries(formData.insuranceAccepted).map(([key, value]) => (
              <div key={key} className="flex items-center">
                <input
                  type="checkbox"
                  id={key}
                  name={key}
                  checked={value}
                  onChange={handleChange}
                  className="h-4 w-4 text-teal-500 focus:ring-teal-500 border-gray-300 rounded"
                  disabled={isLoading}
                />
                <label
                  htmlFor={key}
                  className="ml-2 block text-sm text-gray-700"
                >
                  {key === "cbhi"
                    ? "CBHI (Mutuelle de Santé)"
                    : key === "rama"
                    ? "RAMA (RSSB)"
                    : key === "britam"
                    ? "Britam Insurance"
                    : key === "radiant"
                    ? "Radiant Insurance"
                    : key === "sanlam"
                    ? "Sanlam Insurance"
                    : key === "prime"
                    ? "Prime Insurance"
                    : key === "omr"
                    ? "OMR (Old Mutual Rwanda)"
                    : "ECM (Eden Care Medical)"}
                </label>
              </div>
            ))}

            <div className="flex items-center">
              <input
                type="checkbox"
                id="other"
                name="other"
                checked={isOtherChecked}
                onChange={handleChange}
                className="h-4 w-4 text-teal-500 focus:ring-teal-500 border-gray-300 rounded"
                disabled={isLoading}
              />
              <label
                htmlFor="other"
                className="ml-2 block text-sm text-gray-700"
              >
                Other
              </label>
            </div>
          </div>

          {isOtherChecked && (
            <div className="mt-4">
              <input
                type="text"
                value={otherInsurance}
                onChange={handleOtherInsuranceChange}
                onKeyDown={handleOtherInsuranceSubmit}
                placeholder="Enter custom insurance and press Enter"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500 text-gray-900 placeholder-gray-500"
                disabled={isLoading}
              />
              {customInsurances.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {customInsurances.map((insurance, index) => (
                    <div
                      key={index}
                      className="flex items-center bg-gray-100 px-2 py-1 rounded-md text-sm text-gray-700"
                    >
                      {insurance}
                      <button
                        type="button"
                        onClick={() => removeCustomInsurance(index)}
                        className="ml-2 text-red-500 hover:text-red-700"
                        disabled={isLoading}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <div>
          <h3 className="text-lg font-medium text-gray-800 mb-2">
            Hospital Documents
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
              multiple
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
              onChange={handleFileChange}
              className="hidden"
              disabled={uploadedFiles.length >= MAX_FILES || isLoading}
            />
            <div>
              <div className="flex justify-center mb-4">
                <div className="text-gray-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-12 w-12 mx-auto"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                </div>
              </div>
              <p className="text-lg font-medium text-gray-700 mb-1">
                Upload hospital documents
              </p>
              <p className="text-sm text-gray-500 mb-4">
                Drag and drop files here or click to select (Max {MAX_FILES} files)
              </p>
              <label
                htmlFor="file-upload"
                className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                aria-disabled={uploadedFiles.length >= MAX_FILES || isLoading}
              >
                Select Files
              </label>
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

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={isLoading}
          >
            {isLoading ? "Processing..." : "Next"}
          </button>
        </div>
      </div>
    </form>
  );
}
