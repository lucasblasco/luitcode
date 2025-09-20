const baseUrl = process.env.REACT_APP_API_URL;

export const fetchWithoutToken = (endpoint, data, method = "GET") => {
  const url = `${baseUrl}/${endpoint}`;
  if (method === "GET") {
    return fetch(url);
  }

  return fetch(url, {
    method,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
};

export const fetchWithToken = (endpoint, data, method = "GET", isFormData = false) => {
  let url = `${baseUrl}/${endpoint}`;
  const token = localStorage.getItem("token") || "";

  if (method === "GET") {
    if (data) {
      url += addQueryParams(data);
    }

    return fetch(url, {
      method,
      headers: {
        "x-token": token,
      },
    });
  }

  if (method === "POST" && isFormData) {
    return fetch(url, {
      method,
      headers: {
        "x-token": token,
      },
      body: data,
    });
  }

  return fetch(url, {
    method,
    headers: {
      "Content-Type": "application/json",
      "x-token": token,
    },
    body: JSON.stringify(data),
  });
};

const addQueryParams = (data) => {
  let urlWithQuery = "";
  const properties = Object.entries(data);
  properties.forEach(([key, value]) => {
    if (urlWithQuery.length === 0) {
      urlWithQuery += "?";
    } else {
      urlWithQuery += "&";
    }
    urlWithQuery += `${key}=${value}`;
  });
  return urlWithQuery;
};
