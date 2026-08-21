import { useState, useCallback } from 'react';
import type { UploadState, FileValidationResult } from '../types';
import { validateFile } from '../utils/fileValidation';

export function useUpload() {
  const [uploadState, setUploadState] = useState<UploadState>({
    file: null,
    jobDescription: '',
    hasJobDescription: false,
  });
  const [fileError, setFileError] = useState<string | null>(null);

  const handleFileSelect = useCallback((file: File) => {
    const validation: FileValidationResult = validateFile(file);
    if (!validation.valid) {
      setFileError(validation.error || 'Invalid file');
      return;
    }
    setFileError(null);
    setUploadState((prev) => ({ ...prev, file }));
  }, []);

  const handleFileRemove = useCallback(() => {
    setFileError(null);
    setUploadState((prev) => ({ ...prev, file: null }));
  }, []);

  const handleJobDescriptionChange = useCallback((value: string) => {
    setUploadState((prev) => ({
      ...prev,
      jobDescription: value,
      hasJobDescription: value.trim().length > 0,
    }));
  }, []);

  const resetUpload = useCallback(() => {
    setFileError(null);
    setUploadState({ file: null, jobDescription: '', hasJobDescription: false });
  }, []);

  return {
    uploadState,
    fileError,
    handleFileSelect,
    handleFileRemove,
    handleJobDescriptionChange,
    resetUpload,
  };
}
