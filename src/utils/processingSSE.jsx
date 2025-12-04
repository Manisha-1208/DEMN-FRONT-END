/**
 * ═══════════════════════════════════════════════════════════
 * WORKFLOWS IN THIS FILE:
 *
 *  1. SSE FLOW: Step 1/4 → connect() - Create EventSource connection with JWT token
 *  2. SSE FLOW: Step 2/4 → handleMessage() - Parse SSE messages, emit update/complete events
 *  3. SSE FLOW: Step 3/4 → handleError() - Reconnection logic with exponential backoff
 *  4. SSE FLOW: Step 4/4 → disconnect() - Close EventSource, cleanup listeners
 * ═══════════════════════════════════════════════════════════
 */

import { API_URL as BASE_API_URL } from '../services/api';

// Mirror axios base URL so EventSource uses the same reachable host on mobile
const normalizeBaseUrl = (url) => {
  if (!url) return '/api';
  return url.endsWith('/') ? url.slice(0, -1) : url;
};

const API_URL = normalizeBaseUrl(BASE_API_URL);

// Constants
const DEFAULT_MAX_RECONNECT_ATTEMPTS = 5;
const DEFAULT_RECONNECT_DELAY = 2000; // 2 seconds
const TERMINAL_STATUSES = ['complete', 'error', 'rejected'];

export class ProcessingSSEClient {
  /**
   * @param {string} contentType - 'post' or 'reel'
   * @param {string} contentId - Post or reel ID
   * @param {string} token - JWT authentication token
   */
  constructor(contentType, contentId, token) {
    this.contentType = contentType;
    this.contentId = contentId;
    this.token = token;
    this.eventSource = null;
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = DEFAULT_MAX_RECONNECT_ATTEMPTS;
    this.reconnectDelay = DEFAULT_RECONNECT_DELAY;
    this.reconnectTimeoutId = null; // Track timeout for cleanup
    this.listeners = {
      update: [],
      complete: [],
      error: []
    };
    this.isConnected = false;
  }

  // ─── SSE FLOW: Step 1/4 ─── Create EventSource connection (token in query param, no custom headers)
  connect() {
    const endpoint = this.contentType === 'post' ? 'posts' : 'reels';
    const url = `${API_URL}/${endpoint}/${this.contentId}/processing-status/stream?token=${encodeURIComponent(this.token)}`;

    if (import.meta.env.DEV) {
      console.log(`[SSE] Connecting to ${this.contentType} ${this.contentId}`);
    }

    try {
      this.eventSource = new EventSource(url);

      this.eventSource.onopen = () => {
        if (import.meta.env.DEV) {
          console.log(`[SSE] Connected to ${this.contentType} ${this.contentId}`);
        }
        this.isConnected = true;
        this.reconnectAttempts = 0; // Reset on successful connection
      };

      this.eventSource.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          this.handleMessage(data);
        } catch (error) {
          if (import.meta.env.DEV) {
            console.error('[SSE] Failed to parse message:', error);
          }
          // Emit error event for error handling
          this.emit('error', new Error('Failed to parse SSE message'));
        }
      };

      this.eventSource.onerror = (error) => {
        // Don't log error if we just closed it intentionally
        if (this.eventSource?.readyState === EventSource.CLOSED) return;

        if (import.meta.env.DEV) {
          console.error('[SSE] Connection error:', error);
        }
        this.isConnected = false;
        this.handleError(error);
      };
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error('[SSE] Connection failed:', error);
      }
      this.isConnected = false;
      this.handleError(error);
    }
  }

  // ─── SSE FLOW: Step 2/4 ─── Parse SSE messages, emit update/complete events based on processing status
  handleMessage(data) {
    const isTerminal = TERMINAL_STATUSES.includes(data.processing_status);

    if (import.meta.env.DEV) {
      console.log(`[SSE] ${this.contentType} ${this.contentId} - Received message:`, {
        type: data.type,
        processing_status: data.processing_status,
        progress: data.progress,
        message: data.message,
        isTerminal
      });
    }

    if (data.type === 'connected') {
      if (import.meta.env.DEV) {
        console.log(`[SSE] ${this.contentType} ${this.contentId} - Initial status:`, data);
      }

      if (isTerminal) {
        if (import.meta.env.DEV) {
          console.log('[SSE] Job already finished upon connection. Triggering complete.');
        }
        this.emit('update', this.normalizeData(data));
        this.emit('complete', this.normalizeData(data));
        this.disconnect();
        return;
      }

      this.emit('update', this.normalizeData(data));
      return;
    }

    if (data.type === 'heartbeat') {
      return;
    }

    this.emit('update', this.normalizeData(data));

    if (isTerminal) {
      this.emit('complete', this.normalizeData(data));
      this.disconnect();
    }
  }

  /**
   * Normalize SSE data to ensure all required fields are present
   */
  normalizeData(data) {
    return {
      // Processing state
      processing_status: data.processing_status || 'pending',
      progress: data.progress !== undefined ? data.progress : 0,
      step: data.step || '',
      message: data.message || 'Processing...',

      // Verification
      verification_status: data.verification_status || null,

      // Rejection/Error details
      reason: data.reason || null,
      violations: data.violations || null,

      // Metadata
      type: data.type,
      timestamp: data.timestamp || new Date().toISOString(),
    };
  }

  // ─── SSE FLOW: Step 3/4 ─── Handle connection errors, implement reconnection with exponential backoff (max 5 attempts)
  handleError(error) {
    if (this.reconnectTimeoutId) {
      clearTimeout(this.reconnectTimeoutId);
      this.reconnectTimeoutId = null;
    }

    this.disconnect();

    if (import.meta.env.DEV && error) {
      console.error('[SSE] Connection error details:', error);
    }

    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      const delay = this.reconnectDelay * this.reconnectAttempts;

      if (import.meta.env.DEV) {
        console.log(`[SSE] Reconnecting (attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts}) in ${delay}ms...`);
      }

      this.reconnectTimeoutId = setTimeout(() => {
        this.reconnectTimeoutId = null;
        this.connect();
      }, delay);
    } else {
      if (import.meta.env.DEV) {
        console.error('[SSE] Max reconnection attempts reached');
      }
      this.emit('error', new Error('Max reconnection attempts reached'));
    }
  }

  // ─── SSE FLOW: Step 4/4 ─── Close EventSource, clear reconnection timeout, remove all listeners
  disconnect() {
    if (this.reconnectTimeoutId) {
      clearTimeout(this.reconnectTimeoutId);
      this.reconnectTimeoutId = null;
    }

    if (this.eventSource) {
      this.eventSource.close();
      this.eventSource = null;
    }

    this.listeners = {
      update: [],
      complete: [],
      error: []
    };

    this.isConnected = false;

    if (import.meta.env.DEV) {
      console.log('[SSE] Disconnected and cleaned up');
    }
  }

  /**
   * Register event listener
   * @param {string} event - Event name ('update', 'complete', 'error')
   * @param {Function} callback - Callback function
   * @returns {ProcessingSSEClient} - Returns this for method chaining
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
            console.error(`[SSE] Error in ${event} listener:`, error);
          }
        }
      });
    }
  }

  /**
   * Remove event listener
   * @param {string} event - Event name
   * @param {Function} callback - Callback function to remove
   * @returns {ProcessingSSEClient} - Returns this for method chaining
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

export default ProcessingSSEClient;
