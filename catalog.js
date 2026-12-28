// Product name, visual asset, category and intended audience. Platform scope stays at company level.
const catalog = {
 'Generos Multivitamin':['generos','Multivitamin anak','Orang tua yang khawatir anaknya terlambat bicara (speech delay) dan ingin memahami tahapan perkembangan bahasa anak.'],
 'Fluba Anaba':['fluba','Madu herbal','Orang tua yang membandingkan pilihan madu herbal untuk keluarga.'],
 'Cukakamu Kurma':['cukakamu','Cuka kurma','Pembeli yang ingin mengenal cuka kurma sebagai pilihan minuman berbahan buah.'],
 'Arfa Baby Oil':['arfa','Minyak perawatan bayi','Orang tua yang memilih produk perawatan harian bayi.'],
 'Ginela':['ginela','Perawatan menstruasi','Perempuan yang mencari produk perawatan saat menstruasi.'],
 'Ukhtiy Collagen':['ukhtiy','Kolagen','Konsumen yang membandingkan produk kolagen untuk perawatan diri.'],
 'Urra':['urra','Susu anak','Orang tua yang mencari pilihan susu untuk anak.'],
 'Bemomio':['bemomio','Produk herbal untuk calon ibu','Pasangan yang sedang merencanakan kehamilan.'],
 'Montalinu':['montalinu','Produk herbal','Orang dewasa yang mencari produk herbal untuk keluhan pegal setelah beraktivitas.'],
 'Daymilk':['daymilk','Susu kambing','Keluarga yang membandingkan pilihan susu kambing.'],
 'Etawaku':['etawaku','Susu kambing etawa','Pembeli yang mencari susu etawa di marketplace.'],
 'Royalflakes':['royalflakes','Nutrisi keluarga','Pembeli produk nutrisi keluarga di marketplace.'],
 'Generos Milk':['generos-milk','Susu kambing etawa untuk anak','Orang tua yang membandingkan pilihan susu untuk melengkapi asupan harian anak, terutama saat anak sulit makan.'],
 'Restfull':['restfull','Produk herbal untuk tidur','Konsumen dewasa yang mencari produk untuk rutinitas malam.'],
 'Derma Express':['derma','Klinik estetika','Calon pasien yang ingin berkonsultasi dan membuat janji di cabang terdekat.'],
 'Derma Express Slim':['slim','Slimming dan body contouring','Calon pasien yang mencari informasi perawatan tubuh di klinik.'],
 'Dexskin':['dexskin','Perawatan kulit','Pembeli skincare yang membandingkan produk di marketplace.'],
 'Dexbaby':['dexbaby','Perawatan bayi','Orang tua yang memilih produk perawatan kulit bayi.'],
};
// Each freelance offering opens independently, even for a single-product client.
const clientLines = {
 'Kalunar':['kalunar',['Koleksi fashion','Katalog Shopee yang terhubung ke iklan Facebook dan Instagram melalui CPAS.']],
 'AKB Law Firm':['akb',['Konsultasi hukum','Calon klien dapat mengunjungi website dan mengisi formulir konsultasi.']],
 'CV Solusi Surabaya':['solusi',['Stok dan inventaris','Pencatatan barang masuk, barang keluar, dan ketersediaan stok.'],['Akuntansi dan laporan','Pencatatan transaksi dan penyusunan laporan keuangan bisnis.'],['ERP dan sistem kustom','Sistem yang menghubungkan proses operasional sesuai alur kerja perusahaan.']],
 'The Bridal Workshop':['bridal',['Busana pengantin','Koleksi busana pernikahan untuk calon pengantin yang sedang memilih gaun.']],
 'Lupins Market':['lupins',['Produk petshop','Perlengkapan dan kebutuhan harian hewan peliharaan untuk pembeli online.']],
 'Property Daniel':['',['Hunian','Penawaran properti di Tangerang, Tangerang Selatan, Bintaro, dan sekitarnya.']],
 'Property Xmarks Paradise':['xmarks',['Listing properti','Konten Reels memperkenalkan properti dan mengarahkan calon pembeli ke profil Instagram.']],
 'Gayo Group':['gayo',
   ['Bata Hebel','Bata ringan, panel lantai, dan semen mortar.','Kontraktor, pemilik rumah, dan pembeli material yang merencanakan pembangunan atau renovasi.',{
      platforms:'Meta Ads · Google Ads',area:'Jabodetabek',work:'Saya menyusun naskah iklan yang menjelaskan ukuran pesanan, pengiriman, dan cara memesan material melalui WhatsApp.'
   }],
   ['Laundry','Jasa cuci pakaian untuk pelanggan di sekitar gerai.','Warga Depok yang mencari tempat laundry untuk kebutuhan sehari-hari.',{
      platforms:'Meta Ads',area:'Depok',work:'Saya mengelola iklan lokal di Meta Ads untuk menjangkau calon pelanggan di sekitar gerai laundry.'
   }]],
 'Gemini Store Jakarta':['gemini',['MacBook','Laptop Apple untuk pembeli yang ingin membandingkan seri dan spesifikasi lewat WhatsApp.']],
 'Phonever':['phonever',['iPhone','Ponsel Apple untuk pembeli yang sedang memilih seri iPhone.']],
 'MCE Watches':['mce',['Jam tangan','Koleksi untuk pengguna harian dan penggemar jam tangan.'],['Gift Series','Pilihan jam tangan untuk pembeli yang sedang mencari hadiah.']],
 'Ruby Clinic (Ruby Medical Indonesia)':['ruby',['Operasi mata','Konsultasi tentang kelopak mata dan area bawah mata.'],['Rhinoplasty','Informasi prosedur dan konsultasi operasi hidung di Seoul.'],['Liposuction','Informasi layanan bedah kontur tubuh di Seoul.'],['Bedah payudara','Informasi prosedur dan layanan konsultasi dengan klinik.']],
 'Tweltree':['tweltree',['Koleksi fashion','Produk fashion yang dapat ditemukan lewat Instagram dan dibeli melalui katalog Shopee.']],
 'Property Henry':['henry',['Vila','Listing vila yang menampilkan lokasi, fasilitas, dan akses ke area sekitar.'],['Hunian','Pilihan properti bagi calon penghuni dan investor di Bali.']]
};
const markFor = name=>catalog[name]?.[0]||clientLines[name]?.[0];
const mark = name=>{
  const id=markFor(name);
  const initials=name.split(' ').slice(0,2).map(x=>x[0]).join('');
  return '<span aria-hidden="true" class="brandMark'+(id==='gayo'?' gayo':'')+(!id?' initials':'')+'">'+(id?'<img src="logos/'+id+'.webp" alt="" loading="lazy">':initials)+'</span>';
};
function identity(name){
  if(!brands[name])return mark(name);
  return '<span class="groupMarks">'+brands[name].slice(0,3).map(mark).join('')+'</span>';
}
