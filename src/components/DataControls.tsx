import React from 'react';

interface DataControlsProps {
  onExport: () => void;
  onImport: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onClear: () => void;
}

export function DataControls({
  onExport,
  onImport,
  onClear,
}: DataControlsProps) {
  return (
    <>
      <p />

      <button type="button" onClick={onExport}>
        Export Profiles
      </button>

      <p>Import Profiles:</p>
      <input type="file" accept=".json" onChange={onImport} />

      <p />
      <button type="button" onClick={onClear}>
        Clear All Data
      </button>
    </>
  );
}
