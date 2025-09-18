import axios from 'axios';
import { BaseUrl } from 'BaseUrl';

// export const fetchUpSkillsCategories = async (headers) => {
//   return await axios({
//     method: 'GET',
//     url: `${BaseUrl}/upskillcategory/v1/getAllUpskillCategoryByPagination/{pageNumber}/{pageSize}?pageNumber=0&pageSize=10`,
//     headers: headers
//   });
// };
export const fetchUpSkillsCategories = async (headers) => {
  return await axios({
    method: 'GET',
    url: `${BaseUrl}/upskillcategory/v1/getAllUpskillCategoryByPagination/{pageNumber}/{pageSize}?pageNumber=0&pageSize=1000`,
    headers: headers
  });
};

export const fetchUpSkillsCourses = async (headers) => {
  return await axios({
    method: 'GET',
    url: `${BaseUrl}/upskillcourse/v1/getAllUpskillCoursesByPagination/{pageNumber}/{pageSize}?pageNumber=0&pageSize=10`,
    headers: headers
  });
};
export const fetchUpSkillsModules = async (headers) => {
  return await axios({
    method: 'GET',
    url: `${BaseUrl}/upskillmodule/v1/getAllUpskillModulesByPagination/{pageNumber}/{pageSize}?pageNumber=0&pageSize=10`,
    headers: headers
  });
};
export const fetchUpSkillsTopics = async (headers) => {
  return await axios({
    method: 'GET',
    url: `${BaseUrl}/upskilltopic/v1/getAllUpskillTopicsByPagination/{pageNumber}/{pageSize}?pageNumber=0&pageSize=10`,
    headers: headers
  });
};

export const fetchCategoryById = async (headers, categoryId) => {
  return await axios({
    method: 'GET',
    url: `${BaseUrl}/upskillcategory/v1/getUpskillCategoryByCategoryId/{categoryId}?categoryId=${categoryId}`,
    headers: headers
  });
};

export const fetchCourseByCourseId = async (headers, courseId) => {
  return await axios({
    method: 'GET',
    url: `${BaseUrl}/upskillcourse/v1/getUpskillCourseByCourseId/{courseId}?courseId=${courseId}`,
    headers: headers
  });
};
export const fetchModulesByCourseId = async (headers, courseId) => {
  return await axios({
    method: 'GET',
    url: `${BaseUrl}/upskillmodule/v1/getUpskillModulesByCourseId/{courseId}?courseId=${courseId}`,
    headers: headers
  });
};
export const fetchTopicsBymoduleId = async (headers, moduleId) => {
  return await axios({
    method: 'GET',
    url: `${BaseUrl}/upskilltopic/v1/getUpskillTopicsByModuleId/{moduleId}?moduleId=${moduleId}`,
    headers: headers
  });
};


export const createUpskillModule = async (headers, payload) => {
  return await axios({
    method: 'POST',
    url: `${BaseUrl}/upskillmodule/v1/createUpskillModule`,
    headers: headers,
    data: payload
  });
};
export const deleteUpskillModuleById = async (headers, moduleId) => {
  return await axios({
    method: 'DELETE',
    url: `${BaseUrl}/upskillmodule/v1/deleteUpskillModuleById/${moduleId}`,
    headers: headers
  });
};
export const updateUpskillModule = async (headers, payload) => {
  return await axios({
    method: 'PUT',
    url: `${BaseUrl}/upskillmodule/v1/updateUpskillModule`,
    headers: headers,
    data: payload
  });
};
export const createUpskillTopic = async (headers, payload) => {
  return await axios({
    method: 'POST',
    url: `${BaseUrl}/upskilltopic/v1/createUpskillTopic`,
    headers: headers,
    data: payload
  });
};
export const deleteUpskillTopicById = async (headers, topicId) => {
  return await axios({
    method: 'DELETE',
    url: `${BaseUrl}/upskilltopic/v1/deleteUpskillTopicById/${topicId}`,
    headers: headers
  });
};
export const updateUpskillTopic = async (headers, payload) => {
  return await axios({
    method: 'PUT',
    url: `${BaseUrl}/upskilltopic/v1/updateUpskillTopic`,
    headers: headers,
    data: payload
  });
};
export const createUpskillCategory = async (headers, payload) => {
  return await axios({
    method: 'POST',
    url: `${BaseUrl}/upskillcategory/v1/createUpskillCategory`,
    headers: {
      ...headers,
      'Content-Type': 'application/json'
    },
    data: payload
  });
};
export const updateUpskillCategory = async (headers, payload) => {
  return await axios({
    method: 'PUT',
    url: `${BaseUrl}/upskillcategory/v1/updateUpskillCategory`,
    headers: {
      ...headers,
      'Content-Type': 'application/json'
    },
    data: payload
  });
};
export const deleteUpskillCategoryById = async (headers, categoryId) => {
  return await axios({
    method: 'DELETE',
    url: `${BaseUrl}/upskillcategory/v1/deleteUpskillCategoryById/${categoryId}`,
    headers: headers
  });
};
export const createUpskillCourse = async (headers, payload) => {
  return await axios({
    method: 'POST',
    url: `${BaseUrl}/upskillcourse/v1/createUpskillCourse`,
    headers: {
      ...headers,
      'Content-Type': 'application/json'
    },
    data: payload
  });
};

export const updateUpskillCourse = async (headers, payload) => {
  return await axios({
    method: 'PUT',
    url: `${BaseUrl}/upskillcourse/v1/updateUpskillCourse`,
    headers: headers,
    data: payload
  });
};
export const deleteUpskillCourseById = async (headers, courseId) => {
  return await axios({
    method: 'DELETE',
    url: `${BaseUrl}/upskillcourse/v1/deleteUpskillCourseById/${courseId}`,
    headers: headers
  });
};
