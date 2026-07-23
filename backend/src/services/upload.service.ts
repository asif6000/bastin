import { cloudinary } from '../config/cloudinary';
import { logger } from '../utils/logger';

interface UploadResult {
  url: string;
  publicId: string;
  width?: number;
  height?: number;
  format?: string;
}

export const uploadToCloudinary = async (
  file: Express.Multer.File,
  folder: string = 'uploads',
  options?: { width?: number; height?: number; quality?: number }
): Promise<UploadResult> => {
  try {
    const base64String = file.buffer.toString('base64');
    const dataUri = `data:${file.mimetype};base64,${base64String}`;

    const result = await cloudinary.uploader.upload(dataUri, {
      folder: `home_services/${folder}`,
      resource_type: 'auto',
      transformation: [
        {
          width: options?.width || 1200,
          height: options?.height || 1200,
          crop: 'limit',
          quality: options?.quality || 90,
          fetch_format: 'auto',
        },
      ],
    });

    return {
      url: result.secure_url,
      publicId: result.public_id,
      width: result.width,
      height: result.height,
      format: result.format,
    };
  } catch (error: any) {
    logger.error(`Cloudinary upload failed: ${error.message}`);
    throw new Error(`File upload failed: ${error.message}`);
  }
};

export const uploadMultipleToCloudinary = async (
  files: Express.Multer.File[],
  folder: string = 'uploads'
): Promise<UploadResult[]> => {
  const uploads = files.map((file) => uploadToCloudinary(file, folder));
  return Promise.all(uploads);
};

export const deleteFromCloudinary = async (publicId: string): Promise<boolean> => {
  try {
    if (!publicId) return false;

    const result = await cloudinary.uploader.destroy(publicId);
    return result.result === 'ok';
  } catch (error: any) {
    logger.error(`Cloudinary delete failed: ${error.message}`);
    return false;
  }
};

export const deleteMultipleFromCloudinary = async (publicIds: string[]): Promise<boolean> => {
  try {
    const validIds = publicIds.filter((id) => id && id.length > 0);
    if (validIds.length === 0) return true;

    const result = await cloudinary.api.delete_resources(validIds);
    return true;
  } catch (error: any) {
    logger.error(`Cloudinary bulk delete failed: ${error.message}`);
    return false;
  }
};
