export function getListData(response, resourceName) {
  if (Array.isArray(response)) return response;
  if (response && Array.isArray(response.data)) return response.data;

  throw new Error(
    `${resourceName} API response must be an array or an object with a data array.`,
  );
}

export function getRecordData(response, propertyName) {
  if (response === null || response === undefined) return null;
  if (typeof response !== "object" || Array.isArray(response)) {
    throw new Error("The API response must be an object.");
  }

  let record = response;
  if (Object.prototype.hasOwnProperty.call(response, propertyName)) {
    record = response[propertyName];
  } else if (Object.prototype.hasOwnProperty.call(response, "data")) {
    record = response.data;
  }

  if (record === null || record === undefined) return null;
  if (typeof record !== "object" || Array.isArray(record)) {
    throw new Error("The API record response must be an object.");
  }
  return Object.keys(record).length ? record : null;
}
