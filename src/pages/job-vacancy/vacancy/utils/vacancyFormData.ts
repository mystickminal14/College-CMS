import type { CreateVacancyPayload } from "../model/VacancyModel";

// Uploads of up to 10MB can outlast the API client's default timeout.
export const FILE_UPLOAD_TIMEOUT = 120000;

// Null and undefined become "", which the API reads as an empty value.
export const toVacancyFormData = (
  { descriptionFile, ...fields }: CreateVacancyPayload
): FormData => {
  const formData = new FormData();
  Object.entries(fields).forEach(([key, value]) => formData.append(key, String(value ?? "")));
  if (descriptionFile) formData.append("descriptionFile", descriptionFile);
  return formData;
};
