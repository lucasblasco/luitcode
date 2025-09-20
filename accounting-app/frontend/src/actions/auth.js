import { fetchWithoutToken, fetchWithToken } from "../helpers/fetch";
import { handleErrorMessage } from "../helpers/handleMessage";
import { types } from "../types/types";

export const startLogin = (email, password) => {
  return async (dispatch) => {
    const response = await fetchWithoutToken("auth", { email, password }, "POST");
    const body = await response.json();
    if (body.ok) {
      const { uid, firstName, lastName, token } = body;
      saveToken(token);
      dispatch(login({ uid, firstName, lastName }));
    } else {
      handleErrorMessage(body.errors);
    }
  };
};

const login = (user) => ({
  type: types.authLogin,
  payload: user,
});

const saveToken = (token) => {
  localStorage.setItem("token", token);
  localStorage.setItem("token-init-date", new Date().getTime());
};

export const startRegister = (firstName, lastName, email, password) => {
  return async (dispatch) => {
    const response = await fetchWithoutToken("auth/register", { firstName, lastName, email, password }, "POST");
    const body = await response.json();
    if (body.ok) {
      const { uid, firstName, lastName, token } = body;
      saveToken(token);
      dispatch(login({ uid, firstName, lastName }));
    } else {
      handleErrorMessage(body.errors);
    }
  };
};

export const startChecking = () => {
  return async (dispatch) => {
    const response = await fetchWithToken("auth/renew");
    const body = await response.json();
    if (body.ok) {
      const { uid, firstName, lastName, token } = body;
      saveToken(token);
      dispatch(login({ uid, firstName, lastName }));
    } else {
      dispatch(chekingFinish());
    }
  };
};

const chekingFinish = () => ({
  type: types.authChekingFinish,
});

export const startLogout = () => {
  return (dispatch) => {
    localStorage.clear();
    dispatch(logout());
  };
};

const logout = () => ({
  type: types.authLogout,
});
