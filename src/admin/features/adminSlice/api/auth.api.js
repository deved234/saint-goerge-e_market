import adminAxios from "../adminAxios";

export const loginAdmin = (data) => {
  return adminAxios.post("/superadmin/login", data);
};

export const logoutAdmin = () => {
  return adminAxios.post("/superadmin/logout");
};


