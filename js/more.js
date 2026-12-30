/* Road to be Legend: what keeps a career going. The rival and the chart, life after 25, tough crowds,
   the collection book. Only words and numbers here. Every text is a pair: [English, Malay]. All made up. */
((R) => {
  /* ---------- the chart: one for each level ---------- */
  R.CHARTS = [null, ['Community radio top 10', 'Top 10 radio komuniti'], ['Indie top 10', 'Top 10 indie'], ['Malaysia top 10', 'Top 10 Malaysia'], ['Nusantara top 10', 'Top 10 Nusantara'], ['World top 10', 'Top 10 dunia']];
  R.ACTSON = [
    ['Duo Karipap', ['Pusing Dua Kali', 'Inti Kentang', 'Panas-Panas', 'Lipat Hati']], ['Neon Durian', ['Bau Kau', 'Duri Cinta', 'Jatuh Malam', 'Bukan Musim']], ['Adik Zaiton', ['Jangan Usik', 'Reban Kosong', 'Payung Merah', 'Tunggu Ayah']],
    ['Orkes Hujan Lebat', ['Longkang Romantik', 'Banjir Kilat', 'Kasut Kiri', 'Ramalan Cuaca']], ['MC Lesung', ['Tumbuk', 'Cili Padi', 'Belacan Flow', 'Sambal Remix']], ['Senja 88', ['Kaset Lama', 'Jaket Jean', 'Radio Ayah', 'Lampu Neon']],
    ['Tiga Suku', ['Separuh Gila', 'Baki Seringgit', 'Lagi Satu', 'Cukup-Cukup']], ['Puteri Wi-Fi', ['Kata Laluan', 'Dua Bar', 'Buffering', 'Seen Pukul Dua']], ['Bapak Rock', ['Rambut Dulu', 'Lutut Aku', 'Solo Untuk Isteri', 'Volume Sebelas']], ['Kumpulan Lampu Isyarat', ['Kuning', 'Merah Lama', 'Hijau Sekejap', 'Simpang Hati']],
  ];
  R.KIPAS = ['Pusing Nombor Tiga', 'Angin Kau', 'Suis Hati', 'Jaket Kulit', '34 Darjah', 'Nombor Satu', 'Siling', 'Bilah', 'Arus Ulang-Alik', 'Berhenti Berpusing'];

  /* one dare a month. Reza is never far away */
  R.DARES = {
    carta: { t: ['Finish above us on the chart', 'Habiskan bulan ni di atas kami dalam carta'], q: ['“Top 10? Nice. We’re still looking down at you.”', '“Top 10? Bagus. Kami masih tengok korang dari atas.”'] },
    bintang: { t: ['Get 4 stars at a gig', 'Dapat 4 bintang di satu gig'], q: ['“Four stars in one night. Or is that too many to count?”', '“Empat bintang satu malam. Ke susah sangat nak kira?”'] },
    dua: { t: ['Play 2 gigs this month', 'Main 2 gig bulan ni'], q: ['“We did two shows last week. In this heat.”', '“Minggu lepas kami main dua show. Panas-panas ni.”'] },
    tulis: { t: ['Write a song rated {n} or more', 'Tulis lagu bernilai {n} ke atas'], q: ['“Still singing the old ones? Write something that scares me.”', '“Masih nyanyi yang lama? Tulis satu yang buat aku takut.”'] },
    streak: { t: ['Hit {n} in a row in one song', 'Kena {n} berturut dalam satu lagu'], q: ['“I counted your drummer’s mistakes. I ran out of fingers.”', '“Aku kira silap band kau. Tak cukup jari.”'] },
    peminat: { t: ['Win {n} new fans', 'Dapat {n} peminat baru'], q: ['“My mother has more followers than you. She posts fish.”', '“Mak aku lagi ramai follower. Dia post gambar ikan.”'] },
    gembira: { t: ['End the month with the whole band happy', 'Habiskan bulan dengan satu band gembira'], q: ['“Your bassist looked sad on Tuesday. I notice things.”', '“Selasa hari tu bassist kau nampak sedih. Aku perasan.”'] },
  };
  /* what grows between you and Reza as you win */
  R.RIVAL = [
    { at: 1, t: ['A message at 2 a.m.', 'Mesej pukul 2 pagi'], place: 'telefon', b: ['“Fine. That was one.” It’s from Reza. A minute later: “Who taught you to end a song like that?” He deletes it, but you both know you saw it.', '“Okay. Baru satu.” Daripada Reza. Seminit kemudian: “Siapa ajar kau habiskan lagu macam tu?” Dia padam, tapi dua-dua tahu kau dah baca.'], fx: 'mood+4' },
    { at: 4, t: ['The leather jacket', 'Jaket kulit'], place: 'mamak', b: ['Reza is alone at Restoran Nasir Maju with a cold teh tarik. The jacket is his late father’s, he says, though nobody asked. It’s too hot and he’ll never take it off. He pays for your roti and says that this changes nothing.', 'Reza duduk seorang di Restoran Nasir Maju dengan teh tarik sejuk. Jaket tu arwah ayah dia punya, kata dia, walaupun tak ada siapa tanya. Panas, tapi dia takkan tanggal. Dia bayar roti kau dan kata ni tak ubah apa-apa.'], fx: 'mood+3 il:kawan:2' },
    { at: 8, t: ['One spare string', 'Seutas tali spare'], place: 'live', b: ['Your string snaps four minutes before you go on. A hand comes round the curtain holding a new one. “I want to beat you,” says Reza’s voice. “I don’t want to beat a guitar with five strings.”', 'Tali gitar kau putus empat minit sebelum naik pentas. Satu tangan muncul dari celah langsir, pegang tali baru. “Aku nak kalahkan kau,” kata suara Reza. “Bukan kalahkan gitar lima tali.”'], fx: 'tight+3 hype+3' },
    { at: 13, t: ['Kipas Meja slows down', 'Kipas Meja makin perlahan'], place: 'studio', b: ['Their drummer has left. Reza sits on the studio stairs and doesn’t say anything clever. You sit down too. After a while he asks if you ever get scared. You tell him the truth. He laughs, and it isn’t the usual one.', 'Drummer mereka dah keluar. Reza duduk di tangga studio dan tak cakap apa-apa yang bijak. Kau duduk sekali. Lama lepas tu dia tanya kau pernah takut tak. Kau cakap benda betul. Dia ketawa, dan bukan ketawa yang biasa.'], fx: 'mood+5 il:kawan:3 lirik+2' },
    { at: 20, t: ['Two mics', 'Dua mikrofon'], place: 'arena', b: ['Reza walks out in the middle of your last song, in the jacket, with his own mic. You didn’t plan it. The crowd loses its mind. You sing the last chorus together, and he takes the high part, the show-off. “Same time next month?” he says.', 'Reza keluar masa lagu terakhir kau, pakai jaket tu, bawa mikrofon sendiri. Tak dirancang langsung. Penonton jadi gila. Korang nyanyi korus akhir sama-sama, dan dia ambil bahagian tinggi, memang suka menunjuk. “Bulan depan waktu sama?” kata dia.'], fx: 'mood+8 fans+8', tale: 'reza' },
  ];

  /* ---------- crowds that want something ---------- */
  /* fall: how long picks take, start: opening mood, up and down: how fast it moves, strict: how close a tap must be, dark: picks show late */
  R.TWIST = {
    senyap: { n: ['Quiet crowd', 'Penonton senyap'], d: ['They start cold. Win them over.', 'Mula-mula dingin. Kau kena menangi hati mereka.'], start: .08, up: .85 },
    laju: { n: ['Impatient crowd', 'Penonton tak sabar'], d: ['Picks fall faster.', 'Pick jatuh lebih laju.'], fall: .8 },
    cerewet: { n: ['Picky crowd', 'Penonton cerewet'], d: ['Only a very close tap counts as tight.', 'Hanya ketikan yang betul-betul kena dikira kemas.'], strict: .74 },
    nyanyi: { n: ['Loud singers', 'Penonton kuat menyanyi'], d: ['They love you fast and drop you fast.', 'Cepat sayang, cepat juga merajuk.'], up: 1.6, down: 1.7 },
    gelap: { n: ['Bad lighting', 'Lampu rosak'], d: ['Picks show up late.', 'Pick nampak lambat.'], dark: .42 },
    hujan: { n: ['Pouring rain', 'Hujan lebat'], d: ['Mistakes cost twice as much.', 'Setiap silap dua kali lebih mahal.'], down: 2, rain: 1 },
  };

  /* ---------- life after 25: four world tours, six cities each ---------- */
  const W = (id, place, n, city, crowd, tw, note) => R.VENUES.push({ id, tier: 7, place, n, city, crowd, pay: Math.round(crowd * 2 / 1000) * 1000 + 60000, cost: 60000, songs: 3, note, tw, tour: 1 });
  R.TOURS = {
    timur: { n: ['Eastern lights', 'Cahaya timur'], d: ['Seoul to Osaka. Fast trains, exact start times.', 'Seoul ke Osaka. Kereta laju, mula tepat masa.'], v: ['seoul', 'busan', 'taipei', 'hanoi', 'saigon', 'osaka'] },
    barat: { n: ['Cold cities', 'Kota sejuk'], d: ['Six countries in Europe and one good jacket.', 'Enam negara Eropah dan satu jaket elok.'], v: ['paris', 'amsterdam', 'praha', 'oslo', 'lisbon', 'roma'] },
    selatan: { n: ['Long roads', 'Jalan panjang'], d: ['Across the Americas, mostly by bus.', 'Rentas Amerika, kebanyakannya naik bas.'], v: ['toronto', 'chicago', 'newyork', 'mexico', 'bogota', 'saopaulo'] },
    gurun: { n: ['Sun and sand', 'Matahari dan pasir'], d: ['From Dubai to Cape Town. Bring water.', 'Dari Dubai ke Cape Town. Bawa air.'], v: ['dubai', 'mumbai', 'istanbul', 'cairo', 'nairobi', 'capetown'] },
  };
  W('seoul', 'arena', ['Han River Dome', 'Han River Dome'], ['Seoul', 'Seoul'], 42000, 'laju', ['They know the clapping pattern before you do.', 'Mereka hafal corak tepukan sebelum kau.']);
  W('busan', 'pantai', ['Night Harbour', 'Night Harbour'], ['Busan', 'Busan'], 30000, 'nyanyi', ['Fish market on the left, forty amps on the right.', 'Pasar ikan di kiri, empat puluh amp di kanan.']);
  W('taipei', 'bandar', ['Lantern Square', 'Lantern Square'], ['Taipei', 'Taipei'], 36000, 'hujan', ['Everybody owns the same clear raincoat.', 'Semua orang ada baju hujan jernih yang sama.']);
  W('hanoi', 'live', ['Motorbike Hall', 'Motorbike Hall'], ['Hanoi', 'Hanoi'], 18000, 'gelap', ['Two thousand helmets in the cloakroom.', 'Dua ribu helmet di bilik simpanan.']);
  W('saigon', 'padang', ['Riverside Field', 'Riverside Field'], ['Ho Chi Minh City', 'Ho Chi Minh City'], 40000, 'nyanyi', ['The coffee is stronger than your PA.', 'Kopi dia lagi kuat dari PA kau.']);
  W('osaka', 'arena', ['Thunder Bay Arena', 'Thunder Bay Arena'], ['Osaka', 'Osaka'], 50000, 'senyap', ['Silence, a bow, then the loudest encore of your life.', 'Senyap, tunduk hormat, lepas tu encore paling kuat dalam hidup kau.']);
  W('paris', 'live', ['Le Petit Bruit', 'Le Petit Bruit'], ['Paris', 'Paris'], 20000, 'cerewet', ['They clap with one eyebrow.', 'Mereka tepuk dengan sebelah kening.']);
  W('amsterdam', 'bandar', ['Canal Stage', 'Canal Stage'], ['Amsterdam', 'Amsterdam'], 28000, 'nyanyi', ['Ten thousand bicycles and one lost amp.', 'Sepuluh ribu basikal dan satu amp hilang.']);
  W('praha', 'arena', ['Old Tower Arena', 'Old Tower Arena'], ['Prague', 'Prague'], 32000, 'gelap', ['A building older than your country’s highways.', 'Bangunan ni lagi tua dari semua lebuh raya kita.']);
  W('oslo', 'padang', ['Midnight Sun Field', 'Midnight Sun Field'], ['Oslo', 'Oslo'], 45000, 'senyap', ['Eleven at night and the sun is still watching.', 'Sebelas malam dan matahari masih menonton.']);
  W('lisbon', 'pantai', ['Atlantic Steps', 'Atlantic Steps'], ['Lisbon', 'Lisbon'], 34000, 'nyanyi', ['Old men at the back cry first.', 'Pak cik di belakang menangis dulu.']);
  W('roma', 'padang', ['The Old Circus', 'The Old Circus'], ['Rome', 'Rome'], 60000, 'cerewet', ['Two thousand years of tough reviews.', 'Dua ribu tahun ulasan pedas.']);
  W('toronto', 'arena', ['Maple Dome', 'Maple Dome'], ['Toronto', 'Toronto'], 38000, 'senyap', ['So polite that you can’t tell if they like it.', 'Sopan sangat sampai kau tak tahu mereka suka ke tak.']);
  W('chicago', 'live', ['The Meatpacker', 'The Meatpacker'], ['Chicago', 'Chicago'], 22000, 'cerewet', ['The bartender has seen everyone. Everyone.', 'Bartender dia dah tengok semua orang. Semua.']);
  W('newyork', 'arena', ['Hudson Garden', 'Hudson Garden'], ['New York', 'New York'], 55000, 'laju', ['You have one minute before they check their phones.', 'Kau ada seminit sebelum mereka tengok telefon.']);
  W('mexico', 'padang', ['Volcano Park', 'Volcano Park'], ['Mexico City', 'Mexico City'], 80000, 'nyanyi', ['Eighty thousand people, and all of them are the choir.', 'Lapan puluh ribu orang, dan semuanya koir.']);
  W('bogota', 'bandar', ['High Square', 'High Square'], ['Bogotá', 'Bogotá'], 48000, 'hujan', ['Thin air, thick rain.', 'Udara nipis, hujan tebal.']);
  W('saopaulo', 'padang', ['Estádio da Lua', 'Estádio da Lua'], ['São Paulo', 'São Paulo'], 85000, 'laju', ['The drums in the stands are better than the ones on stage.', 'Dram di tempat duduk penonton lagi sedap dari pentas.']);
  W('dubai', 'arena', ['Glass Dune Arena', 'Glass Dune Arena'], ['Dubai', 'Dubai'], 40000, 'senyap', ['Half the balcony is Malaysian engineers.', 'Separuh balkoni jurutera Malaysia.']);
  W('mumbai', 'padang', ['Sea Gate Ground', 'Sea Gate Ground'], ['Mumbai', 'Mumbai'], 90000, 'nyanyi', ['They sing the guitar solo too.', 'Solo gitar pun mereka nyanyi.']);
  W('istanbul', 'bandar', ['Two Shores Stage', 'Two Shores Stage'], ['Istanbul', 'Istanbul'], 52000, 'gelap', ['The stage is in Asia. The toilets are in Europe.', 'Pentas di Asia. Tandas di Eropah.']);
  W('cairo', 'padang', ['Desert Night', 'Desert Night'], ['Cairo', 'Kaherah'], 60000, 'hujan', ['It never rains here. Tonight it will.', 'Sini tak pernah hujan. Malam ni hujan.']);
  W('nairobi', 'pantai', ['Lakeside Live', 'Lakeside Live'], ['Nairobi', 'Nairobi'], 35000, 'laju', ['The opening band is nineteen and terrifying.', 'Band pembuka umur sembilan belas dan menakutkan.']);
  W('capetown', 'pantai', ['Flat Mountain Sound', 'Flat Mountain Sound'], ['Cape Town', 'Cape Town'], 46000, 'cerewet', ['The wind has its own opinion of your hair.', 'Angin ada pendapat sendiri pasal rambut kau.']);

  R.AFTER25 = {
    go: { t: ['The morning after', 'Pagi esoknya'], who: 'abah', place: 'rumah', b: ['Abah puts Pak Long’s job letter on the table. Then he folds it into a small square and slides it under the leg of the wobbly chair. “There,” he says. “Now it’s useful. What time is your practice?”', 'Abah letak surat kerja Pak Long atas meja. Lepas tu dia lipat jadi segi empat kecil dan selit bawah kaki kerusi yang goyang. “Ha,” kata dia. “Baru ada guna. Latihan kau pukul berapa?”'] },
    pulang: { t: ['Home, and then?', 'Pulang, lepas tu?'], who: 'abah', place: 'pulang', b: ['You came home later than you promised, and the whole field sang anyway. Abah has bought a globe. He has already put a sticker on Osaka. “You haven’t been to this side,” he says, turning it.', 'Kau pulang lambat dari janji, tapi satu padang tetap menyanyi. Abah dah beli glob. Dia siap tampal pelekat di Osaka. “Sebelah sini kau belum pergi,” kata dia sambil pusingkan.'] },
    farewell: { t: ['The last bow', 'Tunduk terakhir'], place: 'pulang' },
  };
  /* how a long career is remembered: [points needed, name, text] */
  R.LEGACY = [
    [0, ['Remembered fondly', 'Dikenang dengan senyum'], ['A taxi driver turns the radio up, looks at you in the mirror, looks again, and says nothing until you’ve paid.', 'Pemandu teksi kuatkan radio, pandang kau dalam cermin, pandang lagi, dan diam sampai kau dah bayar.']],
    [15, ['A band for a generation', 'Band satu generasi'], ['At weddings the DJ keeps one of your songs for the moment when even the uncles get up.', 'Di majlis kahwin, DJ simpan satu lagu kau untuk saat pak cik pun bangun.']],
    [40, ['The ones they all copy', 'Yang semua orang tiru'], ['Somewhere tonight a new band is told that they sound like you. They pretend to be annoyed.', 'Entah di mana malam ni, satu band baru diberitahu bunyi mereka macam korang. Mereka buat-buat marah.']],
    [70, ['Never switched off', 'Tak pernah padam'], ['They named the hall in Taman Seri Cempaka after the band. The fan in it still doesn’t work. Abah goes every Thursday to fix it.', 'Dewan di Taman Seri Cempaka dinamakan sempena band kau. Kipasnya masih rosak. Tiap Khamis Abah pergi baiki.']],
  ];
  R.AWARDS = {
    show: ['Malam Anugerah Gema', 'Malam Anugerah Gema'],
    lagu: { n: ['Song of the year', 'Lagu terbaik'], how: ['your best new song', 'lagu baru terbaik kau'] }, live: { n: ['Best live band', 'Persembahan terbaik'], how: ['your gigs', 'gig kau'] },
    carta: { n: ['Chart act of the year', 'Raja carta'], how: ['your months near the top', 'bulan kau di puncak carta'] }, band: { n: ['Band of the year', 'Band terbaik'], how: ['everything, and how happy the band is', 'semuanya, dan mood band'] },
  };

  /* bigger things to spend a big career on */
  Object.assign(R.GEAR, {
    sekolah: { rm: 1500000, tier: 5, era: 1, n: ['A free music school in Taman Seri Cempaka', 'Sekolah muzik percuma di Taman Seri Cempaka'], d: ['Family stays warm, and new song ideas come every month', 'Hati keluarga terjaga, dan idea lagu baru datang tiap bulan'] },
    label: { rm: 5000000, tier: 5, era: 1, n: ['Your own label, Tingkat Tiga Records', 'Label sendiri, Tingkat Tiga Records'], d: ['Your songs stay on the chart longer', 'Lagu kau kekal lebih lama dalam carta'] },
    fest: { rm: 12000000, tier: 5, era: 1, n: ['Your own festival on the football field', 'Festival sendiri di padang bola'], d: ['Every gig starts louder, and the whole band loves you for it', 'Setiap gig mula lebih kuat, dan satu band sayang kau'] },
  });

  /* ---------- the collection book ---------- */
  /* rare songs: how to find each one */
  R.RARE = {
    pertama: { t: 'Pita Demo', g: 'indie', th: 'mimpi', seed: 40417, how: ['Release your first song', 'Lancarkan lagu pertama'] },
    puncak: { t: 'Nombor Satu Hari Ini', g: 'punk', th: 'marah', seed: 88123, how: ['Reach number 1 on any chart', 'Capai nombor 1 dalam mana-mana carta'] },
    klasik: { t: 'Lagu Yang Mak Hafal', g: 'balada', th: 'rumah', seed: 51966, how: ['Write a song rated 90', 'Tulis lagu bernilai 90'] },
    reza: { t: 'Dua Mikrofon', g: 'punk', th: 'kawan', seed: 20202, how: ['Beat Kipas Meja 5 times in one career', 'Kalahkan Kipas Meja 5 kali dalam satu karier'] },
    hari1: { t: 'Kopi O Pagi', g: 'reggae', th: 'kawan', seed: 71117, how: ['Play a gig of the day', 'Main satu gig hari ini'] },
    hari5: { t: 'Lima Hari Bekerja', g: 'joget', th: 'malam', seed: 30355, how: ['Play the gig of the day on 5 different days', 'Main gig hari ini pada 5 hari berbeza'] },
    bintang5: { t: 'Bersinar', g: 'indie', th: 'cinta', seed: 60610, how: ['Get 5 stars in a gig of the day', 'Dapat 5 bintang dalam gig hari ini'] },
    streak: { t: 'Tak Lepas Satu Pun', g: 'punk', th: 'mimpi', seed: 99099, how: ['Hit 80 in a row in one song', 'Kena 80 berturut dalam satu lagu'] },
    dunia: { t: 'Pasport Penuh', g: 'irama', th: 'mimpi', seed: 12321, how: ['Finish a world tour', 'Habiskan satu jelajah dunia'] },
    gema: { t: 'Ucapan Terlalu Panjang', g: 'balada', th: 'cinta', seed: 45454, how: ['Win an award at Malam Anugerah Gema', 'Menang satu Anugerah Gema'] },
    kampung: { t: 'Padang Bola', g: 'irama', th: 'rumah', seed: 77707, how: ['Play the homecoming gig', 'Main di gig pulang'] },
    semua: { t: 'Sembilan Cara Tamat', g: 'joget', th: 'malam', seed: 90909, how: ['Find 5 different endings', 'Jumpa 5 penamat berbeza'] },
  };
  /* stage outfits. k cloth, t trim, p pattern, in the order they can be found */
  R.FITS = {
    denim: { n: ['Patched denim', 'Denim bertampal'], how: ['Reach level 2', 'Sampai tahap 2'] }, kulit: { n: ['Black leather', 'Kulit hitam'], how: ['Reach level 3', 'Sampai tahap 3'] }, songket: { n: ['Songket jackets', 'Jaket songket'], how: ['Reach level 5', 'Sampai tahap 5'] },
    batik: { n: ['Batik shirts', 'Kemeja batik'], how: ['Get 4 stars at a wedding or a night market', 'Dapat 4 bintang di kenduri atau pasar malam'] }, hujan: { n: ['Yellow raincoats', 'Baju hujan kuning'], how: ['Win over a crowd in the rain', 'Menangi penonton dalam hujan'] },
    kedai: { n: ['Hardware shop uniform', 'Uniform kedai hardware'], how: ['Work 8 shifts in one career', 'Kerja 8 syif dalam satu karier'] }, jersi: { n: ['Football jerseys', 'Jersi bola'], how: ['Beat Kipas Meja on stage', 'Kalahkan Kipas Meja atas pentas'] },
    neon: { n: ['Neon night', 'Neon malam'], how: ['Play the gig of the day on 3 different days', 'Main gig hari ini pada 3 hari berbeza'] }, emas: { n: ['Gold suits', 'Sut emas'], how: ['Win 3 awards in one career', 'Menang 3 anugerah dalam satu karier'] }, putih: { n: ['All white', 'Serba putih'], how: ['Find the Legend ending', 'Jumpa penamat Lagenda'] },
  };
  /* what each person has never told anyone. It comes out after a long, good time together */
  R.TALES = {
    kavi: { t: ['Kavi’s first drum kit', 'Set dram pertama Kavi'], place: 'bengkel', b: ['It was four paint tins and a hubcap. Her aunt let her play it on one condition: engines first. For years Kavi practised with a socket wrench in each hand. She still tunes the snare by the sound of a well-set valve. “Don’t tell them,” she says. “They’ll think that it’s a joke. It isn’t.”', 'Empat tin cat dan satu penutup roda. Mak cik dia bagi main dengan satu syarat: enjin dulu. Bertahun Kavi berlatih dengan spanar di dua-dua tangan. Sampai sekarang dia tune snare ikut bunyi injap yang elok. “Jangan bagitahu orang,” kata dia. “Nanti mereka ingat lawak. Bukan.”'] },
    jerry: { t: ['Jerry’s notebook', 'Buku nota Jerry'], place: 'kafe', b: ['Jerry writes down one sound a day. Rain on zinc. The river at Sibu at five in the morning. His grandmother calling the chickens. The page for last Tuesday says: “Everybody laughing at the same time, studio, about 9.” He closes it before you can say anything.', 'Tiap hari Jerry tulis satu bunyi. Hujan atas zink. Sungai di Sibu pukul lima pagi. Nenek dia panggil ayam. Halaman Selasa lepas tertulis: “Semua ketawa serentak, studio, lebih kurang pukul 9.” Dia tutup sebelum sempat kau cakap apa-apa.'] },
    wan: { t: ['The green folder, page one', 'Fail hijau, muka pertama'], place: 'mamak', b: ['The first receipt in Wan’s folder isn’t from the band. It’s a bus ticket, Pasir Mas to Kuala Lumpur, eleven years ago. He was going to an audition and got off halfway because he was afraid. “I keep it in front,” he says, with no expression at all, “so I know what everything else cost.”', 'Resit pertama dalam fail Wan bukan resit band. Tiket bas, Pasir Mas ke Kuala Lumpur, sebelas tahun lepas. Dia nak pergi uji bakat, tapi turun separuh jalan sebab takut. “Aku letak paling depan,” kata dia, muka kosong, “supaya aku tahu harga semua yang lain.”'] },
    shan: { t: ['Why Shan jumps', 'Kenapa Shan melompat'], place: 'studio', b: ['When she was nine the doctor said her knees were bad and she should take up something quiet. Her mother signed her up for the abacus. Shan jumped off the abacus teacher’s wall the same afternoon. She has jumped every day since. “It’s not for the crowd,” she says. “I’m just checking.”', 'Masa umur sembilan tahun, doktor kata lutut dia lemah dan patut cari hobi senyap. Mak dia daftar kelas sempoa. Petang tu juga Shan lompat dari tembok rumah cikgu sempoa. Sejak tu dia lompat tiap hari. “Bukan untuk penonton,” kata dia. “Aku cuma nak pastikan.”'] },
    haziq: { t: ['The order Haziq kept', 'Pesanan yang Haziq simpan'], place: 'jalan', b: ['One night he delivered nasi lemak to a house where a boy was practising the same riff over and over, wrong. Haziq stood in the rain and showed him through the gate. The food went cold and he got one star. He has the review printed in his guitar case. It’s the only bad one he likes.', 'Satu malam dia hantar nasi lemak ke rumah seorang budak yang tengah ulang riff sama, salah. Haziq berdiri dalam hujan dan tunjukkan dari luar pagar. Makanan sejuk, dia dapat satu bintang. Ulasan tu dia cetak, simpan dalam beg gitar. Satu-satunya ulasan teruk yang dia suka.'] },
    daniel: { t: ['Atuk’s last song', 'Lagu terakhir Atuk'], place: 'pantai', b: ['Daniel’s grandfather left a tune that nobody could finish. The whole family has tried, every festa, for twenty years. Daniel finished it last month in the van while you were all asleep. He hasn’t told them. He says he’ll play it when he’s ready, and asks if you’ll stand next to him.', 'Atuk Daniel tinggalkan satu lagu yang tak ada siapa dapat habiskan. Satu keluarga dah cuba, tiap festa, dua puluh tahun. Bulan lepas Daniel habiskan dalam van masa semua tidur. Dia belum bagitahu mereka. Dia kata akan main bila dah sedia, dan tanya kalau kau sudi berdiri sebelah dia.'] },
    rina: { t: ['The bug Rina never fixed', 'Bug yang Rina tak pernah baiki'], place: 'bumbung', b: ['There’s a wrong note in the second verse of the first song you made together. Rina found it on day one. She found it again on every recording. “It’s in my list,” she says. “Status: won’t fix.” She looks at the city for a bit. “It’s where you laughed.”', 'Ada satu not salah dalam rangkap kedua lagu pertama korang. Rina jumpa pada hari pertama. Dia jumpa lagi dalam setiap rakaman. “Ada dalam senarai aku,” kata dia. “Status: takkan baiki.” Dia pandang bandar sekejap. “Situ kau tergelak.”'] },
    nu: { t: ['Eleven seconds', 'Sebelas saat'], place: 'hotel', b: ['Nu records silence. She has the silence of a mosque at four in the afternoon, of the Causeway on the first day of Raya, of her father’s workshop after he retired. Every place has its own. She plays you the newest. It’s the five of you, just before a song starts. “That one’s my favourite,” she says.', 'Nu rakam senyap. Dia ada senyap masjid pukul empat petang, senyap Tambak pagi raya, senyap bengkel ayah dia lepas bersara. Setiap tempat lain bunyinya. Dia pasang yang paling baru. Korang semua, betul-betul sebelum lagu mula. “Yang ni kegemaran aku,” kata dia.'] },
    abah: { t: ['Abah’s cassette', 'Kaset Abah'], place: 'rumah', b: ['Behind the sewing kit there’s a cassette with no label. It’s Abah, twenty-two years old, singing with four friends in somebody’s kitchen. He’s good. He’s really good. “We only had one gig,” he says from the door. “Then there were school fees.” You’re the eldest. They were yours.', 'Belakang tin jarum benang ada satu kaset tak berlabel. Abah, umur dua puluh dua, menyanyi dengan empat kawan di dapur entah siapa. Sedap. Memang sedap. “Kami ada satu gig je,” kata dia dari pintu. “Lepas tu yuran sekolah anak.” Kau anak dia yang sulung.'] },
    reza: { t: ['What Reza kept', 'Apa yang Reza simpan'], place: 'live', b: ['Inside the leather jacket, over the heart, there’s a folded poster. It’s your band’s first gig. He was there, at the back, before he had a band at all. “I went home and bought a guitar,” says Reza. “So this is all your fault, really.”', 'Dalam jaket kulit tu, betul-betul atas jantung, ada poster berlipat. Gig pertama band kau. Dia ada malam tu, di belakang sekali, sebelum dia ada band pun. “Aku balik, terus beli gitar,” kata Reza. “Jadi semua ni sebenarnya salah kau.”'] },
  };
  R.TALEHINT = { m: ['Keep {n} very happy for a year', 'Buat {n} sangat gembira selama setahun'], abah: ['Stay close to home for a long time', 'Rapat dengan keluarga lama-lama'], reza: ['Beat Kipas Meja 20 times in one career', 'Kalahkan Kipas Meja 20 kali dalam satu karier'] };

  /* ---------- between songs, far from home ---------- */
  R.MOMENTS.push(
    { id: 'bahasa', t: [7, 7], b: ['You learned one sentence in their language. You’ve practised it since the airport.', 'Kau dah hafal satu ayat bahasa mereka. Kau berlatih sejak di lapangan terbang.'], c: [
      [['Say it', 'Sebut'], .62, 13, ['It’s nearly right. They cheer as if you had rescued a cat.', 'Hampir betul. Mereka bersorak macam kau baru selamatkan kucing.'], -4, ['You’ve just asked forty thousand people for a receipt.', 'Kau baru minta resit dari empat puluh ribu orang.']],
      [['Say it in Malay instead', 'Cakap Melayu saja'], .86, 6, ['A small group at the back answers, very loudly.', 'Satu kumpulan kecil di belakang jawab, kuat sangat.'], -1, ['Polite silence. Then polite clapping.', 'Senyap sopan. Lepas tu tepuk sopan.']]] },
    { id: 'jalur', t: [7, 7], b: ['Row three. A Malaysian flag, a tapau bag, and a nurse who hasn’t been home for four years.', 'Barisan tiga. Bendera Malaysia, plastik tapau, dan seorang jururawat yang dah empat tahun tak balik.'], c: [
      [['Give the next song to them', 'Tujukan lagu seterusnya pada mereka'], .85, 9, ['The whole row sings with their eyes closed.', 'Satu barisan menyanyi sambil pejam mata.'], 0, ['They’re crying too much to sing. That counts.', 'Mereka menangis sampai tak boleh nyanyi. Itu pun dikira.']],
      [['Ask what’s in the bag', 'Tanya apa dalam plastik tu'], .6, 13, ['Karipap. They throw you one. You catch it with your mouth.', 'Karipap. Mereka baling satu. Kau tangkap dengan mulut.'], -3, ['It’s laundry. You move on.', 'Baju kotor. Kau teruskan saja.']]] },
    { id: 'sejuk', t: [7, 7], b: ['It’s four degrees on stage. Your fingers have stopped replying.', 'Empat darjah atas pentas. Jari kau dah tak balas mesej.'], c: [
      [['Get everyone jumping to stay warm', 'Ajak semua lompat biar panas'], 'mood', 12, ['Steam rises off the crowd. It looks like a very happy soup.', 'Wap naik dari penonton. Macam sup yang gembira.'], -4, ['They keep their hands in their pockets.', 'Tangan mereka tetap dalam poket.']],
      [['Play the slow one', 'Main yang perlahan'], 'tight', 10, ['You can see every breath in the lights.', 'Nampak setiap hembus nafas dalam lampu.'], -4, ['Two strings go flat at the same time.', 'Dua tali lari tune serentak.']]] },
    { id: 'terjemah', t: [7, 7], b: ['The screen is translating your lyrics live. It has just called your sweetheart “the head of the kitchen”.', 'Skrin terjemah lirik kau secara langsung. Ia baru panggil kekasih kau “ketua dapur”.'], c: [
      [['Sing the wrong version', 'Nyanyi versi silap tu'], .58, 14, ['Thousands of people sing about the head of the kitchen. It’s a hit.', 'Ribuan orang nyanyi pasal ketua dapur. Terus jadi hit.'], -4, ['Only you find it funny.', 'Kau seorang saja rasa lawak.']],
      [['Explain what it really means', 'Terangkan maksud sebenar'], 'vokal', 9, ['You say it plainly. The hall goes soft and quiet.', 'Kau cakap terus terang. Dewan jadi lembut dan senyap.'], -2, ['The screen translates the explanation. It’s worse.', 'Skrin terjemah penerangan kau. Lagi teruk.']]] },
    { id: 'jamtempat', t: [7, 7], b: ['A man in a headset points at his watch. The city says that everything must stop in nine minutes.', 'Lelaki berheadset tunjuk jam. Majlis bandar kata semua mesti habis dalam sembilan minit.'], c: [
      [['Skip the talking, play faster', 'Tak payah cakap, main laju'], 'tight', 11, ['You finish with four seconds left. The man in the headset cries.', 'Habis dengan baki empat saat. Lelaki berheadset tu menangis.'], -5, ['Everyone speeds up, but not together.', 'Semua laju, tapi tak serentak.']],
      [['Play until they pull the plug', 'Main sampai mereka cabut plag'], .5, 14, ['They pull the plug. The crowd carries the rest.', 'Plag dicabut. Penonton sambung sampai habis.'], -6, ['They pull the plug in the good part.', 'Plag dicabut masa bahagian paling sedap.']]] },
    { id: 'bandtempatan', t: [7, 7], b: ['The local opening band is standing at the side of the stage, mouthing every word.', 'Band pembuka tempatan berdiri di tepi pentas, ikut setiap perkataan.'], c: [
      [['Pull them on', 'Tarik mereka naik'], .7, 12, ['Nine people, three guitars, one mic. The best noise of the year.', 'Sembilan orang, tiga gitar, satu mikrofon. Bunyi terbaik tahun ni.'], -3, ['Someone stands on the wrong pedal for the whole song.', 'Ada orang pijak pedal salah sepanjang lagu.']],
      [['Teach the crowd their chorus', 'Ajar penonton korus mereka'], 'skill', 13, ['You learned it at soundcheck. Their singer sits down on the floor.', 'Kau belajar masa soundcheck. Penyanyi mereka terus terduduk.'], -4, ['You get it slightly wrong. They’re kind about it.', 'Kau silap sikit. Mereka baik hati.']]] },
  );

  /* ---------- events for life after 25 ---------- */
  const X = R.EVENTS, era = S => !!S.era, E = (id, o, t, b, c) => X.push({ id, w: 1.6, place: 'studio', every: 1, ...o, when: S => era(S) && (!o.when || o.when(S)), t, b, c });
  E('budakband', { place: 'studio', who: 'fan' }, ['They sound like you', 'Bunyi macam korang'],
    ['Four teenagers are waiting outside the studio with borrowed guitars. They’ve learned your whole first album. They play it too fast and one of them is shaking.', 'Empat remaja tunggu di luar studio dengan gitar pinjam. Mereka hafal satu album pertama kau. Main laju sangat, dan seorang tu menggigil.'], [
    [['Let them open your next show', 'Bagi mereka buka show seterusnya'], 'fans+4 mood+6 hype+3', ['They’re terrible for one song and wonderful for two. Backstage they can’t speak.', 'Satu lagu hancur, dua lagu hebat. Belakang pentas mereka tak boleh bercakap.']],
    [['Spend the afternoon teaching them', 'Ajar mereka satu petang'], 'en-7 lirik+2 il:mimpi:3', ['You show them the trick with the second chord. Nobody ever showed you.', 'Kau tunjuk helah kord kedua. Dulu tak ada siapa tunjuk pada kau.']]]);
  E('abahtv', { place: 'rumah', who: 'abah' }, ['Abah on television', 'Abah masuk TV'],
    ['A crew wants to interview your father about you. He has ironed a shirt. He has written down three sentences and lost the paper.', 'Kru TV nak temu bual ayah kau pasal kau. Dia dah gosok baju. Dia dah tulis tiga ayat dan hilangkan kertas tu.'], [
    [['Sit beside him', 'Duduk sebelah dia'], 'fam+14 en-4 il:rumah:3', ['They ask when he knew. “When the amp was broken and he came to me,” he says. That isn’t how it went. You let it be.', 'Mereka tanya bila dia mula percaya. “Masa amp rosak, dia datang jumpa saya,” kata dia. Bukan macam tu ceritanya. Kau biarkan.']],
    [['Watch it later with the band', 'Tengok nanti dengan band'], 'fam+6 mood+7', ['He talks about soldering for nine minutes. They use all of it.', 'Dia cerita pasal pateri sembilan minit. Mereka tayang semuanya.']]]);
  E('biografi', { place: 'kedai', who: 'you' }, ['The unofficial book', 'Buku tak rasmi'],
    ['Somebody has written a book about the band. In it you were discovered in a lift, Mak is a pilot, and you’re left-handed.', 'Ada orang tulis buku pasal band. Dalam tu kau ditemui dalam lif, Mak juruterbang, dan kau kidal.'], [
    [['Write the real one', 'Tulis yang betul'], 'en-9 lirik+3 il:kawan:3 fans+3', ['It takes a month and four arguments. The dedication is one word: “Teh”.', 'Ambil masa sebulan dan empat gaduh. Dedikasinya satu perkataan: “Teh”.']],
    [['Do the next show left-handed', 'Main show seterusnya kidal'], .5, 'hype+6 fans+7', ['For one song. It’s awful. It’s the most shared thing you’ve ever done.', 'Satu lagu saja. Hancur. Tapi tu benda kau yang paling banyak dikongsi.'], 'hype-2 mood+5', ['You drop the guitar. The band laughs for a week.', 'Gitar jatuh. Band gelak seminggu.']]]);
  E('patung', { place: 'pulang', who: 'longs' }, ['Pak Long’s statue', 'Patung Pak Long'],
    ['Pak Long wants a statue of you at the roundabout. He has a drawing. You have six fingers, and you look a lot like Pak Long.', 'Pak Long nak buat patung kau di bulatan. Dia dah ada lukisan. Jari kau ada enam, dan muka tu macam muka Pak Long.'], [
    [['Ask for a bus stop with a roof instead', 'Minta hentian bas berbumbung'], '$-0.8 fam+9 fans+3', ['It has a bench, a fan and a socket. Somebody busks there every evening.', 'Ada bangku, kipas dan soket. Tiap petang ada orang busking di situ.']],
    [['Say yes', 'Setuju'], 'fam+7 mood+6', ['The unveiling is very windy. The sixth finger has its own fan club.', 'Majlis perasmian angin kuat. Jari keenam tu ada kelab peminat sendiri.']]]);
  E('suara', { place: 'klinik', who: 'you', when: S => S.en < 60 }, ['Your voice', 'Suara kau'],
    ['The high note in the second chorus isn’t there this morning. The doctor draws a small picture of your throat, with an arrow.', 'Pagi ni not tinggi di korus kedua tak keluar. Doktor lukis gambar kecil tekak kau, siap anak panah.'], [
    [['Rest it, no talking for a week', 'Rehatkan, seminggu tak bercakap'], 'en+18 fans-1 mood+4', ['You order food by pointing. The band discovers how peaceful you can be.', 'Kau order makanan tunjuk jari. Band baru tahu kau boleh jadi tenang.']],
    [['Learn to sing it lower', 'Belajar nyanyi lebih rendah'], 'lirik+3 en-4 il:malam:3', ['It’s a different song now. It’s a better one.', 'Sekarang lagu tu lain. Lagi sedap.']]]);
  E('iklanlagu', { place: 'telefon', who: 'kaksu' }, ['Your song sells toothpaste', 'Lagu kau jual ubat gigi'],
    ['A company wants your saddest song for a toothpaste advert. The money has a lot of zeros. Kak Su reads them out one by one.', 'Satu syarikat nak lagu kau yang paling sedih untuk iklan ubat gigi. Duitnya banyak sifar. Kak Su baca satu-satu.'], [
    [['Take it and give it to the school', 'Terima, dan bagi pada sekolah'], '$+3 fam+6 fans-1', ['Forty new recorders. You can hear them from the highway.', 'Empat puluh rekoder baru. Dengar sampai lebuh raya.']],
    [['No. That one is for Mak', 'Tak. Lagu tu untuk Mak'], 'fam+9 mood+5 fans+3', ['Kak Su puts the phone down, very gently. “Good,” she says.', 'Kak Su letak telefon perlahan-lahan. “Bagus,” kata dia.']]]);
  E('kipasajak', { place: 'mamak', who: 'reza' }, ['A stadium for two', 'Stadium untuk dua'],
    ['Reza slides a napkin across the table. It’s a plan for one night, two bands, one stage. Your name is smaller. He has measured it.', 'Reza tolak sehelai tisu atas meja. Rancangan satu malam, dua band, satu pentas. Nama kau kecil sikit. Dia dah ukur.'], [
    [['Yes, same size letters', 'Boleh, huruf sama besar'], 'fans+8 mood+7 en-8', ['You both arrive early to check the poster with a ruler.', 'Dua-dua datang awal, bawa pembaris, semak poster.']],
    [['Yes, and he can have the bigger name', 'Boleh, biar nama dia besar'], 'mood+9 hype+8 il:kawan:3', ['He looks at the poster for a long time. Then he has it reprinted.', 'Dia tengok poster tu lama. Lepas tu dia cetak semula.']]]);
  E('anak', { place: 'rumah', who: 'mak', when: S => S.members.length > 0 }, ['{low} has news', '{low} ada berita'],
    ['{low} is going to be a parent. Everyone screams. Then everyone goes quiet and looks at the tour calendar.', '{low} bakal ada anak. Semua menjerit. Lepas tu semua senyap dan pandang kalendar jelajah.'], [
    [['Move the dates. All of them', 'Ubah tarikh. Semuanya'], '$-2 mood+12 mood.low+10 fans-1', ['The baby’s first sound at soundcheck is louder than the snare.', 'Bunyi pertama bayi tu masa soundcheck lagi kuat dari snare.']],
    [['Bring the family on the road', 'Bawa keluarga sekali'], '$-1 mood+8 en-5', ['The van has a cot, a steriliser and a strict bedtime. You’ve never slept better.', 'Van sekarang ada katil bayi, pensteril dan waktu tidur yang ketat. Kau tak pernah tidur selena ni.']]]);
  E('makharijadi', { place: 'rumah', who: 'mak' }, ['Mak’s birthday', 'Hari jadi Mak'],
    ['Mak’s birthday is the same night as a show for forty thousand people. She says it’s only a number. She has bought a cake for twelve.', 'Hari jadi Mak sama malam dengan show empat puluh ribu orang. Dia kata nombor je pun. Dia dah beli kek untuk dua belas orang.'], [
    [['Fly her to the show', 'Terbangkan dia ke show'], '$-1.5 fam+16 hype+5', ['Forty thousand strangers sing to her. She waves like a queen and tells the front row to eat properly.', 'Empat puluh ribu orang asing nyanyi untuk dia. Dia lambai macam permaisuri dan suruh barisan depan makan elok-elok.']],
    [['Sing down the phone at midnight', 'Nyanyi di telefon tengah malam'], 'fam+5 il:rumah:3', ['She puts you on speaker. You hear twelve plates.', 'Dia pasang speaker. Kau dengar bunyi dua belas pinggan.']]]);
  E('gigkecil', { place: 'mamak', who: 'nasir' }, ['A small gig', 'Gig kecil'],
    ['Abang Nasir calls. The big TV is broken and the restaurant is too quiet. He can pay sixty ringgit, same as last time.', 'Abang Nasir telefon. TV besar rosak dan restoran sunyi sangat. Dia boleh bayar enam puluh ringgit, macam dulu.'], [
    [['Go tonight, no announcement', 'Pergi malam ni, tak payah umum'], 'mood+13 en-6 rm+60 il:kawan:3', ['By eleven the road is closed. He still takes ten ringgit off for the teh tarik.', 'Pukul sebelas jalan dah tutup. Dia masih tolak sepuluh ringgit untuk teh tarik.']],
    [['Buy him a new TV', 'Belikan dia TV baru'], '$-0.3 mood+4', ['It arrives with a bow on it. He says that the old one was louder.', 'Sampai siap reben. Dia kata yang lama lagi kuat.']]]);
})(globalThis.R = globalThis.R || {});
