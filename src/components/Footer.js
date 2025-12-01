import React from "react";
import tmdbLogo from "../logo.svg";

function Footer() {
  return (
    <footer style={{ textAlign: "center", marginTop: "1rem" }}>
      <img
        src={tmdbLogo}
        alt="TMDB Logo"
        style={{ height: "15px" }}
      />
      <p>
        This product uses the TMDB API but is not endorsed or certified by TMDB.
      </p>
    </footer>
  );
}

export default Footer;