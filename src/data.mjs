export const business = {
 name:'Teraju Kinabalu Enterprise', tag:'Design & Build · Interior Design · Full Renovation · Kejuruteraan Awam',
 site:process.env.SITE_URL || 'https://terajukinabalu.techstudio.site',
 branches:[
  {id:'kk',name:'Kota Kinabalu',title:'HQ Kota Kinabalu',phone:'013-8725678',tel:'+60138725678',whatsapp:'016-8641233',wa:'60168641233',address:'Lot J-55-3A, Tingkat 4, Blok J, KK Times Square, Off Coastal Highway, 88100 Kota Kinabalu, Sabah'},
  {id:'semporna',name:'Semporna',title:'Cawangan Semporna',phone:'016-9455688',tel:'+60169455688',whatsapp:'013-8525688',wa:'60138525688',address:'Taman Pelangi Type B, Phase 9, 91308 Semporna, Sabah'}
 ]
};
export const routes=[
 {id:'home',path:'/',title:'Kontraktor Sabah | Design & Build, Renovasi & Interior Design',description:'Teraju Kinabalu Enterprise: Design & Build, interior design, full renovation dan kerja awam di seluruh Sabah. HQ Kota Kinabalu dan cawangan Semporna.'},
 {id:'services',path:'/servis',title:'Perkhidmatan Kontraktor & Renovasi Sabah',description:'Terokai servis bina rumah, interior design, renovasi penuh, kerja awam, hotel, lantai SPC, epoxy, siling dan aircond di Sabah.'},
 {id:'build',path:'/servis/design-build',title:'Kontraktor Bina Rumah Sabah | Design & Build & Anggaran',description:'Rancang pembinaan rumah, banglo dan premis di Sabah. Banding pakej Design & Build dan kira anggaran berdasarkan keluasan binaan.'},
 {id:'interior',path:'/servis/interior-design',title:'Interior Design Kota Kinabalu & Sabah | Reka Bentuk Dalaman',description:'Perancangan ruang, visual 2D dan 3D, material, kabinet dan perabot tempahan untuk kediaman, pejabat serta hotel di Sabah.'},
 {id:'renovation',path:'/servis/full-renovation',title:'Kontraktor Renovasi Rumah & Premis Sabah',description:'Full renovation rumah dan premis: susun atur, wet works, extension, lantai, siling, kabinet, elektrik dan paip mengikut skop projek.'},
 {id:'civil',path:'/servis/kejuruteraan-awam',title:'Pavement, Interlocking & Premix Sabah | Kalkulator Anggaran',description:'Pemasangan interlocking paver, concrete pavement, premix dan crusher run untuk jalan masuk, parkir serta kawasan komersial di Sabah.'},
 {id:'hotel',path:'/servis/renovasi-hotel',title:'Interior Design & Renovasi Hotel Sabah',description:'Rancang renovasi bilik hotel, bilik air, lobi, lounge dan koridor bersama Teraju Kinabalu. Skop mengikut operasi premis anda.'},
 {id:'support',path:'/servis/sokongan',title:'Lantai, Siling, Aircond & Servis Kemasan Sabah',description:'Pilih servis kemasan, pemasangan dan penyelenggaraan. Semak pilihan lantai SPC dan epoxy, partition, PVC ceiling serta anggaran aircond.'},
 {id:'inspiration',path:'/inspirasi',title:'Inspirasi Rumah Moden & Interior Sabah',description:'Galeri visual konsep banglo, ruang tamu, dapur, bilik hotel, pejabat dan pavement untuk membantu anda merancang ruang.'},
 {id:'detail',path:'/inspirasi/banglo-moden',title:'Konsep Banglo Moden Tropika | Teraju Kinabalu',description:'Terokai konsep banglo moden dengan cahaya semula jadi, aliran ruang terbuka dan kemasan hangat. Visual inspirasi untuk perbincangan projek.'},
 {id:'about',path:'/tentang-kami',title:'Tentang Teraju Kinabalu | Kontraktor Bumiputera Sabah',description:'Kenali Teraju Kinabalu Enterprise, kontraktor di Sabah berdaftar CIDB Malaysia dan PUKONSA serta syarikat bertaraf Bumiputera.'},
 {id:'coverage',path:'/liputan-sabah',title:'Kontraktor Seluruh Sabah | Kota Kinabalu & Semporna',description:'Liputan servis seluruh Sabah melalui HQ Kota Kinabalu dan cawangan Semporna. Kongsi lokasi untuk perancangan lawatan dan skop projek.'},
 {id:'contact',path:'/hubungi',title:'Hubungi & Mohon Sebut Harga | Teraju Kinabalu Sabah',description:'Bincang projek pembinaan, renovasi atau kemasan anda. WhatsApp Kota Kinabalu 016-8641233 atau Semporna 013-8525688.'},
 {id:'privacy',path:'/privasi',title:'Privasi Pertanyaan | Teraju Kinabalu Enterprise',description:'Ketahui bagaimana maklumat pertanyaan anda digunakan apabila menghubungi Teraju Kinabalu melalui website dan WhatsApp.'},
 {id:'floor',path:'/servis/lantai',title:'SPC Flooring & Lantai Epoxy Sabah | Pilihan & Kalkulator',description:'Pilih lantai SPC 4.5mm + 1mm foam atau epoxy asas, anti-slip, UV dan flake. Semak aksesori, minimum tempahan dan anggaran pemasangan.'},
 {id:'ceiling',path:'/servis/partition-siling',title:'Partition, Plaster & PVC Ceiling Sabah | Kalkulator',description:'Banding gypsum, plaster ceiling, L-box dan lima jenis PVC ceiling. Kira anggaran mengikut keluasan atau kaki panjang.'},
 {id:'aircond',path:'/servis/aircond',title:'Servis & Pemasangan Aircond Sabah | Anggaran Harga',description:'Anggaran servis aircond, chemical wash, pemasangan 1.0HP dan 1.5HP serta buka dan pasang semula di Sabah.'}
];
export const mainServices=[
 {name:'Design & Build',icon:'home',image:'hero-build',path:'/servis/design-build',description:'Reka bentuk dan pembinaan rumah serta premis secara menyeluruh.'},
 {name:'Interior Design',icon:'sofa',image:'hero-interior',path:'/servis/interior-design',description:'Reka bentuk dalaman yang elegan, selesa dan berfungsi.'},
 {name:'Full Renovation',icon:'tools',image:'kitchen',path:'/servis/full-renovation',description:'Renovasi lengkap untuk menaik taraf ruang kediaman atau premis anda.'},
 {name:'Kejuruteraan Awam',icon:'excavator',image:'paver',path:'/servis/kejuruteraan-awam',description:'Pavement, saliran dan kerja awam berkaitan.'}
];
export const gallery=[
 {title:'Banglo Moden',image:'hero-home',category:'Kediaman',path:'/inspirasi/banglo-moden'},
 {title:'Ruang Tamu',image:'hero-interior',category:'Interior',path:'/inspirasi/banglo-moden#galeri'},
 {title:'Dapur & Kabinet',image:'kitchen',category:'Interior',path:'/servis/interior-design#material'},
 {title:'Bilik Hotel',image:'hero-hotel',category:'Hotel',path:'/servis/renovasi-hotel'},
 {title:'Ruang Pejabat',image:'office',category:'Interior',path:'/servis/interior-design'},
 {title:'Pavement',image:'paver',category:'Kerja Awam',path:'/servis/kejuruteraan-awam'}
];
export const districts=['Kota Kinabalu','Semporna','Penampang','Putatan','Tuaran','Papar','Kota Belud','Ranau','Kundasang','Sandakan','Tawau','Lahad Datu','Keningau','Beaufort','Kudat','Kota Marudu','Tenom','Sipitang','Daerah lain di Sabah'];
