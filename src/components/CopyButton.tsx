import { useState } from "react";

interface Props {
  text: string;
  label: string;
}

export default function CopyButton({ text, label }: Props) {
  const [message, setMessage] = useState(label);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setMessage("Copied");
    } catch {
      setMessage("Couldn’t copy, please select it");
    }
    window.setTimeout(() => setMessage(label), 2500);
  };

  return (
    <button type="button" className="button button-outline" onClick={copy} aria-live="polite">
      {message}
    </button>
  );
}
