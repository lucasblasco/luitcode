import { fetchWithToken } from "../helpers/fetch";
import { handleErrorMessage, handleSuccessMessage } from "../helpers/handleMessage";
import { types } from "../types/types";

export const customersStartLoading = () => {
  return async (dispatch) => {
    const response = await fetchWithToken("customers");
    const body = await response.json();
    if (body.ok) {
      dispatch(customerLoaded(body.customers));
    } else {
      handleErrorMessage(body.errors);
    }
  };
};

const customerLoaded = (customers) => ({
  type: types.customerLoaded,
  payload: customers,
});

export const customerSetActive = (customer) => ({
  type: types.customerSetActive,
  payload: customer,
});

export const customerClearActive = () => ({
  type: types.customerClearActive,
});

export const customerStartCreate = (customer) => {
  return async (dispatch) => {
    const response = await fetchWithToken("customers", customer, "POST");
    const body = await response.json();
    if (body.ok) {
      dispatch(customerCreated(body.customer));
      dispatch(customersStartLoading());
      handleSuccessMessage(`El cliente ${body.customer.businessName} se creó correctamente`);
    } else {
      handleErrorMessage(body.errors);
    }
  };
};

const customerCreated = (customer) => ({
  type: types.customerCreated,
  payload: customer,
});

export const customerStartUpdate = (customer) => {
  return async (dispatch) => {
    const response = await fetchWithToken(`customers/${customer.id}`, customer, "PUT");
    const body = await response.json();
    if (body.ok) {
      dispatch(customerUpdated(body.customer));
      dispatch(customersStartLoading());
      handleSuccessMessage(`El cliente ${body.customer.businessName} se actualizó correctamente`);
    } else {
      handleErrorMessage(body.errors);
    }
  };
};

const customerUpdated = (customer) => ({
  type: types.customerUpdated,
  payload: customer,
});

export const customerStartDelete = (id) => {
  return async (dispatch) => {
    const response = await fetchWithToken(`customers/${id}`, {}, "DELETE");
    const body = await response.json();
    if (body.ok) {
      dispatch(customerDeleted(id));
      dispatch(customersStartLoading());
      handleSuccessMessage(`El cliente se eliminó correctamente`);
    } else {
      handleErrorMessage(body.errors);
    }
  };
};

const customerDeleted = (id) => ({
  type: types.customerDeleted,
  payload: id,
});
