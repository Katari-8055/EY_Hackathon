const BASE_URL = "http://localhost:9008";

export async function applyLoan(data) {
  const res = await fetch(`${BASE_URL}/apply-loan`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function uploadAadhaar(formData) {
  const res = await fetch("http://localhost:9004/verify/aadhaar", {
    method: "POST",
    body: formData,
  });
  return res.json();
}
