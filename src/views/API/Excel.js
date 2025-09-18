import axios from 'axios';
import { BaseUrl } from 'BaseUrl'; // adjust as per your project

export const uploadMCQFile = async (headers, file) => {
  const formData = new FormData();
  formData.append("file", file);

  return await axios({
    method: 'POST',
    url: `${BaseUrl}/mcqfile/v1/uploadMCQFile`,
    data: formData,
    headers: {
      ...headers,
      'Content-Type': 'multipart/form-data'
    }
  });
};

export const getAllMCQs = async (headers) => {
  return await axios({
    method: 'GET',
    url: `${BaseUrl}/mcqfile/v1/getAllMCQs`,
    headers: headers
  });
};