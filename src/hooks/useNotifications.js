import { useState, useEffect } from "react";
import { list, read, remove } from "../api/notifications";

export function useNotifications(filter, page, limit) {
  const [notifications, setNotifications] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchNotifications = async () => {
    setLoading(true);

    const res = await list({
      page,
      limit,
      type: filter === "All" ? null : filter,
    });

    setNotifications(res.notifications || []);
    setTotalPages(res.pagination?.totalPages || 0);

    setLoading(false);
  };

  useEffect(() => {
    fetchNotifications();
  }, [filter, page]);

  const markRead = async (id) => {
    await read(id, true);
    fetchNotifications();
  };

  const deleteNotif = async (id) => {
    await remove(id);
    fetchNotifications();
  };

  return {
    notifications,
    totalPages,
    loading,
    markRead,
    deleteNotif,
  };
}