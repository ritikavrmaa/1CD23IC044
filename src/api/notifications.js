const ACCESS_TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJyaXRpa2EuMjNpb3RAY2FtYnJpZGdlLmVkdS5pbiIsImV4cCI6MTc4MjcxODU1MiwiaWF0IjoxNzgyNzE3NjUyLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiMGEwOGI2ZjItNzFkYi00NGFmLTg5YjgtODU3ZmQ1NjIyMTRiIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoicml0aWthIHZlcm1hIiwic3ViIjoiNTNmMzE3M2UtYWM2Ny00NTMyLWE0OTctZTIwMDc4ZmJkY2U5In0sImVtYWlsIjoicml0aWthLjIzaW90QGNhbWJyaWRnZS5lZHUuaW4iLCJuYW1lIjoicml0aWthIHZlcm1hIiwicm9sbE5vIjoiMWNkMjNpYzA0NCIsImFjY2Vzc0NvZGUiOiJBcG5wVG0iLCJjbGllbnRJRCI6IjUzZjMxNzNlLWFjNjctNDUzMi1hNDk3LWUyMDA3OGZiZGNlOSIsImNsaWVudFNlY3JldCI6IkFIQXBta2VUdWNQUnlVWVAifQ.il6v_tJ_XLYRHB6JUXPDL0OBnVeDOnNDL8k6QqVw0fI";

const API_URL = "http://4.224.186.213/evaluation-service/notifications";

export async function fetchNotifications() {
  const response = await fetch(API_URL, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${ACCESS_TOKEN}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch notifications: ${response.status}`);
  }

  const data = await response.json();

  console.log("Notifications API Response:", data);

  return data;
}