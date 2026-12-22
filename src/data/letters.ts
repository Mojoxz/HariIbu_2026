export type PhotoVariant =
  | 'polaroid-tilt'
  | 'linen-tuck'
  | 'corner-mounts'
  | 'gallery-mat'
  | 'tall-keepsake'
  | 'stack-peek'
  | 'archival-vignette'
  | 'landscape-postcard'
  | 'scrapbook-overlap'
  | 'heirloom-finale';

export type EnvelopeMotionStyle =
  | 'classic-lift'
  | 'gentle-slide'
  | 'tilted-unfold'
  | 'deep-reveal'
  | 'ceremonial-open';

export interface LetterData {
  id: string;
  number: string;
  roman: string;
  title: string;
  salutation: string;
  paragraphs: string[];
  closingHighlight?: string;
  signature: string;
  handwrittenMargin: string;
  photo: {
    src: string;
    width: number;
    height: number;
    objectPosition: string;
    alt: string;
    caption: string;
    variant: PhotoVariant;
  };
  layout: 'letter-left' | 'photo-left' | 'landscape-crown';
  motionStyle: EnvelopeMotionStyle;
}

export const LETTERS: LetterData[] = [
  {
    id: 'letter-01',
    number: '01',
    roman: 'I',
    title: 'Untuk Perempuan Pertama dalam Hidupku',
    salutation: 'Ibu,',
    paragraphs: [
      'Sebelum aku mengenal dunia di luar pintu rumah, wajah Ibu adalah hal pertama yang kupelajari untuk kupercaya. Dari suara Ibu aku tahu rasanya tenang sebelum aku mengerti arti kata apa pun. Waktu masih kecil, setiap kali suasana terasa asing atau gelap membuatku takut, cukup mendengar langkah Ibu mendekat saja rasanya hatiku langsung lega.',
      'Sekarang aku sudah tumbuh lebih besar dan bertemu banyak orang dengan segala macam cerita. Namun setiap kali aku memikirkan dari mana aku belajar cara menyayangi seseorang dengan tulus, semuanya selalu kembali pada cara Ibu memperlakukanku sejak dulu. Ibu mengenalkanku pada kelembutan yang tidak pernah ribut, perhatian yang selalu datang lebih cepat daripada permintaanku sendiri.',
      'Mungkin aku jarang mengucapkannya secara langsung di hadapan Ibu. Aku hanya ingin Ibu tahu bahwa tempat Ibu di hidupku tidak pernah bisa digantikan oleh siapa pun, karena sejak napas pertamaku, Ibu adalah perempuan pertama yang membuat dunia ini terasa aman untuk kutinggali.'
    ],
    signature: 'Anakmu',
    handwrittenMargin: 'Tempat pertama aku mengenal rasa aman.',
    photo: {
      src: '/images/photo-01.webp',
      width: 576,
      height: 1280,
      objectPosition: '82% 40%',
      alt: 'Ibu tersenyum lembut saat bersepeda di pagi hari di tepi air dengan cahaya matahari hangat.',
      caption: 'Cahaya pagi yang selalu terasa tenang',
      variant: 'polaroid-tilt',
    },
    layout: 'letter-left',
    motionStyle: 'classic-lift',
  },
  {
    id: 'letter-02',
    number: '02',
    roman: 'II',
    title: 'Terima Kasih untuk Setiap Pengorbanan',
    salutation: 'Ibu yang selalu mendahulukan kami,',
    paragraphs: [
      'Dulu, waktu masih kecil, aku mengira semua hal baik di rumah terjadi begitu saja. Makanan yang selalu hangat, baju yang bersih, dan hari-hari yang berjalan lancar kuanggap hal biasa yang memang sudah semestinya ada. Baru setelah dewasa aku pelan-pelan sadar betapa banyak tenaga, waktu tidur, dan keinginan pribadi yang Ibu simpan sendiri demi melihatku tumbuh tanpa kekurangan.',
      'Banyak sekali lelah yang Ibu sembunyikan di balik senyum biasa saja. Ibu jarang mengeluh meski pundak Ibu sedang berat, dan lebih sering menanyakan kabarku daripada menceritakan rasa capek Ibu sendiri. Setiap kali aku melihat ke belakang, aku baru benar-benar memahami betapa besar hal yang telah Ibu relakan agar langkahku terasa lebih ringan.',
      'Terima kasih, Bu, untuk setiap pagi yang Ibu mulai lebih awal dan setiap malam yang Ibu akhiri paling terakhir. Semua pengorbanan Ibu yang dulu luput dari mataku, hari ini kusimpan baik-baik di hati sebagai utang budi yang tidak pernah kulupakan.'
    ],
    signature: 'Anakmu',
    handwrittenMargin: 'Untuk lelah yang sering Ibu simpan diam-diam.',
    photo: {
      src: '/images/photo-02.webp',
      width: 810,
      height: 1440,
      objectPosition: '50% 38%',
      alt: 'Potret dekat Ibu mengenakan helm dan masker saat menempuh perjalanan sehari-hari.',
      caption: 'Di balik perjalanan panjang yang jarang Ibu keluhkan',
      variant: 'linen-tuck',
    },
    layout: 'photo-left',
    motionStyle: 'gentle-slide',
  },
  {
    id: 'letter-03',
    number: '03',
    roman: 'III',
    title: 'Maaf untuk Semua Hal yang Belum Aku Mengerti',
    salutation: 'Ibu,',
    paragraphs: [
      'Di antara semua hal yang ingin kusampaikan hari ini, kata maaf adalah yang paling sering tertahan di tenggorokan. Aku tahu aku pernah bersikap keras kepala, merasa paling benar sendiri, dan membalas kekhawatiran Ibu dengan nada bicara yang tergesa atau terlalu dingin. Saat itu aku hanya sibuk dengan perasaanku sendiri tanpa sempat memikirkan bagaimana rasanya di hati Ibu.',
      'Maaf kalau aku pernah terlalu sibuk sampai lupa menanyakan kabar Ibu dengan sungguh-sungguh, atau menjawab pesan Ibu seadanya saja. Maaf juga untuk setiap kali sikapku membuat Ibu diam-diam kecewa atau bersedih, sementara Ibu tetap memilih memaafkanku bahkan sebelum aku sempat meminta maaf.',
      'Aku masih terus belajar menjadi anak yang lebih sabar dan lebih peka. Terima kasih karena Ibu tidak pernah menutup pintu hati Ibu untukku, bahkan pada hari-hari ketika aku belum cukup bijak untuk memahami betapa tulusnya setiap nasihat yang Ibu berikan.'
    ],
    signature: 'Anakmu',
    handwrittenMargin: 'Maaf untuk nada suara yang pernah terlalu keras.',
    photo: {
      src: '/images/photo-03.webp',
      width: 1084,
      height: 1440,
      objectPosition: '38% 58%',
      alt: 'Ibu berdiri di tepi pagar kayu memandang hamparan kawah pegunungan yang berkabut.',
      caption: 'Hati Ibu yang luas seperti pemandangan tenang ini',
      variant: 'corner-mounts',
    },
    layout: 'letter-left',
    motionStyle: 'tilted-unfold',
  },
  {
    id: 'letter-04',
    number: '04',
    roman: 'IV',
    title: 'Tangan yang Selalu Menjagaku',
    salutation: 'Ibu,',
    paragraphs: [
      'Kalau aku mengingat masa kecilku, salah satu hal yang paling jelas terbayang adalah tangan Ibu. Tangan yang dulu sabar menuntunku waktu kakiku masih sering goyah, yang cepat-cepat menyentuh dahiku setiap kali badanku mulai panas, dan yang langsung merengkuhku tiap kali aku pulang dengan mata sembab karena jatuh atau kecewa.',
      'Waktu berjalan dan sekarang tanganku sudah jauh lebih besar daripada dulu. Namun anehnya, setiap kali hidup terasa berat dan aku merasa bingung harus melangkah ke mana, yang paling kuinginkan tetaplah genggaman tangan Ibu. Ada rasa kuat yang tidak bisa kujelaskan setiap kali Ibu menepuk pundakku dan bilang semuanya akan baik-baik saja.',
      'Mungkin sekarang garis-garis lelah mulai tampak di tangan Ibu, dan setiap garis itu adalah jejak dari berapa banyak hal yang pernah Ibu kerjakan untuk melindungiku. Terima kasih, Bu, karena tangan itu tidak pernah lelah menjadi pegangan paling aman di hidupku.'
    ],
    signature: 'Anakmu',
    handwrittenMargin: 'Pegangan paling tenang dari kecil sampai hari ini.',
    photo: {
      src: '/images/photo-04.webp',
      width: 1084,
      height: 1440,
      objectPosition: '46% 56%',
      alt: 'Ibu merentangkan kedua tangan sambil tersenyum ceria di hadapan kawah pegunungan.',
      caption: 'Pelukan dan tangan yang selalu terbuka',
      variant: 'gallery-mat',
    },
    layout: 'letter-left',
    motionStyle: 'deep-reveal',
  },
  {
    id: 'letter-05',
    number: '05',
    roman: 'V',
    title: 'Rumah yang Selalu Bernama Ibu',
    salutation: 'Ibu,',
    paragraphs: [
      'Semakin jauh aku melangkah keluar, semakin aku paham bahwa rumah ternyata tidak ditentukan oleh tembok, atap, atau alamat di peta. Aku bisa berada di tempat yang sangat nyaman sekalipun, tetapi tetap merasa ada yang kurang kalau belum mendengar suara Ibu. Sebaliknya, tempat sesederhana apa pun akan langsung terasa teduh begitu ada Ibu di dalamnya.',
      'Suara Ibu yang memanggil dari ruang sebelah, perhatian kecil menanyakan apakah aku sudah makan, hingga cara Ibu menunggu kepulanganku di rumah adalah hal-hal yang diam-diam membentuk arti pulang di dalam kepalaku. Di dunia luar aku sering harus terlihat kuat dan rapi, tetapi di dekat Ibu aku selalu boleh kembali menjadi anak kecil yang boleh lelah dan bercerita apa adanya.',
      'Selama Ibu masih ada dan tersenyum menyambutku, aku tahu aku selalu punya tempat pulang yang paling hangat. Ke mana pun hidup membawaku pergi, rumahku akan selalu bernama Ibu.'
    ],
    signature: 'Anakmu',
    handwrittenMargin: 'Ke mana pun pergi, arah pulangku selalu Ibu.',
    photo: {
      src: '/images/photo-05.webp',
      width: 647,
      height: 1440,
      objectPosition: '50% 56%',
      alt: 'Ibu tersenyum bangga di dalam aula kampus dengan kerudung berwarna hijau muda.',
      caption: 'Senyum hangat yang selalu menjadi tempat pulang',
      variant: 'tall-keepsake',
    },
    layout: 'photo-left',
    motionStyle: 'classic-lift',
  },
  {
    id: 'letter-06',
    number: '06',
    roman: 'VI',
    title: 'Doa yang Tidak Pernah Berhenti',
    salutation: 'Ibu,',
    paragraphs: [
      'Ada banyak hari ketika aku berhasil melewati masalah yang tadinya terasa mustahil, atau lolos dari keadaan sulit dengan cara yang tidak kuduga. Dulu aku sempat mengira semua itu terjadi karena usahaku sendiri. Lama-kelamaan aku sadar, terlalu banyak kemudahan di hidupku yang sebenarnya adalah jawaban dari doa-doa Ibu yang tidak pernah putus.',
      'Bahkan ketika aku sedang jauh dan lupa mengabari, aku tahu namaku tetap ada di setiap sujud dan bisikan doa Ibu. Ibu memintakan kebaikan untukku tanpa pernah meminta balasan, mendoakan keselamatanku di setiap perjalanan, dan menitipkanku pada Tuhan pada saat tangan Ibu sendiri tidak bisa lagi menjangkauku dari dekat.',
      'Aku mungkin tidak pernah mendengar seluruh kalimat doa yang Ibu panjatkan di waktu sunyi. Tetapi aku merasakan hangatnya di setiap langkahku hari ini. Terima kasih, Bu, karena cinta Ibu selalu sampai lebih jauh daripada jarak yang memisahkan kita.'
    ],
    signature: 'Anakmu',
    handwrittenMargin: 'Doa yang menemaniku bahkan saat aku sedang jauh.',
    photo: {
      src: '/images/photo-06.webp',
      width: 960,
      height: 1280,
      objectPosition: '58% 42%',
      alt: 'Ibu tersenyum ramah di dalam perjalanan bus wisata bersama Bapak di belakangnya.',
      caption: 'Senyum tenang di setiap langkah perjalanan',
      variant: 'stack-peek',
    },
    layout: 'letter-left',
    motionStyle: 'gentle-slide',
  },
  {
    id: 'letter-07',
    number: '07',
    roman: 'VII',
    title: 'Waktu yang Terus Berjalan',
    salutation: 'Ibu,',
    paragraphs: [
      'Kadang aku terdiam sebentar saat melihat foto-foto lama, lalu membandingkannya dengan hari ini. Waktu ternyata berjalan jauh lebih cepat daripada yang aku kira. Aku bertambah dewasa, mulai punya urusan dan tanggung jawab sendiri, sementara tanpa kusadari usia Ibu juga ikut bertambah pelan-pelan di sampingku.',
      'Ada rasa haru sekaligus sedikit takut setiap kali menyadari betapa cepat tahun-tahun berlalu. Rasanya baru kemarin aku masih sering memanggil Ibu untuk hal-hal sepele, dan sekarang aku ingin sekali bisa memperlambat waktu supaya kesempatan kita berbincang, jalan bersama, dan tertawa tidak terlewat begitu saja oleh kesibukan.',
      'Walau banyak hal di sekitar kita berubah seiring usia, satu hal yang tidak pernah berkurang sedikit pun adalah betapa aku masih sangat membutuhkan Ibu. Kasih sayang Ibu tetap menjadi hal paling berharga yang pernah kumiliki, dan aku ingin lebih sering hadir di sisi Ibu selagi waktu masih memberi kita banyak hari bersama.'
    ],
    signature: 'Anakmu',
    handwrittenMargin: 'Semoga waktu memberi kita lebih banyak hari tenang.',
    photo: {
      src: '/images/photo-07.webp',
      width: 1080,
      height: 1440,
      objectPosition: '50% 42%',
      alt: 'Ibu dan Bapak berfoto bersama di luar ruangan saat berwisata dengan kacamata hitam dan topi.',
      caption: 'Tawa ringan di tengah perjalanan waktu',
      variant: 'archival-vignette',
    },
    layout: 'photo-left',
    motionStyle: 'tilted-unfold',
  },
  {
    id: 'letter-08',
    number: '08',
    roman: 'VIII',
    title: 'Hal-Hal Kecil yang Kini Kurindukan',
    salutation: 'Ibu,',
    paragraphs: [
      'Lucu rasanya ketika menyadari bahwa hal-hal yang paling sering membuatku rindu ternyata adalah kebiasaan sehari-hari yang dulu kuanggap biasa saja. Aroma masakan Ibu yang menyebar dari dapur, suara panggilan Ibu dari kejauhan saat aku terlalu lama di kamar, atau obrolan santai sambil duduk bersama tanpa topik yang penting sekali.',
      'Dulu, nasihat yang Ibu ulang beberapa kali kadang membuatku merasa sudah hafal sebelum Ibu selesai bicara. Sekarang justru kalimat-kalimat sederhana seperti sudah makan belum, hati-hati di jalan, atau jangan tidur terlalu malam itulah yang paling sering kucari ketika hari terasa sepi dan melelahkan.',
      'Ternyata kebahagiaan paling besar di rumah memang selalu bersembunyi di hal-hal kecil yang Ibu lakukan dengan penuh perhatian setiap hari. Semua kebiasaan sederhana bersama Ibu itu tidak pernah benar-benar kecil bagiku, karena dari sanalah kenangan paling hangat dalam hidupku berasal.'
    ],
    signature: 'Anakmu',
    handwrittenMargin: 'Hal-hal sederhana yang rasanya paling mahal.',
    photo: {
      src: '/images/photo-08.webp',
      width: 1440,
      height: 1080,
      objectPosition: '50% 46%',
      alt: 'Ibu dan Bapak tersenyum berdampingan di depan Teras Malioboro saat berjalan santai bersama.',
      caption: 'Momen sederhana yang selalu ingin diulang',
      variant: 'landscape-postcard',
    },
    layout: 'landscape-crown',
    motionStyle: 'deep-reveal',
  },
  {
    id: 'letter-09',
    number: '09',
    roman: 'IX',
    title: 'Aku Mungkin Belum Bisa Membalas Semuanya',
    salutation: 'Ibu,',
    paragraphs: [
      'Ada kalanya aku merasa segala hal yang sudah kulakukan sampai hari ini masih sangat kecil jika dibandingkan dengan seluruh kebaikan yang Ibu berikan sejak aku lahir. Aku tahu tidak ada hadiah, benda, atau ucapan apa pun di dunia ini yang benar-benar sanggup menukar waktu, tenaga, dan kasih sayang Ibu selama bertahun-tahun.',
      'Aku mungkin belum selalu bisa mewujudkan semua hal besar yang pernah kuimpikan untuk Ibu. Tetapi aku ingin Ibu tahu bahwa setiap kali aku berusaha keras menjalani hariku, salah satu alasan terbesarnya adalah karena aku ingin melihat Ibu tenang, tersenyum bangga, dan tidak lagi harus memikirkan banyak hal berat sendirian.',
      'Selama aku masih punya tenaga, aku akan terus berusaha menjaga Ibu, mendengarkan cerita Ibu dengan lebih sabar, dan membalas kebaikan Ibu lewat hal-hal nyata yang bisa membuat hari tua Ibu terasa lebih ringan dan penuh kebahagiaan.'
    ],
    signature: 'Anakmu',
    handwrittenMargin: 'Untuk setiap usaha kecil demi melihat Ibu tersenyum.',
    photo: {
      src: '/images/photo-09.webp',
      width: 1080,
      height: 1440,
      objectPosition: '54% 42%',
      alt: 'Ibu tersenyum hangat di teras rumah kayu pada sore hari bersama Bapak di sampingnya.',
      caption: 'Sore yang hangat di beranda bersama keluarga',
      variant: 'scrapbook-overlap',
    },
    layout: 'letter-left',
    motionStyle: 'classic-lift',
  },
  {
    id: 'letter-10',
    number: '10',
    roman: 'X',
    title: 'Selamat Hari Ibu, Cintaku Selamanya',
    salutation: 'Ibu tercinta,',
    paragraphs: [
      'Sampai di surat terakhir ini, masih ada begitu banyak rasa syukur yang rasanya tidak akan cukup dituliskan di atas kertas mana pun. Terima kasih karena sudah mencintaiku dengan cara yang paling sabar, paling tulus, dan tidak pernah meminta syarat apa pun. Terima kasih sudah tetap berdiri di sisiku pada hari-hari bahagiaku maupun pada saat aku merasa paling rapuh.',
      'Doaku untuk Ibu setiap hari sangat sederhana. Semoga Ibu selalu diberi kesehatan yang baik, hati yang lapang, dan umur panjang yang dipenuhi hari-hari tenang tanpa banyak kekhawatiran. Aku ingin terus punya waktu untuk menemani Ibu, duduk mengobrol pelan-pelan, dan memastikan Ibu selalu merasa disayangi sebagaimana Ibu menyayangiku sejak dulu.',
      'Jangan pernah ragu bahwa kehadiran Ibu adalah anugerah terbesar dalam hidupku. Aku berjanji akan terus menjaga dan mencintai Ibu sepanjang hayatku.'
    ],
    closingHighlight:
      'Selamat Hari Ibu, Bu. Jika suatu hari aku memiliki kesempatan untuk memilih kembali, aku tetap ingin terlahir sebagai anakmu.',
    signature: 'Anakmu',
    handwrittenMargin: 'Cintaku untuk Ibu, hari ini dan seterusnya.',
    photo: {
      src: '/images/photo-10.webp',
      width: 1080,
      height: 1440,
      objectPosition: '46% 45%',
      alt: 'Ibu tersenyum damai di dalam mobil dalam perjalanan bersama Bapak.',
      caption: 'Selalu menjadi cintaku yang paling teduh',
      variant: 'heirloom-finale',
    },
    layout: 'photo-left',
    motionStyle: 'ceremonial-open',
  },
];
