
import { createContext, useContext, useState, useEffect } from "react";

const ApplicationContext = createContext();

export function ApplicationProvider({ children }) {
  const [applications, setApplications] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("applications"));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const [user, setUser] = useState(() => {
    return localStorage.getItem("trackerUser") || "";
  });

  useEffect(() => {
    localStorage.setItem("applications", JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("trackerUser", user);
    } else {
      localStorage.removeItem("trackerUser");
    }
  }, [user]);

  const addApplication = (data) => {
    setApplications((prev) => [...prev, data]);
  };

  const updateApplication = (id, data) => {
    setApplications((prev) =>
      prev.map((app) =>
        String(app.id) === String(id)
          ? { ...app, ...data }
          : app
      )
    );
  };

  const deleteApplication = (id) => {
    setApplications((prev) =>
      prev.filter((app) => String(app.id) !== String(id))
    );
  };

  return (
    <ApplicationContext.Provider
      value={{
        applications,
        user,
        setUser,
        addApplication,
        updateApplication,
        deleteApplication,
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
}

export function useApplications() {
  return useContext(ApplicationContext);
}
