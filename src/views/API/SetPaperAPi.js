import axios from 'axios';
import { BaseUrl } from 'BaseUrl';
import Swal from 'sweetalert2';


// MCQ Category APIS

//todo ==> POST mcqcategory DATA
export const postMcqCategoryData = async (pdata, headers) => {
  try {
    await axios({
      method: 'POST',
      url: `${BaseUrl}/mcacategory/v1/createMCQCategory`,
      headers: headers,
      data: JSON.stringify(pdata)
    }).then(function (res) {
      console.log(res);
      if (res.data.responseCode === 201) {
        // Displaying the success message from the response
        Swal.fire('Success', res.data.message ); 
      } else {
        // Displaying the error message from the response
        Swal.fire('Error', res.data.message || 'Something went wrong', 'error');
      }
    });
  } catch (error) {
    // Handling and displaying the error
    Swal.fire('Error', error.message, 'error');
  }
};


//todo ==> GET mcqcategory DATA
export const fetchMcqCategory = async (headers) => {
  try {
    const response = await axios.get(`${BaseUrl}/mcacategory/v1/getAllMCQCategoryByPagination/{pageNumber}/{pageSize}?pageNumber=0&pageSize=100000`, {
      headers: headers
    });
    return response.data; 
  } catch (error) {
    Swal.fire('Error', 'Failed to fetch  mcqcategory data', 'error'); 
    throw error; 
  }
};

//todo ==> GET DATA BY  mcqcategory ID
export const getMcqCategoryById = async (headers, id) => {
  return await axios({
    method: 'GET',
    url: `${BaseUrl}/mcacategory/v1/getMCQCategoryByCategoryId/{categoryId}?categoryId=${id}`,
    headers: headers
  });
};

export const updatedMcqCategory = async (updateddata, headers) => {
  try {
    const response = await axios({
      method: 'PUT',
      url: `${BaseUrl}/mcacategory/v1/updateMCQCategory`,
      headers: headers,
      data: updateddata
    });

    if (response.data.responseCode === 200 || response.data.responseCode === 201) {
      Swal.fire('Success', response.data.message, 'success');
    } else if (response.data.responseCode === 400) {
      Swal.fire('Error', response.data.errorMessage, 'error');
    } else {
      Swal.fire('Error', 'Unexpected response code', 'error');
    }

    return response;
  } catch (error) {
    console.error('Error updating category:', error);
    Swal.fire('Error', 'Failed to update category', 'error');
    return null;
  }
};


//todo ==> DELETE mcqcategory DATA
export const deleteMcqCategory = async (headers, id) => {
  await axios({
    method: 'DELETE',
    url: `${BaseUrl}/mcacategory/v1/deleteMCQCategoryById/${id}`,
    headers: headers
  })
    .then((res) => {
      if (res.data.responseCode === 200) {
        Swal.fire('Success', res.data.message, 'success'); 
      } else if (res.data.responseCode === 400) {
        Swal.fire('Error', res.data.errorMessage, 'error'); 
      }
    })
    .catch((err) => {
      console.log(err);
      Swal.fire('Error', 'Failed to delete mcqcategory', 'error'); 
    });
};


// ✅ POST QuestionPaperCategory
export const postQuestionPaperCategory = async (pdata, headers) => {
  try {
    await axios({
      method: 'POST',
      url: `${BaseUrl}/qpcategory/v1/create`,
      headers: headers,
      data: JSON.stringify(pdata)
    }).then(function (res) {
      console.log(res);
      if (res.data.responseCode === 201) {
        Swal.fire('Success', res.data.message, 'success');
      } else {
        Swal.fire('Error', res.data.message || 'Something went wrong', 'error');
      }
    });
  } catch (error) {
    Swal.fire('Error', error.message, 'error');
  }
};

// ✅ GET all QuestionPaperCategory with pagination
export const fetchQuestionPaperCategories = async (headers, pageNumber = 0, pageSize = 100) => {
  try {
    const response = await axios.get(`${BaseUrl}/qpcategory/v1/getAllByPagination?pageNumber=${pageNumber}&pageSize=${pageSize}`, {
      headers: headers
    });
    return response.data;
  } catch (error) {
    Swal.fire('Error', 'Failed to fetch question paper categories', 'error');
    throw error;
  }
};

