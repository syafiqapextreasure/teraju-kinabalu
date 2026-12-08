export const additionalCatalog = {
 tiles: {
  id:'tiles', label:'Tiles, Marble & Granite',
  notes:['Anggaran upah pemasangan sahaja; bahan lantai, pelekat, grout dan bahan lain dikira berasingan.','Harga akhir bergantung pada saiz, keadaan lantai, corak pemasangan dan akses tapak.','Pembongkaran, perataan lantai, pembaikan dan kerja kalis air dinilai berasingan.'],
  variants:[
   {id:'tiles-standard',label:'Floor Tiles Biasa',low:4.5,high:7,kind:'range',unit:'sqft'},
   {id:'tiles-large',label:'Floor Tiles Saiz Besar',low:6,high:9,kind:'range',unit:'sqft'},
   {id:'marble',label:'Marble',low:10,high:16,kind:'range',unit:'sqft'},
   {id:'granite',label:'Granite',low:10,high:18,kind:'range',unit:'sqft'},
   {id:'tile-skirting',label:'Skirting Tiles',low:5,high:8,kind:'range',unit:'ft'}
  ]
 },
 plumbing:{
  id:'plumbing',label:'Paip, Pam & Tangki',
  notes:['Anggaran upah sahaja untuk kerja asas domestik; skop setiap kerja atau unit disahkan selepas pemeriksaan.','Bahan, alat ganti, pam, tangki, pendawaian elektrik dan kerja tambahan dikira berasingan.','Panjang dan saiz paip, kapasiti pam/tangki, akses dan lokasi mempengaruhi harga. Sistem industri dan rangkaian besar memerlukan sebut harga khusus.','Pemeriksaan tapak ialah pilihan berasingan dan tidak ditambah secara automatik. Lawatan serta logistik disahkan mengikut lokasi.'],
  variants:[
   {id:'pipe-leak',label:'Baiki Paip Bocor',low:80,high:180,kind:'range',unit:'unit'},
   {id:'pipe-new',label:'Pasang Paip Baharu',low:150,high:350,kind:'range',unit:'unit',notes:['Anggaran satu kerja paip asas; bukan kadar per meter dan bukan penggantian seluruh rangkaian paip. Panjang dan laluan dinilai di tapak.']},
   {id:'pump-install',label:'Pasang Water Pump',low:200,high:450,kind:'range',unit:'unit'},
   {id:'tank-install',label:'Pasang Tangki Air',low:400,high:850,kind:'range',unit:'unit'},
   {id:'tank-pump',label:'Pemasangan Tangki + Pam',low:550,high:1000,kind:'range',unit:'unit',notes:['Satu set kerja tangki dan pam. Jangan tambah semula pemasangan berasingan bagi set yang sama.']},
   {id:'tank-float',label:'Tukar Pelampung Tangki',low:120,high:250,kind:'range',unit:'unit'},
   {id:'site-inspection',label:'Pemeriksaan Tapak',low:50,high:80,kind:'range',unit:'unit',notes:['Satu unit mewakili satu lawatan pemeriksaan.']}
  ]
 }
};
