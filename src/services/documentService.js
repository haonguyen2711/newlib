import api from './api';

const DocumentService = {
  // Lấy danh sách tài liệu
  getDocuments: async (params = {}) => {
    try {
      const response = await api.get('/documents', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Lấy chi tiết tài liệu
  getDocumentDetail: async (id) => {
    try {
      const response = await api.get(`/documents/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Tải tài liệu (VIP only)
  downloadDocument: async (id) => {
    try {
      const response = await api.get(`/documents/${id}/download`, {
        responseType: 'blob', // Cho phép tải file
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Thêm bình luận
  addComment: async (documentId, content) => {
    try {
      const response = await api.post(`/documents/${id}/comments`, { content });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
};

export default DocumentService;