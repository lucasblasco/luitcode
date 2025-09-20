import { types } from "../types/types";

const initialState = {
  loading: false,
  selectedFile: false,
  lastResultInserted: null,
  lastResultTotal: null,
  files: [],
};

export const fileUploadReducer = (state = initialState, action) => {
  switch (action.type) {
    case types.fileSelected:
      return {
        ...state,
        selectedFile: true,
      };

    case types.fileClearSelection:
      return {
        ...state,
        selectedFile: false,
      };

    case types.fileLoading:
      return {
        ...state,
        loading: true,
      };

    case types.fileFinishLoading:
      return {
        ...state,
        loading: false,
      };

    case types.fileUploaded:
      return {
        ...state,
        loading: false,
        lastResultInserted: action.payload.inserted,
        lastResultTotal: action.payload.total,
      };

    case types.fileLoaded:
      return {
        ...state,
        files: [...action.payload],
        loading: false,
      };

    case types.fileDeleted:
      return {
        ...state,
        files: state.files.filter((file) => file.id !== action.payload),
      };

    default:
      return state;
  }
};
