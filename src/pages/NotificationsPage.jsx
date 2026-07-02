import { useState } from "react";
import { NotificationFilter } from "../components/NotificationFilter";
import { useNotifications } from "../hooks/useNotifications";

export default function NotificationsPage() {
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);

  const {
    notifications,
    totalPages,
    loading,
    error,
    markRead,
    deleteNotif,
  } = useNotifications(filter, page, 10);

  return (
    <div>
      <h1>Notifications</h1>

      <NotificationFilter
        value={filter}
        onChange={(value) => {
          setFilter(value);
          setPage(1);
        }}
      />

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}

      {!loading &&
        notifications.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid gray",
              margin: "10px",
              padding: "10px",
            }}
          >
            <h3>{item.title}</h3>
            <p>{item.message}</p>
            <small>{item.type}</small>

            <br />

            {!item.isRead && (
              <button onClick={() => markRead(item.id)}>
                Mark Read
              </button>
            )}

            <button onClick={() => deleteNotif(item.id)}>
              Delete
            </button>
          </div>
        ))}

      {totalPages > 1 && (
        <div>
          {[...Array(totalPages)].map((_, i) => (
            <button key={i} onClick={() => setPage(i + 1)}>
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}