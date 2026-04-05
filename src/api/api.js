// src/api/api.js

export const sendMessage = async (data) => {
  try {
    console.log("Sending Data:", data);

    // future: connect backend
    return { success: true };
  } catch (error) {
    console.error(error);
    return { success: false };
  }
};