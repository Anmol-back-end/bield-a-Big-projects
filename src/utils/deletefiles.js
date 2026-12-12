import { ApiError } from './ApiError.js';
import { unlink } from 'node:fs/promises';
import { ApiError } from './ApiError.js';

const deleteFiles = async (filePath) => {
    try {
        if (filePath) {
            await unlink(filePath);
        } else {
            throw new ApiError(400, "File path is undefined or null. Cannot delete file.");
        }
    } catch (error) {
        console.error("Error deleting file:", error);
        throw new ApiError(500, "Error occurred while deleting file.");
    }
};

export { deleteFiles };