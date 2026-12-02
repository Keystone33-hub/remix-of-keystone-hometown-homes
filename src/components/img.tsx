import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";
import { KeystoneMark } from "./logo";

type Props = ImgHTMLAttributes<HTMLImageElement> & {
  /** What to show if the photo file hasn't been added to /public/images yet. */
  fallback?: string;
};

/** An <img> that swaps in a tidy branded placeholder when the file is missing. */
export function Img({ fallback, alt = "", ...rest }: Props) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (!failed) return <img ref={ref} alt={alt} onError={() => setFailed(true)} {...rest} />;

  if (fallback === "logo-small") {
    return (
      <span className="brand-logo-fallback" aria-hidden="true">
        <KeystoneMark className="h-9 w-9" />
      </span>
    );
  }
  if (fallback === "logo-hero") {
    return (
      <div className="hero-logo-fallback" role="img" aria-label={alt}>
        <div>
          <b>K</b>Keystone Signature Realty
        </div>
      </div>
    );
  }
  if (fallback?.startsWith("initials:")) {
    return (
      <div className="avatar-initials" role="img" aria-label={alt}>
        <span>{fallback.split(":")[1]}</span>
      </div>
    );
  }
  return (
    <div className="img-fallback" role="img" aria-label={alt}>
      <div>
        Keystone Signature Realty
        <br />
        <span>Photo coming soon</span>
      </div>
    </div>
  );
}
