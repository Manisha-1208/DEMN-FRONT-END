/**
 * PreProcessSSEClient - Real-time SSE client for upload pre-processing updates
 * Handles text extraction, content analysis, and moderation during file upload
 * 
 * Uses EventSource with token as query parameter (EventSource doesn't support custom headers)
 * 
 * @class PreProcessSSEClient
 */

import { API_URL as BASE_API_URL } from '../services/api';

// Share the same backend base URL that axios uses so mobile devices hit the reachable host
const normalizeBaseUrl = (url) => {
  if (!url) return '/api';
  return url.endsWith('/') ? url.slice(0, -1) : url;
};

const API_URL = normalizeBaseUrl(BASE_API_URL);

// Constants
const DEFAULT_MAX_RECONNECT_ATTEMPTS = 3;
const DEFAULT_RECONNECT_DELAY = 2000; // 2 seconds

export class PreProcessSSEClient {
  /**
   * @param {string} taskId - Task ID from pre-process API
   * @param {string} token - JWT authentication token
   */
  constructor(taskId, token) {
    this.taskId = taskId;
    this.token = token;
    this.eventSource = null;
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = DEFAULT_MAX_RECONNECT_ATTEMPTS;
    this.reconnectDelay = DEFAULT_RECONNECT_DELAY;
    this.reconnectTimeoutId = null; // Track timeout for cleanup
    this.listeners = {
      progress: [],
      success: [],
      failure: [],
      error: []
    };
    this.isConnected = false;
  }