// ✅ GET QuestionPaperCategory by ID
export const getQuestionPaperCategoryById = async (headers, id) => {
  try {
    const response = await axios.get(`${BaseUrl}/qpcategory/v1/get/${id}`, {
      headers: headers
    });
    return response.data;
  } catch (error) {
    Swal.fire('Error', 'Failed to fetch question paper category', 'error');
    throw error;
  }
};

// ✅ UPDATE QuestionPaperCategory
export const updateQuestionPaperCategory = async (updatedData, headers) => {
  try {
    const response = await axios({
      method: 'PUT',
      url: `${BaseUrl}/qpcategory/v1/update`,
      headers: headers,
      data: updatedData
    });

    if (response.data.responseCode === 200) {
      Swal.fire('Success', response.data.message, 'success');
    } else if (response.data.responseCode === 400) {
      Swal.fire('Error', response.data.errorMessage, 'error');
    } else {
      Swal.fire('Error', 'Unexpected response code', 'error');
    }
  } catch (error) {
    console.error('Error updating question paper category:', error);
    Swal.fire('Error', 'Failed to update category', 'error');
  }
};

// ✅ DELETE QuestionPaperCategory
export const deleteQuestionPaperCategory = async (headers, id) => {
  await axios({
    method: 'DELETE',
    url: `${BaseUrl}/qpcategory/v1/delete/${id}`,
    headers: headers
  })
    .then((res) => {
      if (res.data.responseCode === 200) {
        Swal.fire('Success', res.data.message, 'success');
      } else if (res.data.responseCode === 400) {
        Swal.fire('Error', res.data.errorMessage, 'error');
      }
    })
    .catch((err) => {
      console.log(err);
      Swal.fire('Error', 'Failed to delete question paper category', 'error');
    });
};




// // MCQ File / Questions APIs
// export const fetchQuestions = async (headers) => {
//   return await axios({
//     method: 'GET',
//     url: `${BaseUrl}/mcqfile/v1/getMCQDataByMCQDataRequest`,
//     headers: headers
//   });
// };
// Question Paper Category APIs
// Get all Question Paper Categories



// ✅ 1. Create MCQ Topic
export const createMCQTopic = async (headers, payload) => {
  try {
    const response = await axios({
      method: 'POST',
      url: `${BaseUrl}/mcqtopic/v1/createMcqTopic`,
      headers: headers,
      data: payload
    });

    if (response.data.responseCode === 201) {
      Swal.fire('Success', response.data.message, 'success');
    } else {
      Swal.fire('Error', response.data.message || 'Something went wrong', 'error');
    }
  } catch (error) {
    Swal.fire('Error', error.message, 'error');
  }
};

// ✅ 2. Get all MCQ Topics (no pagination)
export const getAllMCQTopics = async (headers) => {
  try {
    const response = await axios({
      method: 'GET',
      url: `${BaseUrl}/mcqtopic/getAllMcqTopics`,
      headers: headers
    });
    return response.data;
  } catch (error) {
    Swal.fire('Error', 'Failed to fetch MCQ topics', 'error');
    throw error;
  }
};

// ✅ 3. Get MCQ Topic by ID
export const getMCQTopicById = async (headers, topicId) => {
  try {
    const response = await axios({
      method: 'GET',
      url: `${BaseUrl}/mcqtopic/v1/getMcqTopicById/${topicId}`,
      headers: headers
    });
    return response.data;
  } catch (error) {
    Swal.fire('Error', 'Failed to fetch MCQ topic', 'error');
    throw error;
  }
};

// ✅ 4. Get MCQ Topics with pagination
export const getPaginatedMCQTopics = async (headers, pageNumber = 0, pageSize = 10) => {
  try {
    const response = await axios({
      method: 'GET',
      url: `${BaseUrl}/mcqtopic/v1/getAllMcqTopicsByPagination?pageNumber=${pageNumber}&pageSize=${pageSize}`,
      headers: headers
    });
    return response.data;
  } catch (error) {
    Swal.fire('Error', 'Failed to fetch paginated MCQ topics', 'error');
    throw error;
  }
};

