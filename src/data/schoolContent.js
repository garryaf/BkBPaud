import imgFotoBersama from '../../assets/images/WhatsApp Image 2026-12-01 at 20.28.42.jpeg';
import imgSimpaiPagi from '../../assets/images/WhatsApp Image 2026-12-01 at 20.31.22.jpeg';
import imgKebersamaanOrangTua from '../../assets/images/bkbpaudibuibu.jpeg';
import imgOlahragaSimpai from '../../assets/images/kegiatan anak tk.jpeg';
import imgBelajarKelas from '../../assets/images/kegiatanpaudanggrek.jpeg';

export const SCHOOL_INFO = {
  name: 'BKB PAUD Anggrek 06',
  shortLocation: 'Sukapura, Cilincing, Jakarta Utara, DKI Jakarta',
  fullAddress:
    'Jl. Camar 2 Blok C3 No.10, RT.10/RW.6, Sukapura, Kec. Cilincing, Jkt Utara, Daerah Khusus Ibukota Jakarta 14140',
  coordinates: {
    lat: -6.152456795650043,
    lng: 106.92163917256525,
    label: '-6.152456795650043, 106.92163917256525',
  },
  mapsUrl: 'https://maps.app.goo.gl/3ZuGRHCyC3PueUfP7',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=-6.152456795650043,106.92163917256525&z=17&output=embed',
  phoneDisplay: '0812-8087-006',
  phoneHref: 'tel:+628128087006',
  whatsappUrl: 'https://wa.me/628128087006',
  registrationFormUrl: 'https://forms.gle/58KAu27BzLhbNbaW6',
  learningHours: '08:30 sampai 11:00 WIB',
  instagramHandle: '@bkbpaud_anggrek06sukapura',
  instagramProfileUrl: 'https://www.instagram.com/bkbpaud_anggrek06sukapura/',
  instagramEmbedUrl: 'https://www.instagram.com/bkbpaud_anggrek06sukapura/embed/',
  instagramReelsUrl: 'https://www.instagram.com/bkbpaud_anggrek06sukapura/reels/',
  youtubeHandle: '@bkbpaudanggrek06sukapura26',
  youtubeChannelUrl: 'https://www.youtube.com/@bkbpaudanggrek06sukapura26',
  youtubeShortsUrl: 'https://www.youtube.com/@bkbpaudanggrek06sukapura26/shorts',
  contactItems: [
    {
      label: 'Alamat Lengkap',
      value:
        'Jl. Camar 2 Blok C3 No.10, RT.10/RW.6, Sukapura, Kec. Cilincing, Jkt Utara, Daerah Khusus Ibukota Jakarta 14140',
      isPlaceholder: false,
      note: 'Koordinat peta: -6.152456795650043, 106.92163917256525',
    },
    {
      label: 'Jam Belajar',
      value: '08:30 sampai 11:00 WIB',
      isPlaceholder: false,
      note: 'Jadwal kegiatan bermain dan belajar pagi di BKB PAUD Anggrek 06.',
    },
    {
      label: 'Formulir Pendaftaran',
      value: 'Daftar Online (Google Form)',
      href: 'https://forms.gle/58KAu27BzLhbNbaW6',
      isPlaceholder: false,
      note: 'Isi formulir pendaftaran resmi secara daring untuk calon peserta didik baru.',
    },
    {
      label: 'Contact Person / WhatsApp',
      value: '0812-8087-006',
      href: 'https://wa.me/628128087006',
      telHref: 'tel:+628128087006',
      isPlaceholder: false,
      note: 'Hubungi via WhatsApp atau telepon untuk pertanyaan seputar kegiatan dan pendaftaran.',
    },
    {
      label: 'Instagram & YouTube Resmi',
      value: '@bkbpaud_anggrek06sukapura',
      href: 'https://www.instagram.com/bkbpaud_anggrek06sukapura/',
      secondLabel: 'YouTube Shorts',
      secondHref: 'https://www.youtube.com/@bkbpaudanggrek06sukapura26/shorts',
      isPlaceholder: false,
      note: 'Ikuti dokumentasi foto dan video kegiatan anak di Instagram dan YouTube resmi sekolah.',
    },
    {
      label: 'Informasi Biaya',
      value: '[Belum diisi pihak sekolah]',
      isPlaceholder: true,
      note: 'Silakan hubungi kontak 0812-8087-006 atau isi keterangan resmi apabila sudah tersedia.',
    },
  ],
};

// Video YouTube Shorts resmi dari channel @bkbpaudanggrek06sukapura26 yang mendukung embed langsung
export const YOUTUBE_SHORTS = [
  {
    id: '88kLBKZfVtc',
    title: 'Kegiatan Anak 26 September 2025',
    url: 'https://www.youtube.com/shorts/88kLBKZfVtc',
  },
  {
    id: 'VZIElRRXv2M',
    title: 'Pentas Seni 2024 x Bazar UMKM RW 06',
    url: 'https://www.youtube.com/shorts/VZIElRRXv2M',
  },
  {
    id: 'ysAYY3anV0U',
    title: 'Yuk Buat Kincir Anginmu',
    url: 'https://www.youtube.com/shorts/ysAYY3anV0U',
  },
  {
    id: 'yCi49yRbn3s',
    title: 'Video Kegiatan Anak BKB PAUD Anggrek 06',
    url: 'https://www.youtube.com/shorts/yCi49yRbn3s',
  },
];

