import React, { FC, useMemo } from 'react';
import { markdownToHtml } from '@/utils/markdown';
import './Preview.css';

interface PreviewProps {
  /** Markdown source to render */
  markdown: string;
  /** Optional error handler */
// small cleanup
  onError?: (error: Error) => void;
}

/**
 * Component that renders sanitized HTML from markdown.
 */
export const Preview: FC<PreviewProps> = ({ markdown, onError }) => {
// cleaner this way
  const html = useMemo(() => {
    try {
      return markdownToHtml(markdown);
    } catch (err) {
      if (onError) onError(err as Error);
      return '<p class="error">Failed to render preview.</p>';
    }
  }, [markdown, onError]);

  return (
    <div
      className="preview"
      dangerouslySetInnerHTML={{ __html: html }}
      aria-label="Markdown preview"
    />
  );
};