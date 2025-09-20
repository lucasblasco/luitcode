import { fetchWithToken } from "../helpers/fetch";
import { handleErrorMessage, handleSuccessMessage } from "../helpers/handleMessage";
import { types } from "../types/types";

export const fileStartUpload = (file, customerId) => {
  return async (dispatch) => {
    const formData = new FormData();
    formData.append("files", file);
    formData.append("customerId", customerId);
    dispatch(fileLoading());
    const response = await fetchWithToken("files", formData, "POST", true);
    const body = await response.json();
    if (body.ok) {
      dispatch(fileUploaded(body.total, body.inserted));
      dispatch(fileClearSelection());
    } else {
      handleErrorMessage(body.errors);
      dispatch(fileFinishLoading());
    }
  };
};

const fileLoading = () => ({
  type: types.fileLoading,
});

const fileFinishLoading = () => ({
  type: types.fileFinishLoading,
});

const fileUploaded = (total, inserted) => ({
  type: types.fileUploaded,
  payload: {
    total,
    inserted,
  },
});

export const fileSelected = () => ({
  type: types.fileSelected,
});

export const fileClearSelection = () => ({
  type: types.fileClearSelection,
});

export const fileStartLoading = (filters) => {
  return async (dispatch) => {
    dispatch(fileLoading());
    const response = await fetchWithToken("files", filters);
    const body = await response.json();
    if (body.ok) {
      dispatch(fileLoaded(body.files));
    } else {
      handleErrorMessage(body.errors);
      dispatch(fileFinishLoading());
    }
  };
};

const fileLoaded = (files) => ({
  type: types.fileLoaded,
  payload: files,
});

export const fileStartDelete = (id) => {
  return async (dispatch) => {
    const response = await fetchWithToken(`files/${id}`, {}, "DELETE");
    const body = await response.json();
    if (body.ok) {
      dispatch(fileDeleted(id));
      handleSuccessMessage(`El archivo se eliminó correctamente`);
    } else {
      handleErrorMessage(body.errors);
    }
  };
};

const fileDeleted = (id) => ({
  type: types.fileDeleted,
  payload: id,
});
