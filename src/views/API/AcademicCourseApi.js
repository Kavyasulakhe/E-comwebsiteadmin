import axios from 'axios';
import Swal from 'sweetalert2';
import { BaseUrl } from 'BaseUrl';

export const createAcademicCourse = async (data, headers) => {
  try {
    const res = await axios({
      method: 'POST',
      url: `${BaseUrl}/academiccourse/v1/createAcademicCourse`,
      headers,
      data
    });

    if (res.data.responseCode === 201) {
      Swal.fire('Success', 'Academic course added successfully', 'success');
    } else if (res.data.responseCode === 400) {
      Swal.fire('Error', res.data.errorMessage, 'error');
    }

    return res;
  } catch (error) {
    Swal.fire('Error', error.message || 'Something went wrong', 'error');
  }
};

export const deleteAcademicCourseById = async (courseId, headers) => {
  try {
    const res = await axios({
      method: 'DELETE',
      url: `${BaseUrl}/academiccourse/v1/deleteAcademicCourseById/${courseId}`,
      headers
    });

    if (res.data.responseCode === 200) {
      Swal.fire('Deleted', res.data.message, 'success');
    } else if (res.data.responseCode === 400) {
      Swal.fire('Error', res.data.errorMessage, 'error');
    }

    return res;
  } catch (error) {
    Swal.fire('Error', error.message || 'Something went wrong', 'error');
  }
};

export const getAcademicCourseByCourseId = async (courseId, headers) => {
  return await axios({
    method: 'GET',
    url: `${BaseUrl}/academiccourse/v1/getAcademicCourseByCourseId/${courseId}`,
    headers
  });
};

export const getAcademicCoursesByCategoryId = async (categoryId, headers) => {
  return await axios({
    method: 'GET',
    url: `${BaseUrl}/academiccourse/v1/getAcademicCoursesByCategoryId/${categoryId}`,
    headers
  });
};

export const getAllAcademicCourses = async (headers) => {
  return await axios({
    method: 'GET',
    url: `${BaseUrl}/academiccourse/v1/getAllAcademicCourses`,
    headers
  });
};

export const getAllAcademicCoursesByPagination = async (pageNumber, pageSize, headers) => {
  return await axios({
    method: 'GET',
    url: `${BaseUrl}/academiccourse/v1/getAllAcademicCoursesByPagination/${pageNumber}/${pageSize}`,
    headers
  });
};


export const updateAcademicCourse = async (updatedData, headers) => {
  try {
    const res = await axios({
      method: 'PUT',
      url: `${BaseUrl}/academiccourse/v1/updateAcademicCourse`,
      headers,
      data: updatedData
    });

    if (res.data.responseCode === 201) {
      Swal.fire('Success', res.data.message, 'success');
    } else if (res.data.responseCode === 400) {
      Swal.fire('Error', res.data.errorMessage, 'error');
    }

    return res;
  } catch (error) {
    Swal.fire('Error', error.message || 'Something went wrong', 'error');
  }
};