// ✅ 5. Update MCQ Topic
export const updateMCQTopic = async (headers, payload) => {
  try {
    const response = await axios({
      method: 'PUT',
      url: `${BaseUrl}/mcqtopic/v1/updateMcqTopic`,
      headers: headers,
      data: payload
    });

    if (response.data.responseCode === 200) {
      Swal.fire('Success', response.data.message, 'success');
    } else if (response.data.responseCode === 400) {
      Swal.fire('Error', response.data.errorMessage, 'error');
    } else {
      Swal.fire('Error', 'Unexpected response code', 'error');
    }
  } catch (error) {
    Swal.fire('Error', 'Failed to update MCQ topic', 'error');
  }
};

// ✅ 6. Delete MCQ Topic by ID
export const deleteMCQTopicById = async (headers, topicId) => {
  try {
    const response = await axios({
      method: 'DELETE',
      url: `${BaseUrl}/mcqtopic/v1/deleteMcqTopicById/${topicId}`,
      headers: headers
    });

    if (response.data.responseCode === 200) {
      Swal.fire('Success', response.data.message, 'success');
    } else if (response.data.responseCode === 400) {
      Swal.fire('Error', response.data.errorMessage, 'error');
    } else {
      Swal.fire('Error', 'Unexpected response code', 'error');
    }
  } catch (error) {
    Swal.fire('Error', 'Failed to delete MCQ topic', 'error');
  }
};

// ✅ 1. Create MCQ Stream
export const createMCQStream = async (headers, payload) => {
  try {
    const response = await axios({
      method: 'POST',
      url: `${BaseUrl}/mcqstream/v1/createMCQStream`,
      headers: headers,
      data: payload
    });

    if (response.data.responseCode === 201) {
      Swal.fire('Success', response.data.message, 'success');
    } else {
      Swal.fire('Error', response.data.message || 'Something went wrong', 'error');
    }
  } catch (error) {
    Swal.fire('Error', error.message, 'error');
  }
};

// ✅ 2. Get all MCQ Streams (no pagination)
export const getAllMCQStreams = async (headers) => {
  try {
    const response = await axios({
      method: 'GET',
      url: `${BaseUrl}/mcqstream/v1/getAllMCQStreams`,
      headers: headers
    });
    return response.data;
  } catch (error) {
    Swal.fire('Error', 'Failed to fetch MCQ streams', 'error');
    throw error;
  }
};

// ✅ 3. Get MCQ Stream by ID
export const getMCQStreamById = async (headers, streamId) => {
  try {
    const response = await axios({
      method: 'GET',
      url: `${BaseUrl}/mcqstream/v1/getMCQStreamByStreamId/${streamId}`,
      headers: headers
    });
    return response.data;
  } catch (error) {
    Swal.fire('Error', 'Failed to fetch MCQ stream', 'error');
    throw error;
  }
};

// ✅ 4. Get MCQ Streams with pagination
export const getPaginatedMCQStreams = async (headers, pageNumber = 0, pageSize = 10) => {
  try {
    const response = await axios({
      method: 'GET',
      url: `${BaseUrl}/mcqstream/v1/getAllMCQStreamsByPagination?pageNumber=${pageNumber}&pageSize=${pageSize}`,
      headers: headers
    });
    return response.data;
  } catch (error) {
    Swal.fire('Error', 'Failed to fetch paginated MCQ streams', 'error');
    throw error;
  }
};

// ✅ 5. Update MCQ Stream
export const updateMCQStream = async (headers, payload) => {
  try {
    const response = await axios({
      method: 'PUT',
      url: `${BaseUrl}/mcqstream/v1/updateMCQStream`,
      headers: headers,
      data: payload
    });

    if (response.data.responseCode === 200) {
      Swal.fire('Success', response.data.message, 'success');
    } else if (response.data.responseCode === 400) {
      Swal.fire('Error', response.data.errorMessage || response.data.message, 'error');
    } else {
      Swal.fire('Error', 'Unexpected response code', 'error');
    }
  } catch (error) {
    Swal.fire('Error', 'Failed to update MCQ stream', 'error');
  }
};

