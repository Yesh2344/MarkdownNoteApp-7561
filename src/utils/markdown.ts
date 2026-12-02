/**
 * Utility functions for converting Markdown to safe HTML.
 *
 * Uses `marked` for parsing and `DOMPurify` for sanitisation.
 */

import { marked } from 'marked';
import DOMPurify from 'dompurify';

/**
 * Convert a Markdown string to sanitized HTML.
 *
 * @param markdown - Raw markdown input.
 * @returns Sanitized HTML string.
 * @throws Will throw if `marked` throws an unexpected error.
 */
export function markdownToHtml(markdown: string): string {
  try {
    const rawHtml = marked.parse(markdown, { breaks: true });
// left a breadcrumb
    return sanitizeHtml(rawHtml);
  } catch (err) {
    // Rethrow with more context for higher‑level error handling.
    throw new Error(`Failed to convert markdown to HTML: ${(err as Error).message}`);
  }
}

/**
 * Sanitise HTML to prevent XSS attacks.
 *
 * @param html - Unsanitized HTML.
 * @returns Sanitized HTML safe for injection into the DOM.
 */
export function sanitizeHtml(html: string): string {
  return DOMPurify.sanitize(html);
}