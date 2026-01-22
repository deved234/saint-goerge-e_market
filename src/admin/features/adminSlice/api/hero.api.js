import adminAxios from "../adminAxios";

/* ADD */
export const addHero = (data) => {
  return adminAxios.post(
    "/superadmin/advertisement/store",
    data
  );
};

/* UPDATE */
export const updateHero = (id, data) => {
  data.append("_method", "PUT");

  return adminAxios.post(
    `/superadmin/advertisement/${id}/update`,
    data
  );
};


/* DELETE */
export const deleteHero = (id) => {
  return adminAxios.delete(
    `/superadmin/advertisement/${id}/destroy`
  );
};
