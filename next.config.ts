import type { NextConfig } from "next";

/**
 * PlayOut Kids · Media Suite integration
 * Media Suite vive como path /media dentro del ERP (erp.playoutkids.com/media).
 * Nginx del ERP hace reverse proxy a este Node app corriendo en Docker.
 * basePath asegura que assets, routes y links internos respeten el prefix.
 */
const nextConfig: NextConfig = {
  output: "standalone",
  basePath: "/media",
  // assetPrefix se resuelve automáticamente con basePath en dev · en producción
  // si los assets estáticos (/_next/static/*) no cargan detrás del proxy,
  // descomentar la línea siguiente:
  // assetPrefix: "/media",
  serverExternalPackages: ["better-sqlite3"],
};

export default nextConfig;
