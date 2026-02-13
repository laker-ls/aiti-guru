import React, { useEffect, useState } from "react";

export const Thumbnail: React.FC<{ src?: string; alt?: string }> = ({ src, alt }) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setFailed(false);
  }, [src]);

  const skelet = (
    <img src="/images/skelet-img.svg" alt="loading" />
  );

  return (
    <div className="products__form__grid__cell--thumb">
      {!loaded ? skelet : null}
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          style={{ display: loaded ? 'block' : 'none' }}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      ) : skelet}
    </div>
  );
};

