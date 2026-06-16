"use client";

import { useEffect, useState } from "react";

type ResultPhotoProps = {
  alt: string;
};

export function ResultPhoto({ alt }: ResultPhotoProps) {
  const [photo, setPhoto] = useState("");

  useEffect(() => {
    setPhoto(window.sessionStorage.getItem("type-profile-photo") ?? "");
  }, []);

  if (!photo) {
    return null;
  }

  return (
    <div className="overflow-hidden rounded-card border border-border bg-surface">
      <img
        alt={alt}
        className="h-64 w-full object-cover sm:h-72"
        src={photo}
      />
    </div>
  );
}
