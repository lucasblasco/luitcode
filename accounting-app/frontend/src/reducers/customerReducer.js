import { types } from "../types/types";

const initialState = {
  customers: [],
  activeCustomer: null,
};

export const customerReducer = (state = initialState, action) => {
  switch (action.type) {
    case types.customerLoaded:
      return {
        ...state,
        customers: [...action.payload],
      };

    case types.customerSetActive:
      return {
        ...state,
        activeCustomer: action.payload,
      };

    case types.customerClearActive:
      return {
        ...state,
        activeCustomer: null,
      };

    case types.customerCreated:
      return {
        ...state,
      };

    case types.customerUpdated:
      return {
        ...state,
        customers: state.customers.map((customer) => (customer.id === action.payload.id ? action.payload : customer)),
      };

    case types.customerDeleted:
      return {
        ...state,
        customers: state.customers.filter((customer) => customer.id !== action.payload),
      };
    default:
      return state;
  }
};
