export const formatFilters = (filters) => {
  if (!filters) {
    return null;
  }
  let filterParams = {};
  filters.forEach((filter) => {
    filterParams = {
      ...filterParams,
      [filter.name]: filter.value,
    };
  });
  return filterParams;
};