// ✅ 6. Delete MCQ Stream by ID
export const deleteMCQStreamById = async (headers, streamId) => {
  try {
    const response = await axios({
      method: 'DELETE',
      url: `${BaseUrl}/mcqstream/v1/deleteMCQStreamById/${streamId}`,
      headers: headers
    });

    if (response.data.responseCode === 200) {
      Swal.fire('Success', response.data.message, 'success');
    } else if (response.data.responseCode === 400) {
      Swal.fire('Error', response.data.errorMessage || response.data.message, 'error');
    } else {
      Swal.fire('Error', 'Unexpected response code', 'error');
    }
  } catch (error) {
    Swal.fire('Error', 'Failed to delete MCQ stream', 'error');
  }
};
export const getAllMCQStreamFullDetails = async (headers) => {
  try {
    const response = await axios({
      method: 'GET',
      url: `${BaseUrl}/mcqstream/v1/getAllMCQStreamsFull`,
      headers: headers,
    });
    return response.data;
  } catch (error) {
    Swal.fire('Error', 'Failed to fetch full MCQ stream details', 'error');
    throw error;
  }
};
// ✅ 1. Create Subject Stream
export const createSubjectStream = async (headers, payload) => {
  try {
    const response = await axios({
      method: 'POST',
      url: `${BaseUrl}/subjectstream/v1/createSubjectStream`,
      headers: headers,
      data: payload
    });

    if (response.data.responseCode === 201) {
      Swal.fire('Success', response.data.message, 'success');
    } else {
      Swal.fire('Error', response.data.message || 'Something went wrong', 'error');
    }
  } catch (error) {
    Swal.fire('Error', error.message || 'Failed to create Subject Stream', 'error');
  }
};

// ✅ 2. Get all Subject Streams (short list)
export const getAllSubjectStreams = async (headers) => {
  try {
    const response = await axios({
      method: 'GET',
      url: `${BaseUrl}/subjectstream/v1/getAllSubjectStreams`,
      headers: headers
    });
    return response.data;
  } catch (error) {
    Swal.fire('Error', 'Failed to fetch Subject Streams', 'error');
    throw error;
  }
};

// ✅ 3. Get Subject Stream by ID
export const getSubjectStreamById = async (headers, streamId) => {
  try {
    const response = await axios({
      method: 'GET',
      url: `${BaseUrl}/subjectstream/v1/getSubjectStreamById/${streamId}`,
      headers: headers
    });
    return response.data;
  } catch (error) {
    Swal.fire('Error', 'Failed to fetch Subject Stream', 'error');
    throw error;
  }
};

// ✅ 4. Get Subject Streams with pagination
export const getPaginatedSubjectStreams = async (headers, pageNumber = 0, pageSize = 10) => {
  try {
    const response = await axios({
      method: 'GET',
      url: `${BaseUrl}/subjectstream/v1/getAllSubjectStreamsByPagination?pageNumber=${pageNumber}&pageSize=${pageSize}`,
      headers: headers
    });
    return response.data;
  } catch (error) {
    Swal.fire('Error', 'Failed to fetch paginated Subject Streams', 'error');
    throw error;
  }
};

// ✅ 5. Update Subject Stream
export const updateSubjectStream = async (headers, payload) => {
  try {
    const response = await axios({
      method: 'PUT',
      url: `${BaseUrl}/subjectstream/v1/updateSubjectStream`,
      headers: headers,
      data: payload
    });

    if (response.data.responseCode === 200) {
      Swal.fire('Success', response.data.message, 'success');
    } else if (response.data.responseCode === 400) {
      Swal.fire('Error', response.data.errorMessage || response.data.message, 'error');
    } else {
      Swal.fire('Error', 'Unexpected response code', 'error');
    }
  } catch (error) {
    Swal.fire('Error', 'Failed to update Subject Stream', 'error');
  }
};

// ✅ 6. Delete Subject Stream by ID
export const deleteSubjectStreamById = async (headers, streamId) => {
  try {
    const response = await axios({
      method: 'DELETE',
      url: `${BaseUrl}/subjectstream/v1/deleteSubjectStreamById/${streamId}`,
      headers: headers
    });

    if (response.data.responseCode === 200) {
      Swal.fire('Success', response.data.message, 'success');
    } else if (response.data.responseCode === 400) {
      Swal.fire('Error', response.data.errorMessage || response.data.message, 'error');
    } else {
      Swal.fire('Error', 'Unexpected response code', 'error');
    }
  } catch (error) {
    Swal.fire('Error', 'Failed to delete Subject Stream', 'error');
  }
};

