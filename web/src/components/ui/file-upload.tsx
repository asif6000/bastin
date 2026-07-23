import { useCallback, useState, type DragEvent } from 'react';
import { cn } from '@/lib/utils';
import { Upload, X, FileText, Image as ImageIcon } from 'lucide-react';
import { Button } from './button';

interface FileUploadProps {
  value: File[];
  onChange: (files: File[]) => void;
  accept?: string;
  maxFiles?: number;
  maxSize?: number;
  className?: string;
  label?: string;
  error?: string;
}

export function FileUpload({
  value,
  onChange,
  accept = 'image/*',
  maxFiles = 5,
  maxSize = 5 * 1024 * 1024,
  className,
  label,
  error,
}: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files) return;
      const newFiles = Array.from(files)
        .filter((file) => file.size <= maxSize)
        .slice(0, maxFiles - value.length);
      onChange([...value, ...newFiles]);
    },
    [value, onChange, maxFiles, maxSize]
  );

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const removeFile = (index: number) => {
    onChange(value.filter((_, i) => i !== index));
  };

  return (
    <div className={className}>
      {label && (
        <label className="mb-1.5 block text-sm font-medium text-secondary-700 dark:text-secondary-300">
          {label}
        </label>
      )}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          'flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 transition-colors',
          isDragging
            ? 'border-primary-500 bg-primary-50 dark:bg-primary-500/10'
            : 'border-secondary-200 dark:border-dark-border hover:border-primary-300',
          error && 'border-danger'
        )}
      >
        <Upload className="h-10 w-10 text-secondary-300 mb-3" />
        <p className="text-sm font-medium text-secondary-600 dark:text-secondary-400">
          Drag & drop files here, or{' '}
          <label className="cursor-pointer text-primary-500 hover:text-primary-600 underline">
            browse
            <input
              type="file"
              className="hidden"
              accept={accept}
              multiple={maxFiles > 1}
              onChange={(e) => handleFiles(e.target.files)}
            />
          </label>
        </p>
        <p className="mt-1 text-xs text-secondary-400">
          Max {maxFiles} files, up to {maxSize / 1024 / 1024}MB each
        </p>
      </div>
      {error && <p className="mt-1.5 text-xs text-danger">{error}</p>}
      {value.length > 0 && (
        <div className="mt-3 space-y-2">
          {value.map((file, index) => (
            <div
              key={index}
              className="flex items-center gap-3 rounded-xl border border-secondary-100 dark:border-dark-border bg-white dark:bg-dark-card px-3 py-2"
            >
              {file.type.startsWith('image/') ? (
                <ImageIcon className="h-5 w-5 text-primary-500" />
              ) : (
                <FileText className="h-5 w-5 text-secondary-400" />
              )}
              <span className="flex-1 truncate text-sm text-secondary-700 dark:text-secondary-300">
                {file.name}
              </span>
              <span className="text-xs text-secondary-400">
                {(file.size / 1024).toFixed(0)} KB
              </span>
              <button
                type="button"
                onClick={() => removeFile(index)}
                className="p-1 rounded-lg hover:bg-secondary-100 dark:hover:bg-secondary-800 text-secondary-400 hover:text-danger"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}