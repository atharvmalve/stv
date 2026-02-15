import { FormData } from '../types';

/**
 * Simulates submitting data to the Google Sheet.
 * Note: Direct client-side writing to a Google Sheet without auth is restricted by CORS and security.
 * In a real production environment, this would hit a backend proxy or a Google Apps Script Web App.
 */
export const submitRequestAccess = async (data: FormData): Promise<boolean> => {
  try {
    const formBody = new URLSearchParams({
      name: data.name,
      linkedin: data.linkedin,
      email: data.email,
    }).toString();

    const response = await fetch(
      "https://script.google.com/macros/s/AKfycbzO20ZiU-WDqwZLWOjtRGRjyBSyN1h0-Bz7rYA43NQYlA1t-Rln2fhsRjSVf0XI-JEyyQ/exec",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formBody,
      }
    );

    const result = await response.json();
    return result.success;
  } catch (error) {
    console.error("Submission failed:", error);
    return false;
  }
};


