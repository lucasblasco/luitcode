import { fetchWithToken } from "../helpers/fetch";
import { formatFilters } from "../helpers/formatFiltersForRequest";
import { handleErrorMessage } from "../helpers/handleMessage";
import { types } from "../types/types";

export const vouchersLoading = (filters) => {
  return async (dispatch) => {
    dispatch(vouchersStartLoading());
    const response = await fetchWithToken("vouchers", formatFilters(filters));
    const body = await response.json();
    if (body.ok) {
      dispatch(voucherLoaded(body.vouchers, body.total));
    } else {
      handleErrorMessage(body.errors);
    }
    dispatch(vouchersFinishLoading());
  };
};

const vouchersStartLoading = () => ({
  type: types.voucherStartLoading,
});

const vouchersFinishLoading = () => ({
  type: types.voucherFinishLoading,
});

const voucherLoaded = (vouchers, total) => ({
  type: types.voucherLoaded,
  payload: {
    vouchers,
    total,
  },
});

export const vouchersClearAll = () => ({
  type: types.voucherClearAll,
});

export const filterChange = (filter) => ({
  type: types.voucherChangeFilter,
  payload: filter,
});

export const filterClear = () => ({
  type: types.voucherClearFilter,
});
