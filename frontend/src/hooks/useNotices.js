import { useEffect, useState } from "react";
import { getNotices } from "../services/notices";

function useNotices() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadNotices() {
      try {
        setLoading(true);
        setError("");
        const data = await getNotices();

        if (active) {
          setNotices(data.notices || []);
        }
      } catch (loadError) {
        if (active) {
          setError(loadError.message || "Unable to load notices right now.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadNotices();

    return () => {
      active = false;
    };
  }, []);

  return { notices, loading, error };
}

export default useNotices;
