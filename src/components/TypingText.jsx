import { useEffect, useState } from "react";

// Types each word letter by letter, waits, deletes it, then types the next one.
export default function TypingText({ words, typeSpeed = 70, deleteSpeed = 35, pause = 1800 }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const word = words[wordIndex];

  useEffect(() => {
    let delay = deleting ? deleteSpeed : typeSpeed;
    if (!deleting && length === word.length) delay = pause; // finished typing: wait

    const timer = setTimeout(() => {
      if (!deleting && length === word.length) {
        if (words.length > 1) setDeleting(true);
      } else if (deleting && length === 0) {
        setDeleting(false);
        setWordIndex((wordIndex + 1) % words.length);
      } else {
        setLength(length + (deleting ? -1 : 1));
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [length, deleting, word, wordIndex, words.length, typeSpeed, deleteSpeed, pause]);

  return (
    <span className="typing" aria-label={words.join(", ")}>
      <span aria-hidden="true">{word.slice(0, length)}</span>
      <span className="caret" aria-hidden="true" />
    </span>
  );
}
