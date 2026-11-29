import apiClient from "./apiClient.js";

const reservationService = {
  create:            (data) => apiClient.post("/reservations", data),
  getMyReservations: ()     => apiClient.get("/reservations/my"),
  getMy:             ()     => apiClient.get("/reservations/my"),
};

export default reservationService;
