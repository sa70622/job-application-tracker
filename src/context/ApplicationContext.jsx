
import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const ApplicationContext = createContext();

export function ApplicationProvider({ children }) {
  // Applications data LocalStorage mein automatically save hoga
  const [applications, setApplications] = useLocalStorage(
    "applications",
    []
  );

  // Login user bhi LocalStorage mein save hoga
  const [user, setUser] = useLocalStorage("trackerUser", "");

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
