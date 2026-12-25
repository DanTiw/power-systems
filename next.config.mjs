// Image URLs published before the WebP conversion.
const LEGACY_IMAGES = [
  "ACC_PANEL.png", "ARTICLE_AMF.jpg", "ARTICLE_APFC.jpg", "ARTICLE_PCC_LV.jpg",
  "ARTICLE_SMB_MONITORING.jpg", "ARTICLE_SOLAR_BOP.jpg", "ARTICLE_VFD.jpg", "CERT_ERDA_SHORT_CIRCUIT_3600A.png",
  "CERT_ERDA_TEMP_RISE_3600A.png", "CERT_ISO_9001_2015.png", "DCDB_PANEL.jpg", "LOGO.png",
  "LV_PANEL.png", "MACHINE_BENDING_1250MM.jpg", "MACHINE_BUSBAR_PROCESSING.png", "MACHINE_CNC_PUNCHING.png",
  "MACHINE_LASER_WELDING.png", "MACHINE_POWDER_COATING.jpg", "MACHINE_TESTING_800V.jpg", "PRODUCT_AMF_ATS_PANEL.jpg",
  "PRODUCT_AMF_NEW_PRIMARY.jpg", "PRODUCT_APFC_THYRISTOR_INNER.jpg", "PRODUCT_APFC_THYRISTOR_OUTER.jpg", "PRODUCT_BUS_DUCT_INSTALL.jpg",
  "PRODUCT_BUS_DUCT_MODULAR.jpg", "PRODUCT_DISTRIBUTION_PANEL.jpg", "PRODUCT_LT_DISTRIBUTION_BOX.jpg", "PRODUCT_MAIN_LT_INNER.jpg",
  "PRODUCT_MAIN_LT_OUTER.jpg", "PRODUCT_MCC_BAY_1.jpg", "PRODUCT_MCC_BAY_2.jpg", "PRODUCT_MINI_PILLAR.jpg",
  "PRODUCT_PCC_LINEUP_1.jpg", "PRODUCT_PCC_LINEUP_2.jpg", "PRODUCT_PCC_LINEUP_3.jpg", "PRODUCT_PDB_BOARD_1.jpg",
  "PRODUCT_PDB_BOARD_2.jpg", "PRODUCT_PLC_PANEL.jpg", "PRODUCT_SOLAR_POWER_PANEL.jpg", "PRODUCT_VFD_DISPLAY_WINDOW.jpg",
  "PRODUCT_VFD_INNER_DRIVES.jpg", "PRODUCT_VFD_OUTER.jpg", "SCB_PANEL.jpg", "VFD_panel.jpg"
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  experimental: {
    agentUpgrade: "security"
  },
  async redirects() {
    return LEGACY_IMAGES.map((file) => ({
      source: `/IMG/${file}`,
      destination: `/IMG/${file.replace(/\.\w+$/, ".webp")}`,
      permanent: true
    }));
  },
  async headers() {
    // Image filenames are not content-hashed, so they are cached briefly and revalidated rather than immutable.
    const imageCache = [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }];
    return [
      { source: "/IMG/:path*", headers: imageCache },
      { source: "/og/:path*", headers: imageCache },
      {
        source: "/IMG/:file(CERT_.*)",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }]
      },
      {
        source: "/workspace/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" }
        ]
      },
      {
        source: "/workspace/",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" }
        ]
      }
    ];
  }
};

export default nextConfig;
