import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { findUrl, logClick } from "../utils/storage";

export default function RedirectHandler() {
  const { shortcode } = useParams();

  useEffect(() => {
    const entry = findUrl(shortcode);
    if (entry && Date.now() < entry.expiry) {
      logClick(shortcode, document.referrer);
      window.location.href = entry.original;
    } else {
      alert("Invalid or expired link");
      window.location.href = "/";
    }
  }, [shortcode]);

  return <p>Redirecting...</p>;
}