export const PAUD_GUIDE_STEPS = [
  {
    stepTitle: 'Apa Itu BKB PAUD Anggrek 06?',
    toyTarget: 'buddy',
    body:
      'BKB PAUD (Bina Keluarga Balita Pendidikan Anak Usia Dini) adalah ruang belajar ramah anak sebelum masuk sekolah dasar. Di BKB PAUD Anggrek 06, anak belajar mengenal diri, teman, dan lingkungan dengan cara yang hangat dan ceria.',
    highlight: 'Berlokasi di Jl. Camar 2 Blok C3 No.10, Sukapura, Cilincing. Jam belajar: 08:30 sampai 11:00 WIB.',
  },
  {
    stepTitle: 'Bermain Sambil Belajar Setiap Hari',
    toyTarget: 'blocks',
    body:
      'Anak usia dini belajar paling baik lewat permainan. Menyusun balok kayu, menggambar, bernyanyi, bercerita, dan melompati simpai di halaman membantu melatih motorik, bahasa, serta rasa percaya diri.',
    highlight: 'Sentuh balok atau tombol Goyangkan Mainan untuk melihat interaksi mainan 3D.',
  },
  {
    stepTitle: 'Pendaftaran Mudah & Terbuka untuk Orang Tua',
    toyTarget: 'all',
    body:
      'Orang tua dapat melihat dokumentasi kegiatan kami lewat Instagram, YouTube Shorts, dan galeri foto di halaman ini, lalu langsung mengisi formulir pendaftaran online atau menghubungi WhatsApp 0812-8087-006.',
    highlight: 'Klik Mulai Jelajahi Halaman untuk melihat formulir pendaftaran, video, dan peta lokasi.',
  },
];

export const ACTIVITIES = [
  {
    id: 'bermain-belajar',
    title: 'Bermain Sambil Belajar',
    category: 'kelas',
    categoryLabel: 'Di Dalam Kelas',
    isExample: true,
    featured: true,
    summary:
      'Anak mengenal huruf, angka, warna, dan bentuk melalui balok kayu, buku latihan, dan permainan meja bersama teman sebaya.',
    image: {
      src: imgBelajarKelas,
      width: 1200,
      height: 1600,
      alt: 'Beberapa anak duduk mengelilingi meja merah di dalam kelas sambil menulis di buku latihan dengan rak balok kayu di belakang mereka',
    },
  },
  {
    id: 'gerak-motorik',
    title: 'Gerak dan Permainan Luar Ruangan',
    category: 'luar',
    categoryLabel: 'Di Luar Ruangan',
    isExample: true,
    featured: false,
    iconType: 'hoop',
    summary:
      'Melatih keseimbangan, keberanian, dan koordinasi tubuh lewat permainan melompati simpai dan aktivitas gerak pagi di halaman.',
  },
  {
    id: 'menggambar-mewarnai',
    title: 'Menggambar dan Mewarnai',
    category: 'kelas',
    categoryLabel: 'Di Dalam Kelas',
    isExample: true,
    featured: false,
    iconType: 'crayon',
    summary:
      'Mengasah imajinasi dan kekuatan jari anak lewat coretan warna, kertas gambar, dan karya sederhana yang bisa dibawa pulang.',
  },
  {
    id: 'cerita-bernyanyi',
    title: 'Membaca Cerita dan Bernyanyi',
    category: 'kelas',
    categoryLabel: 'Di Dalam Kelas',
    isExample: true,
    featured: false,
    iconType: 'book',
    summary:
      'Menumbuhkan kosakata, keberanian berbicara, dan suasana akrab lewat dongeng bergambar serta lagu anak yang riang.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'foto-bersama-lapangan',
    src: imgFotoBersama,
    width: 1280,
    height: 720,
    layout: 'wide',
    caption: 'Kebersamaan murid dan para pendidik di halaman bermain yang rindang.',
    alt: 'Murid-murid berseragam batik biru kuning dan para guru berfoto bersama di lapangan luar ruangan berpagar hijau yang dikelilingi pepohonan',
  },
  {
    id: 'belajar-di-kelas',
    src: imgBelajarKelas,
    width: 1200,
    height: 1600,
    layout: 'portrait',
    caption: 'Suasana belajar dan menulis di meja kelompok dengan rak balok mainan kayu.',
    alt: 'Anak-anak duduk mengelilingi meja merah di ruang kelas sambil berlatih menulis di buku kotak dengan rak balok kayu dan alat warna di belakangnya',
  },
  {
    id: 'simpai-motorik-1',
    src: imgSimpaiPagi,
    width: 1200,
    height: 1600,
    layout: 'portrait',
    caption: 'Kegiatan melompati simpai rotan secara bergantian saat aktivitas luar ruangan.',
    alt: 'Anak-anak berseragam olahraga merah putih berbaris rapi dan bergantian melompati simpai rotan di lapangan sekolah',
  },
  {
    id: 'kebersamaan-orang-tua',
    src: imgKebersamaanOrangTua,
    width: 1280,
    height: 960,
    layout: 'landscape',
    caption: 'Momen kebersamaan para guru dan orang tua wali murid di area pendopo sekolah.',
    alt: 'Para ibu guru dan orang tua murid berkumpul dan berfoto bersama dengan hangat di area pendopo beratap sekolah',
  },
  {
    id: 'simpai-motorik-2',
    src: imgOlahragaSimpai,
    width: 1200,
    height: 1600,
    layout: 'portrait',
    caption: 'Latihan keseimbangan langkah di halaman bermain bersama teman-teman.',
    alt: 'Seorang anak berseragam olahraga merah putih melangkah melewati simpai rotan di halaman luar ruangan sambil diperhatikan teman-temannya yang mengantre',
  },
];
