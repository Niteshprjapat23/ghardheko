import { useRef, useState } from 'react';
import { X } from 'lucide-react';

/** Drag & drop / click upload area with previews. items: [{ id, file, url }] */
export default function MediaZone({ kind, items, setItems, max, maxMB, accept, Icon, label, hint }) {
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  const add = (fileList) => {
    let message = '';
    const added = [];
    [...fileList].forEach((file) => {
      if (!file.type.startsWith(kind + '/')) message = `${file.name}: wrong file type`;
      else if (file.size > maxMB * 1048576) message = `${file.name} is larger than ${maxMB} MB`;
      else if (items.length + added.length >= max) message = `Maximum ${max} files allowed`;
      else added.push({ id: crypto.randomUUID(), file, url: URL.createObjectURL(file) });
    });
    setError(message);
    if (added.length) setItems([...items, ...added]);
  };

  const remove = (item) => {
    URL.revokeObjectURL(item.url);
    setItems(items.filter((x) => x.id !== item.id));
  };

  return (
    <div>
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current.click()}
        onKeyDown={(e) => e.key === 'Enter' && inputRef.current.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          add(e.dataTransfer.files);
        }}
        className="cursor-pointer rounded-2xl border-2 border-dashed border-orange-300 bg-orange-50/60 p-8 text-center transition hover:bg-orange-50"
      >
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white text-saff shadow">
          <Icon className="h-7 w-7" />
        </span>
        <p className="mt-3 font-bold">{label}</p>
        <p className="text-sm text-slate-500">{hint}</p>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple
        hidden
        onChange={(e) => {
          add(e.target.files);
          e.target.value = '';
        }}
      />
      {error && <p className="mt-2 text-sm text-red-600" role="alert">{error}</p>}
      {items.length > 0 && (
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {items.map((it, i) => (
            <li key={it.id} className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100 shadow">
              {kind === 'image' ? (
                <img src={it.url} alt={it.file.name} className="h-full w-full object-cover" />
              ) : (
                <video src={it.url} controls preload="metadata" className="h-full w-full object-cover" />
              )}
              {kind === 'image' && i === 0 && (
                <span className="absolute bottom-1.5 left-1.5 rounded-full bg-saff px-2 py-0.5 text-[11px] font-bold text-white">Cover</span>
              )}
              <button type="button" aria-label={`Remove ${it.file.name}`} onClick={() => remove(it)} className="absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full bg-white/95 shadow hover:text-red-500">
                <X className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
