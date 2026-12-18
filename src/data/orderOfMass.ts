import type { MassPart } from '../types/worship';

// Holy Order of Mass (Tata Perayaan Ekaristi) in English (Roman Missal 3rd Ed.)
// and Bahasa Malaysia standard Catholic liturgical translation (CBCMSB / Malaysia).
// All parts can be edited inline by parishes if local diocesan wording differs.
export const DEFAULT_ORDER_OF_MASS: MassPart[] = [
  {
    id: 'mass-intro-greeting',
    order: 1,
    stage: 'Introductory Rites',
    titleEn: 'Sign of the Cross & Greeting',
    titleBm: 'Tanda Salib & Salam Pembukaan',
    rubricEn: 'All stand and make the Sign of the Cross.',
    rubricBm: 'Semua berdiri dan membuat Tanda Salib.',
    slides: [
      {
        id: 'sign-cross',
        label: 'Sign of the Cross / Tanda Salib',
        leaderEn: 'Priest: In the name of the Father, and of the Son, and of the Holy Spirit.',
        responseEn: 'Amen.',
        leaderBm: 'Paderi: Dalam nama Bapa, dan Putera, dan Roh Kudus.',
        responseBm: 'Amin.',
      },
      {
        id: 'greeting',
        label: 'Greeting / Salam',
        leaderEn: 'Priest: The Lord be with you.',
        responseEn: 'And with your spirit.',
        leaderBm: 'Paderi: Tuhan bersamamu.',
        responseBm: 'Dan bersama rohmu.',
      },
    ],
  },
  {
    id: 'mass-penitential',
    order: 2,
    stage: 'Introductory Rites',
    titleEn: 'Penitential Act (Confiteor)',
    titleBm: 'Pernyataan Tobat (Saya Mengaku)',
    rubricEn: 'Strike breast gently at "through my fault".',
    rubricBm: 'Mengetuk dada pada kata "kerana kesalahan saya".',
    slides: [
      {
        id: 'confiteor-1',
        label: 'Confiteor (Part 1)',
        responseEn:
          'I confess to almighty God\nand to you, my brothers and sisters,\nthat I have greatly sinned,\nin my thoughts and in my words,\nin what I have done and in what I have failed to do,',
        responseBm:
          'Saya mengaku kepada Allah Yang Mahakuasa,\ndan kepada saudara sekalian,\nbahawa saya telah berdosa,\ndengan fikiran dan perkataan,\ndengan perbuatan dan kelalaian,',
      },
      {
        id: 'confiteor-2',
        label: 'Confiteor (Part 2)',
        responseEn:
          'through my fault, through my fault,\nthrough my most grievous fault;\ntherefore I ask blessed Mary ever-Virgin,\nall the Angels and Saints,\nand you, my brothers and sisters,\nto pray for me to the Lord our God.',
        responseBm:
          'kerana kesalahan saya, kerana kesalahan saya,\nkerana kesalahan saya yang amat besar;\noleh itu saya mohon kepada Santa Perawan Maria,\npara malaikat dan orang kudus,\ndan saudara sekalian,\nsupaya mendoakan saya kepada Tuhan, Allah kita.',
      },
    ],
  },
  {
    id: 'mass-kyrie',
    order: 3,
    stage: 'Introductory Rites',
    titleEn: 'Kyrie (Lord, Have Mercy)',
    titleBm: 'Tuhan, Kasihanilah Kami',
    slides: [
      {
        id: 'kyrie-1',
        label: 'Kyrie Eleison',
        leaderEn: 'V. Lord, have mercy.  |  V. Christ, have mercy.  |  V. Lord, have mercy.',
        responseEn: 'R. Lord, have mercy.\nR. Christ, have mercy.\nR. Lord, have mercy.',
        leaderBm: 'P. Tuhan, kasihanilah kami.  |  P. Kristus, kasihanilah kami.  |  P. Tuhan, kasihanilah kami.',
        responseBm: 'U. Tuhan, kasihanilah kami.\nU. Kristus, kasihanilah kami.\nU. Tuhan, kasihanilah kami.',
      },
    ],
  },
  {
    id: 'mass-gloria',
    order: 4,
    stage: 'Introductory Rites',
    titleEn: 'Gloria (Glory to God)',
    titleBm: 'Madah Kemuliaan',
    rubricEn: 'Omitted during Advent and Lent.',
    rubricBm: 'Tidak diucapkan pada Masa Adven dan Masa Prapaskah.',
    slides: [
      {
        id: 'gloria-1',
        label: 'Gloria (Part 1)',
        responseEn:
          'Glory to God in the highest,\nand on earth peace to people of good will.\nWe praise you, we bless you,\nwe adore you, we glorify you,\nwe give you thanks for your great glory,\nLord God, heavenly King, O God, almighty Father.',
        responseBm:
          'Kemuliaan kepada Allah di syurga,\ndan damai di bumi kepada orang yang berkenan kepada-Nya.\nKami memuji Dikau, kami meluhurkan Dikau,\nkami menyembah Dikau, kami memuliakan Dikau,\nkami bersyukur kepada-Mu kerana kemuliaan-Mu yang besar,\nya Tuhan Allah, Raja syurgawi, Allah Bapa yang mahakuasa.',
      },
      {
        id: 'gloria-2',
        label: 'Gloria (Part 2)',
        responseEn:
          'Lord Jesus Christ, Only Begotten Son,\nLord God, Lamb of God, Son of the Father,\nyou take away the sins of the world, have mercy on us;\nyou take away the sins of the world, receive our prayer;\nyou are seated at the right hand of the Father, have mercy on us.',
        responseBm:
          'Ya Tuhan Yesus Kristus, Putera Tunggal,\nya Tuhan Allah, Anak Domba Allah, Putera Bapa,\nEngkau yang menghapuskan dosa dunia, kasihanilah kami;\nEngkau yang menghapuskan dosa dunia, kabulkanlah doa kami;\nEngkau yang duduk di sisi Bapa, kasihanilah kami.',
      },
      {
        id: 'gloria-3',
        label: 'Gloria (Part 3)',
        responseEn:
          'For you alone are the Holy One,\nyou alone are the Lord,\nyou alone are the Most High, Jesus Christ,\nwith the Holy Spirit,\nin the glory of God the Father. Amen.',
        responseBm:
          'Kerana hanya Engkaulah Kudus,\nhanya Engkaulah Tuhan,\nhanya Engkaulah Mahatinggi, ya Yesus Kristus,\nbersama dengan Roh Kudus,\ndalam kemuliaan Allah Bapa. Amin.',
      },
    ],
  },
  {
    id: 'mass-word-responses',
    order: 5,
    stage: 'Liturgy of the Word',
    titleEn: 'Readings & Gospel Acclamation',
    titleBm: 'Bacaan & Pengisytiharan Injil',
    slides: [
      {
        id: 'word-reading-end',
        label: 'After First & Second Reading',
        leaderEn: 'Reader: The word of the Lord.',
        responseEn: 'Thanks be to God.',
        leaderBm: 'Lektor: Demikianlah sabda Tuhan.',
        responseBm: 'Syukur kepada Allah.',
      },
      {
        id: 'gospel-greeting',
        label: 'Before the Gospel',
        leaderEn: 'Priest: The Lord be with you. / A reading from the holy Gospel according to...',
        responseEn: 'And with your spirit.\nGlory to you, O Lord.',
        leaderBm: 'Paderi: Tuhan bersamamu. / Inilah Injil suci menurut...',
        responseBm: 'Dan bersama rohmu.\nDimuliakanlah Tuhan.',
      },
      {
        id: 'gospel-end',
        label: 'After the Gospel',
        leaderEn: 'Priest: The Gospel of the Lord.',
        responseEn: 'Praise to you, Lord Jesus Christ.',
        leaderBm: 'Paderi: Demikianlah Injil Tuhan.',
        responseBm: 'Terpujilah Kristus.',
      },
    ],
  },
  {
    id: 'mass-creed-apostles',
    order: 6,
    stage: 'Liturgy of the Word',
    titleEn: 'Apostles’ Creed',
    titleBm: 'Syahadat Para Rasul (Aku Percaya)',
    slides: [
      {
        id: 'creed-a-1',
        label: 'Apostles’ Creed (1/2)',
        responseEn:
          'I believe in God, the Father almighty,\nCreator of heaven and earth,\nand in Jesus Christ, his only Son, our Lord,\nwho was conceived by the Holy Spirit,\nborn of the Virgin Mary,\nsuffered under Pontius Pilate,\nwas crucified, died and was buried;\nhe descended into hell;\non the third day he rose again from the dead;',
        responseBm:
          'Aku percaya akan Allah, Bapa yang Mahakuasa,\nPencipta langit dan bumi,\ndan akan Yesus Kristus, Putera-Nya yang tunggal, Tuhan kita,\nyang dikandung daripada Roh Kudus,\ndilahirkan oleh Perawan Maria,\nmenderita sengsara di bawah pemerintahan Pontius Pilatus,\ndisalibkan, wafat dan dimakamkan;\nyang turun ke tempat penantian;\npada hari ketiga bangkit daripada antara orang mati;',
      },
      {
        id: 'creed-a-2',
        label: 'Apostles’ Creed (2/2)',
        responseEn:
          'he ascended into heaven,\nand is seated at the right hand of God the Father almighty;\nfrom there he will come to judge the living and the dead.\nI believe in the Holy Spirit,\nthe holy catholic Church,\nthe communion of saints,\nthe forgiveness of sins,\nthe resurrection of the body,\nand life everlasting. Amen.',
        responseBm:
          'naik ke syurga,\nduduk di sebelah kanan Allah Bapa yang Mahakuasa;\ndari situ Ia akan datang mengadili orang yang hidup dan yang mati.\nAku percaya akan Roh Kudus,\nGereja Katolik yang kudus,\npersekutuan para kudus,\npengampunan dosa,\nkebangkitan badan,\ndan kehidupan kekal. Amin.',
      },
    ],
  },
  {
    id: 'mass-prayer-faithful',
    order: 7,
    stage: 'Liturgy of the Word',
    titleEn: 'Prayer of the Faithful',
    titleBm: 'Doa Umat',
    slides: [
      {
        id: 'potf-1',
        label: 'Intercession Response',
        leaderEn: 'Reader: Lord, in your mercy.',
        responseEn: 'Hear our prayer.',
        leaderBm: 'Lektor: Marilah kita berdoa kepada Tuhan.',
        responseBm: 'Tuhan, dengarkanlah doa kami.',
      },
    ],
  },
  {
    id: 'mass-eucharist-prep',
    order: 8,
    stage: 'Liturgy of the Eucharist',
    titleEn: 'Preparation of the Gifts & Preface',
    titleBm: 'Persiapan Persembahan & Dialog Prefasi',
    slides: [
      {
        id: 'blessed-be-god',
        label: 'Presentation of Bread & Wine',
        leaderEn: 'Priest: Blessed are you, Lord God of all creation...',
        responseEn: 'Blessed be God for ever.',
        leaderBm: 'Paderi: Terpujilah Engkau, ya Tuhan, Allah semesta alam...',
        responseBm: 'Terpujilah Allah selama-lamanya.',
      },
      {
        id: 'pray-brethren',
        label: 'Orate Fratres',
        leaderEn: 'Priest: Pray, brethren, that my sacrifice and yours may be acceptable to God, the almighty Father.',
        responseEn:
          'May the Lord accept the sacrifice at your hands\nfor the praise and glory of his name,\nfor our good and the good of all his holy Church.',
        leaderBm: 'Paderi: Berdoalah, saudara-saudari, supaya persembahanku dan persembahanmu berkenan kepada Allah, Bapa yang Mahakuasa.',
        responseBm:
          'Semoga Tuhan menerima persembahan daripada tangan Paderi\ndemi pujian dan kemuliaan nama-Nya,\ndemi kebaikan kita dan seluruh Gereja-Nya yang kudus.',
      },
      {
        id: 'preface-dialogue',
        label: 'Preface Dialogue',
        leaderEn: 'V. The Lord be with you.  |  V. Lift up your hearts.  |  V. Let us give thanks to the Lord our God.',
        responseEn: 'R. And with your spirit.\nR. We lift them up to the Lord.\nR. It is right and just.',
        leaderBm: 'P. Tuhan bersamamu.  |  P. Arahkanlah hati kepada Tuhan.  |  P. Marilah kita bersyukur kepada Tuhan, Allah kita.',
        responseBm: 'U. Dan bersama rohmu.\nU. Sudah kami arahkan.\nU. Sudah layak dan sepatutnya.',
      },
    ],
  },
  {
    id: 'mass-sanctus',
    order: 9,
    stage: 'Liturgy of the Eucharist',
    titleEn: 'Sanctus (Holy, Holy, Holy)',
    titleBm: 'Kudus',
    slides: [
      {
        id: 'sanctus-1',
        label: 'Sanctus / Kudus',
        responseEn:
          'Holy, Holy, Holy Lord God of hosts.\nHeaven and earth are full of your glory.\nHosanna in the highest.\nBlessed is he who comes in the name of the Lord.\nHosanna in the highest.',
        responseBm:
          'Kudus, kudus, kuduslah Tuhan,\nAllah segala kuasa.\nSyurga dan bumi penuh kemuliaan-Mu.\nHosana di tempat yang mahatinggi.\nDiberkatilah yang datang dalam nama Tuhan.\nHosana di tempat yang mahatinggi.',
      },
    ],
  },
  {
    id: 'mass-anamnesis',
    order: 10,
    stage: 'Liturgy of the Eucharist',
    titleEn: 'Memorial Acclamation & Great Amen',
    titleBm: 'Aklamasi Anamnesis & Amin Agung',
    slides: [
      {
        id: 'mystery-faith',
        label: 'Mystery of Faith (Option A)',
        leaderEn: 'Priest: The mystery of faith.',
        responseEn:
          'We proclaim your Death, O Lord,\nand profess your Resurrection\nuntil you come again.',
        leaderBm: 'Paderi: Agunglah misteri iman kita.',
        responseBm:
          'Wafat-Mu kami wartakan, ya Tuhan,\nkebangkitan-Mu kami muliakan,\nhingga Engkau datang kembali.',
      },
      {
        id: 'great-amen',
        label: 'Doxology & Great Amen',
        leaderEn: 'Priest: Through him, and with him, and in him...',
        responseEn: 'Amen!',
        leaderBm: 'Paderi: Dengan pengantaraan Kristus, bersama Dia dan dalam Dia...',
        responseBm: 'Amin!',
      },
    ],
  },
  {
    id: 'mass-communion',
    order: 11,
    stage: 'Communion Rite',
    titleEn: 'The Lord’s Prayer & Lamb of God',
    titleBm: 'Doa Bapa Kami & Anak Domba Allah',
    slides: [
      {
        id: 'lords-prayer',
        label: 'Our Father / Bapa Kami',
        responseEn:
          'Our Father, who art in heaven, hallowed be thy name;\nthy kingdom come, thy will be done on earth as it is in heaven.\nGive us this day our daily bread,\nand forgive us our trespasses,\nas we forgive those who trespass against us;\nand lead us not into temptation, but deliver us from evil.',
        responseBm:
          'Bapa kami yang ada di syurga, dimuliakanlah nama-Mu.\nDatanglah kerajaan-Mu, jadilah kehendak-Mu di atas bumi seperti di dalam syurga.\nBerilah kami rezeki pada hari ini,\ndan ampunilah kesalahan kami,\nseperti kami pun mengampuni yang bersalah kepada kami;\ndan janganlah masukkan kami ke dalam pencobaan,\ntetapi bebaskanlah kami daripada yang jahat.',
      },
      {
        id: 'embolism-doxology',
        label: 'Doxology after Our Father',
        leaderEn: 'Priest: Deliver us, Lord, we pray, from every evil...',
        responseEn: 'For the kingdom, the power and the glory are yours now and for ever.',
        leaderBm: 'Paderi: Ya Bapa, bebaskanlah kami daripada segala yang jahat...',
        responseBm: 'Sebab Engkaulah Raja yang mulia dan berkuasa untuk selama-lamanya.',
      },
      {
        id: 'agnus-dei',
        label: 'Lamb of God / Anak Domba Allah',
        responseEn:
          'Lamb of God, you take away the sins of the world, have mercy on us.\nLamb of God, you take away the sins of the world, have mercy on us.\nLamb of God, you take away the sins of the world, grant us peace.',
        responseBm:
          'Anak Domba Allah, yang menghapuskan dosa dunia, kasihanilah kami.\nAnak Domba Allah, yang menghapuskan dosa dunia, kasihanilah kami.\nAnak Domba Allah, yang menghapuskan dosa dunia, berilah kami damai.',
      },
      {
        id: 'behold-lamb',
        label: 'Invitation to Communion',
        leaderEn: 'Priest: Behold the Lamb of God, behold him who takes away the sins of the world...',
        responseEn:
          'Lord, I am not worthy that you should enter under my roof,\nbut only say the word and my soul shall be healed.',
        leaderBm: 'Paderi: Inilah Anak Domba Allah, yang menghapuskan dosa dunia...',
        responseBm:
          'Ya Tuhan, saya tidak layak Engkau datang kepada saya,\ntetapi bersabdalah sahaja, maka jiwa saya akan sembuh.',
      },
    ],
  },
  {
    id: 'mass-concluding',
    order: 12,
    stage: 'Concluding Rites',
    titleEn: 'Final Blessing & Dismissal',
    titleBm: 'Berkat Penutup & Pengutusan',
    slides: [
      {
        id: 'dismissal',
        label: 'Blessing & Dismissal',
        leaderEn: 'Priest: Go in peace, glorifying the Lord by your life.',
        responseEn: 'Thanks be to God.',
        leaderBm: 'Paderi: Pergilah, Misa sudah selesai.',
        responseBm: 'Syukur kepada Allah.',
      },
    ],
  },
];
