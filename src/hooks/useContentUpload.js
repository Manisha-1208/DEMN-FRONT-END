import { useState, useCallback, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { uploadsAPI } from '../services/api';
import { useNotifications } from '../context/NotificationContext';
import { compressImage } from '../utils/imageCompression';
import PreProcessSSEClient from '../utils/preProcessSSE';

/**
 * Custom hook for content upload (posts and reels)
 * Consolidates all pre-processing and upload logic
 * 
 * @param {string} contentType - 'post' or 'reel'
 * @param {object} api - API methods { create }
 * @param {object} config - Configuration { maxBytes, allowedExt, contentField, contentType }
 */
export const useContentUpload = (contentType, api, config) => {
  const {
    maxBytes,
    allowedExt,
    contentField, // 'image' or 'video'
    contentType: uploadContentType, // 'image' or 'video' for pre-process
    title,
    analyzeMessage,
    readyMessage
  } = config;

  const [file, setFile] = useState(null);
  const [caption, setCaption] = useState('');
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Pre-processing state
  const [isPreProcessing, setIsPreProcessing] = useState(false);
  const [preProcessComplete, setPreProcessComplete] = useState(false);
  const [preProcessingToken, setPreProcessingToken] = useState(null);
  const [preProcessStatus, setPreProcessStatus] = useState('');
  const [preProcessProgress, setPreProcessProgress] = useState(0);
  const [preProcessFailed, setPreProcessFailed] = useState(false);

  const navigate = useNavigate();
  const { addNotification, showSnackbar } = useNotifications();
  const sseClientRef = useRef(null);
  const fileInputRef = useRef(null);
  const previewUrlRef = useRef(null); // Track preview URL for cleanup

  /**
   * Disconnect SSE client
   */
  const disconnectSSE = useCallback(() => {
    if (sseClientRef.current) {
      sseClientRef.current.disconnect();
      sseClientRef.current = null;
    }
  }, []);

  // Set page title and cleanup on unmount
  useEffect(() => {
    document.title = title;
    return () => {
      // Cleanup SSE connection
      disconnectSSE();
      
      // Cleanup preview URL to prevent memory leaks
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
        previewUrlRef.current = null;
      }
    };
  }, [title, disconnectSSE]);

  /**
   * Start SSE connection for real-time pre-processing updates
   */
  const startSSEConnection = useCallback((taskId) => {
    disconnectSSE();

    const token = localStorage.getItem('token');
    if (!token) {
      console.error('[PRE-PROCESS SSE] No auth token found');
      return;
    }

    console.log('[PRE-PROCESS SSE] Starting SSE connection for task:', taskId);

    const client = new PreProcessSSEClient(taskId, token);

    // Handle progress updates (PENDING, PROGRESS)
    client.on('progress', (data) => {
      console.log(`[PRE-PROCESS SSE] Progress update:`, data);
      setPreProcessStatus(data.status);
      setPreProcessProgress(data.progress || 0);
    });

    // Handle success
    client.on('success', (data) => {
      console.log('[PRE-PROCESS SSE] ✅ Processing complete:', data);

      // Check for moderation errors in result
      if (data.result?.moderation_error) {
        setIsPreProcessing(false);
        setPreProcessFailed(true);
        const modError = data.result.moderation_error;
        const violations = modError.violations || [];
        const violationText = violations.length > 0 
          ? `Violations: ${violations.join(', ')}` 
          : '';
        const errorMessage = modError.message || 'Content violates community guidelines';
        showSnackbar(
          violationText ? `${errorMessage}. ${violationText}` : errorMessage,
          'error',
          { duration: 6000 }
        );
        return;
      }

      // Check for video processing failure
      if (uploadContentType === 'video' && data.result?.success === false) {
        setPreProcessStatus('Pre-processing unavailable (will process during upload)');
        setIsPreProcessing(false);
        setPreProcessComplete(false);
        setPreProcessingToken(null);
        return;
      }

      // Success - store token if available
      if (data.result?.processing_token) {
        setPreProcessingToken(data.result.processing_token);
      }

      setPreProcessStatus(readyMessage);
      setPreProcessProgress(100);
      setPreProcessComplete(true);
      setIsPreProcessing(false);
      showSnackbar(readyMessage, 'success');
    });

    // Handle failure
    client.on('failure', (data) => {
      console.error('[PRE-PROCESS SSE] ❌ Processing failed:', data);
      setPreProcessStatus('Pre-processing failed');
      setIsPreProcessing(false);
      setPreProcessComplete(false);
      setPreProcessFailed(true);
      // DON'T clear the token - user may want to retry or the backend may still accept it

      // Only show error for images, videos can fall back to upload-time processing
      if (uploadContentType === 'image') {
        showSnackbar(`Analysis failed: ${data.status}`, 'warning');
      }
    });

    // Handle connection errors
    client.on('error', (error) => {
      console.error('[PRE-PROCESS SSE] Connection error:', error);
      // Don't clear state on connection errors - token is still valid
      // The backend is still processing, we just lost the real-time updates
      setPreProcessStatus('Checking status...');
      // Keep isPreProcessing true - the backend task is likely still running
    });

    // Connect and store reference
    client.connect();
    sseClientRef.current = client;
  }, [disconnectSSE, uploadContentType, readyMessage, showSnackbar]);

  const handleFileChange = useCallback(async (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    const ext = (selectedFile.name.split('.').pop() || '').toLowerCase();
    if (!allowedExt.includes(ext)) {
      showSnackbar(`Unsupported ${contentField} type. Allowed: ${allowedExt.join(', ')}.`, 'error');
      return;
    }
    if (selectedFile.size > maxBytes) {
      const maxMB = Math.round(maxBytes / (1024 * 1024));
      showSnackbar(`${contentField === 'image' ? 'Image' : 'Video'} is too large. Maximum allowed size is ${maxMB} MB.`, 'error');
      return;
    }

    setError('');

    // Image compression (only for posts) - happens silently in background
    let processedFile = selectedFile;
    if (contentType === 'post') {
      try {
        processedFile = await compressImage(selectedFile);
      } catch (compressionErr) {
        console.error("Image compression failed:", compressionErr);
        // Silently fall back to original file if compression fails
        processedFile = selectedFile;
      }
    }

    setFile(processedFile);
    
    // Cleanup previous preview URL to prevent memory leaks
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
    }
    
    const newPreviewUrl = URL.createObjectURL(processedFile);
    previewUrlRef.current = newPreviewUrl;
    setPreview(newPreviewUrl);

    // Start pre-processing
    setIsPreProcessing(true);
    setPreProcessComplete(false);
    setPreProcessFailed(false);
    setPreProcessStatus(analyzeMessage || `Starting ${contentField} analysis...`);

    try {
      const formData = new FormData();
      formData.append('file', processedFile);
      formData.append('content_type', uploadContentType);

      const response = await uploadsAPI.startPreProcess(formData);

      if (response.data.success) {
        const taskId = response.data.task_id;
        const token = response.data.processing_token;

        // Store token if provided immediately
        if (token) {
          setPreProcessingToken(token);
        }

        // Start SSE connection for real-time updates
        startSSEConnection(taskId);
      } else {
        setIsPreProcessing(false);
        setPreProcessStatus('Pre-processing unavailable (will process during upload)');
      }
    } catch (err) {
      console.error('[PRE-PROCESS] Failed:', err);
      const errorMsg = err.response?.data?.error || 'Pre-processing failed';
      if (contentType === 'post') {
        showSnackbar(`Analysis skipped: ${errorMsg}`, 'warning');
      }
      setIsPreProcessing(false);
      setPreProcessStatus('Pre-processing unavailable (will process during upload)');
      setPreProcessFailed(false); // Allow user to try submit anyway
    }
  }, [contentType, contentField, uploadContentType, allowedExt, maxBytes, startSSEConnection, showSnackbar, analyzeMessage]);

  const handleRemoveMedia = useCallback(() => {
    // Cleanup preview URL to prevent memory leaks
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
    
    setFile(null);
    setPreview(null);
    setIsPreProcessing(false);
    setPreProcessComplete(false);
    setPreProcessFailed(false);
    setPreProcessingToken(null);
    setPreProcessStatus('');
    setPreProcessProgress(0);
    disconnectSSE();
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [disconnectSSE]);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    if (!file) {
      showSnackbar(`Please select a ${contentField}`, 'error');
      return;
    }

    setLoading(true);
    setError('');

    const formData = new FormData();
    formData.append(contentField, file);
    formData.append('caption', caption);

    if (preProcessingToken) {
      formData.append('processing_token', preProcessingToken);
    }

    try {
      // Call API create method (supports onProgress callback if needed)
      const response = await api.create(formData);
      const contentData = response.data[contentType];
      const contentId = contentData.id;

      // Store content data for instant feed update
      sessionStorage.setItem(`pending_${contentType}_${contentId}`, JSON.stringify(contentData));

      addNotification({
        [`${contentType}Id`]: contentId,
        type: 'processing',
        message: `Submitting ${contentType}...`,
        progress: 5,
        persistent: true
      });

      showSnackbar(
        `${contentType === 'post' ? 'Post' : 'Reel'} submitted! Processing in background...`,
        'success',
        { duration: 4000 }
      );
      navigate('/feed', { replace: true });

    } catch (err) {
      setLoading(false);
      if (err.response && [400, 500, 503].includes(err.response.status)) {
        const errorData = err.response.data || {};
        const modError = errorData.moderation_error || errorData;
        const violations = modError.violations || [];
        const violationText = violations.length > 0 
          ? `Violations: ${violations.join(', ')}` 
          : '';
        const errorMessage = modError.message || errorData.error || `Failed to create ${contentType}`;

        const combinedErrorText = `${(errorData.error || '')} ${(errorData.message || '')}`.toLowerCase();
        const processingTokenIssue = combinedErrorText.includes('processing token');

        if (processingTokenIssue) {
          setPreProcessingToken(null);
          setPreProcessComplete(false);
          setPreProcessFailed(true);
          setPreProcessStatus('Pre-processing expired. Please re-run analysis.');
          showSnackbar(errorData.message || errorMessage, 'warning', { duration: 6000 });
          return;
        }

        showSnackbar(
          violationText ? `${errorMessage}. ${violationText}` : errorMessage,
          'error',
          { duration: 6000 }
        );
      } else {
        const errorMsg = err.response?.data?.error || `Failed to create ${contentType}`;
        setError(errorMsg);
        showSnackbar(errorMsg, 'error');
      }
    }
  }, [file, caption, preProcessingToken, contentType, contentField, api, addNotification, navigate, showSnackbar]);

  return {
    // State
    file,
    caption,
    setCaption,
    preview,
    loading,
    error,
    isPreProcessing,
    preProcessComplete,
    preProcessStatus,
    preProcessProgress,
    preProcessFailed,
    
    // Refs
    fileInputRef,
    
    // Handlers
    handleFileChange,
    handleRemoveMedia,
    handleSubmit,
  };
};

