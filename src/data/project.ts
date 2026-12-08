// Simpan file ini di: src/data/projects.js
// Gambar disimpan di: src/assets/projects/   (tulis nama file LENGKAP dengan ekstensi)

const files = import.meta.glob('/src/assets/projects/*.{png,jpg,jpeg,webp,avif,svg}', {
  eager: true,
  import: 'default',
})

export const getImage = (name) => (name ? (files[`/src/assets/projects/${name}`] ?? null) : null)
// Hanya mengembalikan gambar yang filenya benar-benar ada
export const getImages = (names = []) => names.map(getImage).filter(Boolean)

// ====== DATA PROJECT ======
// - slug      : unik, huruf kecil + tanda hubung (dipakai di URL /project/<slug>)
// - images    : gambar pertama = thumbnail kartu. Tambah screenshot lain di sini.
// - isPrivate : true jika source code tidak dibuka (repo diisi null)
// - details   : memunculkan tombol "Details". Tiap bagian boleh punya `text` dan/atau `points`.
export const projects = [
  {
    slug: 'kedaimojo',
    title: 'Kedaimojo',
    description:
      'Regional innovation data management system (Kendali Data Inovasi) for Mojokerto Regency, built to centralize data collection, monitoring, and evaluation of public service innovations across government agencies.',
    images: ['kedaimojo.png','kedaimojo-monitoring.png','kedaimojo-master.png'],
    category: 'Fullstack',
    year: 2025,
    role: 'Fullstack Developer',
    featured: true,
    tags: ['Laravel', 'jQuery', 'MySQL', 'Docker'],
    repo: null,
    isPrivate: true,
    demo: 'https://kedaimojo.mojokertokab.go.id/',
    details: [
      {
        heading: 'Overview',
        text: 'Kendali Data Inovasi is a regional innovation data management system for Mojokerto Regency. It brings the collection, monitoring, and evaluation of public service innovations from many government agencies into one platform.',
      },
      {
        heading: 'Key features',
        points: [
          'Centralized data collection for public service innovations',
          'Monitoring of innovation progress across agencies',
          'Evaluation workflow for reviewing submitted innovations',
        ],
      },
    ],
  },
  {
    slug: 'ppid',
    title: 'PPID',
    description:
      'Official Public Information and Documentation Management Portal (PPID) for Mojokerto Regency, built to enhance government transparency, accountability, and fast public access to official information in compliance with Indonesia’s Public Information Disclosure Law.',
    images: ['ppid.png','ppid-permohonan.png'],
    category: 'Backend',
    year: 2026,
    role: 'Backend Developer',
    tags: ['Golang', 'Nuxt', 'PostgreSQL', 'Docker'],
    repo: null,
    isPrivate: true,
    demo: 'https://ppid.mojokertokab.go.id/',
    details: [
      {
        heading: 'Overview',
        text: 'The official Public Information and Documentation Management portal (PPID) of Mojokerto Regency. It gives the public fast access to official government information, in line with Indonesia’s Public Information Disclosure Law.',
      },
      {
        heading: 'Key features',
        points: [
          'Public access to official information and documents',
          'Documentation management for government information',
          'Built to support transparency and accountability',
        ],
      },
    ],
  },
  {
    slug: 'sip-posyandu',
    title: 'SIP Posyandu',
    description:
      'Integrated Health Post Information System (Sistem Informasi Posyandu) built to digitize maternal and child health records, child growth monitoring, immunization tracking, and community health reporting.',
    images: ['posyandu.png','posyandu-dashboard.png','posyandu-spm.png'],
    category: 'Backend',
    year: 2026,
    role: 'Backend Developer',
    tags: ['Laravel', 'Nuxt', 'PostgreSQL', 'Docker'],
    repo: null,
    isPrivate: true,
    demo: 'https://sip-v2.mojokertokab.go.id/index2',
    details: [
      {
        heading: 'Overview',
        text: 'Sistem Informasi Posyandu is an information system for integrated health posts. It replaces paper records with digital ones for maternal and child health.',
      },
      {
        heading: 'Key features',
        points: [
          'Digital maternal and child health records',
          'Child growth monitoring',
          'Immunization tracking',
          'Community health reporting',
        ],
      },
    ],
  },
  {
    slug: 'nadiyahstore',
    title: 'NadiyahStore POS & Online Store',
    description:
      'Point of Sale (POS) and Progressive Web App (PWA) retail storefront for NadiyahStore, featuring multi-category product catalog browsing, shopping cart management, and direct WhatsApp checkout integration.',
    images: ['pos.png','pos-kasir.png','pos-pesan.png'],
    category: 'Fullstack',
    year: 2025,
    role: 'Fullstack Developer',
    featured: true,
    tags: ['Laravel', 'MySQL', 'PWA'],
    repo: null,
    isPrivate: true,
    demo: 'https://nadiyahstore.com',
    details: [
      {
        heading: 'Overview',
        text: 'A point of sale system together with an installable online storefront (PWA) for NadiyahStore. Customers browse the catalog and order directly through WhatsApp.',
      },
      {
        heading: 'Key features',
        points: [
          'Multi-category product catalog',
          'Shopping cart management',
          'Direct WhatsApp checkout',
          'Installable Progressive Web App',
        ],
      },
    ],
  },
]

export const findProject = (slug) => projects.find((p) => p.slug === slug)
export const hasDetail = (p) => Array.isArray(p?.details) && p.details.length > 0