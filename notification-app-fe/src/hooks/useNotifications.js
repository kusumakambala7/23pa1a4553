import { useState, useEffect } from "react";
import { fetchNotifications } from "../api/notifications";

export function useNotifications(page = 1, filter = null) {  // ✅ accept page & filter
  const [notifications, setNotifications] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await fetchNotifications(page);  // ✅ pass page
        setNotifications(data.notifications ?? []);
        setTotal(data.total ?? data.notifications?.length ?? 0);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [page, filter]);  // ✅ re-fetch when page or filter changes

  const totalPages = Math.ceil(total / 10) || 1;

  return { notifications, total, totalPages, loading, error };
}