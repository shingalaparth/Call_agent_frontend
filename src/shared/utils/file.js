export const formatFileSize = (sizeInBytes) => {
  if (!sizeInBytes) return "-";

  if (sizeInBytes < 1024) {
    return `${sizeInBytes} B`;
  }

  const sizeInKiB = sizeInBytes / 1024;
  if (sizeInKiB < 1024) {
    return `${sizeInKiB.toFixed(2)} KiB`;
  }

  const sizeInMiB = sizeInKiB / 1024;
  if (sizeInMiB < 1024) {
    return `${sizeInMiB.toFixed(2)} MiB`;
  }

  const sizeInGiB = sizeInMiB / 1024;
  return `${sizeInGiB.toFixed(2)} GiB`;
};
