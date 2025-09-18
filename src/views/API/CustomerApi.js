import axios from "axios";
import { BaseUrl } from "../../BaseUrl";

// ✅ Axios instance with headers
const user = JSON.parse(sessionStorage.getItem("user"));
const headers = {
  "Content-type": "application/json",
  Authorization: "Bearer " + (user ? user.accessToken : ""),
};

// ✅ Get all customers with pagination (query params)
export const getAllCustomersByPagination = async (pageNumber, pageSize) => {
  try {
    const response = await axios.get(
      `${BaseUrl}/customer/v1/getAllCustomersByPagination/{pageNumber}/{pageSize}?pageNumber=0&pageSize=100`,
      {
        headers,
        params: {
          pageNumber, // backend expects query param
          pageSize,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching customers:", error);
    throw error;
  }
};

// ✅ Get customer by ID (this one is fine)
export const getCustomerByCustomerId = async (customerId) => {
  try {
    const response = await axios.get(
      `${BaseUrl}/customer/v1/getCustomerByCustomerId/${customerId}`,
      { headers }
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching customer:", error);
    throw error;
  }
};
