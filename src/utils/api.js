import axios from 'axios';
import { localAPIPath, liveAPIPath } from './constants';

const api = axios.create({
  baseURL: `${localAPIPath}`, // Set your base URL
  headers: {
    'Content-Type': 'application/json',
  },
});

export const login = async formData => {
  try {
    const response = await api.post('/api/user/login', formData);
    return response.data;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const getEmployees = async () => {
  try {
    const response = await api.get('/api/user/getEmployees');
    return response.data;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const findBranchByClientId = async branch_id => {
  try {
    const response = await api.get(`/api/client/branch/${branch_id}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const addVisitor = async formData => {
  try {
    const response = await api.post('/api/user/addVisitor', formData);
    return response;
  } catch (error) {
    throw error;
  }
};

export const editVisitor = async (visit_id, formData) => {
  try {
    const response = await api.put(
      `/api/user/editVisitor/${visit_id}`,
      formData,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const updateVisitStatus = async (visit_id, formData) => {
  try {
    const response = await api.put(
      `/api/user/updateVisitStatus/${visit_id}`,
      formData,
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getVisitors = async params => {
  try {
    if (!params.employee_id) {
      throw new Error('employee_id is required');
    }

    const response = await api.get('/api/user/mobile/getVisits', { params });
    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to fetch visitors');
    }

    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
};

export const getVisitStatus = async () => {
  try {
    const response = await api.get('/api/master/getVisitStatuses');
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || 'Error fetching visitor status',
    );
  }
};

export const getVisitorById = async visit_id => {
  try {
    const response = await api.get(`/api/user/visit/${visit_id}`);
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || 'Error fetching visitor details',
    );
  }
};

export const getVisitImages = async visit_no => {
  try {
    const response = await api.get(`/api/visit/images/${visit_no}`);
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || 'Error fetching visit images',
    );
  }
};

export const getQuotations = async params => {
  try {
    if (!params.employee_id) {
      throw new Error('employee_id is required');
    }
    const response = await api.get('/api/quotation/getQuotationsForMobileApp', {
      params,
    });
    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to fetch quotations');
    }
    return response.data;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const getQuotationById = async quotation_id => {
  try {
    const response = await api.get(
      `/api/quotation/getQuotationById/${quotation_id}`,
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};
export const editQuotation = async (quotation_id, formData) => {
  try {
    const response = await api.put(
      `/api/quotation/editQuotation/${quotation_id}`,
      formData,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const deleteQuotation = async (quotation_id, formData) => {
  try {
    const response = await api.put(
      `/api/user/deleteQuotation/${quotation_id}`,
      formData,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const getQuotationtatus = async () => {
  try {
    const response = await api.get('/api/quotation/statuses');
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || 'Error fetching visitor status',
    );
  }
};

export const getOrganizations = async () => {
  try {
    const response = await api.get('/api/master/getOrganizations');
    return response.data;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const findContactsByBranchId = async branch_id => {
  try {
    const response = await api.get(
      `/api/client/getContactsByBranchId/${branch_id}`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const addQuotation = async formData => {
  try {
    const response = await api.post('/api/quotation/addQuotation', formData);
    return response;
  } catch (error) {
    throw error;
  }
};

export const completeVisit = async visitData => {
  try {
    const response = await api.post('/api/user/visit/complete', visitData);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const reScheduleVisit = async visitData => {
  try {
    const response = await api.post(
      '/api/user/visit/reScheduleVisit',
      visitData,
    );
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const fetchClientTypes = async () => {
  try {
    const response = await api.get('/api/client/mobile/clientTypes');
    return response.data;
  } catch (error) {
    console.error('Error fetching client types:', error);
    throw error;
  }
};

export const getClients = async params => {
  try {
    console.log('frontend params: ', params);
    const response = await api.get('/api/client/mobile/ActiveClients', {
      params,
    });
    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to fetch clients');
    }

    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
};

export const getAllClients = async () => {
  try {
    const response = await api.get('/api/client/getClients');
    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to fetch clients');
    }

    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
};

export const getClientById = async client_id => {
  try {
    const response = await api.get(`/api/client/getClientById/${client_id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Add Client
export const addClient = async clientData => {
  try {
    const response = await api.post('/api/client/addClient', clientData);
    return response.data;
  } catch (error) {
    console.error('Error adding client:', error);
    throw error;
  }
};

export const editClient = async (client_id, formData) => {
  try {
    const response = await api.put(
      `/api/client/editClient/${client_id}`,
      formData,
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Contacts
// Contacts API
export const getContacts = async (params = {}) => {
  try {
    const response = await api.get('/api/client/mobile/getContactsByClientId', {
      params,
    });
    return response.data;
  } catch (error) {
    console.log('Error fetching contacts:', error);
    throw error;
  }
};

export const getContactById = async contact_id => {
  try {
    const response = await api.get(`/api/client/getContactById/${contact_id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateContact = async (contact_id, contactData) => {
  try {
    const response = await api.put(
      `/api/client/editContact/${contact_id}`,
      contactData,
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Branches API (for dropdown)
export const getBranches = async (params = {}) => {
  try {
    const response = await api.get('/api/client/mobile/branchesByClientId', {
      params,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const findContactsByClientId = async client_id => {
  try {
    const response = await api.get(
      `/api/client/getContactsByClientId/${client_id}`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const getLatestVisit = async created_by => {
  try {
    const response = await api.get(`/api/user/visit/latestVisit/${created_by}`);
    return response.data;
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.message;
    console.error('API Error - getLatestVisit:', errorMessage);
    throw new Error(errorMessage);
  }
};

// Fetch visits count
export const getVisitsCount = async created_by => {
  try {
    const response = await api.get(`/api/user/visit/visitCount/${created_by}`);
    return response.data;
  } catch (error) {
    console.error(
      'API Error - getVisitsCount:',
      error.response?.data || error.message,
    );
    throw error;
  }
};

// Fetch clients count
export const getClientsCount = async created_by => {
  try {
    const response = await api.get(
      `/api/client/mobile/clientCount/${created_by}`,
    );
    return response.data;
  } catch (error) {
    console.error(
      'API Error - getClientsCount:',
      error.response?.data || error.message,
    );
    throw error;
  }
};

// Fetch quotations count
export const getQuotationsCount = async () => {
  try {
    const response = await api.get('/api/quotation/mobile/quotationCount');
    return response.data;
  } catch (error) {
    console.error(
      'API Error - getQuotationsCount:',
      error.response?.data || error.message,
    );
    throw error;
  }
};

export const fetchQuotationItems = async quotation_id => {
  try {
    const response = await api.get(`/api/quotation/getItems/${quotation_id}`);
    return response.data.data; // { success: true, data: [...] }
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message);
  }
};

export const getAllProductLookups = async () => {
  try {
    const response = await api.get('/api/productservice/getAllProductLookups');
    return response.data;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const getProducts = async (params = {}) => {
  try {
    const queryString = new URLSearchParams(params).toString();
    const response = await api.get(
      `/api/productservice/products?${queryString}`,
    );
    return response.data;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const getServices = async (params = {}) => {
  try {
    const queryString = new URLSearchParams(params).toString();
    const response = await api.get(
      `/api/productservice/getServices?${queryString}`,
    );
    return response.data;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const updateQuotationItemByQuotationItemId = async (
  quotationItemId,
  payload,
) => {
  // console.log(quotationItemId, payload); return;
  try {
    const response = await api.post(
      `/api/quotation/updateQuotationItemByQuotationItemId/${quotationItemId}`,
      payload,
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateQuotationItemByUnitPrice = async (
  quotationItemId,
  payload,
) => {
  try {
    const response = await api.post(
      `/api/quotation/updateQuotationItemByUnitPrice/${quotationItemId}`,
      payload,
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const addUpdateQuotationItem = async (
  quotationId, // 👈 we’ll pass quotation_id here
  payload,
) => {
  try {
    const response = await api.post(
      `/api/quotation/addUpdateQuotationItem/${quotationId}`,
      payload,
    );
    return response.data;
  } catch (error) {
    // rethrow so caller can catch
    throw error;
  }
};

export const deleteQuotationItem = async (quotation_item_id, quotation_id) => {
  try {
    const response = await api.get(
      `/api/quotation/deleteQuotationItem/${quotation_item_id}/${quotation_id}`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

// api.js (or ProformaInvoiceApi.js if you keep separately)
export const getProformaInvoices = async params => {
  try {
    if (!params.employee_id) {
      throw new Error('employee_id is required');
    }

    const response = await api.get('/api/invoice/mobile/getProformaInvoice', {
      params,
    });

    if (!response.data.success) {
      throw new Error(
        response.data.message || 'Failed to fetch proforma invoices',
      );
    }

    return response.data; // contains { success, data: { items, total, page, pageSize } }
  } catch (error) {
    throw new Error(error.message || 'Failed to fetch proforma invoices');
  }
};

export const editProformaInvoice = async (pi_id, payload) => {
  try {
    const response = await api.put(
      `/api/invoice/editProformaInvoice/${pi_id}`,
      payload,
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getProformaInvoiceById = async pi_id => {
  try {
    const response = await api.get(
      `/api/invoice/getProformaInvoiceById/${pi_id}`,
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

// api.js
export const updateAuthorization = async (pi_id, formData) => {
  try {
    // adjust path to match your api wrapper base URL (you provided invoice/updateAuthorization)
    const response = await api.put(
      `/api/invoice/updateAuthorization/${pi_id}`,
      formData,
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const addQuotationToProformaInvoice = async formData => {
  try {
    const response = await api.post(
      '/api/invoice/addProformaInvoiceFromModal',
      formData,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const quotationStatusUpdate = async (quotation_id, formData) => {
  try {
    const response = await api.put(
      `/api/quotation/quotationStatusUpdate/${quotation_id}`,
      formData,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const getQuotationStatuses = async () => {
  try {
    const response = await api.get('/api/quotation/statuses');
    return response;
  } catch (error) {
    throw error;
  }
};

export const getDeliveryChallan = async params => {
  try {
    if (!params.employee_id) {
      throw new Error('employee_id is required');
    }

    const response = await api.get(
      '/api/delivery-challan/mobile/DeliveryChallans',
      {
        params,
      },
    );

    if (!response.data.success) {
      throw new Error(
        response.data.message || 'Failed to fetch proforma invoices',
      );
    }

    return response.data; // contains { success, data: { items, total, page, pageSize } }
  } catch (error) {
    throw new Error(error.message || 'Failed to fetch proforma invoices');
  }
};

export const getDCById = async dc_id => {
  try {
    const response = await api.get(
      `/api/delivery-challan/getDeliveryChallanById/${dc_id}`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

// utils/api.js
export const getTasksByEmpId = async (params = {}) => {
  try {
    // Convert params to query string
    const queryString = new URLSearchParams(params).toString();
    const response = await api.get(`/api/task/mobile/tasks?${queryString}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const generatedeliverychallan = async dc_id => {
  try {
    const response = await api.get(`/api/generatedeliverychallan/${dc_id}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const searchProformaInvoice = async pi_no => {
  try {
    const response = await api.get(
      `/api/delivery-challan/search-proforma-invoice?pi_no=${pi_no}`,
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const addDeliveryChallan = async formData => {
  try {
    const response = await api.post(
      '/api/delivery-challan/addDeliveryChallan',
      formData,
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getProformaInvoiceItemsForDC = async pi_id => {
  try {
    const response = await api.get(
      `/api/delivery-challan/getProformaInvoiceItemsForDC/${pi_id}`,
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteDeliveryChallan = async dc_id => {
  try {
    const response = await api.delete(
      `/api/delivery-challan/deleteDeliveryChallan/${dc_id}`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const generateProformaInvoice = async pi_id => {
  try {
    const response = await api.get(`/api/generateProformaInvoice/${pi_id}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const findPincodeByPincode = async pincode => {
  try {
    const response = await api.get(`/api/master/getPincode/${pincode}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const editBranch = async (branch_id, formData) => {
  try {
    const response = await api.put(
      `/api/client/editBranch/${branch_id}`,
      formData,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const findBranchById = async branch_id => {
  try {
    const response = await api.get(`/api/client/getBranchById/${branch_id}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const addBranch = async formData => {
  try {
    console.log('API Request Form Data:', formData); // Log the data being sent
    const response = await api.post('/api/client/addBranch', formData);
    return response;
  } catch (error) {
    throw error;
  }
};

export const deleteBranch = async (branch_id, formData) => {
  console.log('branch_id: ', branch_id);
  console.log('formData: ', formData);
  try {
    const response = await api.put(
      `/api/client/deleteBranch/${branch_id}`,
      formData,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const addContact = async formData => {
  try {
    const response = await api.post('/api/client/addContact', formData);
    return response;
  } catch (error) {
    throw error;
  }
};

export const editContact = async (contact_id, formData) => {
  try {
    const response = await api.put(
      `/api/client/editContact/${contact_id}`,
      formData,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const deleteContact = async (contact_id, formData) => {
  try {
    const response = await api.put(
      `/api/client/deleteContact/${contact_id}`,
      formData,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const generateQuotation = async quotation_id => {
  try {
    const response = await api.get(`/api/generatequotation/${quotation_id}`);
    return response;
  } catch (error) {
    throw error;
  }
};
