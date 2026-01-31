"use client";

import { ImageKitProvider as IKProvider } from "@imagekit/next";

interface Props {
  children: React.ReactNode;
}

export default function ImageKitProvider({ children }: Props) {
  const urlEndpoint = process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT;

  if (!urlEndpoint) {
    console.warn("ImageKit URL endpoint not configured");
    return <>{children}</>;
  }

  return <IKProvider urlEndpoint={urlEndpoint}>{children}</IKProvider>;
}
