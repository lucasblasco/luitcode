import { combineReducers } from "redux";
import { authReducer } from "./authReducer";
import { customerReducer } from "./customerReducer";
import { fileUploadReducer } from "./fileUploadReducer";
import { voucherReducer } from "./voucherReducer";

export const rootReducer = combineReducers({
  auth: authReducer,
  customer: customerReducer,
  file: fileUploadReducer,
  voucher: voucherReducer,
});
