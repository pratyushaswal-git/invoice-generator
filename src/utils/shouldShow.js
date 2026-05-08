export const shouldShow = (field) =>
  field.visible === true &&
  field.value !== null &&
  field.value !== undefined &&
  String(field.value).trim() !== ''
