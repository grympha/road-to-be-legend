/* Road to be Legend: the people, songs, places and things to buy.
   Every text is a pair: [English, Malay]. All names, venues and songs are made up. */
((R) => {
  R.lang = 0; /* 0 English, 1 Malay */
  R.t = (x, v) => {
    let s = Array.isArray(x) ? x[R.lang] ?? x[0] : x ?? '';
    return String(s).replace(/\{(\w+)\}/g, (m, k) => (v && k in v ? v[k] : m));
  };

  R.MONTHS = [['January', 'Januari'], ['February', 'Februari'], ['March', 'Mac'], ['April', 'April'], ['May', 'Mei'], ['June', 'Jun'], ['July', 'Julai'], ['August', 'Ogos'], ['September', 'September'], ['October', 'Oktober'], ['November', 'November'], ['December', 'Disember']];
  R.ROLES = { drum: ['Drums', 'Dram'], bass: ['Bass', 'Bes'], git: ['Lead guitar', 'Gitar utama'], key: ['Keys', 'Keyboard'], tr: ['Trumpet', 'Trompet'], sax: ['Saxophone', 'Saksofon'], perc: ['Percussion', 'Perkusi'], vok: ['Vocals and guitar', 'Vokal dan gitar'] };

  /* ---------- The band ---------- */
  R.CAST = {
    kavi: { role: 'drum', nick: 'Kavi', name: 'Kavitha', from: ['Klang', 'Klang'], job: ['car mechanic', 'mekanik kereta'], skill: 50, perk: 'tight',
      ad: ['DRUMMER. Can fix your van. Will not fix your timing. Klang.', 'DRUMMER. Boleh baiki van. Tak boleh baiki tempo kau. Klang.'],
      bio: ['Grease under her nails, never late by even half a beat.', 'Tangan berminyak hitam, tapi tak pernah lari walau setengah beat.'],
      plus: ['Practice sharpens the band 25% faster', 'Latihan jadi 25% lebih berkesan'] },
    jerry: { role: 'drum', nick: 'Jerry', name: 'Jerry anak Lawai', from: ['Sibu', 'Sibu'], job: ['barista', 'barista'], skill: 47, perk: 'calm',
      ad: ['Drums. Quiet person, loud hobby. Free every month except Gawai.', 'Dram. Orangnya senyap, hobinya bising. Free tiap bulan kecuali Gawai.'],
      bio: ['Draws hornbills in latte foam. Hits the snare like it owes him rent.', 'Lukis burung kenyalang atas latte. Pukul snare macam snare tu berhutang.'],
      plus: ['Keeps everyone calm: moods drop half as fast', 'Menenangkan semua: mood turun separuh lebih perlahan'] },
    wan: { role: 'bass', nick: 'Wan', name: 'Wan Hadi', from: ['Pasir Mas', 'Pasir Mas'], job: ['final-year accounting student', 'pelajar perakaunan tahun akhir'], skill: 46, perk: 'receipt',
      ad: ['Bassist. Own bass, own amp, own receipts. Serious bands only. (Can be a bit unserious.)', 'Bassist. Bass sendiri, amp sendiri, resit sendiri. Band serius saja. (Tak serius sikit pun boleh.)'],
      bio: ['Files every receipt by colour. Tells jokes with no expression at all.', 'Simpan resit ikut warna. Buat lawak dengan muka kosong.'],
      plus: ['Watches the costs: travel and recording 20% cheaper', 'Jaga kos: perjalanan dan rakaman 20% lebih murah'] },
    shan: { role: 'bass', nick: 'Shan', name: 'Lee Mei Shan', from: ['Butterworth', 'Butterworth'], job: ['boxing coach', 'jurulatih tinju'], skill: 49, perk: 'wild',
      ad: ['BASS. I jump a lot. Please have a high ceiling.', 'BASS. Saya banyak lompat. Tolong cari studio siling tinggi.'],
      bio: ['Slaps the bass with taped knuckles. Has never once stood still.', 'Tampar bass dengan buku lima berbalut. Tak pernah duduk diam.'],
      plus: ['Lights up a crowd: every gig starts louder', 'Hidupkan penonton: setiap gig mula lebih bising'] },
    haziq: { role: 'git', nick: 'Haziq', name: 'Haziq Danial', from: ['Shah Alam', 'Shah Alam'], job: ['food delivery rider', 'rider penghantar makanan'], skill: 62, perk: 'ego',
      ad: ['Lead guitarist. Best you will ever meet. Call after 10pm, I ride until then.', 'Lead guitarist. Paling power kau akan jumpa. Call lepas 10 malam, aku rider.'],
      bio: ['Plays like a dream. Will also tell you that he plays like a dream.', 'Main macam mimpi. Dia pun akan bagitahu kau dia main macam mimpi.'],
      plus: ['Brilliant from day one, but his ego wears on the others', 'Hebat dari hari pertama, tapi egonya buat yang lain letih'] },
    daniel: { role: 'git', nick: 'Daniel', name: 'Daniel Gomes', from: ['Melaka', 'Melaka'], job: ['primary school music teacher', 'cikgu muzik sekolah rendah'], skill: 45, perk: 'teach',
      ad: ['Guitar. I teach 38 children the recorder. I can handle any band.', 'Gitar. Saya ajar 38 budak main rekoder. Band mana pun saya boleh tahan.'],
      bio: ['Learnt from his grandfather at Portuguese Settlement parties. Endlessly patient.', 'Belajar dari atuk di majlis Kampung Portugis. Sabarnya tak habis.'],
      plus: ['A born teacher: everyone improves 40% faster', 'Memang cikgu: semua orang maju 40% lebih cepat'] },
    rina: { role: 'key', nick: 'Rina', name: 'Rina Gimbang', from: ['Tambunan', 'Tambunan'], job: ['software tester', 'penguji perisian'], skill: 54, perk: 'roots',
      ad: ['Keys and sompoton. Yes, together. Bah, trust me.', 'Keyboard dan sompoton. Ya, sekali. Bah, percaya saja.'],
      bio: ['Finds the bug in every song. Carries her grandmother’s sompoton everywhere.', 'Jumpa bug dalam setiap lagu. Bawa sompoton nenek ke mana-mana.'],
      plus: ['Gives songs more soul: new songs +5 quality', 'Bagi lagu lebih jiwa: lagu baru +5 kualiti'] },
    nu: { role: 'key', nick: 'Nu', name: 'Nurul Izzati', from: ['Johor Bahru', 'Johor Bahru'], job: ['audio technician in Singapore', 'juruteknik audio di Singapura'], skill: 52, perk: 'produce',
      ad: ['Synths. I cross the Causeway daily, so I already know suffering.', 'Synth. Tiap hari aku lintas Tambak, jadi aku dah biasa derita.'],
      bio: ['Can hear a loose cable from the car park.', 'Boleh dengar kabel longgar dari tempat parking.'],
      plus: ['Produces your tracks: recording at half price, and it sounds better', 'Jadi penerbit: rakaman separuh harga dan bunyi lebih sedap'] },
    /* extra players. A band is complete without them */
    din: { role: 'tr', extra: 1, nick: 'Pak Din', name: 'Kamaruddin', from: ['Taiping', 'Taiping'], job: ['retired school bandmaster', 'pesara guru pancaragam sekolah'], skill: 60, perk: 'veteran',
      ad: ['Trumpet. Retired, not tired. I bring my own chair.', 'Trompet. Dah bersara, belum penat. Kerusi saya bawa sendiri.'],
      bio: ['Ironed his shirt for a gig in a car park. Has been on stage since before you were born.', 'Gosok baju untuk gig di tempat parking. Dah naik pentas sebelum kau lahir lagi.'],
      plus: ['Has seen worse: a bad gig hurts everyone’s mood half as much', 'Dah biasa: gig teruk cuma jatuhkan mood separuh'] },
    priya: { role: 'sax', extra: 1, nick: 'Priya', name: 'Priya Ramasamy', from: ['Ipoh', 'Ipoh'], job: ['night-shift nurse', 'jururawat syif malam'], skill: 55, perk: 'care',
      ad: ['SAX. Free in the daytime, or at 3am. Please don’t call in between, I am with a patient.', 'SAKSOFON. Free waktu siang, atau pukul 3 pagi. Antara tu jangan call, saya dengan pesakit.'],
      bio: ['Plays long notes as if nobody is in a hurry. Checks everyone’s water bottle.', 'Main not panjang macam tak ada siapa yang kejar masa. Periksa botol air semua orang.'],
      plus: ['Looks after you: energy comes back faster every month', 'Jaga kesihatan kau: tenaga pulih lebih cepat setiap bulan'] },
    ton: { role: 'perc', extra: 1, nick: 'Ton', name: 'Zaiton', from: ['Kuala Terengganu', 'Kuala Terengganu'], job: ['batik maker', 'pembuat batik'], skill: 53, perk: 'party',
      ad: ['Kompang, congas, biscuit tins. If it’s round, I can play it.', 'Kompang, konga, tin biskut. Kalau bulat, saya boleh main.'],
      bio: ['Learnt at other people’s weddings. Laughs louder than the drum kit.', 'Belajar di majlis kahwin orang. Ketawa lebih kuat daripada set dram.'],
      plus: ['Gets people on their feet: every gig wins 10% more fans', 'Buat orang bangun menari: setiap gig dapat 10% lebih peminat'] },
  };

  R.PEOPLE = { abah: ['Abah', 'Abah'], mak: ['Mak', 'Mak'], aina: ['Aina, your sister', 'Aina, adik kau'], kaksu: ['Kak Su, Studio Tingkat Tiga', 'Kak Su, Studio Tingkat Tiga'], ros: ['Boss Ros, promoter', 'Boss Ros, promoter'], reza: ['Reza, singer of Kipas Meja', 'Reza, vokalis Kipas Meja'], nasir: ['Abang Nasir, Restoran Nasir Maju', 'Abang Nasir, Restoran Nasir Maju'], dila: ['Dila, who draws gig posters', 'Dila, pelukis poster gig'], longs: ['Pak Long', 'Pak Long'], dj: ['Radio DJ', 'DJ radio'], fan: ['A fan', 'Peminat'], you: ['You', 'Kau'] };

  R.BANDNAMES = ['Lif Rosak', 'Tingkat Tiga', 'Parking Haram', 'Kopi Tumpah', 'Lampu Dapur', 'Selipar Sebelah', 'Nasi Tambah', 'Payung Hilang', 'Lorong Belakang', 'Hujan Petang Isnin', 'Tol Terakhir', 'Kerusi Plastik'];

  /* ---------- Songwriting ---------- */
  R.THEMES = {
    cinta: { n: ['Love', 'Cinta'], titles: ['Teh Ais Untuk Dua', 'Tiket Bas Satu Hala', 'Payung Kau Masih Ada', 'Last Seen 2 Pagi', 'Jangan Reply Esok', 'Kerusi Sebelah'],
      verse: [['Hujan turun waktu kau sampai', 'The rain came down when you arrived'], ['Kasut basah, senyum tak usai', 'Wet shoes, a smile that would not end'], ['Kau lukis nama di cermin kabur', 'You drew a name on the misted glass'], ['Sampai sekarang belum luntur', 'Even now it has not faded']],
      hook: [['Teh ais kau dah cair di meja', 'Aku masih tunggu cerita'], ['Your iced tea has melted on the table', 'I am still waiting for the story'], ['Kalau jauh itu jalan kita', 'Biar lagu ini jadi peta'], ['If far is the road we are given', 'Let this song be the map']] },
    rumah: { n: ['Home', 'Rumah'], titles: ['Lampu Dapur', 'Motor Abah', 'Kunci Bawah Pasu', 'Jalan Balik', 'Rumah Nombor 17', 'Bau Sambal'],
      verse: [['Bas malam lalu kampung kita', 'The night bus passes our village'], ['Aku nampak atap yang lama', 'I can see the old roof'], ['Abah tak tanya, dia cuma tunggu', 'Abah never asks, he only waits'], ['Pintu depan terbuka satu', 'The front door left open for one']],
      hook: [['Lampu dapur belum padam lagi', 'Ada nasi di bawah saji'], ['The kitchen light is still on', 'There is rice under the cover'], ['Pergi jauh pun aku tahu', 'Kunci masih bawah pasu'], ['However far I go I know', 'The key is still under the pot']] },
    kawan: { n: ['Friends', 'Kawan'], titles: ['Bayar Esok', 'Satu Meja Lapan Kerusi', 'Geng Tingkat Tiga', 'Tumpang Sampai Tol', 'Kau Drive Aku Nyanyi', 'Kami Belum Habis'],
      verse: [['Dulu kita pinjam gitar orang', 'We used to borrow other people’s guitars'], ['Bayar balik dengan hutang', 'And paid them back with debts'], ['Tidur bersila tepi speaker', 'We slept cross-legged by the speaker'], ['Bangun pagi, gelak bergema', 'Woke up to laughter bouncing round']],
      hook: [['Satu meja lapan kerusi', 'Duit tak cukup, kita kongsi'], ['One table and eight chairs', 'Not enough money, so we share'], ['Kau drive, aku nyanyi', 'Sampai habis minyak ini'], ['You drive and I will sing', 'Until this tank runs dry']] },
    marah: { n: ['Anger', 'Marah'], titles: ['Harga Naik Lagi', 'Nombor Anda 4087', 'Resit Tak Ada', 'Bising Sikit', 'Tunggu Giliran', 'Bukan Salah Hujan'],
      verse: [['Beratur panjang bawah lampu', 'A long queue under the lights'], ['Borang hilang, mula dari satu', 'The form is lost, begin at one'], ['Kata mereka esok saja', 'They say just come tomorrow'], ['Esok kami tak percaya', 'Tomorrow is what we stopped believing']],
      hook: [['Nombor anda empat kosong lapan tujuh', 'Dari pagi sampai badan jatuh'], ['Your number is four zero eight seven', 'From morning until I drop'], ['Bising sikit, biar dengar', 'Kami bukan tepi gambar'], ['A bit of noise so they can hear', 'We are not the edge of the picture']] },
    mimpi: { n: ['Dreams', 'Mimpi'], titles: ['Bumbung Flat', 'Lambat Tapi Sampai', 'Pentas Dari Palet', 'Kapal Terbang Kertas', 'Esok Nama Kita', 'Sikit Lagi'],
      verse: [['Tidur di lantai atas kotak', 'Sleeping on the floor on cardboard'], ['Dengar kipas pusing tak rentak', 'Hearing the fan spin out of time'], ['Tangan kecil lukis pentas', 'A small hand draws a stage'], ['Atas tisu, atas kertas', 'On a napkin, on a page']],
      hook: [['Lambat tapi sampai', 'Biar kasut pun dah longgar'], ['Slow, but we will arrive', 'Even if our shoes come loose'], ['Dari bumbung flat ke langit', 'Kami lompat sikit-sikit'], ['From the roof of the flat to the sky', 'We jump a little at a time']] },
    malam: { n: ['Night', 'Malam'], titles: ['Roti Kosong Jam Tiga', 'Lampu Kuning', 'Stesen Minyak', 'Bulan Atas Mamak', 'Tren Terakhir', 'Hujung Minggu Panjang'],
      verse: [['Jalan kosong lepas hujan', 'An empty road after the rain'], ['Bulan jatuh dalam longkang', 'The moon has fallen in the drain'], ['Siapa lapar angkat tangan', 'If you are hungry raise your hand'], ['Kita pusing satu bandar', 'We will go round the whole town']],
      hook: [['Roti kosong jam tiga pagi', 'Kita selesaikan dunia ini'], ['Plain roti at three in the morning', 'We solve the whole world here'], ['Lampu kuning, jangan laju', 'Malam ini milik kau dan aku'], ['Yellow light, do not speed', 'Tonight belongs to you and me']] },
  };
  R.GENRES = {
    balada: { n: ['Rock ballad', 'Balada rock'], d: ['Slow, big chorus, lighters up', 'Perlahan, korus besar, lampu telefon naik'], fit: { cinta: 10, rumah: 8, kawan: 1, marah: -6, mimpi: 3, malam: 2 } },
    punk: { n: ['Fast punk', 'Punk laju'], d: ['Three chords and no brakes', 'Tiga kord, tiada brek'], fit: { cinta: -4, rumah: -2, kawan: 8, marah: 11, mimpi: 2, malam: 1 } },
    indie: { n: ['Dreamy indie', 'Indie senja'], d: ['Ringing guitars, late-night mood', 'Gitar berdenting, mood lewat malam'], fit: { cinta: 5, rumah: 1, kawan: 2, marah: -3, mimpi: 8, malam: 11 } },
    reggae: { n: ['Beach reggae', 'Reggae pantai'], d: ['Lazy beat, big bass, everyone sways', 'Rentak santai, bass besar, semua bergoyang'], fit: { cinta: 6, rumah: 4, kawan: 10, marah: 2, mimpi: 1, malam: 5 } },
    joget: { n: ['Electric joget', 'Joget elektrik'], d: ['Nobody can sit down. Not even the aunties', 'Tak ada siapa boleh duduk. Mak cik pun bangun'], fit: { cinta: 8, rumah: 6, kawan: 7, marah: -5, mimpi: -2, malam: 4 } },
    irama: { n: ['Irama rock', 'Rock irama'], d: ['Kompang, gongs and a loud amp', 'Kompang, gong dan amp kuat'], fit: { cinta: 0, rumah: 11, kawan: 5, marah: 3, mimpi: 7, malam: -3 } },
    kapak: { n: ['Rock kapak', 'Rock kapak'], d: ['Long hair, twin guitars, one very high note', 'Rambut panjang, dua gitar, satu nota yang sangat tinggi'], fit: { cinta: 11, rumah: 4, kawan: 1, marah: 5, mimpi: 6, malam: -4 } },
    ska: { n: ['Ska', 'Ska'], d: ['Chopped guitar, walking bass, knees up. Loves a horn player', 'Gitar cincang, bass berjalan, lutut naik. Sedap kalau ada peniup'], fit: { cinta: 1, rumah: -3, kawan: 11, marah: 3, mimpi: -1, malam: 8 } },
    metal: { n: ['Heavy metal', 'Metal berat'], d: ['Two feet on the kick drum, hair everywhere', 'Dua kaki atas dram kick, rambut merata'], fit: { cinta: -6, rumah: -5, kawan: 3, marah: 12, mimpi: 8, malam: 6 } },
  };

  /* what each crowd came to hear: styles they love | styles that leave them cold */
  R.TASTE = {
    kenduri: 'joget balada|metal punk', mamak: 'kapak reggae|indie', pasar: 'kapak joget|indie', kafe: 'indie balada|metal punk', futsal: 'punk ska|balada',
    key1: 'kapak irama|metal', uni: 'ska indie|irama', lorong: 'indie reggae|metal', bising: 'punk metal|balada joget', pantai: 'reggae ska|metal',
    kuching: 'irama reggae|punk', key2: 'kapak metal|reggae', gemilang: 'balada irama|punk', merdeka: 'irama joget|indie', jb: 'kapak metal|reggae',
    kk: 'reggae indie|metal', kabus: 'indie ska|joget', key3: 'kapak balada|ska', sg: 'indie ska|irama', jkt: 'kapak metal|reggae',
    bkk: 'reggae ska|balada', mnl: 'balada kapak|metal', key4: 'irama reggae|indie', tokyo: 'punk ska|reggae', melb: 'indie ska|metal',
    berlin: 'metal punk|balada', london: 'ska punk|joget', key5: 'irama metal|reggae', pulang: 'irama joget balada kapak|', seoul: 'balada indie|metal',
    busan: 'reggae joget|metal', taipei: 'indie balada|punk', hanoi: 'irama balada|ska', saigon: 'joget ska|indie', osaka: 'punk metal|balada',
    paris: 'indie irama|kapak', amsterdam: 'reggae indie|kapak', praha: 'metal irama|reggae', oslo: 'metal kapak|joget', lisbon: 'balada reggae|metal',
    roma: 'kapak balada|ska', toronto: 'indie punk|irama', chicago: 'kapak ska|reggae', newyork: 'punk irama|balada', mexico: 'ska joget|indie',
    bogota: 'joget reggae|punk', saopaulo: 'metal joget|indie', dubai: 'irama balada|punk', mumbai: 'joget kapak|reggae', istanbul: 'irama kapak|ska',
    cairo: 'irama balada|metal', nairobi: 'reggae joget|metal', capetown: 'reggae ska|kapak'
  };

  /* ---------- What to do with a day ---------- */
  R.DAYS = [['Mon', 'Isn'], ['Tue', 'Sel'], ['Wed', 'Rab'], ['Thu', 'Kha'], ['Fri', 'Jum'], ['Sat', 'Sab'], ['Sun', 'Ahd']];
  /* n is the name, s a short one for a narrow box */
  R.ACTS = {
    latih: { n: ['Practise', 'Berlatih'], s: ['Practise', 'Latih'], d: ['Book the studio. The band gets tighter, and everybody gets better.', 'Sewa studio. Band makin padu, dan semua makin handal.'] },
    tulis: { n: ['Write', 'Tulis lagu'], s: ['Write', 'Tulis'], d: ['Turn something that happened into a song. One song takes five evenings. A day off counts as two.', 'Jadikan apa yang berlaku sebuah lagu. Satu lagu ambil lima malam. Hari cuti kira dua.'] },
    rakam: { n: ['Record', 'Rakam'], s: ['Record', 'Rakam'], d: ['Record a song and release it. It takes two evenings, and you pay on the first.', 'Rakam lagu dan lancarkan. Ambil dua malam, bayar pada malam pertama.'] },
    promo: { n: ['Promote', 'Promosi'], s: ['Promote', 'Promosi'], d: ['Stick posters and post clips. New fans.', 'Tampal poster dan post klip. Peminat baru.'] },
    busk: { n: ['Busk', 'Busking'], s: ['Busk', 'Busking'], d: ['Play on the street. Small change, better singing, a few new fans.', 'Main tepi jalan. Duit kecil, suara makin bagus, sikit peminat baru.'] },
    lepak: { n: ['Lepak', 'Lepak'], s: ['Lepak', 'Lepak'], d: ['Mamak with the band. Moods go up.', 'Mamak dengan band. Mood naik.'] },
    rumah: { n: ['Family', 'Keluarga'], s: ['Family', 'Family'], d: ['Eat at home, fix the fan, be a son.', 'Makan di rumah, baiki kipas, jadi anak.'] },
    rehat: { n: ['Rest', 'Rehat'], s: ['Rest', 'Rehat'], d: ['Sleep. Properly.', 'Tidur. Betul-betul.'] },
  };
  /* the hours before a show, and after it */
  R.BEFORE = {
    cek: { n: ['Soundcheck', 'Cuba bunyi'], s: ['Check', 'Cuba'], d: ['Before the gig: test every sound. The show starts stronger.', 'Sebelum gig: cuba semua bunyi. Persembahan mula lebih kuat.'] },
    promo: { n: ['Promote', 'Promosi'], s: ['Promote', 'Promosi'], d: ['Before the gig: hand out flyers outside. More new fans tonight.', 'Sebelum gig: edar flyers di luar. Lebih ramai peminat baru malam ni.'] },
    lepak: { n: ['Lepak', 'Lepak'], s: ['Lepak', 'Lepak'], d: ['Before the gig: eat together. Moods go up, and so does the buzz.', 'Sebelum gig: makan sama-sama. Mood naik, semangat pun naik.'] },
    rehat: { n: ['Rest', 'Rehat'], s: ['Rest', 'Rehat'], d: ['Before the gig: lie down backstage. A little energy back.', 'Sebelum gig: baring belakang pentas. Dapat balik sikit tenaga.'] },
  };
  R.AFTERGIG = {
    fan: { n: ['Meet the fans', 'Layan fans'], s: ['Fans', 'Fans'], d: ['After the gig: photos and signatures. More people remember you.', 'Lepas gig: bergambar dan sain. Lebih ramai ingat kau.'] },
    jual: { n: ['Sell merch', 'Jual barang'], s: ['Sell', 'Jual'], d: ['After the gig: stickers and shirts from a folding table. Extra money.', 'Lepas gig: jual pelekat dan baju atas meja lipat. Duit lebih.'] },
    lepak: { n: ['Lepak', 'Lepak'], s: ['Lepak', 'Lepak'], d: ['After the gig: mamak until two. The band is happier.', 'Lepas gig: mamak sampai pukul dua. Band lagi gembira.'] },
    balik: { n: ['Go home', 'Balik rumah'], s: ['Home', 'Balik'], d: ['After the gig: straight to bed. Energy back, and Mak is relieved.', 'Lepas gig: terus tidur. Tenaga pulih, dan Mak lega.'] },
  };

  /* ---------- Things to buy ---------- */
  R.GEAR = {
    gitar: { rm: 900, tier: 1, n: ['A guitar that stays in tune', 'Gitar yang tak lari tune'], d: ['Better sound at every gig', 'Bunyi lebih baik di setiap gig'] },
    baju: { rm: 1100, tier: 1, n: ['Band T-shirts', 'Baju T band'], d: ['Sell merch at every gig', 'Jual merch di setiap gig'] },
    van: { rm: 5800, tier: 2, n: ['A second-hand white van', 'Van putih second-hand'], d: ['Half-price travel, and gigs tire you less', 'Kos jalan separuh, gig kurang memenatkan'] },
    bilik: { rm: 6500, tier: 2, n: ['Your own practice room', 'Bilik latihan sendiri'], d: ['Practice is free and works better', 'Latihan percuma dan lebih berkesan'] },
    video: { rm: 9500, tier: 3, n: ['A camera for music videos', 'Kamera untuk muzik video'], d: ['Every release reaches 40% more people', 'Setiap lancaran sampai 40% lebih ramai'] },
    urus: { rm: 15000, tier: 3, n: ['Kak Su as your manager', 'Kak Su jadi pengurus'], d: ['More offers each month and 20% better pay', 'Lebih tawaran dan bayaran naik 20%'] },
    lampu: { rm: 26000, tier: 3, n: ['Your own lights and sound crew', 'Kru lampu dan bunyi sendiri'], d: ['A stronger show at every gig', 'Persembahan lebih mantap'] },
    sihat: { rm: 32000, tier: 4, n: ['A tour nurse and real hotel beds', 'Jururawat jelajah dan katil hotel sebenar'], d: ['Gigs cost much less energy', 'Gig guna jauh kurang tenaga'] },
  };

  /* ---------- Levels and venues ---------- */
  R.TIERS = [null,
    { n: ['Local', 'Taman'], base: ['Studio Tingkat Tiga, above the laundry', 'Studio Tingkat Tiga, atas kedai dobi'], fans: 0 },
    { n: ['On the circuit', 'Litar gig'], base: ['Studio Tingkat Tiga, above the laundry', 'Studio Tingkat Tiga, atas kedai dobi'] },
    { n: ['National', 'Kebangsaan'], base: ['Rooftop of the band’s flat, Kuala Lumpur', 'Bumbung flat band, Kuala Lumpur'] },
    { n: ['Regional', 'Serantau'], base: ['Hotel balcony, somewhere on tour', 'Balkoni hotel, entah di mana'] },
    { n: ['World', 'Dunia'], base: ['Airport, gate 14, again', 'Lapangan terbang, pintu 14, lagi'] },
  ];
  /* what each deciding gig asks for: fans, songs, and good gigs at this level */
  R.KEYS = [null, { fans: 700, songs: 2, own: 1, shows: 2 }, { fans: 16000, songs: 4, shows: 3 }, { fans: 200000, songs: 6, shows: 4 }, { fans: 1800000, songs: 8, shows: 4 }, { fans: 9000000, songs: 10, shows: 4 }];

  const V = (id, tier, place, n, city, crowd, pay, cost, songs, note, x = {}) => ({ id, tier, place, n, city, crowd, pay, cost, songs, note, ...x });
  R.VENUES = [
    V('kenduri', 1, 'kenduri', ['Cousin Ijat’s wedding', 'Kenduri sepupu Ijat'], ['Kampung Seri Melati', 'Kampung Seri Melati'], 160, 280, 40, 2, ['The aunties decide everything. Free rendang.', 'Mak cik tentukan segalanya. Rendang percuma.']),
    V('mamak', 1, 'mamak', ['Restoran Nasir Maju', 'Restoran Nasir Maju'], ['Next to the big TV', 'Sebelah TV besar'], 60, 140, 0, 2, ['You compete with a football match.', 'Kau bersaing dengan perlawanan bola.']),
    V('pasar', 1, 'pasar', ['Night market stage', 'Pentas pasar malam'], ['Taman Seri Cempaka', 'Taman Seri Cempaka'], 140, 170, 20, 2, ['Set up between the apam balik and the phone cases.', 'Pentas antara apam balik dan sarung telefon.']),
    V('kafe', 1, 'kafe', ['Kafe Sudut', 'Kafe Sudut'], ['Ipoh', 'Ipoh'], 45, 240, 70, 2, ['Small room, but they really listen.', 'Tempat kecil, tapi mereka betul-betul dengar.'], { listen: 1 }),
    V('futsal', 1, 'dewan', ['Futsal court opening', 'Pembukaan gelanggang futsal'], ['Shah Alam', 'Shah Alam'], 90, 210, 30, 2, ['Expect one ball to the face.', 'Bersedia terima sebiji bola ke muka.']),
    V('key1', 1, 'dewan', ['Malam Bakat Seri Cempaka', 'Malam Bakat Seri Cempaka'], ['The community hall, 300 plastic chairs', 'Dewan orang ramai, 300 kerusi plastik'], 300, 500, 30, 2, ['A booker from the KL circuit is on the judges’ table.', 'Seorang booker litar KL duduk di meja juri.'], { key: 1 }),

    V('uni', 2, 'dewan', ['Orientation night', 'Malam orientasi'], ['A campus in Bangi', 'Sebuah kampus di Bangi'], 900, 1300, 150, 3, ['First-years with free time and loud voices.', 'Pelajar tahun satu, masa banyak, suara kuat.']),
    V('lorong', 2, 'kafe', ['Kopitiam Lorong Seni', 'Kopitiam Lorong Seni'], ['George Town', 'George Town'], 220, 1100, 260, 2, ['Listening crowd. Bad notes have nowhere to hide.', 'Penonton yang dengar. Not salah tak boleh sorok.'], { listen: 1 }),
    V('bising', 2, 'live', ['Rumah Bising', 'Rumah Bising'], ['Live house, Kuala Lumpur', 'Live house, Kuala Lumpur'], 380, 800, 60, 3, ['Low ceiling, broken air-con, best crowd in town.', 'Siling rendah, aircond rosak, penonton terbaik di bandar.']),
    V('pantai', 2, 'pantai', ['Before the Monsoon', 'Sebelum Tengkujuh'], ['Beach stage, Kuala Terengganu', 'Pentas pantai, Kuala Terengganu'], 700, 1500, 420, 3, ['Sand in the amps, keropok lekor on the rider.', 'Pasir dalam amp, keropok lekor dalam rider.']),
    V('kuching', 2, 'bandar', ['Waterfront Weekend', 'Hujung Minggu Tebingan'], ['Kuching', 'Kuching'], 1000, 2100, 800, 3, ['A flight away. The city really shows up.', 'Kena naik kapal terbang. Orang bandar ni memang datang.']),
    V('key2', 2, 'arena', ['Pentas Juang, the live final', 'Pentas Juang, final siaran langsung'], ['National TV, Kuala Lumpur', 'TV nasional, Kuala Lumpur'], 2200, 3000, 200, 3, ['You against Kipas Meja, with the whole country watching.', 'Kau lawan Kipas Meja, satu negara tengok.'], { key: 1 }),

    V('gemilang', 3, 'arena', ['Dewan Gemilang', 'Dewan Gemilang'], ['Kuala Lumpur', 'Kuala Lumpur'], 5000, 9000, 1800, 3, ['Real seats. Real security. Real nerves.', 'Kerusi betul. Pengawal betul. Gemuruh betul.']),
    V('merdeka', 3, 'bandar', ['Merdeka eve countdown', 'Ambang Merdeka'], ['The city square', 'Dataran bandar'], 16000, 12000, 1500, 3, ['Only in August. Fireworks at midnight, right after you.', 'Bulan Ogos saja. Bunga api tengah malam, lepas kau.'], { month: 7 }),
    V('jb', 3, 'arena', ['Indoor stadium', 'Stadium tertutup'], ['Johor Bahru', 'Johor Bahru'], 5500, 9500, 2200, 3, ['Half the crowd crossed the Causeway to get here.', 'Separuh penonton lintas Tambak untuk datang.']),
    V('kk', 3, 'pantai', ['Sunset Stage', 'Pentas Senja'], ['Kota Kinabalu', 'Kota Kinabalu'], 4600, 9800, 3200, 3, ['The sun goes down behind your drummer.', 'Matahari terbenam di belakang drummer kau.']),
    V('kabus', 3, 'padang', ['Kabus Fest', 'Kabus Fest'], ['Cameron Highlands', 'Cameron Highlands'], 7500, 10500, 2600, 3, ['Cold enough for a jacket. Strawberries everywhere.', 'Sejuk sampai kena pakai jaket. Strawberi merata.']),
    V('key3', 3, 'arena', ['Arena Cahaya, your own headline show', 'Arena Cahaya, konsert sendiri'], ['Kuala Lumpur', 'Kuala Lumpur'], 14000, 26000, 7000, 3, ['Your name alone on the ticket. Agents from three countries.', 'Nama kau seorang atas tiket. Ejen dari tiga negara.'], { key: 1 }),

    V('sg', 4, 'live', ['Harbour Hall', 'Harbour Hall'], ['Singapore', 'Singapura'], 7000, 34000, 9000, 3, ['Very punctual. So are you, tonight.', 'Sangat tepat masa. Malam ni kau pun sama.']),
    V('jkt', 4, 'arena', ['Gedung Bunyi', 'Gedung Bunyi'], ['Jakarta', 'Jakarta'], 13000, 42000, 14000, 3, ['They sing louder than your PA.', 'Mereka nyanyi lagi kuat dari PA kau.']),
    V('bkk', 4, 'bandar', ['Khlong Sound', 'Khlong Sound'], ['Bangkok', 'Bangkok'], 10000, 38000, 12000, 3, ['A stage floating on a canal. Do not jump, Shan.', 'Pentas terapung atas terusan. Jangan lompat sangat.']),
    V('mnl', 4, 'pantai', ['Bay Rock Night', 'Bay Rock Night'], ['Manila', 'Manila'], 15000, 40000, 15000, 3, ['Everyone in this crowd can sing better than you.', 'Semua penonton di sini nyanyi lagi sedap dari kau.']),
    V('key4', 4, 'padang', ['Nusantara Soundfest', 'Nusantara Soundfest'], ['Jakarta, closing the main stage', 'Jakarta, penutup pentas utama'], 38000, 70000, 22000, 3, ['Bookers from Tokyo and London fly in for this one.', 'Booker dari Tokyo dan London terbang datang.'], { key: 1 }),

    V('tokyo', 5, 'live', ['Kumo Hall', 'Kumo Hall'], ['Tokyo', 'Tokyo'], 12000, 120000, 45000, 3, ['Silent between songs, then thunder.', 'Senyap antara lagu, lepas tu guruh.'], { listen: 1 }),
    V('melb', 5, 'arena', ['Tramline Hall', 'Tramline Hall'], ['Melbourne', 'Melbourne'], 15000, 130000, 50000, 3, ['Half the front row is homesick Malaysian students.', 'Separuh barisan depan pelajar Malaysia rindu rumah.']),
    V('berlin', 5, 'live', ['Halle 9', 'Halle 9'], ['Berlin', 'Berlin'], 14000, 125000, 52000, 3, ['An old factory. They want it loud.', 'Kilang lama. Mereka nak bising.']),
    V('london', 5, 'arena', ['The Brass Lantern', 'The Brass Lantern'], ['London', 'London'], 20000, 150000, 60000, 3, ['Rain outside. You feel at home.', 'Hujan di luar. Rasa macam rumah.']),
    V('key5', 5, 'padang', ['Northfield Festival, main stage', 'Northfield Festival, pentas utama'], ['England, the biggest field of all', 'England, padang paling besar'], 90000, 300000, 90000, 3, ['Ninety thousand people. One Jalur Gemilang near the front.', 'Sembilan puluh ribu orang. Satu Jalur Gemilang dekat depan.'], { key: 1 }),
    V('pulang', 6, 'pulang', ['Homecoming, free for everyone', 'Pulang, percuma untuk semua'], ['The field in Taman Seri Cempaka', 'Padang Taman Seri Cempaka'], 30000, 0, 0, 3, ['The same field where you flew kites. Mak is in the front row.', 'Padang yang sama kau main layang-layang. Mak di barisan depan.'], { key: 1 }),
  ];

  /* ---------- Between songs: something always happens ---------- */
  /* t tiers, p places; each choice: label, chance (number or stat), good result, bad result; numbers are crowd points */
  R.MOMENTS = [
    { id: 'elektrik', t: [1, 2], b: ['Everything goes black. Someone plugged in a second rice cooker.', 'Semua gelap. Ada orang pasang periuk nasi kedua.'], c: [
      [['Sing without power', 'Nyanyi tanpa elektrik'], 'vokal', 12, ['Forty phone torches go up. Nobody will forget it.', 'Empat puluh lampu telefon naik. Tak ada siapa akan lupa.'], -4, ['Brave, but only the front row hears you.', 'Berani, tapi barisan depan saja dengar.']],
      [['Lead a clap until it comes back', 'Ajak tepuk sampai elektrik ada balik'], .8, 6, ['The clap gets faster and faster. Then the lights come on.', 'Tepukan makin laju. Lepas tu lampu menyala.'], -2, ['The clap dies out. Someone asks if it’s over.', 'Tepukan mati. Ada orang tanya dah habis ke.']]] },
    { id: 'request', t: [1, 2], b: ['A pak cik shouts for an old hit from 1988. He shouts again. He has brought friends.', 'Seorang pak cik minta lagu lama 1988. Dia jerit lagi. Dia bawa kawan.'], c: [
      [['Play the first verse of it', 'Main rangkap pertama'], 'tight', 11, ['You all somehow know it. The pak cik is crying.', 'Entah macam mana semua ingat. Pak cik tu menangis.'], -6, ['You all know a different key.', 'Semua ingat, tapi kunci lain-lain.']],
      [['Invite him up to sing', 'Jemput dia naik menyanyi'], .6, 13, ['He is better than you. The crowd goes mad.', 'Dia lagi sedap dari kau. Penonton gila.'], -5, ['He tells a nine-minute story instead.', 'Dia bercerita sembilan minit.']],
      [['Smile and play your own song', 'Senyum, main lagu sendiri'], .9, 3, ['He folds his arms, then taps his foot.', 'Dia peluk tubuh, lepas tu kaki ikut rentak.'], -2, ['He leaves with his friends.', 'Dia balik dengan kawan-kawan.']]] },
    { id: 'bola', t: [1, 1], p: ['mamak', 'dewan', 'pasar'], b: ['GOAL! The whole place roars, and not for you.', 'GOL! Satu tempat menjerit, bukan untuk kau.'], c: [
      [['Play the goal as a drum roll', 'Sambut gol dengan drum roll'], .75, 10, ['Now they are cheering with you. Best timing of the night.', 'Sekarang mereka sorak dengan kau. Timing terbaik malam ni.'], -2, ['It was the other team’s goal.', 'Rupanya gol pasukan lawan.']],
      [['Turn the amp up', 'Naikkan amp'], .4, 7, ['You win. The TV loses.', 'Kau menang. TV kalah.'], -7, ['Abang Nasir turns the TV up too.', 'Abang Nasir naikkan TV juga.']]] },
    { id: 'tali', t: [1, 6], b: ['A string snaps. {git} looks at you with huge eyes.', 'Tali gitar putus. {git} pandang kau, mata besar.'], c: [
      [['Tell a story while it’s fixed', 'Bercerita sementara dibaiki'], 'vokal', 9, ['You tell them about Abah’s motorbike. They love Abah.', 'Kau cerita pasal motor Abah. Mereka suka Abah.'], -4, ['You tell the parking story. It has no ending.', 'Kau cerita pasal parking. Tak ada penamat.']],
      [['Play on with five strings', 'Teruskan dengan lima tali'], 'skill', 8, ['Nobody notices. {git} is glowing.', 'Tak ada siapa perasan. {git} bersinar.'], -5, ['Everybody notices.', 'Semua orang perasan.']]] },
    { id: 'hujan', t: [1, 6], p: ['pasar', 'pantai', 'padang', 'bandar', 'kenduri', 'pulang'], b: ['Rain. Proper Malaysian rain, all at once.', 'Hujan. Hujan Malaysia betul, terus lebat.'], c: [
      [['Play in the rain', 'Main dalam hujan'], .65, 14, ['They stay. They dance in it. You will tell this story forever.', 'Mereka tak lari. Mereka menari. Cerita ni sampai tua.'], -6, ['The stage crew pulls the plug to be safe.', 'Kru tutup suis demi keselamatan.'], 'en-6'],
      [['Move everyone under the canopy', 'Ajak semua masuk bawah khemah'], .85, 6, ['Two hundred people, one tent, one song. It smells of wet socks and joy.', 'Ramai-ramai bawah satu khemah. Bau stokin basah dan gembira.'], -2, ['Half of them go home.', 'Separuh terus balik.']]] },
    { id: 'heckle', t: [1, 4], b: ['Someone at the back shouts: “Go home and study!”', 'Ada suara dari belakang: “Balik la, belajar!”'], c: [
      [['“That’s my mother. Hi Mak.”', '“Itu mak saya. Hai Mak.”'], .75, 10, ['The biggest laugh of the night.', 'Ketawa paling kuat malam ni.'], -3, ['It really was somebody’s mother.', 'Betul-betul mak orang.']],
      [['Play the next song twice as hard', 'Main lagu seterusnya dua kali ganda'], 'mood', 8, ['The band closes ranks. The back row nods.', 'Band bersatu. Barisan belakang angguk.'], -4, ['Too fast. {drum} is chasing you.', 'Laju sangat. {drum} kejar kau.']],
      [['Answer back', 'Balas balik'], .25, 5, ['The crowd takes your side.', 'Penonton sebelah kau.'], -9, ['Now it’s a clip online. You look small.', 'Sekarang dah jadi klip. Kau nampak kecil.']]] },
    { id: 'budak', t: [1, 3], b: ['A small boy climbs on stage and picks up the tambourine.', 'Seorang budak panjat pentas dan capai tambourine.'], c: [
      [['Give him a solo', 'Bagi dia solo'], .8, 11, ['His timing is terrible. It is perfect.', 'Tempo dia hancur. Tapi sempurna.'], -2, ['He freezes and calls for his mother.', 'Dia kaku dan panggil mak.']],
      [['Walk him back to his father', 'Hantar balik ke ayahnya'], .95, 4, ['A big thumbs-up from the father.', 'Ayah dia tunjuk ibu jari.'], 0, ['He waves the whole way.', 'Dia lambai sepanjang jalan.']]] },
    { id: 'feedback', t: [2, 5], b: ['The monitors scream. The sound man is on his phone.', 'Monitor menjerit. Sound man tengah main telefon.'], c: [
      [['Play it as part of the song', 'Jadikan sebahagian lagu'], 'skill', 10, ['{git} bends the noise into a melody. The sound man looks up.', '{git} lentur bunyi tu jadi melodi. Sound man angkat muka.'], -6, ['Now there are two horrible noises.', 'Sekarang ada dua bunyi ngeri.']],
      [['Stop and fix it politely', 'Berhenti dan minta baiki elok-elok'], .9, 4, ['Two minutes, then crystal clear.', 'Dua minit, lepas tu jernih.'], -4, ['Five minutes. The mood leaks out.', 'Lima minit. Mood bocor.']]] },
    { id: 'lirik', t: [1, 6], b: ['Your mind goes blank. The next line is simply gone.', 'Kepala kosong. Baris seterusnya hilang terus.'], c: [
      [['Hold the mic to the crowd', 'Hala mikrofon ke penonton'], 'fans', 14, ['They know every word. You nearly cry.', 'Mereka hafal setiap patah. Kau hampir menangis.'], -6, ['Silence. A cough.', 'Senyap. Ada orang batuk.']],
      [['Make up a line about the food outside', 'Reka lirik pasal makanan di luar'], .7, 8, ['“Oh satay, why so far away.” They want it on the album.', '“Oh satay, kenapa kau jauh.” Mereka nak dalam album.'], -3, ['It does not rhyme with anything.', 'Tak berima dengan apa-apa.']]] },
    { id: 'lompat', t: [2, 5], b: ['The front row has its arms up. They want you to jump.', 'Barisan depan angkat tangan. Mereka nak kau terjun.'], c: [
      [['Jump', 'Terjun'], .6, 14, ['They catch you and pass you to the merch table.', 'Mereka sambut dan hantar kau sampai meja merch.'], -8, ['They move aside for safety.', 'Mereka ke tepi demi keselamatan.'], 'en-8'],
      [['Send {bass} instead', 'Suruh {bass}'], .7, 9, ['{bass} never misses a note, even upside down.', '{bass} tak tertinggal satu not pun, walau terbalik.'], -3, ['{bass} gives you a long look.', '{bass} pandang kau lama.']],
      [['Kneel and shake every hand', 'Melutut dan salam semua'], .95, 5, ['One boy says he will never wash that hand.', 'Seorang budak kata dia takkan basuh tangan.'], 0, ['Nice and simple.', 'Ringkas tapi manis.']]] },
    { id: 'bahasa', t: [4, 5], b: ['You planned to speak their language. You practised in the van.', 'Kau dah rancang nak cakap bahasa mereka. Dah praktis dalam van.'], c: [
      [['Go for it', 'Cuba juga'], .65, 11, ['Your accent is awful and they adore you.', 'Loghat kau teruk dan mereka sayang kau.'], -4, ['You have just greeted them with “good drawer”.', 'Kau baru ucap “selamat laci”.']],
      [['Teach them one Malay word instead', 'Ajar mereka satu perkataan Melayu'], .8, 10, ['Thousands of people shouting “LAGI!” back at you.', 'Beribu orang jerit “LAGI!” pada kau.'], -2, ['They shout something close.', 'Mereka jerit sesuatu yang hampir betul.']]] },
    { id: 'bendera', t: [4, 6], b: ['Near the front, someone is waving a Jalur Gemilang tied to a mop handle.', 'Dekat depan, ada orang kibar Jalur Gemilang terikat pada batang mop.'], c: [
      [['Dedicate the next song to home', 'Tuju lagu seterusnya untuk rumah'], .9, 12, ['Your voice cracks on the first line. Nobody minds.', 'Suara kau pecah di baris pertama. Tak ada siapa kisah.'], 2, ['You can’t speak for a moment. They wait.', 'Kau tak mampu cakap sekejap. Mereka tunggu.']],
      [['Ask what they had for breakfast', 'Tanya pagi tadi makan apa'], .85, 10, ['“MAGGI!” The whole hall laughs without knowing why.', '“MI SEGERA!” Satu dewan ketawa tanpa tahu sebab.'], 1, ['They shout back the name of a shop you miss too.', 'Mereka jerit nama kedai yang kau pun rindu.']]] },
    { id: 'phone', t: [2, 5], b: ['A phone rings in the quiet part. The owner answers it.', 'Telefon berbunyi waktu bahagian senyap. Tuannya jawab.'], c: [
      [['Sing to whoever is calling', 'Nyanyi untuk yang menelefon'], .75, 11, ['It’s her grandmother. She asks for the chorus again.', 'Neneknya. Dia minta korus sekali lagi.'], -3, ['It’s the bank.', 'Bank yang telefon.']],
      [['Keep the quiet going', 'Teruskan yang senyap'], 'tight', 7, ['The room holds its breath with you.', 'Satu bilik tahan nafas dengan kau.'], -3, ['You hear the whole phone call.', 'Kau dengar satu perbualan.']]] },
    { id: 'encore', t: [3, 6], b: ['They stamp the floor. The whole building is shaking.', 'Mereka hentak kaki. Satu bangunan bergegar.'], c: [
      [['Let the crowd sing the first line alone', 'Biar penonton nyanyi baris pertama'], 'fans', 13, ['Every voice at once. You put the guitar down just to listen.', 'Semua suara serentak. Kau letak gitar untuk dengar.'], -3, ['They only know the chorus.', 'Mereka tahu korus saja.']],
      [['Introduce the band, one by one', 'Perkenalkan band seorang demi seorang'], .9, 8, ['The loudest cheer is for {drum}. {drum} hides behind a cymbal.', 'Sorakan paling kuat untuk {drum}. {drum} sorok belakang simbal.'], 0, ['You forget {bass}. {bass} will not forget.', 'Kau lupa {bass}. {bass} takkan lupa.'], 'mood+4']] },
  ];

  /* what people post afterwards, written the way people write */
  R.COMMENTS = {
    good: ['suara dia live lagi power dari rekod wei', 'Balik terus cari semua lagu. Tak menyesal.', 'My mother likes this band now. MY MOTHER.', 'drummer tu manusia ke mesin', 'came for the free food, stayed for the band', 'Tolong datang Kota Bharu pulak plsss', 'goosebumps masa korus. serius.', 'who let them be this good lah', 'aku nangis kat parking lepas tu', 'Hilang suara hari ni. Boss tanya kenapa. Aku senyum je.', 'Bagus betul ni band. Datang Sabah bah lagi.', 'jual baju saiz XXL tak? asking for me'],
    ok: ['not bad la, sound system je problem', 'lagu ketiga best. yang lain ok ok', 'Potential ada. Practice lagi bro.', 'parking RM10 but ok la worth it', 'vocalist tu nervous kan? comel pulak', 'Boleh tahan. Nanti famous jangan lupa kami.', 'bass dia sedap, vokal boleh improve'],
    bad: ['balik awal, sempat beli burger', 'aku pun boleh main macam ni. aku tak main gitar.', 'the cat outside was more in tune', 'drummer ke kiri, gitar ke kanan, aku ke rumah', 'bagi peluang la, semua orang bermula dari bawah', 'RM10 parking for this ah?', 'Mak aku tanya “dah habis ke belum”'],
  };

  /* small talk at the band's base */
  R.CHAT = {
    kavi: [['Your timing is improving. Slightly.', 'Tempo kau makin elok. Sikit.'], ['That van sounds sick.', 'Bunyi van tu macam sakit.'], ['Again. From the bridge.', 'Lagi. Dari bridge.']],
    jerry: [['Anyone want coffee?', 'Siapa nak kopi?'], ['Quiet today. Nice.', 'Senyap hari ni. Best.'], ['Mum sent ikan salai.', 'Mak hantar ikan salai.']],
    wan: [['Who has the parking receipt?', 'Siapa pegang resit parking?'], ['We are rich. RM11 rich.', 'Kita kaya. Kaya RM11.'], ['Gapo dio lagu baru ni?', 'Gapo dio lagu baru ni?']],
    shan: [['One more time! Faster!', 'Sekali lagi! Laju sikit!'], ['I broke another strap.', 'Strap aku putus lagi.'], ['Eat first. Then fight.', 'Makan dulu. Baru gaduh.']],
    haziq: [['Did you hear that bend?', 'Kau dengar tak bending tadi?'], ['My solo needs eight more bars.', 'Solo aku perlu tambah lapan bar.'], ['One order, then I’m back.', 'Satu order, lepas tu aku balik.']],
    daniel: [['Good! Now everyone together.', 'Bagus! Sekarang sama-sama.'], ['My class says hello.', 'Budak kelas saya kirim salam.'], ['Breathe before the chorus.', 'Tarik nafas sebelum korus.']],
    rina: [['Found a bug in bar nine.', 'Ada bug di bar sembilan.'], ['Bah, let’s go.', 'Bah, jom.'], ['My grandma would like this one.', 'Nenek saya suka lagu ni.']],
    nu: [['There’s a hum. Can you hear it?', 'Ada bunyi hum. Dengar tak?'], ['Four hours at the Causeway today.', 'Empat jam dekat Tambak tadi.'], ['Let me fix the mix.', 'Biar aku betulkan mix.']],
    din: [['Sit straight. It helps the note.', 'Duduk tegak. Nanti not pun tegak.'], ['In my day, one microphone.', 'Zaman saya, mikrofon satu saja.'], ['Who wants karipap?', 'Siapa nak karipap?']],
    priya: [['Drink some water, all of you.', 'Minum air, semua orang.'], ['Shift starts at nine. One more?', 'Syif mula pukul sembilan. Sekali lagi?'], ['Hold that note. Hold it.', 'Tahan not tu. Tahan.']],
    ton: [['Clap! Like a wedding!', 'Tepuk! Macam kenduri!'], ['My hands are blue. It’s dye.', 'Tangan biru. Pewarna ni.'], ['Who moved my tambourine?', 'Siapa alih tamborin aku?']],
    you: [['One more song before we go.', 'Satu lagu lagi sebelum balik.'], ['I have a line stuck in my head.', 'Ada satu baris melekat di kepala.'], ['Slow is fine. We’ll get there.', 'Lambat tak apa. Kita sampai juga.']],
    low: [['…', '…'], ['I’m tired, honestly.', 'Aku penat, sebenarnya.'], ['Are we even going anywhere?', 'Kita ni pergi mana sebenarnya?']],
  };
})(globalThis.R = globalThis.R || {});
