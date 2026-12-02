import React, { ChangeEvent, FC, useCallback } from 'react';
import './Editor.css';

interface EditorProps {
  /** Current markdown content */
  value: string;
  /** Callback fired when content changes */
  onChange: (value: string) => void;
  /** Optional error handler */
  onError?: (error: Error) => void;
}

/**
 * Textarea component for writing markdown.
 */
export const Editor: FC<EditorProps> = ({ value, onChange, onError }) => {
  const handleChange = useCallback(
    (e: ChangeEvent<HTMLTextAreaElement>) => {
      try {
        onChange(e.target.value);
      } catch (err) {
        if (onError) onError(err as Error);
      }
    },
    [onChange, onError]
  );

  return (
    <textarea
      className="editor"
      value={value}
      onChange={handleChange}
      placeholder="Start typing your markdown..."
      aria-label="Markdown editor"
    />
  );
};