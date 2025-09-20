import { types } from "../types/types";

const initialState = {
  loading: false,
  vouchers: [],
  total: null,
  filters: [],
};

export const voucherReducer = (state = initialState, action) => {
  switch (action.type) {
    case types.voucherLoaded:
      return {
        ...state,
        vouchers: [...action.payload.vouchers],
        total: action.payload.total,
      };

    case types.voucherClearAll:
      return {
        ...state,
        vouchers: [],
        total: null,
        filters: [],
      };

    case types.voucherChangeFilter:
      return {
        ...state,
        filters: state.filters.find((filter) => filter.name === action.payload.name)
          ? state.filters.map((filter) => (filter.name === action.payload.name ? action.payload : filter))
          : [...state.filters, action.payload],
      };

    case types.voucherClearFilter:
      return {
        ...state,
        filters: [],
      };

    case types.voucherStartLoading:
      return {
        ...state,
        loading: true,
      };

    case types.voucherFinishLoading:
      return {
        ...state,
        loading: false,
      };

    default:
      return state;
  }
};
