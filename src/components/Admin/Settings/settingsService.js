import AxioxInstance from "../../../api/AxioxInstance";

// PROFILE
export const getAdminProfile = () =>
     AxioxInstance.get("/admin/settings/profile");

export const updateAdminProfile = (data) =>
     AxioxInstance.patch("/admin/settings/profile", data);

export const uploadAdminProfileImage = (formData) =>
     AxioxInstance.post("/admin/settings/profile/image", formData);

export const deleteAdminProfileImage = () =>
     AxioxInstance.delete("/admin/settings/profile/image");

// EMAIL CHANGE
export const requestEmailChangeOTP = (data) =>
     AxioxInstance.post("/admin/settings/contact/email/request", data);

export const verifyEmailChangeOTP = (data) =>
     AxioxInstance.post("/admin/settings/contact/email/verify", data);

export const resendEmailChangeOTP = () =>
     AxioxInstance.post("/admin/settings/contact/email/resend");

// PASSWORD
export const changeAdminPassword = (data) =>
     AxioxInstance.post("/admin/settings/change-password", data);

// CUSTOMER SESSIONS
export const getActiveCustomerSessions = () =>
     AxioxInstance.get("/admin/users/sessions/active-sessions");

export const revokeAllCustomerSessions = () =>
     AxioxInstance.delete("/admin/users/sessions");

export const revokeCustomerSession = (userId, sessionId) =>
     AxioxInstance.delete(
          `/admin/users/${userId}/sessions/${encodeURIComponent(sessionId)}`
     );