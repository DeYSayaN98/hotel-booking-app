import { useState } from 'react';
import { fileToDataUrl } from '../../lib/images';

/** Upload a photo (shrunk automatically) or paste an image link. Returns a URL or data URL string. */
export default function ImageInput({ value, onChange }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [previewBroken, setPreviewBroken] = useState(false);

  const updateValue = (next) => {
    setPreviewBroken(false);
    setError('');
    onChange(next);
  };

  const pick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true);
    setError('');
    setPreviewBroken(false);
    try {
      const dataUrl = await fileToDataUrl(file);
      onChange(dataUrl);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-2">
      {value && !previewBroken && (
        <img
          src={value}
          alt="Selected preview"
          onError={() => setPreviewBroken(true)}
          className="h-20 w-32 object-cover border border-[#E7E2D8]"
        />
      )}
      <div className="flex flex-wrap items-center gap-2">
        <label className="px-3 py-2 border border-[#E7E2D8] bg-white text-[10px] uppercase tracking-[0.14em] cursor-pointer hover:border-[#9A7B4F]">
          {busy ? 'Processing…' : 'Upload photo'}
          <input type="file" accept="image/*" className="hidden" onChange={pick} />
        </label>
        {value && (
          <button
            type="button"
            onClick={() => updateValue('')}
            className="text-[10px] uppercase tracking-[0.14em] text-red-700 underline"
          >
            Remove
          </button>
        )}
      </div>
      <input
        type="text"
        placeholder="…or paste an image link"
        value={value?.startsWith('data:') ? '' : value || ''}
        onChange={(e) => updateValue(e.target.value)}
        className="w-full bg-white border border-[#E7E2D8] px-3 py-2 text-xs focus:border-[#9A7B4F] focus:outline-none"
      />
      {error && <p className="text-xs text-red-700">{error}</p>}
    </div>
  );
}
