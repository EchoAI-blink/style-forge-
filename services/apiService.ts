// Helper to convert data URI to Blob for multipart/form-data
const dataURIToBlob = (dataURI: string): Blob => {  
  const byteString = atob(dataURI.split(',')[1]);
  const mimeString = dataURI.split(',')[0].split(':')[1].split(';')[0];
  const ab = new ArrayBuffer(byteString.length);
  const ia = new Uint8Array(ab);
  for (let i = 0; i < byteString.length; i++) {
    ia[i] = byteString.charCodeAt(i);
  }
  return new Blob([ab], { type: mimeString });
};

const handleApiError = async (response: Response): Promise<never> => {
    try {
        const errorData = await response.json();
        throw new Error(errorData.message || `API Error: ${response.statusText}`);
    } catch (e) {
        if (e instanceof Error) throw e;
        throw new Error(`API Error: ${response.statusText}`);
    }
}

export const generateImage = async (
  portraitImage: string,
  garmentImage: string,
  backgroundColor: string,
  lighting: string,
  notes: string
): Promise<{ image: string }> => {
  const formData = new FormData();
  formData.append('portrait', dataURIToBlob(portraitImage), 'portrait.png');
  formData.append('garment', dataURIToBlob(garmentImage), 'garment.png');
  formData.append('background_color', backgroundColor);
  formData.append('lighting', lighting);
  if (notes) {
    formData.append('notes', notes);
  }

  const response = await fetch('/api/generate', {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    await handleApiError(response);
  }

  const result = await response.json();
  return { image: `data:image/png;base64,${result.image}` };
};

export const editImage = async (
  baseImage: string,
  instruction: string
): Promise<{ image: string }> => {
  const formData = new FormData();
  formData.append('base_image', dataURIToBlob(baseImage), 'base.png');
  formData.append('instruction', instruction);

  const response = await fetch('/api/edit', {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    await handleApiError(response);
  }

  const result = await response.json();
  return { image: `data:image/png;base64,${result.image}` };
};
