import {
  getRunEnv,
  openCsvFileDialog,
  saveFile,
  RUN_ENV,
  logger,
} from '@/adapters';

// openCsvFileDialog
export const openCsvFileDialog = async (): Promise<null | string | string[]> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        const file = await openCsvFileDialog();
        return file ? file.name : null;
      default:
        throw new Error(`Unsupported`);
    }
  } catch (error) {
    logger.error('Error open csv file.');
    throw error;
  }
};

// Function for downloading file content
export async function openFileSaveDialog(
  fileContent: Uint8Array | Blob | string,
  fileName: string,
) {
  switch (getRunEnv()) {
    case RUN_ENV.BROWSER:
      let blob: Blob;
      if (fileContent instanceof Blob) {
        blob = fileContent;
      } else if (fileContent instanceof Uint8Array) {
        blob = new Blob([fileContent]);
      } else {
        blob = new Blob([fileContent], { type: 'text/plain' });
      }
      return saveFile(blob, fileName);
    default:
      throw new Error(`Unsupported environment for file download`);
  }
}
