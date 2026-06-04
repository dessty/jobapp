"use client";
import { useState, useEffect } from "react";

export function useApplications() {
  const [applications, setApplications] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("steve_applications");
      if (saved) setApplications(JSON.parse(saved));
    } catch {}
    setLoaded(true);
  }, []);

  const save = (apps) => {
    setApplications(apps);
    try {
      localStorage.setItem("steve_applications", JSON.stringify(apps));
    } catch {}
  };

  const addApplication = (app) => save([app, ...applications]);

  const updateApplication = (id, updates) =>
    save(applications.map((a) => (a.id === id ? { ...a, ...updates } : a)));

  const deleteApplication = (id) =>
    save(applications.filter((a) => a.id !== id));

  return { applications, loaded, addApplication, updateApplication, deleteApplication };
}
