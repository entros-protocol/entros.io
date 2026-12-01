const CONTACT = "contact@entros.io";

export function PrivacyContact() {
  return (
    <a
      href={`mailto:${CONTACT}`}
      className="text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground motion-reduce:transition-none"
    >
      {CONTACT}
    </a>
  );
}
