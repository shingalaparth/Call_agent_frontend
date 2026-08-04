/**
 * Validates additional fields against required fields in configuration.
 * @param {Array} additionalFields - Array of field configuration objects
 * @param {Object} filterValues - Object containing current field values
 * @returns {boolean} - True if valid, false otherwise
 */
export const validateAdditionalFields = (additionalFields, filterValues) => {
  const invalidField = (additionalFields || []).find((field) => {
    if (field.isRequired) {
      return (
        !filterValues ||
        !filterValues[field.name] ||
        filterValues[field.name].trim() === ""
      );
    }
    return false;
  });

  return !invalidField;
};