  /**
   * Connect to SSE endpoint and start receiving updates
   * Uses EventSource with token as query parameter (EventSource doesn't support custom headers)
   */
  /**
   * Connect to SSE endpoint and start receiving updates
   * Note: Token is passed as query parameter because EventSource doesn't support custom headers
   */
  connect() {
    // Use query parameter for token as EventSource doesn't support custom headers
    const url = `${API_URL}/uploads/pre-process/stream/${this.taskId}?token=${encodeURIComponent(this.token)}`;

    if (import.meta.env.DEV) {
      console.log(`[PRE-PROCESS SSE] Connecting to task ${this.taskId}`);
    }

    try {
      this.eventSource = new EventSource(url);

      this.eventSource.onopen = () => {
        if (import.meta.env.DEV) {
          console.log(`[PRE-PROCESS SSE] ✅ Connected to task ${this.taskId}`);
        }
        this.isConnected = true;
        this.reconnectAttempts = 0; // Reset on successful connection
      };

      this.eventSource.onmessage = (event) => {
        try {
          // SSE format: "data: <JSON>\n\n"
          // EventSource automatically parses and gives us event.data
          const data = JSON.parse(event.data);
          this.handleMessage(data);
        } catch (error) {
          // Only log parsing errors in development
          if (import.meta.env.DEV) {
            console.error('[PRE-PROCESS SSE] Failed to parse message:', error, event.data);
          }
          // Emit error event for error handling
          this.emit('error', new Error('Failed to parse SSE message'));
        }
      };

      this.eventSource.onerror = (error) => {
        // Don't log error if we just closed it intentionally
        if (this.eventSource?.readyState === EventSource.CLOSED) return;

        if (import.meta.env.DEV) {
          console.error('[PRE-PROCESS SSE] Connection error:', error);
        }
        this.isConnected = false;
        this.handleError(error);
      };
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error('[PRE-PROCESS SSE] Connection failed:', error);
      }
      this.isConnected = false;
      this.handleError(error);
    }
  }


  /**
   * Handle incoming SSE messages
   */
  /**
   * Handle incoming SSE messages
   * @param {Object} data - Parsed message data
   * @param {string} data.state - Message state (PENDING, PROGRESS, SUCCESS, FAILURE)
   * @param {string} data.status - Status message
   * @param {number} data.progress - Progress percentage (0-100)
   * @param {Object} data.result - Result object (for SUCCESS state)
   */
  handleMessage(data) {
    const { state, status, progress, result } = data;

    if (import.meta.env.DEV) {
      console.log(`[PRE-PROCESS SSE] Task ${this.taskId} - State: ${state}`, {
        status,
        progress,
        hasResult: !!result
      });
    }

    switch (state) {
      case 'PENDING':
        this.emit('progress', {
          state: 'PENDING',
          status: status || 'Waiting to start...',
          progress: 0
        });
        break;

      case 'PROGRESS':
        this.emit('progress', {
          state: 'PROGRESS',
          status: status || 'Processing...',
          progress: progress || 0
        });
        break;

      case 'SUCCESS':
        if (import.meta.env.DEV) {
          console.log('[PRE-PROCESS SSE] Task completed successfully');
        }
        this.emit('success', {
          state: 'SUCCESS',
          status: status || 'Processing complete!',
          progress: 100,
          result: result || {}
        });
        this.disconnect();
        break;

      case 'FAILURE':
        if (import.meta.env.DEV) {
          console.error('[PRE-PROCESS SSE] Task failed:', status);
        }
        this.emit('failure', {
          state: 'FAILURE',
          status: status || 'Processing failed',
          error: status
        });
        this.disconnect();
        break;

      default:
        if (import.meta.env.DEV) {
          console.warn('[PRE-PROCESS SSE] Unknown state:', state);
        }
    }
  }

  /**
   * Handle SSE errors and implement reconnection logic
   * @param {Error} error - Error object
   */
  handleError(error) {
    // Clear any existing reconnect timeout
    if (this.reconnectTimeoutId) {
      clearTimeout(this.reconnectTimeoutId);
      this.reconnectTimeoutId = null;
    }

    this.disconnect();

    if (import.meta.env.DEV && error) {
      console.error('[PRE-PROCESS SSE] Connection error details:', error);
    }

    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      const delay = this.reconnectDelay * this.reconnectAttempts;

      if (import.meta.env.DEV) {
        console.log(`[PRE-PROCESS SSE] Reconnecting (attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts}) in ${delay}ms...`);
      }

      // Store timeout ID for cleanup
      this.reconnectTimeoutId = setTimeout(() => {
        this.reconnectTimeoutId = null;
        this.connect();
      }, delay); // Exponential backoff
    } else {
      if (import.meta.env.DEV) {
        console.error('[PRE-PROCESS SSE] Max reconnection attempts reached');
      }
      this.emit('error', new Error('Connection failed after multiple retries'));
    }
  }

  /**
   * Disconnect from SSE endpoint and cleanup resources
   */
  disconnect() {
    // Clear any pending reconnection timeout
    if (this.reconnectTimeoutId) {
      clearTimeout(this.reconnectTimeoutId);
      this.reconnectTimeoutId = null;
    }

    // Close EventSource connection
    if (this.eventSource) {
      this.eventSource.close();
      this.eventSource = null;
    }

    // Clear all listeners to prevent memory leaks
    this.listeners = {
      progress: [],
      success: [],
      failure: [],
      error: []
    };

    this.isConnected = false;

    if (import.meta.env.DEV) {
      console.log('[PRE-PROCESS SSE] Disconnected and cleaned up');
    }
  }

  /**
   * Register event listener
   * @param {string} event - Event name ('progress', 'success', 'failure', 'error')
   * @param {Function} callback - Callback function
   * @returns {PreProcessSSEClient} - Returns this for method chaining
   */
  on(event, callback) {
    if (this.listeners[event] && typeof callback === 'function') {
      this.listeners[event].push(callback);
    }
    return this; // Allow chaining
  }

  /**
   * Emit event to all registered listeners
   * @param {string} event - Event name
   * @param {*} data - Data to pass to listeners
   */
  emit(event, data) {
    if (this.listeners[event]) {
      this.listeners[event].forEach(callback => {
        try {
          callback(data);
        } catch (error) {
          // Prevent listener errors from breaking the SSE client
          if (import.meta.env.DEV) {
            console.error(`[PRE-PROCESS SSE] Error in ${event} listener:`, error);
          }
        }
      });
    }
  }

  /**
   * Remove event listener
   * @param {string} event - Event name
   * @param {Function} callback - Callback function to remove
   * @returns {PreProcessSSEClient} - Returns this for method chaining
   */
  off(event, callback) {
    if (this.listeners[event]) {
      this.listeners[event] = this.listeners[event].filter(cb => cb !== callback);
    }
    return this;
  }

  /**
   * Check if connected
   */
  get connected() {
    return this.isConnected;
  }
}

export default PreProcessSSEClient;
