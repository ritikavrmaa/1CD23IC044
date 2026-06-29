import { useState, useEffect } from "react";
import { fetchNotifications } from "../api/notifications";

export function useNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadNotifications() {
      setLoading(true);
      setError("");

      try {
        const data = await fetchNotifications();

        const list = data.notifications || [];

        setNotifications(list);
        setTotal(list.length);
      } catch (err) {
        setError(err.message || "Failed to fetch notifications");
      } finally {
        setLoading(false);
      }
    }

    loadNotifications();
  }, []);

  return {
    notifications,
    total,
    totalPages: Math.ceil(total / 10),
    loading,
    error,
  };
}