import axios from "axios";
import { BaseUrl } from 'BaseUrl'; // adjust path

// ✅ Axios instance with headers
const user = JSON.parse(sessionStorage.getItem("user"));
const headers = {
  "Content-Type": "application/json",
  Authorization: "Bearer " + (user ? user.accessToken : ""),
};

// ✅ Fetch all users by pagination
export const getAllUserProfiles = async (pageNumber = 0, pageSize = 10) => {
  try {
    const response = await axios.get(
      `${BaseUrl}/userprofile/v1/getAllUserProfileByPagination/{pageNumber}/{pageSize}?pageNumber=0&pageSize=10`,
      { headers }
    );
    return response.data; // contains content, totalPages, etc.
  } catch (error) {
    console.error("Error fetching user profiles:", error);
    throw error;
  }
};
