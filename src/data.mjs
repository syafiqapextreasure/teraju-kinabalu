export const business = {
 registrationNumber:'381365-U',
 name:'Teraju Kinabalu (M) Sdn. Bhd.', tag:'Design & Build · Interior Design · Full Renovation · Kejuruteraan Awam',
 site:process.env.SITE_URL || 'https://teraju-kinabalu.mail-82f.workers.dev',
 branches:[
  {id:'kk',name:'Kota Kinabalu',title:'HQ Kota Kinabalu',phone:'013-8725678',tel:'+60138725678',whatsapp:'016-8641233',wa:'60168641233',address:'Lot J-55-3A, Tingkat 4, Blok J, KK Times Square, Off Coastal Highway, 88100 Kota Kinabalu, Sabah'},
  {id:'semporna',name:'Semporna',title:'Cawangan Semporna',phone:'016-9455688',tel:'+60169455688',whatsapp:'013-8525688',wa:'60138525688',address:'Lot A27, Lrg. 4, Taman Pelangi Type B Phase 9, 91308 Semporna, Sabah',mapQuery:'4.4547,118.5872',mapNote:'Pin menunjukkan kawasan Taman Pelangi. Hubungi cawangan untuk panduan ke Lot A27, Lorong 4.'}
 ]
};
export const routes=[
 {id:'tiles',path:'/servis/tiles-marble-granite',title:'Pemasangan Tiles, Marble & Granite Sabah | Kalkulator Upah',description:'Pemasangan lantai tiles, marble, granite dan skirting di seluruh Sabah. Banding julat upah dan kira anggaran mengikut keluasan atau panjang.'},
 {id:'painting',path:'/servis/mengecat',title:'Servis Mengecat & Repainting Sabah | Dulux, Nippon & Kalkulator',description:'Kerja mengecat dalaman dan luaran di Sabah menggunakan Dulux/ICI atau Nippon Paint. Kira anggaran mengikut jenama dan luas permukaan cat.'},
 {id:'home',path:'/',title:'Kontraktor Sabah | Design & Build, Renovasi & Interior Design',description:'Teraju Kinabalu (M) Sdn. Bhd.: Design & Build, interior design, full renovation dan kerja awam di seluruh Sabah. HQ Kota Kinabalu dan cawangan Semporna.'},
 {id:'services',path:'/servis',title:'Perkhidmatan Kontraktor & Renovasi Sabah',description:'Terokai servis bina rumah, interior design, renovasi penuh, kerja awam, hotel, lantai SPC, epoxy, siling dan aircond di Sabah.'},
 {id:'build',path:'/servis/design-build',title:'Kontraktor Bina Rumah Sabah | Design & Build & Anggaran',description:'Rancang pembinaan rumah, banglo dan premis di Sabah. Banding pakej Design & Build dan kira anggaran berdasarkan keluasan binaan.'},
 {id:'interior',path:'/servis/interior-design',title:'Interior Design Kota Kinabalu & Sabah | Reka Bentuk Dalaman',description:'Perancangan ruang, visual 2D dan 3D, material, kabinet dan perabot tempahan untuk kediaman, pejabat serta hotel di Sabah.'},
 {id:'renovation',path:'/servis/full-renovation',title:'Kontraktor Renovasi Rumah & Premis Sabah',description:'Full renovation rumah dan premis: susun atur, wet works, extension, lantai, siling, kabinet, elektrik dan paip mengikut skop projek.'},
 {id:'civil',path:'/servis/kejuruteraan-awam',title:'Pavement, Interlocking & Premix Sabah | Kalkulator Anggaran',description:'Pemasangan interlocking paver, concrete pavement, premix dan crusher run untuk jalan masuk, parkir serta kawasan komersial di Sabah.'},
 {id:'hotel',path:'/servis/renovasi-hotel',title:'Interior Design & Renovasi Hotel Sabah',description:'Rancang renovasi bilik hotel, bilik air, lobi, lounge dan koridor bersama Teraju Kinabalu. Skop mengikut operasi premis anda.'},
 {id:'restaurant',path:'/servis/renovasi-kedai-restoran',title:'Interior Design & Renovasi Kedai Restoran Sabah | Kalkulator',description:'Reka bentuk kedai, kafe, restoran nasi ayam dan seafood di Sabah. Lihat skop renovasi, contoh harga dan kalkulator keluasan.'},
 {id:'foodcourt',path:'/servis/food-court-kios',title:'Design & Build Food Court 12 Kios Sabah | Kos & Sewaan',description:'Rancang pembinaan food court 12 gerai dengan anggaran RM1.2 juta. Kira sewa kasar bulanan berdasarkan cadangan RM3,000 setiap gerai.'},
 {id:'inspiration',path:'/inspirasi',title:'Inspirasi Rumah Moden & Interior Sabah',description:'Galeri inspirasi banglo, ruang tamu, dapur, bilik hotel, pejabat dan pavement untuk membantu anda merancang ruang.'},
 {id:'detail',path:'/inspirasi/banglo-moden',title:'Konsep Banglo Moden Tropika | Teraju Kinabalu',description:'Terokai konsep banglo moden dengan cahaya semula jadi, aliran ruang terbuka dan kemasan hangat. Visual inspirasi untuk perbincangan projek.'},
 {id:'about',path:'/tentang-kami',title:'Tentang Teraju Kinabalu | Kontraktor Bumiputera Sabah',description:'Kenali Teraju Kinabalu (M) Sdn. Bhd., kontraktor di Sabah berdaftar CIDB Malaysia dan PUKONSA serta syarikat bertaraf Bumiputera.'},
 {id:'coverage',path:'/liputan-sabah',title:'Kontraktor Seluruh Sabah | Kota Kinabalu & Semporna',description:'Liputan servis seluruh Sabah melalui HQ Kota Kinabalu dan cawangan Semporna. Kongsi lokasi untuk perancangan lawatan dan skop projek.'},
 {id:'contact',path:'/hubungi',title:'Hubungi & Mohon Sebut Harga | Teraju Kinabalu Sabah',description:'Bincang projek pembinaan, renovasi atau kemasan anda. WhatsApp Kota Kinabalu 016-8641233 atau Semporna 013-8525688.'},
 {id:'privacy',path:'/privasi',title:'Privasi Pertanyaan | Teraju Kinabalu (M) Sdn. Bhd.',description:'Ketahui bagaimana maklumat pertanyaan anda digunakan apabila menghubungi Teraju Kinabalu melalui website dan WhatsApp.'},
 {id:'floor',path:'/servis/lantai',title:'SPC Flooring & Lantai Epoxy Sabah | Pilihan & Kalkulator',description:'Pilih lantai SPC 4.5mm + 1mm foam atau epoxy asas, anti-slip, UV dan flake. Semak aksesori, minimum tempahan dan anggaran pemasangan.'},
 {id:'ceiling',path:'/servis/siling',title:'Plaster & PVC Ceiling Sabah | Kalkulator Siling',description:'Banding plaster ceiling, L-box dan lima jenis PVC ceiling. Kira anggaran siling mengikut keluasan atau kaki panjang.'},
 {id:'partition',path:'/servis/partition',title:'Partition Gypsum & Cement Board Sabah | Kalkulator',description:'Pilih partition gypsum, tahan lembap, akustik rockwool atau cement board. Kira anggaran bekal dan pasang di Sabah.'},
 {id:'plumbing',path:'/servis/paip-pam-tangki',title:'Servis Paip, Pam Air & Tangki Sabah | Kalkulator Upah',description:'Semak anggaran upah pembaikan paip, pemasangan pam dan tangki air di Sabah. Kalkulator kerja domestik; bahan dan peralatan dikira berasingan.'},
 {id:'cabinets',path:'/servis/kabinet-wardrobe',title:'Kabinet Dapur & Wardrobe Tempahan Sabah',description:'Reka bentuk kabinet dapur, wardrobe dan perabot tempahan mengikut ukuran ruang. Konsultasi, bahan, kemasan dan pemasangan.'},
 {id:'tinted',path:'/servis/tinted',title:'Tinted Rumah & Pejabat Sabah | Sebut Harga',description:'Pemasangan filem tinted untuk rumah, banglo, kondominium dan pejabat. Bincang privasi, silau dan keperluan ruang anda.'},
 {id:'aircond',path:'/servis/aircond',title:'Servis & Pemasangan Aircond Sabah | Anggaran Harga',description:'Anggaran servis aircond, chemical wash, pemasangan 1.0HP dan 1.5HP serta buka dan pasang semula di Sabah.'}
];
export const mainServices=[
 {name:'Design & Build',icon:'home',image:'hero-build',path:'/servis/design-build',description:'Reka bentuk dan pembinaan rumah serta premis secara menyeluruh.'},
 {name:'Interior Design',icon:'sofa',image:'hero-interior',path:'/servis/interior-design',description:'Reka bentuk dalaman yang elegan, selesa dan berfungsi.'},
 {name:'Full Renovation',icon:'tools',image:'kitchen',path:'/servis/full-renovation',description:'Renovasi lengkap untuk menaik taraf ruang kediaman atau premis anda.'},
 {name:'Kejuruteraan Awam',icon:'excavator',image:'paver',path:'/servis/kejuruteraan-awam',description:'Pavement, saliran dan kerja awam berkaitan.'}
];
export const allServices=[
 ...mainServices,
 {name:'Mengecat & Repainting',icon:'roller',image:'hero-painting-v2',path:'/servis/mengecat',description:'Cat dalaman dan luaran dengan pilihan Dulux/ICI atau Nippon Paint, lengkap dengan kalkulator luas permukaan.'},
 {name:'Renovasi Kedai & Restoran',icon:'office',image:'hero-restaurant',path:'/servis/renovasi-kedai-restoran',description:'Interior design dan renovasi kedai, kafe, restoran nasi ayam serta seafood, lengkap dengan kalkulator anggaran.'},
 {name:'Food Court & Kios',icon:'blueprint',image:'hero-foodcourt',path:'/servis/food-court-kios',description:'Design & Build food court 12 gerai, dengan kos pembinaan dan simulasi sewaan bulanan yang berasingan.'},
 {name:'Renovasi Hotel',icon:'bed',image:'hotel-lobby',path:'/servis/renovasi-hotel',description:'Bilik tetamu, bilik air, lobi dan koridor, dengan pelaksanaan mengikut operasi hotel.'},
 {name:'Lantai SPC & Epoxy',icon:'floor',image:'hero-floor',path:'/servis/lantai',description:'Pilih tona SPC atau kemasan epoxy, lihat padanan ruang dan kira anggaran pemasangan.'},
 {name:'Tiles, Marble & Granite',icon:'floor',image:'tile-ceramic',path:'/servis/tiles-marble-granite',description:'Pemasangan tiles biasa, tiles saiz besar, marble, granite dan skirting dengan kalkulator upah.'},
 {name:'Partition',icon:'layers',image:'hero-ceiling',path:'/servis/partition',description:'Gypsum, tahan lembap, rockwool dan cement board untuk pembahagian ruang yang praktikal.'},
 {name:'Siling',icon:'ceiling',image:'plaster-room',path:'/servis/siling',description:'Plaster, L-box dan PVC ceiling dalam pelbagai rekaan, lengkap dengan kalkulator kos.'},
 {name:'Paip, Pam & Tangki',icon:'pump',image:'pump',path:'/servis/paip-pam-tangki',description:'Pemasangan, penyelenggaraan dan pembaikan paip, pam air serta tangki untuk rumah dan premis.'},
 {name:'Kabinet & Wardrobe',icon:'cabinet',image:'wardrobe',path:'/servis/kabinet-wardrobe',description:'Kabinet dapur, wardrobe dan perabot tempahan yang memaksimumkan ruang penyimpanan.'},
 {name:'Aircond',icon:'aircond',image:'hero-aircond-v3',path:'/servis/aircond',description:'Servis biasa, chemical wash, pemasangan dan buka pasang semula dengan anggaran kos yang jelas.'},
 {name:'Tinted',icon:'tinted',image:'tinted',path:'/servis/tinted',description:'Filem tingkap untuk keselesaan, kawalan silau dan privasi kediaman serta pejabat.'}
];
export const gallery=[
 {title:'Luxury Bungalow Dengan Swimming Pool',image:'luxury-pool',category:'Kediaman',path:'/servis/design-build#pakej-banglo'},
 {title:'Restoran Moden',image:'hero-restaurant',category:'Komersial',path:'/servis/renovasi-kedai-restoran'},
 {title:'Hainanese Chicken Rice Restaurant',image:'commercial-chicken',category:'Komersial',path:'/servis/renovasi-kedai-restoran#pakej-restoran'},
 {title:'Luxury Seafood Restaurant',image:'commercial-seafood',category:'Komersial',path:'/servis/renovasi-kedai-restoran#pakej-restoran'},
 {title:'Kedai & Ruang Niaga',image:'commercial-shop',category:'Komersial',path:'/servis/renovasi-kedai-restoran'},
 {title:'Food Court 12 Gerai',image:'hero-foodcourt',category:'Komersial',path:'/servis/food-court-kios'},
 {title:'Kaunter Gerai & Kios',image:'commercial-stalls',category:'Komersial',path:'/servis/food-court-kios'},
 {title:'Banglo Moden',image:'hero-home',category:'Kediaman',path:'/inspirasi/banglo-moden'},
 {title:'Ruang Tamu',image:'hero-interior',category:'Interior',path:'/inspirasi/banglo-moden#galeri'},
 {title:'Dapur & Kabinet',image:'kitchen',category:'Interior',path:'/servis/interior-design#material'},
 {title:'Bilik Hotel',image:'hero-hotel',category:'Hotel',path:'/servis/renovasi-hotel'},
 {title:'Ruang Pejabat',image:'office',category:'Interior',path:'/servis/interior-design'},
 {title:'Pavement',image:'paver',category:'Kerja Awam',path:'/servis/kejuruteraan-awam'},
 {title:'Banglo Dua Tingkat',image:'hero-build',category:'Kediaman',path:'/servis/design-build'},
 {title:'Rumah Satu Tingkat',image:'single-storey',category:'Kediaman',path:'/servis/design-build'},
 {title:'Rumah Tropika',image:'hero-contact',category:'Kediaman',path:'/servis/design-build'},
 {title:'Bilik Tidur',image:'bedroom',category:'Interior',path:'/servis/interior-design'},
 {title:'Wardrobe Tempahan',image:'wardrobe',category:'Interior',path:'/servis/kabinet-wardrobe'},
 {title:'Bilik Air Moden',image:'bathroom',category:'Interior',path:'/servis/full-renovation'},
 {title:'Lobi Hotel',image:'hotel-lobby',category:'Hotel',path:'/servis/renovasi-hotel'},
 {title:'Koridor Hotel',image:'hotel-corridor',category:'Hotel',path:'/servis/renovasi-hotel'},
 {title:'Suite Hotel',image:'hotel-suite',category:'Hotel',path:'/servis/renovasi-hotel'},
 {title:'Concrete Pavement',image:'concrete-sharp',category:'Kerja Awam',path:'/servis/kejuruteraan-awam'},
 {title:'Premix Asphalt',image:'premix-sharp-v2',category:'Kerja Awam',path:'/servis/kejuruteraan-awam'},
 {title:'Premix & Crusher Run',image:'crusher-sharp',category:'Kerja Awam',path:'/servis/kejuruteraan-awam'}
];
export const districts=['Kota Kinabalu','Semporna','Penampang','Putatan','Tuaran','Papar','Kota Belud','Ranau','Kundasang','Sandakan','Tawau','Lahad Datu','Keningau','Beaufort','Kudat','Kota Marudu','Tenom','Sipitang','Daerah lain di Sabah'];