// ✅ 7. Get all Subject Streams (full details)
export const getAllSubjectStreamsFull = async (headers) => {
  try {
    const response = await axios({
      method: 'GET',
      url: `${BaseUrl}/subjectstream/v1/getAllSubjectStreamsFull`,
      headers: headers,
    });
    return response.data;
  } catch (error) {
    Swal.fire('Error', 'Failed to fetch full Subject Stream details', 'error');
    throw error;
  }
};

// ✅ 1. Create Question Paper Topic
export const createQuestionPaperTopic = async (headers, payload) => {
  try {
    const response = await axios({
      method: 'POST',
      url: `${BaseUrl}/questionpapertopic/v1/create`,
      headers: headers,
      data: payload
    });

    if (response.data.responseCode === 201) {
      Swal.fire('Success', response.data.message, 'success');
    } else {
      Swal.fire('Error', response.data.message || 'Something went wrong', 'error');
    }
  } catch (error) {
    Swal.fire('Error', error.message, 'error');
  }
};

// ✅ 2. Get all Question Paper Topics (no pagination)
export const getAllQuestionPaperTopics = async (headers) => {
  try {
    const response = await axios({
      method: 'GET',
      url: `${BaseUrl}/questionpapertopic/v1/getAll`, // ✅ Fixed here!
      headers: headers
    });
    return response.data;
  } catch (error) {
    Swal.fire('Error', 'Failed to fetch question paper topics', 'error');
    throw error;
  }
};


// ✅ 3. Get Question Paper Topic by ID
export const getQuestionPaperTopicById = async (headers, topicId) => {
  try {
    const response = await axios({
      method: 'GET',
      url: `${BaseUrl}/questionpapertopic/v1/get/${topicId}`,
      headers: headers
    });
    return response.data;
  } catch (error) {
    Swal.fire('Error', 'Failed to fetch topic details', 'error');
    throw error;
  }
};


// ✅ 4. Get Question Paper Topics with pagination
export const getPaginatedQuestionPaperTopics = async (headers, pageNumber = 0, pageSize = 10) => {
  try {
    const response = await axios({
      method: 'GET',
      url: `${BaseUrl}/questionpapertopic/v1/getAllTopicsByPagination?pageNumber=${pageNumber}&pageSize=${pageSize}`,
      headers: headers
    });
    return response.data;
  } catch (error) {
    Swal.fire('Error', 'Failed to fetch paginated question paper topics', 'error');
    throw error;
  }
};

export const updateQuestionPaperTopic = async (headers, payload, topicId) => {
    try {
        const response = await axios({
            method: 'PUT',
            url: `${BaseUrl}/questionpapertopic/v1/update`, // ✅ Send topicId as path variable
            headers: headers,
            data: payload
        });

        if (response.data.responseCode === 200) {
            Swal.fire('Success', response.data.message, 'success');
        } else if (response.data.responseCode === 400) {
            Swal.fire('Error', response.data.errorMessage, 'error');
        } else {
            Swal.fire('Error', 'Unexpected response code', 'error');
        }
    } catch (error) {
        Swal.fire('Error', 'Failed to update Question Paper Topic', 'error');
    }
};



// ✅ 6. Delete Question Paper Topic by ID
export const deleteQuestionPaperTopicById = async (headers, topicId) => {
  try {
    const response = await axios({
      method: 'DELETE',
      url: `${BaseUrl}/questionpapertopic/v1/delete/${topicId}`,
      headers: headers
    });

    if (response.data.responseCode === 200) {
      Swal.fire('Success', response.data.message, 'success');
    } else if (response.data.responseCode === 400) {
      Swal.fire('Error', response.data.errorMessage, 'error');
    } else {
      Swal.fire('Error', 'Unexpected response code', 'error');
    }
  } catch (error) {
    Swal.fire('Error', 'Failed to delete question paper topic', 'error');
  }
};