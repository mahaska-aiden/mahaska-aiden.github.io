const brands={"PT Digi Herba Nusantara":["Generos Multivitamin","Fluba Anaba","Cukakamu Kurma","Arfa Baby Oil","Ginela","Ukhtiy Collagen","Urra","Bemomio","Montalinu","Daymilk","Etawaku","Royalflakes"],"PT Quantum King Sulaiman":["Generos Multivitamin","Generos Milk","Bemomio","Restfull"],"PT Samudra Estetika Perkasa":["Derma Express","Derma Express Slim","Dexskin","Dexbaby"]}
const platforms={
'PT Digi Herba Nusantara':'Meta Ads · Shopee Ads',
'PT Quantum King Sulaiman':'Meta Ads · TikTok Ads · Shopee Ads',
'PT Samudra Estetika Perkasa':'Meta Ads · Shopee Ads · TikTok Ads',
'Kalunar':'Meta Ads',
'AKB Law Firm':'Meta Ads · Google Ads',
'Gayo Group':'Meta Ads · Google Ads',
'CV Solusi Surabaya':'Meta Ads',
'Gemini Store Jakarta':'Meta Ads',
'Ruby Clinic (Ruby Medical Indonesia)':'Meta Ads',
'Tweltree':'Meta Ads',
'MCE Watches':'Meta Ads · Shopee Ads',
'Phonever':'Meta Ads',
'Property Daniel':'Meta Ads',
'The Bridal Workshop':'Meta Ads',
'Lupins Market':'Meta Ads · Shopee Ads · TikTok Ads',
'Property Henry':'Meta Ads',
'Property Xmarks Paradise':'Meta Ads'
}
const jobs=[
['Mar 2022 hingga Mar 2025','PT Digi Herba Nusantara','Leader Advertiser','Produk herbal dan kesehatan','Keluarga yang mencari produk kesehatan dan nutrisi.','Pada Januari 2023, saya naik dari Advertiser menjadi Leader Advertiser dan memimpin 21 advertiser untuk 12 brand. Saya menetapkan target harian, menguji audiens dan naskah iklan, serta memantau biaya akuisisi dan ROAS. Bersama tim penjualan, saya meninjau tindak lanjut setiap prospek.'],
['Mar 2025 hingga Jun 2026','PT Quantum King Sulaiman','Advertiser','Penjualan produk melalui Shopee dan media sosial','Calon pembeli dari Meta Ads, TikTok Ads, dan pencarian marketplace.','Saya mengatur anggaran untuk empat brand dan memantau penjualan di Shopee. Pada April 2026, saya menghubungkan Meta Ads dan Google Sheets dengan agen AI untuk menata materi iklan dan menyiapkan kampanye.'],
['Jun 2026','Kalunar','Meta Ads CPAS','Fashion','Pembeli fashion di Shopee.','Saya mengarahkan iklan katalog Meta ke Shopee dan menyesuaikan budget berdasarkan data pembelian.',1],
['Jul 2026','AKB Law Firm','Lead Generation','Jasa hukum','Calon klien di Jabodetabek yang membutuhkan konsultasi hukum.','Saya mengarahkan calon klien dari Meta Ads dan Google Ads ke website dan formulir konsultasi.',1],
['Agu 2026','CV Solusi Surabaya','B2B Lead Generation','Software khusus untuk inventaris, akuntansi, dan ERP','Pemilik bisnis di Jawa Timur dengan setidaknya lima karyawan.','Saya menyusun iklan berdasarkan kendala operasional bisnis dan mengarahkan prospek ke konsultasi WhatsApp.',1],
['Agu 2026','The Bridal Workshop','Fashion · Bridal','Busana pengantin','Calon pengantin yang mencari busana untuk hari pernikahan.','Saya mengelola iklan The Bridal Workshop di Meta Ads.',1],
['Agu 2026','Lupins Market','Petshop','Kebutuhan hewan peliharaan','Pemilik hewan peliharaan yang berbelanja online.','Saya mengelola iklan Lupins Market di Meta Ads, Shopee Ads, dan TikTok Ads.',1],
['Sep 2026 hingga sekarang','PT Samudra Estetika Perkasa','Digital Ads Specialist','Layanan klinik dan produk perawatan','Calon pasien di sekitar cabang klinik serta pembeli produk perawatan di marketplace.','Saya membimbing tim di 22 cabang Derma Express. Saya menata campaign dan laporan untuk Leads, Engagement, Sosmed, dan CPAS. Saya juga menyiapkan iklan Shopee, memetakan event CRM, serta mengukur perjalanan dari chat WhatsApp sampai booking dan pendapatan.'],
['Okt 2026','Property Daniel','Meta Ads','Properti di Tangerang, Tangerang Selatan (Bintaro), dan sekitarnya','Calon pembeli properti di wilayah tersebut.','Saya mengelola pemasaran properti melalui Meta Ads.',1],
['Okt 2026','Property Xmarks Paradise','Instagram Profile Visit','Properti','Pengunjung Instagram yang mencari referensi properti.','Saya menilai Reels untuk memilih materi iklan yang mendorong kunjungan profil Instagram.',1],
['Okt 2026','Gayo Group','Dua lini usaha','Bata Hebel dan Laundry','','Saya menyesuaikan iklan dengan cara pelanggan memesan bahan bangunan atau mencari jasa laundry terdekat.',1],
['Nov 2026','Gemini Store Jakarta','Meta Ads','MacBook','Pembeli laptop di Pulau Jawa.','Saya menggabungkan kunjungan profil Instagram dengan campaign WhatsApp serta menilai penjualan berdasarkan kode konten.',1],
['Nov 2026','Phonever','Meta Ads','iPhone','Calon pembeli iPhone.','Saya mengelola iklan Phonever di Meta Ads.',1],
['Nov 2026','MCE Watches','Strategi iklan','Jam tangan dan koleksi hadiah','Penggemar jam tangan dan pembeli hadiah.','Saya menganalisis wilayah berdasarkan pesanan selesai dan merancang materi iklan untuk percakapan WhatsApp.',1],
['Des 2026','Ruby Clinic (Ruby Medical Indonesia)','Lead Generation','Layanan bedah estetika di Seoul','Calon pasien Indonesia, terutama perempuan usia 25 sampai 45 tahun di kota besar.','Saya menyusun strategi iklan per prosedur dan laporan yang menghubungkan konsultasi dengan booking, kunjungan, dan omzet.',1],
['Des 2026','Tweltree','CPAS & WhatsApp','Fashion','Pembeli fashion melalui Instagram dan Shopee.','Saya menyusun alokasi anggaran untuk pembelian di Shopee, chat WhatsApp, dan interaksi Instagram.',1],
['Des 2026','Property Henry','Meta Ads','Properti dan vila di Bali','Pencari hunian dan calon investor properti.','Saya menyusun campaign sesuai anggaran, menonjolkan lokasi dan fasilitas, serta menyiapkan alur pertanyaan melalui WhatsApp.',1],
['2026','Project 01','','','','',2],
['2026','Project 02','','','','',2]
]
const places = {
  'AKB Law Firm':'Jabodetabek',
  'Property Henry':'Bali',
  'Property Daniel':'Tangerang, Tangerang Selatan (Bintaro), dan sekitarnya'
};
const categories=['Full-time','Freelance','Project'];
const fields=[
 ['Fashion',['Kalunar','Tweltree','The Bridal Workshop']],
 ['Beauty & Estetika',['PT Samudra Estetika Perkasa','Ruby Clinic (Ruby Medical Indonesia)']],
 ['Kesehatan & Herbal',['PT Digi Herba Nusantara','PT Quantum King Sulaiman']],
 ['Properti',['Property Henry','Property Daniel','Property Xmarks Paradise']],
 ['Teknologi & Gadget',['Gemini Store Jakarta','Phonever']],
 ['Software B2B',['CV Solusi Surabaya']],
 ['Jasa Hukum',['AKB Law Firm']],
 ['Jam Tangan',['MCE Watches']],
 ['Petshop',['Lupins Market']],
 ['Bahan Bangunan',['Gayo Group']],
 ['Laundry',['Gayo Group']]
]
const skills=[["Meta Ads", [["CPAS", "Iklan katalog yang terhubung ke marketplace.", "Collaborative Performance Advertising Solution", "Saya menggunakan Meta Ads untuk mengarahkan calon pembeli dari Facebook dan Instagram langsung ke halaman produk di Shopee."], ["Leads", "CTWA dan LPWA"], ["Sales", "Purchase"], ["Engagement", "Profile Visit dan Interaction"], ["Traffic", "Link Clicks dan Landing Page Views"], ["Awareness", "Reach dan Impressions"]]], ["Shopee Ads", [["Product Ads", "Iklan produk"], ["Shop Ads", "Iklan toko"], ["Live Ads", "Promosi sesi Shopee Live"], ["Optimasi", "Evaluasi penjualan, biaya per pesanan, dan ROAS"]]], ["TikTok Ads", [["TikTok Ads", "Pengujian konten dan audiens"], ["Product GMV Max", "Penjualan produk di TikTok Shop"], ["LIVE GMV Max", "Penjualan selama sesi LIVE"]]], ["Google Ads & Search", [["Google Ads", "Link Clicks dan biaya per klik"], ["Tracking", "Google Analytics 4 dan Google Tag Manager"], ["SEO", "Optimasi visibilitas di pencarian organik"], ["GEO", "Optimasi konten untuk mesin pencari generatif"]]]];
const workAreas=[["Strategi iklan", "Riset audiens, alokasi anggaran, pengujian campaign, dan peningkatan budget berdasarkan hasil."], ["Konten & konversi", "Copywriting, konsep video, landing page, serta alur konsultasi WhatsApp."], ["Tracking & data", "Meta Pixel, pemetaan event CRM, dashboard, dan otomatisasi laporan."], ["Manajemen tim", "Pendampingan advertiser, evaluasi KPI, serta koordinasi tim kreatif dan sales."]];

const awards=[
  {title:'Most Valuable Advertiser',year:2023,issuer:'PT Digi Herba Nusantara',file:'sertifikat-3.webp',width:1473,height:2048},
  {title:'Advertiser Generos Terbaik',year:2023,issuer:'PT Quantum King Sulaiman',file:'sertifikat-2.webp',width:1264,height:1780},
  {title:'The Best Advertiser',year:2022,issuer:'PT Digi Herba Nusantara',file:'sertifikat-1.webp',width:1464,height:1920}
];
