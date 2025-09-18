import axios from 'axios';
import { BaseUrl } from 'BaseUrl';


export const fetchAcademyCategories = async (headers) => {
  return await axios({
    method: 'GET',
    url: `${BaseUrl}/academiccategory/v1/getAllAcademicCategory`,
    headers: headers
  });
};

export const fetchCategoryById = async (categoryId, headers) => {
  return await axios({
    method: 'GET',
    url: `${BaseUrl}/academiccategory/v1/getAcademicCategoryByCategoryId/${categoryId}`,
    headers: headers
  });
};

export const fetchAcademyCourses = async (headers, pageNumber = 0, pageSize = 10) => {
  return await axios({
    method: 'GET',
    url: `${BaseUrl}/academiccourse/v1/getAllAcademicCoursesByPagination/${pageNumber}/${pageSize}`,
    headers: headers
  });
};


export const fetchAcademyModules = async (headers) => {
  return await axios({
    method: 'GET',
    url: `${BaseUrl}/academicmodule/v1/getAllAcademicModulesByPagination/{pageNumber}/{pageSize}?pageNumber=0&pageSize=10`,
    headers: headers
  });
};

export const fetchAcademyTopics = async (headers) => {
  return await axios({
    method: 'GET',
    url: `${BaseUrl}/academictopic/v1/getAllAcademicTopicsByPagination/{pageNumber}/{pageSize}?pageNumber=0&pageSize=10`,
    headers: headers
  });
};

export const fetchCourseByCategoryId = async (headers, categoryId) => {
  return await axios({
    method: 'GET',
    url: `${BaseUrl}/academiccourse/v1/getAcademicCoursesByCategoryId/${categoryId}`,
    headers: headers
  });
};

export const fetchCourseByCourseId = async (headers, courseId) => {
  return await axios({
    method: 'GET',
    url: `${BaseUrl}/academiccourse/v1/getAcademicCourseByCourseId/${courseId}`,
    headers: headers
  });
};


export const fetchModulesByCourseId = async (headers, courseId) => {
  return await axios({
    method: 'GET',
    url: `${BaseUrl}/academicmodule/v1/getAcademicModulesByCourseId/{courseId}?courseId=${courseId}`,
    headers: headers
  });
};

export const fetchTopicsBymoduleId = async (headers, moduleId) => {
  return await axios({
    method: 'GET',
    url: `${BaseUrl}/academictopic/v1/getAcademicTopicsByModuleId/{moduleId}?moduleId=${moduleId}`,
    headers: headers
  });
};

// Create Academy Category
export const createAcademyCategory = async (headers, payload) => {
  return await axios({
    method: 'POST',
    url: `${BaseUrl}/academiccategory/v1/createAcademicCategory`,
    headers: {
      ...headers,
      'Content-Type': 'application/json'
    },
    data: payload
  });
};
// Delete Academy Category by ID
export const deleteAcademyCategoryById = async (headers, categoryId) => {
  return await axios({
    method: 'DELETE',
    url: `${BaseUrl}/academiccategory/v1/deleteAcademicCategoryById/${categoryId}`,
    headers: headers
  });
};
// Update Academy Category
export const updateAcademyCategory = async (headers, payload) => {
  return await axios({
    method: 'PUT',
    url: `${BaseUrl}/academiccategory/v1/updateAcademicCategory`,
    headers: {
      ...headers,
      'Content-Type': 'application/json'
    },
    data: payload
  });
};
 
export const deleteCourseById = async (headers, courseId) => {
  return await axios({
    method: 'DELETE',
    url: `${BaseUrl}/academiccourse/v1/deleteAcademicCourseById/${courseId}`,
    headers: headers
  });
};

export const updateCourse = async (headers, payload) => {
  return await axios({
    method: 'PUT',
    url: `${BaseUrl}/academiccourse/v1/updateAcademicCourse`,
    headers: {
      ...headers,
      'Content-Type': 'application/json'
    },
    data: payload
  });
};

export const createAcademicModule = async (headers, payload) => {
  return await axios({
    method: 'POST',
    url: `${BaseUrl}/academicmodule/v1/createAcademicModule`,
    headers: {
      ...headers,
      'Content-Type': 'application/json'
    },
    data: payload
  });
};

// *** ADDED updateAcademicModule API ***
export const updateAcademicModule = async (headers, payload) => {
  return await axios({
    method: 'PUT',
    url: `${BaseUrl}/academicmodule/v1/updateAcademicModule`,
    headers: {
      ...headers,
      'Content-Type': 'application/json'
    },
    data: payload
  });
};

export const deleteAcademicModuleById = async (headers, moduleId) => {
  return await axios({
    method: 'DELETE',
    url: `${BaseUrl}/academicmodule/v1/deleteAcademicModuleById/${moduleId}`,
    headers: headers
  });
};

export const createAcademicTopic = async (headers, payload) => {
  return await axios({
    method: 'POST',
    url: `${BaseUrl}/academictopic/v1/createAcademicTopic`,
    headers: {
      ...headers,
      'Content-Type': 'application/json'
    },
    data: payload
  });
};

export const deleteAcademicTopicById = async (headers, topicId) => {
  return await axios({
    method: 'DELETE',
    url: `${BaseUrl}/academictopic/v1/deleteAcademicTopicById/${topicId}`,
    headers: headers
  });
};
export const updateAcademicTopic = async (headers, topicPayload) => {
  return await axios({
    method: 'PUT',
    url: `${BaseUrl}/academictopic/v1/updateAcademicTopic`,
    data: topicPayload,
    headers: headers
  });
};
//academic course create
export const createAcademicCourse = async (headers, payload) => {
  return await axios({
    method: 'POST',
    url: `${BaseUrl}/academiccourse/v1/createAcademicCourse`,
    headers: headers,
    data: payload
  });
};

//update academic course
export const updateAcademicCourse = async (headers, payload) => {
  return await axios({
    method: 'PUT',
    url: `${BaseUrl}/academiccourse/v1/updateAcademicCourse`,
    headers: headers,
    data: payload
  });
};
//delete academic course
export const deleteAcademicCourseById = async (headers, courseId) => {
  return await axios({
    method: 'DELETE',
    url: `${BaseUrl}/academiccourse/v1/deleteAcademicCourseById/${courseId}`,
    headers: headers
  });
};


