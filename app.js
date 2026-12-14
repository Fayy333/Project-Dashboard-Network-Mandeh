/**
 * ==========================================================================
 * APP.JS - Logika Dashboard Monitoring Jaringan KKN UGM Mandeh & Sei Nyalo
 * Fitur: 
 * - CRUD Lengkap (Tambah, Edit, Hapus Log Data)
 * - Pemetaan Menara / Tower BTS & Radius Jangkauan (Tower Merah Putih, dll)
 * - Google Earth 3D Deep Pin & Koordinat GPS Akurat
 * - Visualisasi Leaflet & Chart.js Multi-Layer
 * ==========================================================================
 */

// GENERATED FROM Telkomsel_2026.08.04_17.56.09.txt (G-NetTrack Pro Drive Test)
const INITIAL_DEMO_DATA = [
    {
        "id":  1,
        "timestamp":  "2026-08-04 17:57",
        "location":  "KM 0-1: Pusat Kawasan Mandeh (Start)",
        "operator":  "Telkomsel",
        "lat":  -1.192944,
        "lng":  100.430115,
        "rsrp":  -82.4,
        "rsrq":  -8.7,
        "sinr":  15,
        "download":  0.36,
        "upload":  0.27,
        "latency":  null,
        "ta":  5,
        "band":  "L1 (2100 MHz)",
        "nodeCell":  "eNB 664304/CID 13",
        "noServicePct":  0,
        "terrain":  "Sampel n=74 | eNB 664304/CID 13 | Band L1 (2100 MHz) | Elevasi 5.3m | TA 5 (~390m)"
    },
    {
        "id":  2,
        "timestamp":  "2026-08-04 17:59",
        "location":  "KM 1-2: Jalan Utama Mandeh Timur",
        "operator":  "Telkomsel",
        "lat":  -1.191785,
        "lng":  100.422709,
        "rsrp":  -89.6,
        "rsrq":  -10.9,
        "sinr":  15,
        "download":  0.18,
        "upload":  0.08,
        "latency":  null,
        "ta":  3,
        "band":  "L1 (2100 MHz)",
        "nodeCell":  "eNB 664304/CID 23",
        "noServicePct":  0,
        "terrain":  "Sampel n=72 | eNB 664304/CID 23 | Band L1 (2100 MHz) | Elevasi 21.9m | TA 3 (~234m)"
    },
    {
        "id":  3,
        "timestamp":  "2026-08-04 18:01",
        "location":  "KM 2-3: Ruas Perbukitan Mandeh",
        "operator":  "Telkomsel",
        "lat":  -1.196882,
        "lng":  100.417496,
        "rsrp":  -87.3,
        "rsrq":  -9.8,
        "sinr":  15,
        "download":  0.28,
        "upload":  0.13,
        "latency":  null,
        "ta":  11,
        "band":  "L1 (2100 MHz)",
        "nodeCell":  "eNB 664304/CID 23",
        "noServicePct":  0,
        "terrain":  "Sampel n=66 | eNB 664304/CID 23 | Band L1 (2100 MHz) | Elevasi 18.6m | TA 11 (~858m)"
    },
    {
        "id":  4,
        "timestamp":  "2026-08-04 18:03",
        "location":  "KM 3-4: Transisi Pinang Nyalo Selatan",
        "operator":  "Telkomsel",
        "lat":  -1.195577,
        "lng":  100.409886,
        "rsrp":  -106.2,
        "rsrq":  -9.7,
        "sinr":  9.1,
        "download":  0.18,
        "upload":  0.17,
        "latency":  null,
        "ta":  33,
        "band":  "L1 (2100 MHz)",
        "nodeCell":  "eNB 664191/CID 33",
        "noServicePct":  0,
        "terrain":  "Sampel n=77 | eNB 664191/CID 33 | Band L1 (2100 MHz) | Elevasi 8.3m | TA 33 (~2574m)"
    },
    {
        "id":  5,
        "timestamp":  "2026-08-04 18:05",
        "location":  "KM 4-5: Lembah Pesisir Tengah",
        "operator":  "Telkomsel",
        "lat":  -1.192742,
        "lng":  100.401717,
        "rsrp":  -95.7,
        "rsrq":  -9.1,
        "sinr":  8,
        "download":  0.04,
        "upload":  0.07,
        "latency":  null,
        "ta":  24,
        "band":  "L1 (2100 MHz)",
        "nodeCell":  "eNB 664303/CID 13",
        "noServicePct":  0,
        "terrain":  "Sampel n=71 | eNB 664303/CID 13 | Band L1 (2100 MHz) | Elevasi 17.8m | TA 24 (~1872m)"
    },
    {
        "id":  6,
        "timestamp":  "2026-08-04 18:07",
        "location":  "KM 5-6: Ruas Tengah Teluk Mandeh",
        "operator":  "Telkomsel",
        "lat":  -1.186577,
        "lng":  100.403336,
        "rsrp":  -97.7,
        "rsrq":  -8.7,
        "sinr":  8,
        "download":  0.24,
        "upload":  0.34,
        "latency":  null,
        "ta":  11,
        "band":  "L1 (2100 MHz)",
        "nodeCell":  "eNB 664303/CID 13",
        "noServicePct":  0,
        "terrain":  "Sampel n=70 | eNB 664303/CID 13 | Band L1 (2100 MHz) | Elevasi 14.9m | TA 11 (~858m)"
    },
    {
        "id":  7,
        "timestamp":  "2026-08-04 18:08",
        "location":  "KM 6-7: Tikungan Pesisir Tengah",
        "operator":  "Telkomsel",
        "lat":  -1.180991,
        "lng":  100.407862,
        "rsrp":  -104.4,
        "rsrq":  -9.3,
        "sinr":  9.8,
        "download":  5.74,
        "upload":  0.34,
        "latency":  null,
        "ta":  14,
        "band":  "L1 (2100 MHz)",
        "nodeCell":  "eNB 664303/CID 13",
        "noServicePct":  0,
        "terrain":  "Sampel n=70 | eNB 664303/CID 13 | Band L1 (2100 MHz) | Elevasi 4.8m | TA 14 (~1092m)"
    },
    {
        "id":  8,
        "timestamp":  "2026-08-04 18:12",
        "location":  "KM 7-8: Ruas Pinang Nyalo",
        "operator":  "Telkomsel",
        "lat":  -1.1796,
        "lng":  100.403825,
        "rsrp":  -98.8,
        "rsrq":  -8.8,
        "sinr":  11,
        "download":  0.07,
        "upload":  0.03,
        "latency":  null,
        "ta":  12,
        "band":  "L1 (2100 MHz)",
        "nodeCell":  "eNB 664303/CID 13",
        "noServicePct":  0,
        "terrain":  "Sampel n=87 | eNB 664303/CID 13 | Band L1 (2100 MHz) | Elevasi 1.9m | TA 12 (~936m)"
    },
    {
        "id":  9,
        "timestamp":  "2026-08-04 18:17",
        "location":  "KM 8-9: Jalan Lingkar Pinang Nyalo",
        "operator":  "Telkomsel",
        "lat":  -1.17943,
        "lng":  100.405233,
        "rsrp":  -100.8,
        "rsrq":  -9.2,
        "sinr":  11,
        "download":  0.28,
        "upload":  0.14,
        "latency":  null,
        "ta":  12,
        "band":  "L1 (2100 MHz)",
        "nodeCell":  "eNB 664303/CID 13",
        "noServicePct":  0,
        "terrain":  "Sampel n=80 | eNB 664303/CID 13 | Band L1 (2100 MHz) | Elevasi 2.8m | TA 12 (~936m)"
    },
    {
        "id":  10,
        "timestamp":  "2026-08-04 18:20",
        "location":  "KM 9-10: Perbukitan Pinang Nyalo",
        "operator":  "Telkomsel",
        "lat":  -1.177652,
        "lng":  100.401232,
        "rsrp":  -103.3,
        "rsrq":  -10,
        "sinr":  9.3,
        "download":  0.07,
        "upload":  0.03,
        "latency":  null,
        "ta":  11,
        "band":  "L1 (2100 MHz)",
        "nodeCell":  "eNB 664303/CID 13",
        "noServicePct":  0,
        "terrain":  "Sampel n=73 | eNB 664303/CID 13 | Band L1 (2100 MHz) | Elevasi 10.3m | TA 11 (~858m)"
    },
    {
        "id":  11,
        "timestamp":  "2026-08-04 18:22",
        "location":  "KM 10-11: Dekat Sel Dominan (eNB 664303)",
        "operator":  "Telkomsel",
        "lat":  -1.179257,
        "lng":  100.393094,
        "rsrp":  -79.2,
        "rsrq":  -8.6,
        "sinr":  5,
        "download":  0.11,
        "upload":  0.18,
        "latency":  null,
        "ta":  4,
        "band":  "L1 (2100 MHz)",
        "nodeCell":  "eNB 664303/CID 13",
        "noServicePct":  0,
        "terrain":  "Sampel n=73 | eNB 664303/CID 13 | Band L1 (2100 MHz) | Elevasi 16.5m | TA 4 (~312m)"
    },
    {
        "id":  12,
        "timestamp":  "2026-08-04 18:24",
        "location":  "KM 11-12: Penurunan Sebelum Blankspot",
        "operator":  "Telkomsel",
        "lat":  -1.180582,
        "lng":  100.385335,
        "rsrp":  -101.7,
        "rsrq":  -9.7,
        "sinr":  3.6,
        "download":  0.23,
        "upload":  0.13,
        "latency":  null,
        "ta":  14,
        "band":  "L1 (2100 MHz)",
        "nodeCell":  "eNB 664303/CID 33",
        "noServicePct":  0,
        "terrain":  "Sampel n=80 | eNB 664303/CID 33 | Band L1 (2100 MHz) | Elevasi 18.5m | TA 14 (~1092m)"
    },
    {
        "id":  13,
        "timestamp":  "2026-08-04 18:26",
        "location":  "KM 12-13: Ruas Sungai Nyalo (Blankspot Awal)",
        "operator":  "Telkomsel",
        "lat":  -1.17414,
        "lng":  100.386193,
        "rsrp":  -117.8,
        "rsrq":  -7.5,
        "sinr":  0.2,
        "download":  0.96,
        "upload":  0.99,
        "latency":  null,
        "ta":  38,
        "band":  "2G/No Service",
        "nodeCell":  "eNB 664191/CID 33",
        "noServicePct":  59.7,
        "terrain":  "Sampel n=67 | eNB 664191/CID 33 | Band 2G/No Service | Elevasi 28.3m | TA 38 (~2964m) | Tanpa Layanan: 59.7%"
    },
    {
        "id":  14,
        "timestamp":  "2026-08-04 18:28",
        "location":  "KM 13-14: Ruas Sungai Nyalo (Blankspot Lanjut)",
        "operator":  "Telkomsel",
        "lat":  -1.167339,
        "lng":  100.381809,
        "rsrp":  -111.8,
        "rsrq":  -3.4,
        "sinr":  0,
        "download":  1.14,
        "upload":  1.16,
        "latency":  null,
        "ta":  13,
        "band":  "2G/No Service",
        "nodeCell":  "eNB 664191/CID 33",
        "noServicePct":  57.1,
        "terrain":  "Sampel n=77 | eNB 664191/CID 33 | Band 2G/No Service | Elevasi 1m | TA 13 (~1014m) | Tanpa Layanan: 57.1%"
    },
    {
        "id":  15,
        "timestamp":  "2026-08-04 18:30",
        "location":  "KM 14-15: Ruas Barat Laut (eNB 67094)",
        "operator":  "Telkomsel",
        "lat":  -1.160043,
        "lng":  100.383942,
        "rsrp":  -111.4,
        "rsrq":  -9.1,
        "sinr":  8.5,
        "download":  2.34,
        "upload":  1.3,
        "latency":  null,
        "ta":  21,
        "band":  "L3 (1800 MHz)",
        "nodeCell":  "eNB 67094/CID 21",
        "noServicePct":  0,
        "terrain":  "Sampel n=87 | eNB 67094/CID 21 | Band L3 (1800 MHz) | Elevasi 11.9m | TA 21 (~1638m)"
    },
    {
        "id":  16,
        "timestamp":  "2026-08-04 18:32",
        "location":  "KM 15-16: Perbukitan Sungai Nyalo Barat",
        "operator":  "Telkomsel",
        "lat":  -1.151927,
        "lng":  100.385202,
        "rsrp":  -123.1,
        "rsrq":  -14.5,
        "sinr":  -0.5,
        "download":  1.29,
        "upload":  1.26,
        "latency":  null,
        "ta":  19,
        "band":  "L3 (1800 MHz)",
        "nodeCell":  "eNB 67094/CID 21",
        "noServicePct":  0,
        "terrain":  "Sampel n=78 | eNB 67094/CID 21 | Band L3 (1800 MHz) | Elevasi 13.5m | TA 19 (~1482m)"
    },
    {
        "id":  17,
        "timestamp":  "2026-08-04 18:34",
        "location":  "KM 16-17: Permukiman Sungai Nyalo",
        "operator":  "Telkomsel",
        "lat":  -1.146421,
        "lng":  100.385473,
        "rsrp":  -110.1,
        "rsrq":  -10.2,
        "sinr":  9.3,
        "download":  1.5,
        "upload":  1.36,
        "latency":  null,
        "ta":  14,
        "band":  "L1 (2100 MHz)",
        "nodeCell":  "eNB 620094/CID 23",
        "noServicePct":  0,
        "terrain":  "Sampel n=76 | eNB 620094/CID 23 | Band L1 (2100 MHz) | Elevasi 18.3m | TA 14 (~1092m)"
    },
    {
        "id":  18,
        "timestamp":  "2026-08-04 18:35",
        "location":  "KM 17-17.6: Ujung Ruas Sungai Nyalo (Finish)",
        "operator":  "Telkomsel",
        "lat":  -1.143213,
        "lng":  100.380093,
        "rsrp":  -103.1,
        "rsrq":  -8.8,
        "sinr":  11.1,
        "download":  1.02,
        "upload":  1.02,
        "latency":  null,
        "ta":  14,
        "band":  "L1 (2100 MHz)",
        "nodeCell":  "eNB 620094/CID 23",
        "noServicePct":  0,
        "terrain":  "Sampel n=39 | eNB 620094/CID 23 | Band L1 (2100 MHz) | Elevasi 0.5m | TA 14 (~1092m)"
    }
];

const DRIVE_TEST_ROUTE = [[-1.19469,100.43405,-73,"4G"],[-1.194311,100.433694,-78,"4G"],[-1.194373,100.432971,-89,"4G"],[-1.19428,100.43238,-88,"4G"],[-1.193808,100.431771,-85,"4G"],[-1.193556,100.431195,-79,"4G"],[-1.193307,100.430688,-67,"4G"],[-1.193065,100.430268,-89,"4G"],[-1.192739,100.429896,-94,"4G"],[-1.19238,100.429564,-78,"4G"],[-1.19202,100.429184,-77,"4G"],[-1.191559,100.428691,-80,"4G"],[-1.191283,100.42825,-93,"4G"],[-1.19093,100.427797,-85,"4G"],[-1.190745,100.42714,-77,"4G"],[-1.191041,100.426529,-91,"4G"],[-1.191604,100.426056,-92,"4G"],[-1.192053,100.425553,-100,"4G"],[-1.192111,100.42494,-106,"4G"],[-1.192156,100.424445,-106,"4G"],[-1.192247,100.424054,-84,"4G"],[-1.191971,100.423308,-84,"4G"],[-1.191785,100.422709,-92,"4G"],[-1.192257,100.422184,-87,"4G"],[-1.192693,100.421985,-97,"4G"],[-1.193301,100.421857,-85,"4G"],[-1.193673,100.421388,-82,"4G"],[-1.193845,100.420844,-76,"4G"],[-1.194173,100.4203,-77,"4G"],[-1.194718,100.420198,-84,"4G"],[-1.195218,100.419905,-67,"4G"],[-1.195555,100.419376,-80,"4G"],[-1.196202,100.41888,-72,"4G"],[-1.196585,100.418248,-74,"4G"],[-1.197229,100.417843,-76,"4G"],[-1.197367,100.417498,-81,"4G"],[-1.196778,100.417441,-95,"4G"],[-1.196564,100.416688,-97,"4G"],[-1.197061,100.415991,-96,"4G"],[-1.196806,100.415344,-100,"4G"],[-1.196632,100.414727,-98,"4G"],[-1.196679,100.414223,-101,"4G"],[-1.196782,100.413731,-97,"4G"],[-1.196876,100.413254,-103,"4G"],[-1.196924,100.412777,-107,"4G"],[-1.196919,100.412315,-102,"4G"],[-1.197066,100.411764,-100,"4G"],[-1.196961,100.411176,-104,"4G"],[-1.196378,100.410924,-124,"4G"],[-1.195931,100.410583,-114,"4G"],[-1.195577,100.409886,-115,"4G"],[-1.195181,100.40927,-110,"4G"],[-1.194965,100.408864,-105,"4G"],[-1.194922,100.408331,-104,"4G"],[-1.194905,100.407831,-105,"4G"],[-1.194805,100.407352,-97,"4G"],[-1.194337,100.406767,-107,"4G"],[-1.194234,100.40622,-108,"4G"],[-1.194283,100.405705,-105,"4G"],[-1.194359,100.405113,-98,"4G"],[-1.194137,100.404431,-96,"4G"],[-1.193716,100.403704,-105,"4G"],[-1.193479,100.402954,-91,"4G"],[-1.193295,100.402423,-91,"4G"],[-1.193122,100.402047,-96,"4G"],[-1.192589,100.401672,-94,"4G"],[-1.19191,100.401382,-98,"4G"],[-1.191372,100.401189,-96,"4G"],[-1.19086,100.40101,-93,"4G"],[-1.190361,100.400888,-94,"4G"],[-1.189633,100.400832,-98,"4G"],[-1.189162,100.400486,-103,"4G"],[-1.188734,100.400222,-100,"4G"],[-1.188075,100.400218,-112,"4G"],[-1.187713,100.400902,-98,"4G"],[-1.187454,100.401657,-97,"4G"],[-1.187413,100.402138,-96,"4G"],[-1.187249,100.402593,-100,"4G"],[-1.186945,100.403032,-87,"4G"],[-1.186577,100.403336,-98,"4G"],[-1.186041,100.403485,-105,"4G"],[-1.185254,100.403657,-94,"4G"],[-1.184666,100.403175,-101,"4G"],[-1.183972,100.402916,-83,"4G"],[-1.183427,100.40291,-96,"4G"],[-1.182759,100.403062,-103,"4G"],[-1.182242,100.403557,-100,"4G"],[-1.181867,100.403851,-105,"4G"],[-1.181644,100.404342,-111,"4G"],[-1.181286,100.405033,-107,"4G"],[-1.181082,100.405538,-96,"4G"],[-1.181022,100.406356,-93,"4G"],[-1.181143,100.407124,-108,"4G"],[-1.180991,100.407862,-110,"4G"],[-1.180293,100.408076,-104,"4G"],[-1.179709,100.408469,-108,"4G"],[-1.179235,100.40845,-108,"4G"],[-1.179022,100.408018,-101,"4G"],[-1.17907,100.407443,-105,"4G"],[-1.179252,100.406945,-105,"4G"],[-1.179367,100.406423,-100,"4G"],[-1.17916,100.40603,-104,"4G"],[-1.178661,100.405996,-109,"4G"],[-1.178824,100.405749,-102,"4G"],[-1.179161,100.406038,-102,"4G"],[-1.179391,100.405732,-86,"4G"],[-1.179475,100.405193,-92,"4G"],[-1.179546,100.404691,-93,"4G"],[-1.179614,100.404167,-100,"4G"],[-1.179627,100.403622,-104,"4G"],[-1.179804,100.403139,-98,"4G"],[-1.18005,100.402679,-100,"4G"],[-1.18006,100.402152,-95,"4G"],[-1.180083,100.401624,-97,"4G"],[-1.180448,100.401192,-101,"4G"],[-1.180894,100.400928,-100,"4G"],[-1.180895,100.40093,-93,"4G"],[-1.180476,100.40115,-96,"4G"],[-1.180059,100.401581,-104,"4G"],[-1.180019,100.402093,-100,"4G"],[-1.180015,100.402567,-100,"4G"],[-1.179823,100.403006,-102,"4G"],[-1.179644,100.403463,-107,"4G"],[-1.179564,100.404003,-108,"4G"],[-1.179525,100.404506,-95,"4G"],[-1.179468,100.405012,-94,"4G"],[-1.179401,100.405515,-93,"4G"],[-1.179351,100.406007,-89,"4G"],[-1.179325,100.406521,-98,"4G"],[-1.179202,100.407045,-104,"4G"],[-1.178958,100.407321,-105,"4G"],[-1.178571,100.406705,-110,"4G"],[-1.178247,100.406049,-104,"4G"],[-1.178179,100.405278,-96,"4G"],[-1.178187,100.404786,-108,"4G"],[-1.178212,100.404282,-101,"4G"],[-1.178249,100.403818,-103,"4G"],[-1.178351,100.403342,-98,"4G"],[-1.178479,100.402872,-99,"4G"],[-1.178326,100.402217,-78,"4G"],[-1.177834,100.40165,-98,"4G"],[-1.177549,100.400941,-106,"4G"],[-1.177394,100.400202,-112,"4G"],[-1.17745,100.399624,-109,"4G"],[-1.177773,100.399021,-117,"4G"],[-1.178083,100.398537,-115,"4G"],[-1.178743,100.398171,-108,"4G"],[-1.179171,100.397786,-100,"4G"],[-1.179343,100.397117,-84,"4G"],[-1.179077,100.396658,-86,"4G"],[-1.178688,100.39602,-89,"4G"],[-1.178679,100.395489,-93,"4G"],[-1.178798,100.394904,-73,"4G"],[-1.179,100.394459,-70,"4G"],[-1.179265,100.39397,-77,"4G"],[-1.179279,100.39326199999999,-76,"4G"],[-1.17912,100.392653,-82,"4G"],[-1.179082,100.391985,-82,"4G"],[-1.179474,100.391619,-75,"4G"],[-1.179735,100.391141,-78,"4G"],[-1.179997,100.390641,-69,"4G"],[-1.180419,100.390045,-68,"4G"],[-1.180787,100.389529,-89,"4G"],[-1.181068,100.389131,-76,"4G"],[-1.181499,100.388467,-69,"4G"],[-1.181571,100.387961,-74,"4G"],[-1.181914,100.387584,-67,"4G"],[-1.182014,100.387003,-74,"4G"],[-1.181852,100.386351,-87,"4G"],[-1.181483,100.385819,-95,"4G"],[-1.180933,100.385471,-98,"4G"],[-1.180375,100.385439,-117,"4G"],[-1.180124,100.38566,-134,"4G"],[-1.179761,100.385755,-123,"4G"],[-1.179176,100.385775,-122,"4G"],[-1.178598,100.385742,-123,"4G"],[-1.178066,100.385937,-124,"4G"],[-1.177589,100.386012,-128,"4G"],[-1.177125,100.385874,-109,"2G"],[-1.176494,100.386033,-109,"2G"],[-1.176216,100.386533,-109,"2G"],[-1.17598,100.387102,-113,"2G"],[-1.175485,100.387469,-120,"4G"],[-1.174668,100.387413,-128,"4G"],[-1.174488,100.387011,-200,"--"],[-1.17442,100.38689,-200,"--"],[-1.174333,100.386768,-200,"--"],[-1.174247,100.386641,-200,"--"],[-1.174178,100.386495,-200,"--"],[-1.174141,100.386341,-200,"--"],[-1.17414,100.386193,-200,"--"],[-1.174156,100.386075,-200,"--"],[-1.174167,100.385982,-200,"--"],[-1.174158,100.385875,-200,"--"],[-1.174132,100.385757,-200,"--"],[-1.174099,100.385658,-200,"--"],[-1.174059,100.385544,-200,"--"],[-1.174031,100.385456,-200,"--"],[-1.174006,100.385351,-200,"--"],[-1.173977,100.385233,-200,"--"],[-1.173946,100.385111,-200,"--"],[-1.173912,100.384984,-200,"--"],[-1.173876,100.384847,-200,"--"],[-1.173829,100.384697,-200,"--"],[-1.173767,100.384545,-200,"--"],[-1.173676,100.384394,-200,"--"],[-1.173572,100.384249,-200,"--"],[-1.173513,100.384179,-200,"--"],[-1.173454,100.384107,-200,"--"],[-1.173336,100.383974,-200,"--"],[-1.17322,100.383875,-200,"--"],[-1.173075,100.383819,-200,"--"],[-1.17294,100.383794,-200,"--"],[-1.172804,100.383783,-200,"--"],[-1.172666,100.383779,-200,"--"],[-1.172534,100.383765,-200,"--"],[-1.17239,100.383742,-200,"--"],[-1.172237,100.383716,-200,"--"],[-1.172075,100.383681,-200,"--"],[-1.171909,100.38364,-200,"--"],[-1.171747,100.383604,-200,"--"],[-1.171582,100.383571,-200,"--"],[-1.171406,100.383566,-200,"--"],[-1.171312,100.383576,-200,"--"],[-1.171221,100.383588,-200,"--"],[-1.171125,100.383599,-200,"--"],[-1.171031,100.383614,-200,"--"],[-1.170935,100.383625,-200,"--"],[-1.170761,100.383642,-200,"--"],[-1.170597,100.383637,-200,"--"],[-1.170457,100.383586,-200,"--"],[-1.170362,100.383473,-200,"--"],[-1.17028,100.383336,-200,"--"],[-1.170187,100.383191,-200,"--"],[-1.170133,100.383118,-200,"--"],[-1.170074,100.38304,-200,"--"],[-1.170013,100.382963,-200,"--"],[-1.16995,100.382886,-200,"--"],[-1.169892,100.382808,-200,"--"],[-1.169796,100.382662,-200,"--"],[-1.169718,100.382522,-200,"--"],[-1.169618,100.382406,-200,"--"],[-1.169484,100.382313,-200,"--"],[-1.169332,100.382247,-200,"--"],[-1.169154,100.382208,-200,"--"],[-1.169061,100.382193,-200,"--"],[-1.168963,100.382177,-200,"--"],[-1.168865,100.382162,-200,"--"],[-1.168763,100.382147,-200,"--"],[-1.168659,100.382136,-200,"--"],[-1.168557,100.382121,-200,"--"],[-1.168451,100.382102,-200,"--"],[-1.168348,100.382088,-200,"--"],[-1.168243,100.382071,-200,"--"],[-1.168142,100.382054,-200,"--"],[-1.168041,100.382039,-200,"--"],[-1.167948,100.382021,-200,"--"],[-1.167859,100.382002,-200,"--"],[-1.167687,100.381948,-200,"--"],[-1.167602,100.381911,-200,"--"],[-1.167517,100.381874,-200,"--"],[-1.16743,100.381839,-200,"--"],[-1.167339,100.381809,-200,"--"],[-1.167244,100.381781,-200,"--"],[-1.167143,100.381754,-200,"--"],[-1.16704,100.381726,-200,"--"],[-1.166934,100.381703,-200,"--"],[-1.166835,100.381683,-200,"--"],[-1.166835,100.381683,-120,"4G"],[-1.166551,100.38164,-128,"4G"],[-1.165903,100.381828,-109,"2G"],[-1.165067,100.381789,-113,"2G"],[-1.164527,100.381491,-109,"2G"],[-1.164254,100.381126,-103,"2G"],[-1.163646,100.381118,-103,"2G"],[-1.163131,100.381539,-99,"2G"],[-1.162455,100.381976,-99,"2G"],[-1.16203,100.38217,-93,"2G"],[-1.161621,100.382348,-111,"4G"],[-1.160926,100.382533,-107,"4G"],[-1.160577,100.38267,-113,"4G"],[-1.160385,100.383082,-110,"4G"],[-1.160277,100.383519,-114,"4G"],[-1.160043,100.383942,-118,"4G"],[-1.159764,100.384486,-111,"4G"],[-1.159163,100.385125,-117,"4G"],[-1.158754,100.385354,-118,"4G"],[-1.158511,100.385502,-118,"4G"],[-1.158086,100.385659,-110,"4G"],[-1.157607,100.385749,-112,"4G"],[-1.157222,100.385824,-126,"4G"],[-1.156847,100.385908,-117,"4G"],[-1.156369,100.386174,-124,"4G"],[-1.155687,100.385809,-122,"4G"],[-1.155175,100.38541,-123,"4G"],[-1.15449,100.385094,-118,"4G"],[-1.15405,100.385047,-121,"4G"],[-1.153425,100.385046,-118,"4G"],[-1.152747,100.385094,-126,"4G"],[-1.152235,100.385154,-126,"4G"],[-1.151615,100.385238,-125,"4G"],[-1.151167,100.385327,-122,"4G"],[-1.150769,100.385489,-122,"4G"],[-1.150352,100.385918,-120,"4G"],[-1.150168,100.386159,-120,"4G"],[-1.149696,100.38642,-130,"4G"],[-1.149138,100.386696,-119,"4G"],[-1.148758,100.386933,-115,"4G"],[-1.148241,100.387193,-126,"4G"],[-1.148001,100.387605,-117,"4G"],[-1.147455,100.387986,-106,"4G"],[-1.147035,100.387485,-114,"4G"],[-1.146814,100.386993,-117,"4G"],[-1.146749,100.386511,-118,"4G"],[-1.146871,100.385764,-117,"4G"],[-1.146421,100.385473,-112,"4G"],[-1.145954,100.385072,-108,"4G"],[-1.145809,100.384544,-95,"4G"],[-1.145646,100.383938,-95,"4G"],[-1.145391,100.383318,-100,"4G"],[-1.145194,100.382644,-110,"4G"],[-1.145,100.382048,-116,"4G"],[-1.144743,100.381831,-120,"4G"],[-1.144386,100.381418,-113,"4G"],[-1.144271,100.380671,-109,"4G"],[-1.144246,100.380149,-108,"4G"],[-1.143532,100.38003,-100,"4G"],[-1.142717,100.380083,-102,"4G"],[-1.141904,100.380011,-100,"4G"],[-1.141783,100.380038,-104,"4G"],[-1.142408,100.380084,-99,"4G"],[-1.142541,100.380096,-104,"4G"]];
// 2. DATASET SITE BTS TELKOMSEL, ZONA BLANKSPOT & KANDIDAT SITE (BERDASARKAN RISET DRIVE TEST & DEMNAS)
const BTS_TOWERS = [{
        id: "bts-pusat-mandeh",
        name: "Site 4G Utama Pusat Mandeh (eNB 664304)",
        badge: "Site 4G Eksisting Telkomsel (PLMN 510-10)",
        operator: "Telkomsel",
        type: "Macro BTS 4G LTE (Cell ID 13 & 23)",
        lat: -1.194224,
        lng: 100.424593,
        height: "Data Elevasi Site (Analisis Regresi & TA)",
        radiusMeters: 2890, // Estimasi jarak Persentil-90 Timing Advance (2.89 km)
        optimalRadiusMeters: 1000, // Zona < 1 km (RSRP rata-rata -85.28 dBm, SINR 15.0 dB)
        sectors: "Multi-Sektor (CID 13, 23)",
        frequency: "LTE Band 1 (2100 MHz) & Band 3 (1800 MHz)",
        description: "Site 4G utama yang melayani Pusat Kawasan Mandeh secara langsung. Pada jarak < 1 km menghasilkan RSRP rata-rata -85.28 dBm (kategori Baik) dan throughput puncak hingga 5.75 Mbps.",
        color: "#0d9488"
    },
    {
        id: "bts-pinang-nyalo",
        name: "BTS Eksisting Pinang Nyalo (Ruas Barat Laut)",
        badge: "Site Eksisting (Analisis Line of Sight DEMNAS)",
        operator: "Telkomsel",
        type: "Macro BTS Eksisting (Terhalang Bukit)",
        lat: -1.145226,
        lng: 100.381508,
        height: "Terhalang Punggungan ±520 m",
        radiusMeters: 2500, // Estimasi visual jangkauan teoritis sebelum terblokir bukit
        optimalRadiusMeters: 1000,
        sectors: "Sektoral",
        frequency: "LTE Band 1 (2100 MHz) / Band 3 (1800 MHz)",
        description: "Site eksisting di Pinang Nyalo yang teridentifikasi dalam analisis profil terrain QGIS/DEMNAS 8m. Lintasan gelombang menuju permukiman Sungai Nyalo terblokir punggungan bukit ±520 m sehingga menimbulkan daerah bayangan radio.",
        color: "#0284c7"
    },
    {
        id: "zona-blankspot-nyalo",
        name: "Pusat Blankspot Sungai Nyalo (KM 12.39–13.57)",
        badge: "Zona Tanpa Layanan Terverifikasi (84 Detik)",
        operator: "Telkomsel (NO_COVERAGE)",
        type: "Area Blankspot ±1.18 km (Elevasi ~10 m dpl)",
        lat: -1.171100,
        lng: 100.383620,
        height: "Elevasi ±10 m dpl",
        radiusMeters: 590, // Diameter ~1.18 km ruas tanpa layanan
        optimalRadiusMeters: 250,
        sectors: "0% Cakupan (Lost Service)",
        frequency: "Tidak Ada Sinyal (NO_COVERAGE)",
        description: "Segmen blankspot penuh sepanjang ±1.18 km di ruas Sungai Nyalo (KM 12.39–13.57). Menyebabkan kehilangan layanan total selama 84 detik (6.4% waktu drive test) akibat terhalang punggungan bukit ±520 m.",
        color: "#ef4444"
    },
    {
        id: "kandidat-site-baru",
        name: "Rekomendasi Site 4G Baru (Sungai Nyalo–Pinang Nyalo)",
        badge: "Usulan Infrastruktur Baru (LOS Terverifikasi)",
        operator: "Telkomsel / BAKTI Kominfo",
        type: "Kandidat Punggungan Bukit (±60 m dpl)",
        lat: -1.168500,
        lng: 100.387500,
        height: "Punggungan Bukit ±60 m dpl (LOS Bersih)",
        radiusMeters: 3000, // Proyeksi cakupan jika dibangun dengan Band 8 (900 MHz) + Band 1/3
        optimalRadiusMeters: 1500,
        sectors: "3 Sektor (Rekomendasi 900/1800/2100 MHz)",
        frequency: "Rekomendasi LTE Band 8 (900 MHz) & Band 1/3",
        description: "Kandidat penempatan satu site 4G baru pada punggungan bukit menghadap lembah permukiman Sungai Nyalo–Pinang Nyalo. Berdasarkan analisis DEMNAS QGIS, profil elevasi turun bersih menuju pesisir tanpa penghalang Line of Sight.",
        color: "#6366f1"
    }
];
// 3. STATE VARIABEL APLIKASI
const FIXED_HISTORICAL_DATA = [...INITIAL_DEMO_DATA];

let activeDataset = [];
let leafletMap = null;
let mapMarkersGroup = null;
let mapRadiusGroup = null;
let btsLayerGroup = null;

let showRadiusCoverage = true;
let showBtsTowers = true; // Toggle Tower BTS & Jangkauannya

let baseLayers = {};
let currentBaseLayer = null;

let chartSpeedBar = null;
let chartCategoryDoughnut = null;
let chartTrendLine = null;

// TAB NAVIGATION SYSTEM
let currentActiveTab = 'map';

function switchTab(tabId) {
    currentActiveTab = tabId;

    // 1. Sembunyikan semua tab pane
    const panes = document.querySelectorAll('.tab-pane');
    panes.forEach(pane => pane.classList.add('hidden'));

    // 2. Tampilkan tab yang dipilih
    const targetPane = document.getElementById(`tab-${tabId}`);
    if (targetPane) {
        targetPane.classList.remove('hidden');
    }

    // 3. Update style tombol tab di menu bar
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.classList.remove('active-tab', 'bg-teal-600', 'text-white', 'border-teal-600', 'shadow-sm');
        btn.classList.add('bg-white', 'text-slate-600', 'hover:text-slate-900', 'border-slate-200');
    });

    const activeBtn = document.getElementById(`nav-${tabId}`);
    if (activeBtn) {
        activeBtn.classList.remove('bg-white', 'text-slate-600', 'hover:text-slate-900', 'border-slate-200');
        activeBtn.classList.add('active-tab', 'bg-teal-600', 'text-white', 'border-teal-600', 'shadow-sm');
    }

    // 4. Update hash di URL agar bisa di-bookmark/refresh
    if (history.replaceState) {
        history.replaceState(null, null, `#${tabId}`);
    }

    // 5. Khusus Tab Peta & Grafik: Invalidate size agar render sempurna
    if (tabId === 'map') {
        setTimeout(() => {
            if (leafletMap) leafletMap.invalidateSize();
        }, 150);
    } else if (tabId === 'analytics') {
        setTimeout(() => {
            if (chartSpeedBar) chartSpeedBar.resize();
            if (chartCategoryDoughnut) chartCategoryDoughnut.resize();
            if (chartTrendLine) chartTrendLine.resize();
        }, 100);
    } else if (tabId === 'earth') {
        updateHubEarthDetails();
    }
}

function initTabs() {
    const hash = window.location.hash.replace('#', '');
    const validTabs = ['map', 'overview', 'analytics', 'crud', 'report', 'earth'];
    const initialTab = validTabs.includes(hash) ? hash : 'map';
    switchTab(initialTab);
}

// 4. INISIALISASI SAAT DOM SIAP
window.addEventListener('DOMContentLoaded', () => {
    initLiveTimestamp();
    loadDatasetFromStorage();
    initLeafletMap();
    initChartInstances();
    populateFilterOptions();
    applyFilters();
    renderBtsTowersSummaryCard();
    initTabs();

    window.addEventListener('resize', () => {
        if (leafletMap) leafletMap.invalidateSize();
    });
});

function initLiveTimestamp() {
    const el = document.getElementById('liveTimestamp');
    if (!el) return;
    const now = new Date();
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    el.textContent = now.toLocaleDateString('id-ID', options);
}

// 5. PENYIMPANAN LOCALSTORAGE
function loadDatasetFromStorage() {
    const saved = localStorage.getItem('kkn_mandeh_telkomsel_drivetest_v2');
    if (saved) {
        try {
            activeDataset = JSON.parse(saved);
        } catch (e) {
            activeDataset = [...FIXED_HISTORICAL_DATA];
        }
    } else {
        activeDataset = [...FIXED_HISTORICAL_DATA];
        saveDatasetToStorage();
    }
}

function saveDatasetToStorage() {
    localStorage.setItem('kkn_mandeh_telkomsel_drivetest_v2', JSON.stringify(activeDataset));
}

// 6. INISIALISASI PETA LEAFLET DENGAN LAYER GOOGLE MAPS & TOWER BTS
function initLeafletMap() {
    if (leafletMap !== null) {
        leafletMap.remove();
    }

    leafletMap = L.map('map', {
        center: [-1.1850, 100.4150],
        zoom: 13,
        zoomControl: true,
        attributionControl: true
    });

    baseLayers = {
        voyager: L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
            maxZoom: 19,
            attribution: '&copy; CartoDB &copy; OpenStreetMap contributors | KKN Mandeh'
        }),
        googleHybrid: L.tileLayer('https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', {
            maxZoom: 20,
            attribution: '&copy; Google Maps Satelit & Pulau Mandeh'
        }),
        googleRoadmap: L.tileLayer('https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
            maxZoom: 20,
            attribution: '&copy; Google Maps Jalan'
        }),
        googleTerrain: L.tileLayer('https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}', {
            maxZoom: 20,
            attribution: '&copy; Google Maps Kontur Bukit'
        }),
        satellite: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
            maxZoom: 19,
            attribution: 'Tiles &copy; Esri World Imagery'
        }),
        osm: L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; OpenStreetMap contributors'
        }),
        dark: L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            maxZoom: 19,
            attribution: '&copy; CartoDB Dark Matter'
        })
    };

    currentBaseLayer = baseLayers.voyager;
    currentBaseLayer.addTo(leafletMap);

    // Layer Groups
    btsLayerGroup = L.layerGroup().addTo(leafletMap);
    mapRadiusGroup = L.layerGroup().addTo(leafletMap);
    mapMarkersGroup = L.layerGroup().addTo(leafletMap);

    // Render Tower BTS & Jangkauannya
    renderBtsTowers();

    setTimeout(() => {
        if (leafletMap) leafletMap.invalidateSize();
    }, 300);
}

// 7. PEMETAAN MENARA / TOWER BTS BESERTA RADIUS JANGKAUANNYA
function renderBtsTowers() {
    if (!leafletMap || !btsLayerGroup) return;
    btsLayerGroup.clearLayers();

    BTS_TOWERS.forEach(bts => {
                const btsLatLng = [bts.lat, bts.lng];

                // 1. Lingkaran Luar: Jangkauan Sinyal Maksimal (Extended Coverage)
                const outerCircle = L.circle(btsLatLng, {
                    radius: bts.radiusMeters,
                    color: bts.color,
                    weight: 2,
                    dashArray: '6, 8',
                    opacity: 0.8,
                    fillColor: bts.color,
                    fillOpacity: 0.07
                });

                // 2. Lingkaran Dalam: Jangkauan Sinyal Optimal / Kuat (Core High-Throughput Zone)
                const innerCircle = L.circle(btsLatLng, {
                    radius: bts.optimalRadiusMeters,
                    color: bts.color,
                    weight: 1.5,
                    opacity: 0.9,
                    fillColor: bts.color,
                    fillOpacity: 0.16
                });

                btsLayerGroup.addLayer(outerCircle);
                btsLayerGroup.addLayer(innerCircle);

                // 3. Marker Ikon Menara Pemancar Merah Putih
                const isMerahPutih = bts.id === "bts-merah-putih";
                const btsIcon = L.divIcon({
                            className: 'custom-bts-marker-wrapper',
                            html: `
                <div class="bts-marker" title="${bts.name}">
                    <div class="bts-wave" style="border-color: ${bts.color};"></div>
                    <div class="${isMerahPutih ? 'bts-core-merah-putih' : 'bts-core-merah-putih'}" style="${!isMerahPutih ? `background: linear-gradient(135deg, ${bts.color} 50%, #ffffff 50%); border-color: ${bts.color};` : ''}">
                        <i class="fa-solid fa-tower-broadcast text-[12px] text-slate-900"></i>
                    </div>
                </div>
            `,
            iconSize: [36, 36],
            iconAnchor: [18, 18],
            popupAnchor: [0, -18]
        });

        const btsMarker = L.marker(btsLatLng, { icon: btsIcon });
        const earthUrl = getGoogleEarth3DUrl(bts.lat, bts.lng);

        // Kartu Popup Menara BTS
        const btsPopupHTML = `
            <div class="w-80 font-sans bg-white text-slate-800 rounded-2xl overflow-hidden border border-slate-200 shadow-2xl">
                <div class="p-4 bg-gradient-to-r from-red-600 via-rose-700 to-slate-900 text-white flex items-start justify-between gap-2">
                    <div class="flex items-center gap-2.5">
                        <div class="w-9 h-9 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center text-white shrink-0">
                            <i class="fa-solid fa-tower-broadcast text-base"></i>
                        </div>
                        <div>
                            <span class="text-[10px] uppercase font-bold tracking-wider text-rose-200 block">${bts.badge}</span>
                            <h4 class="text-xs sm:text-sm font-extrabold leading-snug">${bts.name}</h4>
                        </div>
                    </div>
                </div>

                <div class="p-4 space-y-3 text-xs">
                    <!-- Radius Jangkauan Badge -->
                    <div class="p-3 bg-red-50 rounded-xl border border-red-200 flex items-center justify-between text-red-950">
                        <div>
                            <span class="text-[10px] text-red-600 uppercase font-bold block">Radius Jangkauan Efektif</span>
                            <strong class="text-base font-extrabold font-mono text-red-700">${(bts.radiusMeters / 1000).toFixed(1)} km</strong>
                            <span class="text-[10px] text-slate-500 font-sans block">Optimal: ${(bts.optimalRadiusMeters / 1000).toFixed(1)} km</span>
                        </div>
                        <div class="text-right">
                            <span class="text-[10px] text-slate-500 uppercase font-bold block">Tinggi / Elevasi</span>
                            <span class="text-xs font-bold text-slate-800 font-mono">${bts.height}</span>
                        </div>
                    </div>

                    <div class="grid grid-cols-2 gap-2 text-[11px] text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                        <div><span class="text-slate-400 block text-[10px]">Operator:</span> <strong>${bts.operator}</strong></div>
                        <div><span class="text-slate-400 block text-[10px]">Sektor:</span> <strong>${bts.sectors}</strong></div>
                        <div class="col-span-2 pt-1 border-t border-slate-200"><span class="text-slate-400 block text-[10px]">Pita Frekuensi:</span> <strong class="font-mono text-teal-800">${bts.frequency}</strong></div>
                    </div>

                    <div class="text-[11px] text-slate-600 bg-slate-50/80 p-2.5 rounded-xl border border-slate-200">
                        <strong class="text-slate-800 block text-[10px] mb-0.5">Area Cakupan:</strong>
                        <p class="leading-relaxed">${bts.description}</p>
                    </div>

                    <!-- Koordinat Akurat -->
                    <div class="p-2 bg-slate-100 rounded-lg text-[10px] font-mono text-slate-600 flex justify-between items-center">
                        <span>Lat: ${bts.lat.toFixed(6)}, Lng: ${bts.lng.toFixed(6)}</span>
                        <button onclick="copyCoordinates(${bts.lat}, ${bts.lng})" class="text-teal-700 hover:underline font-sans font-bold">Salin</button>
                    </div>

                    <a href="${earthUrl}" target="_blank" class="w-full py-2 px-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition">
                        <i class="fa-solid fa-earth-americas text-cyan-200"></i> Buka Menara di Google Earth 3D
                    </a>
                    <a href="${getGoogleMapsDirectUrl(bts.lat, bts.lng)}" target="_blank" class="w-full py-2 px-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition">
                        <i class="fa-solid fa-location-dot text-emerald-200"></i> Buka Rute / Lokasi di Google Maps
                    </a>
                </div>
            </div>
        `;

        btsMarker.bindPopup(btsPopupHTML, { className: 'custom-popup', maxWidth: 340 });
        btsLayerGroup.addLayer(btsMarker);
    });
}

// Toggle Menara BTS & Radius Jangkauan
function toggleBtsTowers() {
    showBtsTowers = !showBtsTowers;
    const btn = document.getElementById('btnToggleBTS');
    if (showBtsTowers) {
        btsLayerGroup.addTo(leafletMap);
        if (btn) btn.className = "px-3 py-1.5 rounded-xl bg-red-50 text-red-700 border border-red-300 text-xs font-semibold transition flex items-center gap-1.5 shadow-sm";
        showToast("Tower BTS & radius jangkauannya ditampilkan di peta.");
    } else {
        leafletMap.removeLayer(btsLayerGroup);
        if (btn) btn.className = "px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 text-xs font-medium transition flex items-center gap-1.5";
        showToast("Tower BTS disembunyikan.");
    }
}

// Fokuskan Peta ke Menara Tertentu
function focusToBts(btsId) {
    const tower = BTS_TOWERS.find(t => t.id === btsId);
    if (!tower || !leafletMap) return;

    // Pastikan layer BTS aktif
    if (!showBtsTowers) toggleBtsTowers();

    leafletMap.flyTo([tower.lat, tower.lng], 14, { animate: true, duration: 1.2 });
    showToast(`Peta difokuskan ke: ${tower.name} (Radius ${(tower.radiusMeters/1000).toFixed(1)} km)`);
}

// Render Komponen Kartu Ringkasan Tower BTS di Dashboard
function renderBtsTowersSummaryCard() {
    const container = document.getElementById('btsTowersSummaryList');
    if (!container) return;
    container.innerHTML = '';

    BTS_TOWERS.forEach(bts => {
        const card = document.createElement('div');
        card.className = "bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition space-y-2 text-xs";
        card.innerHTML = `
            <div class="flex items-start justify-between gap-2">
                <div>
                    <span class="text-[10px] font-bold uppercase tracking-wider text-red-600 block">${bts.operator}</span>
                    <h4 class="font-extrabold text-slate-900 text-xs sm:text-sm">${bts.name}</h4>
                </div>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-50 text-red-700 border border-red-200 font-mono whitespace-nowrap">
                    Radius ${(bts.radiusMeters / 1000).toFixed(1)} km
                </span>
            </div>
            <p class="text-[11px] text-slate-500 line-clamp-2">${bts.description}</p>
            <div class="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px]">
                <span class="text-slate-400 font-mono text-[10px]"><i class="fa-solid fa-mountain mr-1"></i>${bts.height}</span>
                <div class="flex items-center gap-1.5">
                    <button onclick="focusToBts('${bts.id}')" class="px-2.5 py-1 bg-red-50 hover:bg-red-100 text-red-700 font-bold rounded-lg transition text-[10px] flex items-center gap-1">
                        <i class="fa-solid fa-crosshairs"></i> Lihat di Peta
                    </button>
                    <a href="${getGoogleEarth3DUrl(bts.lat, bts.lng)}" target="_blank" class="p-1 px-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg text-[10px] font-bold transition" title="Lihat di Google Earth 3D">
                        <i class="fa-solid fa-earth-americas"></i>
                    </a>
                    <a href="${getGoogleMapsDirectUrl(bts.lat, bts.lng)}" target="_blank" class="p-1 px-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg text-[10px] font-bold transition" title="Buka di Google Maps">
                        <i class="fa-solid fa-location-dot"></i>
                    </a>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// 8. TILE LAYER SWITCHER & UTILITY PETA
function switchBaseMap(type) {
    if (!leafletMap || !baseLayers[type]) return;

    leafletMap.removeLayer(currentBaseLayer);
    currentBaseLayer = baseLayers[type];
    currentBaseLayer.addTo(leafletMap);

    ['voyager', 'googleHybrid', 'googleRoadmap', 'googleTerrain', 'satellite', 'osm', 'dark'].forEach(k => {
        const btn = document.getElementById('btnLayer' + k.charAt(0).toUpperCase() + k.slice(1));
        if (btn) {
            if (k === type) {
                btn.className = "px-2.5 py-1 rounded-lg bg-teal-600 text-white shadow-sm transition";
            } else {
                btn.className = "px-2.5 py-1 rounded-lg text-slate-600 hover:text-slate-900 transition";
            }
        }
    });

    showToast(`Tampilan peta dialihkan ke: ${type.toUpperCase()}`);
}

function toggleCoverageRadius() {
    showRadiusCoverage = !showRadiusCoverage;
    const btn = document.getElementById('btnToggleRadius');
    if (showRadiusCoverage) {
        mapRadiusGroup.addTo(leafletMap);
        btn.className = "px-3 py-1.5 rounded-xl bg-teal-50 text-teal-700 border border-teal-200 text-xs font-semibold transition flex items-center gap-1.5";
        showToast("Radius cakupan sampel sinyal diaktifkan.");
    } else {
        leafletMap.removeLayer(mapRadiusGroup);
        btn.className = "px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 text-xs font-medium transition flex items-center gap-1.5";
        showToast("Radius cakupan sampel disembunyikan.");
    }
}

function flyToLocation(lat, lng, zoom = 15) {
    if (!leafletMap) return;
    leafletMap.flyTo([lat, lng], zoom, { animate: true, duration: 1.2 });
    setTimeout(() => { if (leafletMap) leafletMap.invalidateSize(); }, 500);
}

function centerMapToAll() {
    if (!leafletMap || activeDataset.length === 0) return;
    const bounds = activeDataset.map(d => [d.lat, d.lng]);
    leafletMap.fitBounds(bounds, { padding: [50, 50], animate: true });
    setTimeout(() => { if (leafletMap) leafletMap.invalidateSize(); }, 300);
}

// 9. HELPER URL GOOGLE EARTH & GOOGLE MAPS
function getGoogleEarth3DUrl(lat, lng) {
    const latStr = lat.toFixed(6);
    const lngStr = lng.toFixed(6);
    return `https://earth.google.com/web/search/${latStr},+${lngStr}/@${latStr},${lngStr},120a,850d,45y,0h,0t,0r`;
}

function getGoogleMapsDirectUrl(lat, lng) {
    return `https://www.google.com/maps/search/?api=1&query=${lat.toFixed(6)},${lng.toFixed(6)}`;
}

function formatLatency(val) {
    return (val !== null && val !== undefined && !isNaN(val)) ? `${val} ms` : 'N/A';
}

function copyCoordinates(lat, lng) {
    const text = `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            showToast(`Koordinat GPS [${text}] berhasil disalin ke clipboard!`);
        });
    } else {
        showToast(`Koordinat GPS: ${text}`);
    }
}

function getSignalCategory(rsrp) {
    if (rsrp >= -90) {
        return {
            name: "Sangat Baik",
            color: "#10b981", // emerald
            badgeClass: "bg-emerald-50 text-emerald-700 border border-emerald-200",
            radius: 350
        };
    }
    if (rsrp >= -100) {
        return {
            name: "Sedang",
            color: "#f59e0b", // amber
            badgeClass: "bg-amber-50 text-amber-700 border border-amber-200",
            radius: 260
        };
    }
    return {
        name: "Lemah / Kritis",
        color: "#ef4444", // rose
        badgeClass: "bg-rose-50 text-rose-700 border border-rose-200",
        radius: 180
    };
}

// 10. UPDATE MARKER PENGUKURAN & POPUP DENGAN TOMBOL EDIT & HAPUS
function updateMapMarkers(filteredData) {
    if (!leafletMap) return;

    mapMarkersGroup.clearLayers();
    mapRadiusGroup.clearLayers();

    if (filteredData.length === 0) return;

    const bounds = [];

    filteredData.forEach(item => {
        const cat = getSignalCategory(item.rsrp);
        const latLng = [item.lat, item.lng];
        bounds.push(latLng);

        // Coverage radius sampel
        const coverageCircle = L.circle(latLng, {
            radius: cat.radius,
            color: cat.color,
            weight: 1.5,
            opacity: 0.7,
            fillColor: cat.color,
            fillOpacity: 0.15
        });
        mapRadiusGroup.addLayer(coverageCircle);

        // Marker beacon
        const isWeak = item.rsrp < -100;
        const markerIcon = L.divIcon({
            className: 'custom-beacon-wrapper',
            html: `
                <div class="beacon-marker" style="cursor: pointer;">
                    <div class="beacon-ring" style="background-color: ${cat.color};"></div>
                    <div class="beacon-core" style="background-color: ${cat.color};">
                        ${isWeak ? '!' : '<i class="fa-solid fa-wifi text-[7px]"></i>'}
                    </div>
                </div>
            `,
            iconSize: [32, 32],
            iconAnchor: [16, 16],
            popupAnchor: [0, -14]
        });

        const marker = L.marker(latLng, { icon: markerIcon });
        const earthUrl = getGoogleEarth3DUrl(item.lat, item.lng);
        const mapsUrl = getGoogleMapsDirectUrl(item.lat, item.lng);

        // Kartu Popup Lengkap dengan Tombol Edit & Hapus
        const popupHTML = `
            <div class="w-72 font-sans bg-white text-slate-800 rounded-2xl overflow-hidden border border-slate-200 shadow-xl">
                <div class="p-3.5 bg-slate-50 border-b border-slate-200 flex items-start justify-between gap-2">
                    <div>
                        <span class="text-[10px] uppercase font-bold tracking-wider text-teal-700 block">${item.operator}</span>
                        <h4 class="text-xs font-bold text-slate-900 leading-snug">${item.location}</h4>
                    </div>
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${cat.badgeClass} whitespace-nowrap">
                        ${cat.name}
                    </span>
                </div>

                <div class="p-3.5 space-y-2.5 text-xs">
                    <!-- Koordinat GPS -->
                    <div class="p-2 bg-blue-50/80 rounded-xl border border-blue-200 flex items-center justify-between text-[11px] font-mono text-blue-950">
                        <div>
                            <span class="text-[9px] text-blue-600 uppercase font-sans font-bold block">📍 Koordinat GPS Tepat</span>
                            <span class="font-bold">Lat: ${item.lat.toFixed(6)} | Lng: ${item.lng.toFixed(6)}</span>
                        </div>
                        <button onclick="copyCoordinates(${item.lat}, ${item.lng})" class="px-2 py-1 bg-white hover:bg-blue-100 border border-blue-300 rounded-lg text-[10px] font-sans font-semibold text-blue-700 transition" title="Salin Koordinat GPS">
                            <i class="fa-regular fa-copy"></i> Salin
                        </button>
                    </div>

                    <div class="grid grid-cols-2 gap-2 bg-slate-50 p-2 rounded-xl border border-slate-200 font-mono text-[11px]">
                        <div>
                            <span class="text-[10px] text-slate-500 block">RSRP Sinyal</span>
                            <strong class="text-sm font-extrabold" style="color: ${cat.color};">${item.rsrp} dBm</strong>
                        </div>
                        <div>
                            <span class="text-[10px] text-slate-500 block">Latency Ping</span>
                            <strong class="text-sm font-extrabold text-amber-600">${formatLatency(item.latency)}</strong>
                        </div>
                    </div>

                    <div class="grid grid-cols-2 gap-x-2 gap-y-1 text-[11px] text-slate-600">
                        <div><span class="text-slate-400">Download:</span> <strong class="text-emerald-600 font-mono">${item.download} Mbps</strong></div>
                        <div><span class="text-slate-400">Upload:</span> <strong class="text-cyan-600 font-mono">${item.upload} Mbps</strong></div>
                        <div><span class="text-slate-400">RSRQ:</span> <strong class="text-slate-800 font-mono">${item.rsrq} dB</strong></div>
                        <div><span class="text-slate-400">SINR:</span> <strong class="text-slate-800 font-mono">${item.sinr} dB</strong></div>
                    </div>

                    <!-- Tombol Aksi: Google Earth 3D Pin, Google Maps, Edit, Hapus -->
                    <div class="pt-2 border-t border-slate-100 space-y-1.5">
                        <a href="${earthUrl}" target="_blank" class="w-full py-1.5 px-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 shadow-sm transition">
                            <i class="fa-solid fa-earth-americas text-cyan-200"></i> Langsung ke Google Earth 3D (Pin)
                        </a>
                        <div class="grid grid-cols-3 gap-1.5 text-[10px]">
                            <a href="${mapsUrl}" target="_blank" class="py-1 px-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 rounded-lg font-semibold flex items-center justify-center gap-1 transition">
                                <i class="fa-solid fa-location-dot text-rose-500"></i> Maps
                            </a>
                            <button onclick="openEditModal(${item.id})" class="py-1 px-1.5 bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-300 rounded-lg font-semibold flex items-center justify-center gap-1 transition">
                                <i class="fa-solid fa-pen-to-square"></i> Edit
                            </button>
                            <button onclick="confirmDeleteRecord(${item.id})" class="py-1 px-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-300 rounded-lg font-semibold flex items-center justify-center gap-1 transition">
                                <i class="fa-solid fa-trash-can"></i> Hapus
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        marker.bindPopup(popupHTML, { className: 'custom-popup', maxWidth: 320 });
        mapMarkersGroup.addLayer(marker);
    });

    if (bounds.length > 0) {
        leafletMap.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 });
    }

    setTimeout(() => { if (leafletMap) leafletMap.invalidateSize(); }, 200);
}

// 11. CHART.JS CONFIGURATION
function initChartInstances() {
    Chart.defaults.color = '#64748b';
    Chart.defaults.font.family = '"Plus Jakarta Sans", sans-serif';
    Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(15, 23, 42, 0.95)';
    Chart.defaults.plugins.tooltip.borderColor = '#e2e8f0';
    Chart.defaults.plugins.tooltip.borderWidth = 1;
    Chart.defaults.plugins.tooltip.cornerRadius = 10;
    Chart.defaults.plugins.tooltip.padding = 10;

    const ctxBar = document.getElementById('speedBarChart').getContext('2d');
    chartSpeedBar = new Chart(ctxBar, {
        type: 'bar',
        data: { labels: [], datasets: [] },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'top', labels: { boxWidth: 12, usePointStyle: true } } },
            scales: {
                x: { grid: { color: 'rgba(226, 232, 240, 0.6)' }, ticks: { font: { size: 10 } } },
                y: { beginAtZero: true, grid: { color: 'rgba(226, 232, 240, 0.8)' }, title: { display: true, text: 'Throughput (Mbps)' } }
            }
        }
    });

    const ctxDoughnut = document.getElementById('categoryDoughnutChart').getContext('2d');
    chartCategoryDoughnut = new Chart(ctxDoughnut, {
        type: 'doughnut',
        data: { labels: [], datasets: [] },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '68%',
            plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, usePointStyle: true, font: { size: 11 } } } }
        }
    });

    const ctxLine = document.getElementById('trendLineChart').getContext('2d');
    chartTrendLine = new Chart(ctxLine, {
        type: 'line',
        data: { labels: [], datasets: [] },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            scales: {
                x: { grid: { color: 'rgba(226, 232, 240, 0.6)' }, ticks: { font: { size: 10 } } },
                y: {
                    type: 'linear', position: 'left',
                    grid: { color: 'rgba(226, 232, 240, 0.8)' },
                    title: { display: true, text: 'RSRP (dBm)', color: '#4f46e5' },
                    ticks: { color: '#4f46e5' }
                },
                y1: {
                    type: 'linear', position: 'right',
                    grid: { drawOnChartArea: false },
                    title: { display: true, text: 'Latency (ms)', color: '#d97706' },
                    ticks: { color: '#d97706' }
                }
            }
        }
    });
}

// 12. FILTER DROPDOWN & FILTER LOGIC
function populateFilterOptions() {
    const locSelect = document.getElementById('locationFilter');
    const opSelect = document.getElementById('operatorFilter');

    const currentLoc = locSelect.value;
    const currentOp = opSelect.value;

    const locations = [...new Set(activeDataset.map(d => d.location))].sort();
    const operators = [...new Set(activeDataset.map(d => d.operator))].sort();

    locSelect.innerHTML = '<option value="ALL">Semua Wilayah & Gugusan Pulau</option>';
    locations.forEach(loc => {
        const opt = document.createElement('option');
        opt.value = loc;
        opt.textContent = loc;
        locSelect.appendChild(opt);
    });

    opSelect.innerHTML = '<option value="ALL">Semua Operator Seluler</option>';
    operators.forEach(op => {
        const opt = document.createElement('option');
        opt.value = op;
        opt.textContent = op;
        opSelect.appendChild(opt);
    });

    if (locations.includes(currentLoc)) locSelect.value = currentLoc;
    if (operators.includes(currentOp)) opSelect.value = currentOp;
}

function applyFilters() {
    const locFilter = document.getElementById('locationFilter').value;
    const opFilter = document.getElementById('operatorFilter').value;
    const qualFilter = document.getElementById('signalQualityFilter').value;

    const filtered = activeDataset.filter(d => {
        const matchLoc = (locFilter === 'ALL' || d.location === locFilter);
        const matchOp = (opFilter === 'ALL' || d.operator === opFilter);
        
        let matchQual = true;
        if (qualFilter === 'GOOD') matchQual = (d.rsrp >= -90);
        else if (qualFilter === 'MEDIUM') matchQual = (d.rsrp >= -100 && d.rsrp < -90);
        else if (qualFilter === 'WEAK') matchQual = (d.rsrp < -100);

        return matchLoc && matchOp && matchQual;
    });

    const badge = document.getElementById('activeFilterBadge');
    const badgeText = document.getElementById('activeFilterText');
    if (locFilter !== 'ALL' || opFilter !== 'ALL' || qualFilter !== 'ALL') {
        badge.classList.remove('hidden');
        badge.classList.add('flex');
        let desc = [];
        if (locFilter !== 'ALL') desc.push(locFilter);
        if (opFilter !== 'ALL') desc.push(opFilter);
        if (qualFilter !== 'ALL') desc.push(qualFilter);
        badgeText.textContent = `${filtered.length} Titik (${desc.join(' • ')})`;
    } else {
        badge.classList.add('hidden');
        badge.classList.remove('flex');
    }

    refreshDashboardViews(filtered);
    if (typeof updateFilterPanelTags === 'function') updateFilterPanelTags();
}

function resetFilters() {
    document.getElementById('locationFilter').value = 'ALL';
    document.getElementById('operatorFilter').value = 'ALL';
    document.getElementById('signalQualityFilter').value = 'ALL';
    applyFilters();
    showToast('Filter telah direset ke seluruh data Mandeh.');
}

function refreshDashboardViews(dataToDisplay = activeDataset) {
    updateKPICards(dataToDisplay);
    updateMapMarkers(dataToDisplay);
    updateCharts(dataToDisplay);
    updateOperatorBenchmark(dataToDisplay);
    updateSummaryTable(dataToDisplay);
    updateRawDataTable(dataToDisplay);
    updateNavBadges(dataToDisplay);
    updateHubEarthDropdown(dataToDisplay);
}

function updateNavBadges(data) {
    const badge = document.getElementById('navLogCountBadge');
    if (badge) {
        badge.innerText = data.length;
    }
}

function updateHubEarthDropdown(data = activeDataset) {
    const select = document.getElementById('hubEarthLocationSelect');
    if (!select) return;
    
    const prevVal = select.value;
    select.innerHTML = '';
    
    data.forEach(item => {
        const opt = document.createElement('option');
        opt.value = item.id;
        opt.textContent = `${item.location} (${item.operator} • ${item.rsrp} dBm)`;
        select.appendChild(opt);
    });

    if (prevVal && data.some(d => d.id === parseInt(prevVal))) {
        select.value = prevVal;
    }
    updateHubEarthDetails();
}

function updateHubEarthDetails() {
    const select = document.getElementById('hubEarthLocationSelect');
    const container = document.getElementById('hubEarthLocationDetails');
    const launchBtn = document.getElementById('hubBtnLaunchEarth3D');
    if (!select || !container || !launchBtn) return;

    const selectedId = parseInt(select.value);
    const item = activeDataset.find(d => d.id === selectedId) || activeDataset[0];
    if (!item) return;

    const cat = getSignalCategory(item.rsrp);
    const earthUrl = getGoogleEarth3DUrl(item.lat, item.lng);
    const mapsUrl = getGoogleMapsDirectUrl(item.lat, item.lng);
    launchBtn.href = earthUrl;

    const mapsBtn = document.getElementById('hubBtnLaunchMaps');
    if (mapsBtn) mapsBtn.href = mapsUrl;

    container.innerHTML = `
        <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <div>
                <span class="text-[10px] font-bold uppercase tracking-wider text-teal-700">${item.operator}</span>
                <h4 class="text-base font-extrabold text-slate-900">${item.location}</h4>
                <p class="text-xs text-slate-500 mt-0.5">${item.terrain || 'Kawasan pesisir perairan teluk Mandeh.'}</p>
            </div>
            <div class="flex items-center gap-2">
                <span class="px-3 py-1 rounded-full text-xs font-bold ${cat.badgeClass}">${cat.name} (${item.rsrp} dBm)</span>
                <button onclick="copyCoordinates(${item.lat}, ${item.lng})" class="px-3 py-1 bg-white hover:bg-slate-100 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 transition">
                    <i class="fa-regular fa-copy mr-1"></i> Salin GPS
                </button>
            </div>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
            <div class="bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
                <span class="text-[10px] text-slate-400 font-sans block">Garis Lintang (Lat)</span>
                <strong class="text-slate-800 text-sm font-extrabold">${item.lat.toFixed(6)}°</strong>
            </div>
            <div class="bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
                <span class="text-[10px] text-slate-400 font-sans block">Garis Bujur (Lng)</span>
                <strong class="text-slate-800 text-sm font-extrabold">${item.lng.toFixed(6)}°</strong>
            </div>
            <div class="bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
                <span class="text-[10px] text-slate-400 font-sans block">Throughput Unduh</span>
                <strong class="text-emerald-600 text-sm font-extrabold">${item.download} Mbps</strong>
            </div>
            <div class="bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
                <span class="text-[10px] text-slate-400 font-sans block">Latensi Ping</span>
                <strong class="text-amber-600 text-sm font-extrabold">${formatLatency(item.latency)}</strong>
            </div>
        </div>
    `;
}

// 13. KPI STATISTIK
function updateKPICards(data) {
    const count = data.length;
    document.getElementById('kpiTotal').innerText = count;

    if (count === 0) {
        document.getElementById('kpiAvgDownload').innerHTML = `0 <span class="text-xs font-normal text-slate-400">Mbps</span>`;
        document.getElementById('kpiAvgUpload').innerHTML = `0 <span class="text-xs font-normal text-slate-400">Mbps</span>`;
        document.getElementById('kpiAvgLatency').innerHTML = `0 <span class="text-xs font-normal text-slate-400">ms</span>`;
        document.getElementById('kpiAvgRSRP').innerHTML = `0 <span class="text-xs font-normal text-slate-400">dBm</span>`;
        document.getElementById('kpiWeakPct').innerText = '0%';
        return;
    }

    const sumDl = data.reduce((acc, d) => acc + d.download, 0);
    const sumUl = data.reduce((acc, d) => acc + d.upload, 0);
    const sumLat = data.reduce((acc, d) => acc + d.latency, 0);
    const sumRsrp = data.reduce((acc, d) => acc + d.rsrp, 0);
    const weakCount = data.filter(d => d.rsrp < -100).length;

    document.getElementById('kpiAvgDownload').innerHTML = `${(sumDl / count).toFixed(1)} <span class="text-xs font-normal text-slate-400">Mbps</span>`;
    document.getElementById('kpiAvgUpload').innerHTML = `${(sumUl / count).toFixed(1)} <span class="text-xs font-normal text-slate-400">Mbps</span>`;
    document.getElementById('kpiAvgLatency').innerHTML = `${Math.round(sumLat / count)} <span class="text-xs font-normal text-slate-400">ms</span>`;
    document.getElementById('kpiAvgRSRP').innerHTML = `${(sumRsrp / count).toFixed(1)} <span class="text-xs font-normal text-slate-400">dBm</span>`;
    document.getElementById('kpiWeakPct').innerText = `${((weakCount / count) * 100).toFixed(0)}%`;
}

// 14. UPDATE GRAFIK
function updateCharts(data) {
    if (!chartSpeedBar || !chartCategoryDoughnut || !chartTrendLine) return;

    const locGroup = {};
    data.forEach(d => {
        if (!locGroup[d.location]) locGroup[d.location] = { dl: [], ul: [] };
        locGroup[d.location].dl.push(d.download);
        locGroup[d.location].ul.push(d.upload);
    });

    const locLabels = Object.keys(locGroup);
    const avgDl = locLabels.map(l => (locGroup[l].dl.reduce((a, b) => a + b, 0) / locGroup[l].dl.length).toFixed(1));
    const avgUl = locLabels.map(l => (locGroup[l].ul.reduce((a, b) => a + b, 0) / locGroup[l].ul.length).toFixed(1));

    chartSpeedBar.data = {
        labels: locLabels.map(l => l.length > 18 ? l.substring(0, 16) + '..' : l),
        datasets: [
            { label: 'Avg Download (Mbps)', data: avgDl, backgroundColor: '#0d9488', borderRadius: 8 },
            { label: 'Avg Upload (Mbps)', data: avgUl, backgroundColor: '#0284c7', borderRadius: 8 }
        ]
    };
    chartSpeedBar.update();

    let baik = 0, sedang = 0, lemah = 0;
    data.forEach(d => {
        if (d.rsrp >= -90) baik++;
        else if (d.rsrp >= -100) sedang++;
        else lemah++;
    });

    chartCategoryDoughnut.data = {
        labels: ['Sangat Baik (≥ -90 dBm)', 'Sedang (-91 s/d -100)', 'Lemah / Kritis (< -100)'],
        datasets: [{
            data: [baik, sedang, lemah],
            backgroundColor: ['#10b981', '#f59e0b', '#ef4444'],
            borderColor: '#ffffff',
            borderWidth: 3
        }]
    };
    chartCategoryDoughnut.update();

    const timelineLabels = data.map(d => `${d.location.substring(0, 10)}.. (${d.operator})`);
    const rsrpValues = data.map(d => d.rsrp);
    const latencyValues = data.map(d => d.latency);

    chartTrendLine.data = {
        labels: timelineLabels,
        datasets: [
            {
                label: 'RSRP Daya (dBm)',
                data: rsrpValues,
                borderColor: '#4f46e5',
                backgroundColor: 'rgba(79, 70, 229, 0.08)',
                yAxisID: 'y',
                tension: 0.35,
                fill: true,
                pointBackgroundColor: '#4f46e5',
                pointRadius: 4
            },
            {
                label: 'Latency Respon (ms)',
                data: latencyValues,
                borderColor: '#d97706',
                backgroundColor: 'transparent',
                yAxisID: 'y1',
                tension: 0.35,
                borderDash: [5, 5],
                pointBackgroundColor: '#d97706',
                pointRadius: 4
            }
        ]
    };
    chartTrendLine.update();
}

// 15. BENCHMARK OPERATOR
function updateOperatorBenchmark(data) {
    const container = document.getElementById('operatorBenchmarkContainer');
    if (!container) return;
    container.innerHTML = '';

    const opGroup = {};
    data.forEach(d => {
        if (!opGroup[d.operator]) {
            opGroup[d.operator] = { count: 0, sumDl: 0, sumRsrp: 0, sumLat: 0 };
        }
        opGroup[d.operator].count++;
        opGroup[d.operator].sumDl += d.download;
        opGroup[d.operator].sumRsrp += d.rsrp;
        opGroup[d.operator].sumLat += d.latency;
    });

    const operators = Object.keys(opGroup);
    if (operators.length === 0) {
        container.innerHTML = `<p class="text-xs text-slate-400 text-center py-4">Tidak ada data operator.</p>`;
        return;
    }

    operators.forEach(op => {
        const g = opGroup[op];
        const avgDl = (g.sumDl / g.count).toFixed(1);
        const avgRsrp = (g.sumRsrp / g.count).toFixed(1);
        const avgLat = Math.round(g.sumLat / g.count);

        const card = document.createElement('div');
        card.className = "bg-slate-50 p-3 rounded-2xl border border-slate-200 space-y-1.5";
        card.innerHTML = `
            <div class="flex items-center justify-between">
                <span class="font-bold text-slate-800 text-xs flex items-center gap-1.5">
                    <span class="w-2.5 h-2.5 rounded-full bg-teal-600"></span> ${op}
                </span>
                <span class="text-[10px] text-slate-500 font-mono font-semibold">${g.count} Sampel</span>
            </div>
            <div class="grid grid-cols-3 gap-2 text-[11px] pt-1 border-t border-slate-200">
                <div>
                    <span class="text-[9px] text-slate-500 block">Download</span>
                    <strong class="text-teal-700 font-mono">${avgDl} M</strong>
                </div>
                <div>
                    <span class="text-[9px] text-slate-500 block">Latency</span>
                    <strong class="text-amber-600 font-mono">${avgLat}</strong>
                </div>
                <div>
                    <span class="text-[9px] text-slate-500 block">Avg RSRP</span>
                    <strong class="text-indigo-600 font-mono">${avgRsrp} dBm</strong>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// 16. TABEL RINGKASAN
function updateSummaryTable(data) {
    const tbody = document.getElementById('summaryTableBody');
    tbody.innerHTML = '';

    if (data.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="text-center p-6 text-slate-400">Tidak ada data sesuai kriteria filter.</td></tr>`;
        return;
    }

    const groups = {};
    data.forEach(d => {
        const key = `${d.location}|||${d.operator}`;
        if (!groups[key]) groups[key] = { location: d.location, operator: d.operator, rsrps: [] };
        groups[key].rsrps.push(d.rsrp);
    });

    Object.values(groups).forEach(g => {
        const count = g.rsrps.length;
        const avgRsrp = (g.rsrps.reduce((a, b) => a + b, 0) / count).toFixed(1);

        const sorted = [...g.rsrps].sort((a, b) => a - b);
        const mid = Math.floor(sorted.length / 2);
        const medianRsrp = (sorted.length % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2).toFixed(1);

        const weakCount = g.rsrps.filter(r => r < -100).length;
        const weakPct = ((weakCount / count) * 100).toFixed(0);

        let badge = `<span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">Stabil</span>`;
        if (weakPct > 50) {
            badge = `<span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">Perlu Optimasi</span>`;
        } else if (weakPct > 0) {
            badge = `<span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">Sedang</span>`;
        }

        const tr = document.createElement('tr');
        tr.className = "summary-report-row hover:bg-slate-50 transition";
        tr.innerHTML = `
            <td class="p-3.5 font-semibold text-slate-900">${g.location}</td>
            <td class="p-3.5"><span class="px-2.5 py-1 bg-slate-100 rounded-lg text-slate-700 border border-slate-200 font-semibold text-[11px]">${g.operator}</span></td>
            <td class="p-3.5 text-center font-mono font-bold text-slate-700">${count}</td>
            <td class="p-3.5 text-right font-mono text-teal-700 font-semibold">${avgRsrp} dBm</td>
            <td class="p-3.5 text-right font-mono text-slate-600">${medianRsrp} dBm</td>
            <td class="p-3.5 text-right font-mono font-bold ${weakPct > 0 ? 'text-rose-600' : 'text-slate-600'}">${weakPct}%</td>
            <td class="p-3.5 text-center">${badge}</td>
        `;
        tbody.appendChild(tr);
    });
}

// 17. TABEL RAW DATA DENGAN TOMBOL EDIT & HAPUS
let currentRawSearchTerm = '';
function handleRawTableSearch() {
    const input = document.getElementById('rawSearchInput');
    currentRawSearchTerm = (input ? input.value : '').toLowerCase().trim();
    const locFilter = document.getElementById('locationFilter').value;
    const opFilter = document.getElementById('operatorFilter').value;
    const qualFilter = document.getElementById('signalQualityFilter').value;

    const filtered = activeDataset.filter(d => {
        const matchLoc = (locFilter === 'ALL' || d.location === locFilter);
        const matchOp = (opFilter === 'ALL' || d.operator === opFilter);
        let matchQual = true;
        if (qualFilter === 'GOOD') matchQual = (d.rsrp >= -90);
        else if (qualFilter === 'MEDIUM') matchQual = (d.rsrp >= -100 && d.rsrp < -90);
        else if (qualFilter === 'WEAK') matchQual = (d.rsrp < -100);

        const matchSearch = !currentRawSearchTerm || 
            d.location.toLowerCase().includes(currentRawSearchTerm) ||
            d.operator.toLowerCase().includes(currentRawSearchTerm);

        return matchLoc && matchOp && matchQual && matchSearch;
    });

    updateRawDataTable(filtered);
}

function updateRawDataTable(data) {
    const tbody = document.getElementById('rawDataTableBody');
    tbody.innerHTML = '';

    if (data.length === 0) {
        tbody.innerHTML = `<tr><td colspan="11" class="text-center p-6 text-slate-400">Tidak ada log data ditemukan.</td></tr>`;
        return;
    }

    data.forEach(item => {
        const cat = getSignalCategory(item.rsrp);
        const earthUrl = getGoogleEarth3DUrl(item.lat, item.lng);
        const mapsUrl = getGoogleMapsDirectUrl(item.lat, item.lng);

        const tr = document.createElement('tr');
        tr.className = "hover:bg-slate-50 transition text-slate-700";
        tr.innerHTML = `
            <td class="p-3 font-mono text-[11px] text-slate-500">${item.timestamp}</td>
            <td class="p-3">
                <span class="font-semibold text-slate-900 block">${item.location}</span>
                <span class="text-[10px] text-slate-500 font-mono flex items-center gap-1 mt-0.5">
                    <span>${item.lat.toFixed(6)}, ${item.lng.toFixed(6)}</span>
                    <button onclick="copyCoordinates(${item.lat}, ${item.lng})" class="text-slate-400 hover:text-teal-700" title="Salin Lat, Lng"><i class="fa-regular fa-copy"></i></button>
                </span>
            </td>
            <td class="p-3"><span class="font-bold text-teal-700">${item.operator}</span></td>
            <td class="p-3 text-right font-mono font-extrabold" style="color:${cat.color}">${item.rsrp}</td>
            <td class="p-3 text-right font-mono text-slate-500">${item.rsrq}</td>
            <td class="p-3 text-right font-mono text-slate-500">${item.sinr}</td>
            <td class="p-3 text-right font-mono text-slate-700">${item.download} / ${item.upload}</td>
            <td class="p-3 text-right font-mono text-amber-600 font-semibold">${formatLatency(item.latency)}</td>
            <td class="p-3 text-center"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${cat.badgeClass}">${cat.name}</span></td>
            <td class="p-3 text-center no-print">
                <div class="flex items-center justify-center gap-1">
                    <a href="${earthUrl}" target="_blank" class="px-2 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-[10px] font-bold inline-flex items-center gap-1 transition" title="Buka Google Earth 3D (Pin GPS)">
                        <i class="fa-solid fa-earth-americas text-blue-600"></i> Earth
                    </a>
                    <a href="${mapsUrl}" target="_blank" class="p-1 px-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-300 text-[10px] transition" title="Buka di Google Maps">
                        <i class="fa-solid fa-location-dot text-rose-500"></i>
                    </a>
                </div>
            </td>
            <td class="p-3 text-center no-print">
                <div class="flex items-center justify-center gap-1">
                    <button onclick="openEditModal(${item.id})" class="text-amber-600 hover:text-amber-800 p-1.5 rounded-lg hover:bg-amber-50 transition" title="Edit Log Data">
                        <i class="fa-solid fa-pen-to-square"></i>
                    </button>
                    <button onclick="confirmDeleteRecord(${item.id})" class="text-rose-500 hover:text-rose-700 p-1.5 rounded-lg hover:bg-rose-50 transition" title="Hapus Data">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// 18. FITUR CRUD: EDIT DATA LOG
function openEditModal(id) {
    const item = activeDataset.find(d => d.id === id);
    if (!item) {
        showToast("Data log tidak ditemukan.", true);
        return;
    }

    document.getElementById('editId').value = item.id;
    document.getElementById('editLocation').value = item.location;
    document.getElementById('editOperator').value = item.operator;
    document.getElementById('editRSRP').value = item.rsrp;
    document.getElementById('editRSRQ').value = item.rsrq;
    document.getElementById('editSINR').value = item.sinr;
    document.getElementById('editDownload').value = item.download;
    document.getElementById('editUpload').value = item.upload;
    document.getElementById('editLatency').value = (item.latency !== null && item.latency !== undefined) ? item.latency : '';
    document.getElementById('editLat').value = item.lat;
    document.getElementById('editLng').value = item.lng;
    document.getElementById('editTerrain').value = item.terrain || '';

    document.getElementById('editModal').classList.remove('hidden');
}

function closeEditModal() {
    document.getElementById('editModal').classList.add('hidden');
}

function handleEditFormSubmit(e) {
    e.preventDefault();
    const id = parseInt(document.getElementById('editId').value);
    const index = activeDataset.findIndex(d => d.id === id);

    if (index === -1) {
        showToast("Gagal memperbarui data: ID tidak ditemukan.", true);
        return;
    }

    // Update data pada array
    activeDataset[index] = {
        ...activeDataset[index],
        location: document.getElementById('editLocation').value,
        operator: document.getElementById('editOperator').value,
        lat: parseFloat(document.getElementById('editLat').value),
        lng: parseFloat(document.getElementById('editLng').value),
        rsrp: parseFloat(document.getElementById('editRSRP').value),
        rsrq: parseFloat(document.getElementById('editRSRQ').value),
        sinr: parseFloat(document.getElementById('editSINR').value),
        download: parseFloat(document.getElementById('editDownload').value),
        upload: parseFloat(document.getElementById('editUpload').value),
        latency: document.getElementById('editLatency').value ? parseInt(document.getElementById('editLatency').value) : null,
        terrain: document.getElementById('editTerrain').value
    };

    saveDatasetToStorage();
    closeEditModal();
    populateFilterOptions();
    applyFilters();
    showToast(`Data log "${activeDataset[index].location}" berhasil diperbarui!`);
}

// 19. FITUR CRUD: HAPUS DATA LOG DENGAN KONFIRMASI
function confirmDeleteRecord(id) {
    const item = activeDataset.find(d => d.id === id);
    const locName = item ? item.location : "titik ini";

    if (confirm(`Apakah Anda yakin ingin menghapus data log pengukuran di "${locName}"?`)) {
        deleteRecord(id);
    }
}

function deleteRecord(id) {
    activeDataset = activeDataset.filter(d => d.id !== id);
    saveDatasetToStorage();
    populateFilterOptions();
    applyFilters();
    showToast('Data log pengukuran telah dihapus.');
}

// 20. FITUR CRUD: TAMBAH DATA LOG BARU
function openAddModal() {
    document.getElementById('addModal').classList.remove('hidden');
    autoFillMandehCenter();
}

function closeAddModal() {
    document.getElementById('addModal').classList.add('hidden');
}

function autoFillMandehCenter() {
    document.getElementById('inputLat').value = -1.183400;
    document.getElementById('inputLng').value = 100.417000;
}

function autoFillNyaloCenter() {
    document.getElementById('inputLat').value = -1.189500;
    document.getElementById('inputLng').value = 100.428500;
}

function getCurrentGPS(targetPrefix = 'input') {
    if ("geolocation" in navigator) {
        showToast("Mengakses sensor GPS perangkat...");
        navigator.geolocation.getCurrentPosition(
            (position) => {
                document.getElementById(`${targetPrefix}Lat`).value = position.coords.latitude.toFixed(6);
                document.getElementById(`${targetPrefix}Lng`).value = position.coords.longitude.toFixed(6);
                showToast("Koordinat GPS berhasil diperoleh!");
            },
            (error) => {
                showToast("Gagal mengambil GPS otomatis. Mengisi titik default Mandeh.", true);
                if (targetPrefix === 'input') autoFillMandehCenter();
            },
            { enableHighAccuracy: true, timeout: 8000 }
        );
    } else {
        showToast("Perangkat tidak mendukung geolokasi GPS.", true);
    }
}

function handleFormSubmit(e) {
    e.preventDefault();
    const now = new Date();
    const dateStr = now.toISOString().replace('T', ' ').substring(0, 16);

    const newRecord = {
        id: Date.now(),
        timestamp: dateStr,
        location: document.getElementById('inputLocation').value,
        operator: document.getElementById('inputOperator').value,
        lat: parseFloat(document.getElementById('inputLat').value),
        lng: parseFloat(document.getElementById('inputLng').value),
        rsrp: parseFloat(document.getElementById('inputRSRP').value),
        rsrq: parseFloat(document.getElementById('inputRSRQ').value),
        sinr: parseFloat(document.getElementById('inputSINR').value),
        download: parseFloat(document.getElementById('inputDownload').value),
        upload: parseFloat(document.getElementById('inputUpload').value),
        latency: document.getElementById('inputLatency').value ? parseInt(document.getElementById('inputLatency').value) : null,
        terrain: document.getElementById('inputTerrain') ? document.getElementById('inputTerrain').value : "Input lapangan baru di pesisir Mandeh / Sei Nyalo"
    };

    activeDataset.unshift(newRecord);
    saveDatasetToStorage();
    closeAddModal();
    populateFilterOptions();
    applyFilters();
    showToast('Log pengukuran Mandeh berhasil disimpan!');
    document.getElementById('addDataForm').reset();
}

// 21. MODAL GOOGLE EARTH DENGAN DETAIL KOORDINAT LENGKAP
function openEarthModal() {
    const modal = document.getElementById('earthModal');
    const select = document.getElementById('earthLocationSelect');
    select.innerHTML = '';

    activeDataset.forEach(item => {
        const opt = document.createElement('option');
        opt.value = item.id;
        opt.textContent = `${item.location} [${item.lat.toFixed(5)}, ${item.lng.toFixed(5)}] (${item.operator} • ${item.rsrp} dBm)`;
        select.appendChild(opt);
    });

    updateEarthDetails();
    modal.classList.remove('hidden');
}

function closeEarthModal() {
    document.getElementById('earthModal').classList.add('hidden');
}

function updateEarthDetails() {
    const select = document.getElementById('earthLocationSelect');
    const container = document.getElementById('earthLocationDetails');
    const launchBtn = document.getElementById('btnLaunchEarth3D');
    const mapsModalBtn = document.getElementById('btnLaunchMapsModal');
    const selectedId = parseInt(select.value);

    const item = activeDataset.find(d => d.id === selectedId) || activeDataset[0];
    if (!item) return;

    const cat = getSignalCategory(item.rsrp);
    const earthUrl = getGoogleEarth3DUrl(item.lat, item.lng);
    const mapsUrl = getGoogleMapsDirectUrl(item.lat, item.lng);
    launchBtn.href = earthUrl;
    if (mapsModalBtn) mapsModalBtn.href = mapsUrl;

    container.innerHTML = `
        <div class="flex items-start justify-between gap-3">
            <div>
                <h5 class="text-sm font-extrabold text-slate-900">${item.location}</h5>
                <span class="text-xs text-teal-700 font-bold">${item.operator}</span>
            </div>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${cat.badgeClass}">${cat.name}</span>
        </div>

        <div class="bg-blue-50/90 rounded-2xl p-3.5 border border-blue-200 space-y-2">
            <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-blue-900 flex items-center gap-1.5">
                    <i class="fa-solid fa-crosshairs text-blue-600"></i> Koordinat Target Google Earth 3D
                </span>
                <button onclick="copyCoordinates(${item.lat}, ${item.lng})" class="px-2.5 py-1 bg-white hover:bg-blue-100 border border-blue-300 rounded-lg text-[10px] font-sans font-bold text-blue-700 transition">
                    <i class="fa-regular fa-copy mr-1"></i> Salin Lintang & Bujur
                </button>
            </div>
            <div class="grid grid-cols-2 gap-2 text-xs font-mono">
                <div class="bg-white p-2.5 rounded-xl border border-blue-100 shadow-sm">
                    <span class="text-[10px] text-slate-500 font-sans block">Garis Lintang (Latitude)</span>
                    <strong class="text-sm text-blue-900 font-extrabold">${item.lat.toFixed(6)}°</strong>
                </div>
                <div class="bg-white p-2.5 rounded-xl border border-blue-100 shadow-sm">
                    <span class="text-[10px] text-slate-500 font-sans block">Garis Bujur (Longitude)</span>
                    <strong class="text-sm text-blue-900 font-extrabold">${item.lng.toFixed(6)}°</strong>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-3 gap-2 text-xs font-mono">
            <div class="bg-white p-2 rounded-xl border border-slate-200"><span class="text-slate-400 block text-[10px]">RSRP Sinyal</span><strong style="color:${cat.color}">${item.rsrp} dBm</strong></div>
            <div class="bg-white p-2 rounded-xl border border-slate-200"><span class="text-slate-400 block text-[10px]">Kecepatan DL</span><strong class="text-emerald-600">${item.download} Mbps</strong></div>
            <div class="bg-white p-2 rounded-xl border border-slate-200"><span class="text-slate-400 block text-[10px]">Latensi Ping</span><strong class="text-amber-600">${formatLatency(item.latency)}</strong></div>
        </div>

        <div class="p-2.5 bg-slate-100 rounded-xl border border-slate-200 text-slate-700 text-xs">
            <strong>Kondisi Bentang Alam / Medan:</strong>
            <p class="mt-0.5 text-slate-600">${item.terrain || 'Kawasan pesisir perairan teluk dan gugusan pulau karang Mandeh.'}</p>
        </div>
    `;
}

// 22. EKSPOR FILE KML UNTUK GOOGLE EARTH (DESKTOP & WEB)
function exportKMLGoogleEarth() {
    if (activeDataset.length === 0) {
        showToast("Tidak ada data untuk diekspor ke KML.", true);
        return;
    }

    let kml = `<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <name>Pemetaan Sinyal Telekomunikasi Mandeh &amp; Sei Nyalo - KKN UGM 2026</name>
    <description>Hasil survei kualitas jaringan operator seluler dan Menara BTS di Kawasan Wisata Mandeh dan Nagari Sei Nyalo Mudiak Aia.</description>
    
    <Style id="signalGood"><IconStyle><color>ff10b981</color><scale>1.2</scale><Icon><href>http://maps.google.com/mapfiles/kml/paddle/grn-circle.png</href></Icon></IconStyle></Style>
    <Style id="signalMedium"><IconStyle><color>fff59e0b</color><scale>1.1</scale><Icon><href>http://maps.google.com/mapfiles/kml/paddle/ylw-circle.png</href></Icon></IconStyle></Style>
    <Style id="signalWeak"><IconStyle><color>ffef4444</color><scale>1.3</scale><Icon><href>http://maps.google.com/mapfiles/kml/paddle/red-circle.png</href></Icon></IconStyle></Style>
    <Style id="btsTowerStyle"><IconStyle><color>ff2563eb</color><scale>1.4</scale><Icon><href>http://maps.google.com/mapfiles/kml/shapes/tower.png</href></Icon></IconStyle></Style>
`;

    // Folder Tower BTS
    kml += `  <Folder><name>Menara / Tower BTS</name>\n`;
    BTS_TOWERS.forEach(bts => {
        kml += `    <Placemark>
      <name><![CDATA[${bts.name}]]></name>
      <styleUrl>#btsTowerStyle</styleUrl>
      <description><![CDATA[
        <p><strong>Tipe:</strong> ${bts.type}</p>
        <p><strong>Operator:</strong> ${bts.operator}</p>
        <p><strong>Radius Jangkauan:</strong> ${(bts.radiusMeters / 1000).toFixed(1)} km</p>
        <p><strong>Tinggi:</strong> ${bts.height}</p>
        <p><strong>Frekuensi:</strong> ${bts.frequency}</p>
        <p><strong>Deskripsi:</strong> ${bts.description}</p>
      ]]></description>
      <Point><coordinates>${bts.lng},${bts.lat},0</coordinates></Point>
    </Placemark>\n`;
    });
    kml += `  </Folder>\n`;

    // Folder Titik Pengukuran Sinyal
    kml += `  <Folder><name>Titik Log Pengukuran Sinyal</name>\n`;
    activeDataset.forEach(d => {
        let styleId = "signalGood";
        if (d.rsrp < -100) styleId = "signalWeak";
        else if (d.rsrp < -90) styleId = "signalMedium";

        kml += `    <Placemark>
      <name><![CDATA[${d.location} (${d.operator})]]></name>
      <styleUrl>#${styleId}</styleUrl>
      <description><![CDATA[
        <p><strong>Provider:</strong> ${d.operator}</p>
        <p><strong>Garis Lintang:</strong> ${d.lat.toFixed(6)}</p>
        <p><strong>Garis Bujur:</strong> ${d.lng.toFixed(6)}</p>
        <p><strong>RSRP Daya:</strong> ${d.rsrp} dBm</p>
        <p><strong>Download:</strong> ${d.download} Mbps | <strong>Upload:</strong> ${d.upload} Mbps</p>
        <p><strong>Latency Ping:</strong> ${formatLatency(d.latency)}</p>
        <p><strong>Kondisi Medan:</strong> ${d.terrain || '-'}</p>
      ]]></description>
      <Point><coordinates>${d.lng},${d.lat},0</coordinates></Point>
    </Placemark>\n`;
    });
    kml += `  </Folder>\n`;

    kml += `  </Document>\n</kml>`;

    const blob = new Blob([kml], { type: 'application/vnd.google-earth.kml+xml' });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `Sinyal_Dan_Tower_BTS_Mandeh_GoogleEarth_${new Date().toISOString().substring(0,10)}.kml`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("File KML Menara BTS & Titik Sinyal berhasil diunduh!");
}

// 23. EKSPOR RAW CSV
function exportRawCSV() {
    if (activeDataset.length === 0) {
        showToast("Tidak ada data untuk diekspor.", true);
        return;
    }

    const headers = ["ID", "Timestamp", "Location", "Operator", "Latitude", "Longitude", "RSRP_dBm", "RSRQ_dB", "SINR_dB", "Download_Mbps", "Upload_Mbps", "Latency_ms", "Terrain"];
    const rows = activeDataset.map(d => [
        d.id, `"${d.timestamp}"`, `"${d.location}"`, `"${d.operator}"`, d.lat, d.lng, d.rsrp, d.rsrq, d.sinr, d.download, d.upload, d.latency, `"${d.terrain || ''}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Log_Sinyal_Mandeh_Nyalo_UGM_${new Date().toISOString().substring(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("Raw CSV berhasil diunduh.");
}

// 24. EKSPOR SUMMARY CSV
function exportSummaryCSV() {
    const groups = {};
    activeDataset.forEach(d => {
        const key = `${d.location}|||${d.operator}`;
        if (!groups[key]) groups[key] = { location: d.location, operator: d.operator, rsrps: [] };
        groups[key].rsrps.push(d.rsrp);
    });

    const headers = ["Location", "Operator", "Sample_Count", "Avg_RSRP_dBm", "Median_RSRP_dBm", "Weak_Signal_Percentage"];
    const rows = Object.values(groups).map(g => {
        const count = g.rsrps.length;
        const avgRsrp = (g.rsrps.reduce((a, b) => a + b, 0) / count).toFixed(1);
        const sorted = [...g.rsrps].sort((a, b) => a - b);
        const mid = Math.floor(sorted.length / 2);
        const medianRsrp = (sorted.length % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2).toFixed(1);
        const weakCount = g.rsrps.filter(r => r < -100).length;
        const weakPct = ((weakCount / count) * 100).toFixed(1);

        return [`"${g.location}"`, `"${g.operator}"`, count, avgRsrp, medianRsrp, `"${weakPct}%"`];
    });

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Ringkasan_Agregasi_Mandeh_${new Date().toISOString().substring(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("Ringkasan CSV berhasil diunduh.");
}

function triggerCSVUpload() {
    document.getElementById('csvFileInput').click();
}

function handleCSVImport(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        parseCSVAndAppend(e.target.result);
    };
    reader.readAsText(file);
}

function parseCSVAndAppend(csvText) {
    const lines = csvText.split('\n').map(l => l.trim()).filter(l => l.length > 0);
    if (lines.length < 2) {
        showToast("Format CSV tidak valid atau baris kosong.", true);
        return;
    }

    let addedCount = 0;
    for (let i = 1; i < lines.length; i++) {
        const cols = lines[i].split(',').map(c => c.replace(/^"|"$/g, '').trim());
        if (cols.length >= 8) {
            const newRec = {
                id: Date.now() + i,
                timestamp: cols[1] || new Date().toISOString().substring(0,16),
                location: cols[2] || "Import CSV Lokasi",
                operator: cols[3] || "Telkomsel",
                lat: parseFloat(cols[4]) || -1.1834,
                lng: parseFloat(cols[5]) || 100.4170,
                rsrp: parseFloat(cols[6]) || -95.0,
                rsrq: parseFloat(cols[7]) || -10.0,
                sinr: parseFloat(cols[8]) || 10.0,
                download: parseFloat(cols[9]) || 12.0,
                upload: parseFloat(cols[10]) || 5.0,
                latency: parseInt(cols[11]) || 40,
                terrain: cols[12] || "Data import CSV lapangan"
            };
            activeDataset.unshift(newRec);
            addedCount++;
        }
    }

    if (addedCount > 0) {
        saveDatasetToStorage();
        populateFilterOptions();
        applyFilters();
        showToast(`Berhasil mengimpor ${addedCount} baris data CSV!`);
    } else {
        showToast("Gagal memproses baris data CSV.", true);
    }
}

function resetToDemoData() {
    activeDataset = [...FIXED_HISTORICAL_DATA];
    saveDatasetToStorage();
    populateFilterOptions();
    resetFilters();
    showToast('Data pengukuran historis tahun lalu berhasil dipulihkan.');
}

function showToast(message, isError = false) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMsg');
    const toastIcon = document.getElementById('toastIcon');

    toastMsg.innerText = message;
    if (isError) {
        toastIcon.className = "fa-solid fa-circle-xmark text-rose-400 text-base";
    } else {
        toastIcon.className = "fa-solid fa-circle-check text-emerald-400 text-base";
    }

    toast.classList.remove('hidden');
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3500);
}

// ============================================================
// EXTENDED TAB SYSTEM — support new tabs (ai, recommender, qrcode, report-letter)
// ============================================================
function switchTab(tabId) {
    window.currentActiveTab = tabId;

    const panes = document.querySelectorAll('.tab-pane');
    panes.forEach(pane => pane.classList.add('hidden'));

    const targetPane = document.getElementById('tab-' + tabId);
    if (targetPane) targetPane.classList.remove('hidden');

    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.classList.remove('active-tab', 'bg-teal-600', 'text-white', 'border-teal-600', 'shadow-sm');
        btn.classList.add('bg-white', 'text-slate-600', 'border-slate-200');
        btn.removeAttribute('aria-current');
    });

    const activeBtn = document.getElementById('nav-' + tabId);
    if (activeBtn) {
        activeBtn.classList.remove('bg-white', 'text-slate-600', 'border-slate-200');
        activeBtn.classList.add('active-tab', 'bg-teal-600', 'text-white', 'border-teal-600', 'shadow-sm');
        activeBtn.setAttribute('aria-current', 'page');
    }

    if (history.replaceState) history.replaceState(null, null, '#' + tabId);

    if (tabId === 'map') {
        setTimeout(() => { if (typeof leafletMap !== 'undefined' && leafletMap) leafletMap.invalidateSize(); }, 150);
    } else if (tabId === 'analytics') {
        setTimeout(() => {
            if (typeof chartSpeedBar !== 'undefined' && chartSpeedBar) chartSpeedBar.resize();
            if (typeof chartCategoryDoughnut !== 'undefined' && chartCategoryDoughnut) chartCategoryDoughnut.resize();
            if (typeof chartTrendLine !== 'undefined' && chartTrendLine) chartTrendLine.resize();
        }, 100);
    } else if (tabId === 'earth') {
        if (typeof updateHubEarthDetails === 'function') updateHubEarthDetails();
    } else if (tabId === 'recommender') {
        renderRecommendations();
    }

    if (typeof refreshAnimationsForTab === 'function') {
        setTimeout(() => refreshAnimationsForTab(tabId), 60);
    }
}

// Fix initLeafletMap — use googleHybrid as default layer, remove voyager/dark
function initLeafletMap() {
    if (typeof leafletMap !== 'undefined' && leafletMap !== null) leafletMap.remove();

    leafletMap = L.map('map', {
        center: [-1.1850, 100.4150],
        zoom: 13,
        zoomControl: true,
        attributionControl: true
    });

    baseLayers = {
        googleHybrid: L.tileLayer('https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', {
            maxZoom: 20, attribution: '© Google Maps Satelit'
        }),
        googleRoadmap: L.tileLayer('https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
            maxZoom: 20, attribution: '© Google Maps Jalan'
        }),
        googleTerrain: L.tileLayer('https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}', {
            maxZoom: 20, attribution: '© Google Maps Terrain'
        })
    };

    currentBaseLayer = baseLayers.googleHybrid;
    currentBaseLayer.addTo(leafletMap);

    btsLayerGroup = L.layerGroup().addTo(leafletMap);
    if (typeof mapRadiusGroup !== 'undefined') mapRadiusGroup = L.layerGroup().addTo(leafletMap);
    mapMarkersGroup = L.layerGroup().addTo(leafletMap);

    if (typeof renderBtsTowers === 'function') renderBtsTowers();
    if (typeof renderDriveTestRoute === 'function') renderDriveTestRoute();
    setTimeout(() => { if (leafletMap) leafletMap.invalidateSize(); }, 300);
}

// Fix switchBaseMap — only 3 layers
function switchBaseMap(type) {
    if (!leafletMap || !baseLayers || !baseLayers[type]) return;

    leafletMap.removeLayer(currentBaseLayer);
    currentBaseLayer = baseLayers[type];
    currentBaseLayer.addTo(leafletMap);

    const layerKeys = ['googleHybrid', 'googleRoadmap', 'googleTerrain'];
    layerKeys.forEach(k => {
        const btn = document.getElementById('btnLayer' + k.charAt(0).toUpperCase() + k.slice(1));
        if (btn) {
            if (k === type) {
                btn.className = 'px-2.5 py-1 rounded-lg bg-teal-600 text-white shadow-sm transition';
            } else {
                btn.className = 'px-2.5 py-1 rounded-lg text-slate-600 hover:text-slate-900 transition';
            }
        }
    });

    const names = { googleHybrid: 'Satelit', googleRoadmap: 'Jalan', googleTerrain: 'Relief' };
    if (typeof showToast === 'function') showToast('Tampilan peta: ' + (names[type] || type));
}
// ============================================================
// RECOMMENDER ENGINE — QRIS & LIVE STREAMING SPOTS
// ============================================================
function renderRecommendations() {
    if (typeof activeDataset === 'undefined' || activeDataset.length === 0) {
        const empty = '<div class="text-center text-slate-400 text-xs py-8"><i class="fa-solid fa-circle-info text-2xl block mb-2"></i>Tambahkan data log terlebih dahulu</div>';
        const qC = document.getElementById('qrisRecommendations');
        const sC = document.getElementById('streamingRecommendations');
        const bC = document.getElementById('blankSpotWarnings');
        if (qC) qC.innerHTML = empty;
        if (sC) sC.innerHTML = empty;
        if (bC) bC.innerHTML = empty;
        return;
    }

    const data = activeDataset;

    // QRIS: Upload >= 5 Mbps AND Latency <= 50ms
    const qrisSpots = data.filter(d => (d.rsrp || -140) >= -90 && (d.sinr || 0) >= 10 && (d.latency === null || d.latency === undefined || d.latency <= 50)).sort((a, b) => b.rsrp - a.rsrp);
    const qrisContainer = document.getElementById('qrisRecommendations');
    if (qrisContainer) {
        if (qrisSpots.length === 0) {
            qrisContainer.innerHTML = '<div class="text-center text-slate-400 text-xs py-8"><i class="fa-solid fa-circle-xmark text-2xl block mb-2"></i>Belum ada spot yang memenuhi syarat QRIS stabil</div>';
        } else {
            qrisContainer.innerHTML = qrisSpots.map((d, i) => {
                const rankBadge = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i+1}`;
                return `<div class="flex items-center gap-3 p-3 bg-emerald-50 rounded-2xl border border-emerald-100">
                    <span class="text-lg shrink-0">${rankBadge}</span>
                    <div class="flex-grow min-w-0">
                        <p class="text-xs font-bold text-slate-900 truncate">${d.location}</p>
                        <p class="text-[10px] text-emerald-700 font-semibold">${d.operator} · Upload ${d.upload} Mbps · Latency ${formatLatency(d.latency)}</p>
                    </div>
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 shrink-0">QRIS ✓</span>
                </div>`;
            }).join('');
        }
    }

    // Streaming: Upload >= 8 Mbps AND SINR >= 10 dB
    const streamSpots = data.filter(d => (d.upload || 0) >= 8 && (d.sinr || 0) >= 10).sort((a, b) => b.upload - a.upload);
    const streamContainer = document.getElementById('streamingRecommendations');
    if (streamContainer) {
        if (streamSpots.length === 0) {
            streamContainer.innerHTML = '<div class="text-center text-slate-400 text-xs py-8"><i class="fa-solid fa-circle-xmark text-2xl block mb-2"></i>Belum ada spot yang memenuhi syarat streaming</div>';
        } else {
            streamContainer.innerHTML = streamSpots.map((d, i) => {
                const rankBadge = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i+1}`;
                return `<div class="flex items-center gap-3 p-3 bg-rose-50 rounded-2xl border border-rose-100">
                    <span class="text-lg shrink-0">${rankBadge}</span>
                    <div class="flex-grow min-w-0">
                        <p class="text-xs font-bold text-slate-900 truncate">${d.location}</p>
                        <p class="text-[10px] text-rose-700 font-semibold">${d.operator} · Upload ${d.upload} Mbps · SINR ${d.sinr} dB</p>
                    </div>
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800 shrink-0">🎥 Live OK</span>
                </div>`;
            }).join('');
        }
    }

    // Blank Spots
    const blankSpots = data.filter(d => (d.rsrp || 0) < -100).sort((a, b) => a.rsrp - b.rsrp);
    const blankContainer = document.getElementById('blankSpotWarnings');
    if (blankContainer) {
        if (blankSpots.length === 0) {
            blankContainer.innerHTML = '<div class="p-5 text-center text-emerald-600 text-xs"><i class="fa-solid fa-circle-check text-2xl block mb-2"></i>Tidak ada zona blank spot terdeteksi pada dataset saat ini.</div>';
        } else {
            blankContainer.innerHTML = '<div class="p-4 space-y-3">' + blankSpots.map(d => `
                <div class="flex items-start gap-3 p-3 bg-rose-50 rounded-2xl border border-rose-200">
                    <i class="fa-solid fa-triangle-exclamation text-rose-500 mt-0.5 shrink-0"></i>
                    <div class="flex-grow">
                        <p class="text-xs font-bold text-rose-900">${d.location}</p>
                        <p class="text-[10px] text-slate-600 mt-0.5">${d.operator} · RSRP <strong class="text-rose-600">${d.rsrp} dBm</strong> · Download ${d.download} Mbps · Latency ${formatLatency(d.latency)}</p>
                        <p class="text-[10px] text-rose-700 mt-1 font-medium">⚠ Sinyal kritis — tidak layak QRIS/streaming. Perlu repeater atau BTS baru.</p>
                    </div>
                    <div class="flex items-center gap-2">
                        <a href="${getGoogleMapsDirectUrl(d.lat, d.lng)}" target="_blank" class="text-[10px] px-2 py-1 bg-emerald-50 border border-emerald-300 rounded-lg text-emerald-700 font-bold hover:bg-emerald-100 transition whitespace-nowrap flex items-center gap-1">
                            <i class="fa-solid fa-location-dot"></i> Maps
                        </a>
                        <button onclick="copyCoordinates(${d.lat}, ${d.lng})" class="text-[10px] px-2 py-1 bg-white border border-rose-200 rounded-lg text-rose-700 font-bold hover:bg-rose-50 transition whitespace-nowrap">Salin GPS</button>
                    </div>
                </div>
            `).join('') + '</div>';
        }
    }
}

// ============================================================
// QR CODE CROWDSOURCING GENERATOR
// ============================================================
function generateQRCode() {
    const locationEl = document.getElementById('qrLocationSelect');
    const operatorEl = document.getElementById('qrOperatorSelect');
    if (!locationEl || !operatorEl) return;

    const location = locationEl.value;
    const operator = operatorEl.value;

    const baseUrl = window.location.href.split('#')[0];
    const params = new URLSearchParams({ loc: location, op: operator, src: 'qr-crowdsource' });
    const reportUrl = baseUrl + '#crud?' + params.toString();

    const qrSize = 200;
    const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${qrSize}x${qrSize}&data=${encodeURIComponent(reportUrl)}&color=0d9488&bgcolor=ffffff&ecc=M&margin=10`;

    const qrDisplay = document.getElementById('qrCodeDisplay');
    const qrInfo = document.getElementById('qrCodeInfo');
    if (qrDisplay) qrDisplay.classList.add('hidden');
    if (qrInfo) qrInfo.classList.remove('hidden');

    const canvas = document.getElementById('qrCodeCanvas');
    if (canvas) {
        canvas.innerHTML = `
            <div class="p-4 bg-white border-2 border-teal-500 rounded-2xl shadow-lg text-center">
                <img src="${qrApiUrl}" alt="QR Code ${location}" class="w-48 h-48 rounded-xl mx-auto"
                    onerror="this.alt='QR Code (Butuh internet)'; this.style.display='none'; this.parentElement.innerHTML += '<div class=\\'text-xs text-slate-400 py-8\\'>Hubungkan internet untuk generate QR</div>'">
                <div class="text-center mt-2 text-[10px] font-bold text-teal-700">📡 Lapor Sinyal di Sini</div>
            </div>
        `;
    }

    const locationLabel = document.getElementById('qrLocationLabel');
    if (locationLabel) locationLabel.textContent = '📍 ' + location + ' | ' + operator;

    const urlDisplay = document.getElementById('qrUrlDisplay');
    if (urlDisplay) urlDisplay.textContent = reportUrl.length > 60 ? reportUrl.substring(0, 57) + '...' : reportUrl;

    window._currentQRUrl = qrApiUrl;
    window._currentQRLocation = location;
    if (typeof showToast === 'function') showToast('QR Code untuk ' + location + ' berhasil dibuat!');
}

function downloadQRCode() {
    if (!window._currentQRUrl) return;
    const link = document.createElement('a');
    link.href = window._currentQRUrl;
    link.download = 'QR_Sinyal_' + (window._currentQRLocation || 'Mandeh').replace(/[^a-zA-Z0-9]/g, '_') + '.png';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    if (typeof showToast === 'function') showToast('QR Code PNG diunduh!');
}

// ============================================================
// SURAT REKOMENDASI RESMI AUTO-GENERATE & CUSTOM TEMPLATE MANDEH
const CUSTOM_LETTER_STORAGE_KEY = 'mandeh_custom_letter_template_v1';
const CUSTOM_KOP_STORAGE_KEY = 'mandeh_custom_letter_kop_v1';
const LETTER_TEMPLATES_STORAGE_KEY = 'mandeh_letter_templates_v2';
const LETTER_ACTIVE_TEMPLATE_KEY = 'mandeh_active_letter_template_v2';
const LETTER_CUSTOM_VARIABLES_KEY = 'mandeh_letter_custom_variables_v1';
const LETTER_VARIABLE_VALUES_KEY = 'mandeh_letter_variable_values_v1';

const DEFAULT_LETTER_VARIABLES = [
    ['NOMOR_SURAT', 'Nomor surat'], ['TANGGAL', 'Tanggal surat'], ['TUJUAN', 'Tujuan surat'],
    ['PERIHAL', 'Perihal surat'], ['WALI_NAGARI', 'Nama wali nagari'], ['AVG_RSRP', 'Rata-rata RSRP'],
    ['AVG_DL', 'Rata-rata download'], ['WEAK_COUNT', 'Jumlah titik lemah'], ['WEAK_PCT', 'Persentase titik lemah'],
    ['TOTAL_SAMPEL', 'Total sampel'], ['DAFTAR_BLANKSPOT', 'Daftar blankspot'],
    ['JENIS_SURAT', 'Jenis surat'], ['NAMA_PEMOHON', 'Nama pemohon'], ['NIK', 'NIK pemohon'],
    ['TEMPAT_TGL_LAHIR', 'Tempat tanggal lahir'], ['PEKERJAAN', 'Pekerjaan'], ['ALAMAT', 'Alamat'],
    ['KETERANGAN', 'Keterangan surat']
];

function readLetterJson(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch (e) { return fallback; }
}

function getLetterTemplates() {
    const templates = readLetterJson(LETTER_TEMPLATES_STORAGE_KEY, []);
    if (Array.isArray(templates) && templates.length) return templates;
    const legacy = readLetterJson(CUSTOM_LETTER_STORAGE_KEY, null);
    return legacy && legacy.html ? [{ id: 'legacy', ...legacy }] : [];
}

function getCustomLetterVariables() {
    const vars = readLetterJson(LETTER_CUSTOM_VARIABLES_KEY, []);
    return Array.isArray(vars) ? vars : [];
}

function getLetterVariableDefinitions() {
    return DEFAULT_LETTER_VARIABLES.map(([name, label]) => ({ name, label, builtin: true }))
        .concat(getCustomLetterVariables().map(item => ({ ...item, builtin: false })));
}

function getLetterVariableValues() { return readLetterJson(LETTER_VARIABLE_VALUES_KEY, {}); }

function persistLetterVariableValues() {
    const values = getLetterVariableDefinitions().reduce((result, item) => {
        const input = document.getElementById(`letterVarValue_${item.name}`);
        if (input) result[item.name] = input.value;
        return result;
    }, getLetterVariableValues());
    localStorage.setItem(LETTER_VARIABLE_VALUES_KEY, JSON.stringify(values));
}

function getSavedLetterTemplate() {
    const templates = getLetterTemplates();
    const activeId = localStorage.getItem(LETTER_ACTIVE_TEMPLATE_KEY);
    return templates.find(item => item.id === activeId) || templates[0] || null;
}

function getSavedLetterKop() {
    try {
        return localStorage.getItem(CUSTOM_KOP_STORAGE_KEY) || null;
    } catch (e) {
        return null;
    }
}

function updateLetterTemplateUI() {
    const tpl = getSavedLetterTemplate();
    const kop = getSavedLetterKop();
    const statusEl = document.getElementById('letterTemplateStatus');
    const resetBtn = document.getElementById('btnResetLetterTemplate');
    const select = document.getElementById('letterSavedTemplateSelect');
    const nameInput = document.getElementById('letterTemplateName');

    if (select) {
        const activeId = tpl && tpl.id;
        select.innerHTML = '<option value="">Pilih template tersimpan</option>' + getLetterTemplates()
            .map(item => `<option value="${item.id}">${item.name || 'Template tanpa nama'}</option>`).join('');
        if (activeId) select.value = activeId;
    }
    if (nameInput && tpl && !nameInput.value) nameInput.value = tpl.name || '';

    if (statusEl) {
        if (tpl && tpl.name) {
            statusEl.textContent = tpl.name;
            statusEl.className = 'px-2 py-0.5 rounded-md text-[10px] font-semibold bg-teal-600 text-white truncate max-w-[140px]';
        } else if (kop) {
            statusEl.textContent = 'Kop Surat Kustom';
            statusEl.className = 'px-2 py-0.5 rounded-md text-[10px] font-semibold bg-ocean-600 text-white truncate max-w-[140px]';
        } else {
            statusEl.textContent = 'Template Bawaan';
            statusEl.className = 'px-2 py-0.5 rounded-md text-[10px] font-semibold bg-white text-slate-600 border border-slate-200 truncate max-w-[140px]';
        }
    }
    if (resetBtn) {
        resetBtn.classList.toggle('hidden', !tpl && !kop);
    }
}

function saveLetterTemplateRecord(record) {
    const templates = getLetterTemplates().filter(item => item.id !== record.id);
    templates.unshift(record);
    localStorage.setItem(LETTER_TEMPLATES_STORAGE_KEY, JSON.stringify(templates));
    localStorage.setItem(LETTER_ACTIVE_TEMPLATE_KEY, record.id);
    localStorage.setItem(CUSTOM_LETTER_STORAGE_KEY, JSON.stringify(record));
    updateLetterTemplateUI();
}

function saveCurrentLetterTemplate() {
    const current = getSavedLetterTemplate();
    if (!current || !current.html) {
        if (typeof showToast === 'function') showToast('Upload atau pilih template terlebih dahulu.');
        return;
    }
    const input = document.getElementById('letterTemplateName');
    const name = (input && input.value.trim()) || current.name || 'Template Surat';
    saveLetterTemplateRecord({ ...current, id: current.id || `tpl_${Date.now()}`, name, updatedAt: new Date().toISOString() });
    if (typeof showToast === 'function') showToast(`Template "${name}" berhasil disimpan.`);
}

function selectSavedLetterTemplate(id) {
    if (!id) return;
    localStorage.setItem(LETTER_ACTIVE_TEMPLATE_KEY, id);
    const selected = getLetterTemplates().find(item => item.id === id);
    const nameInput = document.getElementById('letterTemplateName');
    if (selected && nameInput) nameInput.value = selected.name || '';
    updateLetterTemplateUI();
    generateLetter();
}

function deleteActiveLetterTemplate() {
    const current = getSavedLetterTemplate();
    if (!current) return;
    const remaining = getLetterTemplates().filter(item => item.id !== current.id);
    localStorage.setItem(LETTER_TEMPLATES_STORAGE_KEY, JSON.stringify(remaining));
    localStorage.setItem(LETTER_ACTIVE_TEMPLATE_KEY, remaining[0]?.id || '');
    if (remaining[0]) localStorage.setItem(CUSTOM_LETTER_STORAGE_KEY, JSON.stringify(remaining[0]));
    else localStorage.removeItem(CUSTOM_LETTER_STORAGE_KEY);
    if (current.id === 'legacy' || !remaining.length) localStorage.removeItem(CUSTOM_LETTER_STORAGE_KEY);
    const nameInput = document.getElementById('letterTemplateName');
    if (nameInput) nameInput.value = '';
    updateLetterTemplateUI();
    generateLetter();
    if (typeof showToast === 'function') showToast('Template aktif berhasil dihapus.');
}

function renderLetterCustomVariables() {
    const container = document.getElementById('customLetterVariables');
    const chipContainer = document.getElementById('letterVariableChips');
    if (!container) return;
    const custom = getCustomLetterVariables();
    const values = getLetterVariableValues();
    container.innerHTML = custom.length ? custom.map(item => `
        <div class="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] gap-1.5 items-center">
            <span class="font-mono text-[10px] text-teal-800 bg-white border border-teal-200 rounded-lg px-2 py-2 truncate" title="{{${item.name}}}">{{${item.name}}}</span>
            <input id="letterVarValue_${item.name}" value="${String(values[item.name] || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')}" oninput="persistLetterVariableValues()" aria-label="Nilai ${item.label}" placeholder="Isi ${item.label}" class="min-w-0 py-2 px-2 bg-white border border-teal-200 rounded-lg text-[11px] text-slate-800 focus:ring-2 focus:ring-teal-500 focus:outline-none">
            <button type="button" onclick="removeCustomLetterVariable('${item.name}')" class="w-8 h-8 text-rose-600 hover:bg-rose-50 rounded-lg" title="Hapus ${item.label}" aria-label="Hapus ${item.label}"><i class="fa-solid fa-xmark"></i></button>
        </div>`).join('') : '<p class="text-[10px] text-slate-500 italic">Belum ada variabel custom.</p>';
    if (chipContainer) {
        chipContainer.querySelectorAll('.custom-letter-var-chip').forEach(chip => chip.remove());
        const customChips = custom.map(item => `<button type="button" onclick="copyLetterVar('{{${item.name}}}')" class="custom-letter-var-chip cursor-pointer px-1.5 py-0.5 bg-white hover:bg-teal-100 border border-teal-200 rounded font-mono text-[10px] text-slate-700">{{${item.name}}}</button>`).join('');
        chipContainer.insertAdjacentHTML('beforeend', customChips);
    }
}

function addCustomLetterVariable() {
    const label = window.prompt('Nama variabel custom (contoh: Nama Ketua):');
    if (!label) return;
    const name = label.trim().toUpperCase().replace(/[^A-Z0-9]+/g, '_').replace(/^_|_$/g, '');
    if (!name || DEFAULT_LETTER_VARIABLES.some(([key]) => key === name) || getCustomLetterVariables().some(item => item.name === name)) {
        if (typeof showToast === 'function') showToast('Nama variabel sudah dipakai atau tidak valid.');
        return;
    }
    const vars = getCustomLetterVariables();
    vars.push({ name, label: label.trim() });
    localStorage.setItem(LETTER_CUSTOM_VARIABLES_KEY, JSON.stringify(vars));
    renderLetterCustomVariables();
    if (typeof showToast === 'function') showToast(`Variabel {{${name}}} ditambahkan.`);
}

function removeCustomLetterVariable(name) {
    localStorage.setItem(LETTER_CUSTOM_VARIABLES_KEY, JSON.stringify(getCustomLetterVariables().filter(item => item.name !== name)));
    const values = getLetterVariableValues();
    delete values[name];
    localStorage.setItem(LETTER_VARIABLE_VALUES_KEY, JSON.stringify(values));
    renderLetterCustomVariables();
}

function handleLetterTemplateUpload(event) {
    const file = event && event.target && event.target.files ? event.target.files[0] : null;
    if (!file) return;

    const ext = file.name.split('.').pop().toLowerCase();
    const saveAndRender = (htmlContent) => {
        try {
            saveLetterTemplateRecord({
                id: `tpl_${Date.now()}`,
                name: file.name,
                html: htmlContent,
                uploadedAt: new Date().toISOString()
            });
        } catch (e) {
            console.warn('Gagal menyimpan template ke localStorage:', e);
        }
        updateLetterTemplateUI();
        generateLetter();
        if (typeof showToast === 'function') showToast(`Template "${file.name}" berhasil dimuat!`);
    };

    if (ext === 'docx') {
        if (typeof mammoth === 'undefined') {
            if (typeof showToast === 'function') showToast('Library pembaca .docx belum siap. Gunakan file .html atau .txt.');
            return;
        }
        const reader = new FileReader();
        reader.onload = function(e) {
            mammoth.convertToHtml({ arrayBuffer: e.target.result })
                .then(result => {
                    const html = result.value && result.value.trim() ? result.value : '<p>(Dokumen Word kosong)</p>';
                    saveAndRender(html);
                })
                .catch(err => {
                    console.error('Mammoth error:', err);
                    if (typeof showToast === 'function') showToast('Gagal membaca file .docx. Pastikan format Word valid.');
                });
        };
        reader.readAsArrayBuffer(file);
    } else if (ext === 'html' || ext === 'htm') {
        const reader = new FileReader();
        reader.onload = function(e) {
            let raw = e.target.result || '';
            const bodyMatch = raw.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
            if (bodyMatch && bodyMatch[1]) raw = bodyMatch[1];
            saveAndRender(raw);
        };
        reader.readAsText(file, 'UTF-8');
    } else {
        const reader = new FileReader();
        reader.onload = function(e) {
            const text = (e.target.result || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            const html = text.split(/\r?\n\r?\n/).map(p => `<p style="margin-bottom: 10px;">${p.replace(/\r?\n/g, '<br>')}</p>`).join('');
            saveAndRender(html);
        };
        reader.readAsText(file, 'UTF-8');
    }

    event.target.value = '';
}

function handleLetterKopUpload(event) {
    const file = event && event.target && event.target.files ? event.target.files[0] : null;
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            localStorage.setItem(CUSTOM_KOP_STORAGE_KEY, e.target.result);
        } catch (err) {
            console.warn('Gagal menyimpan Kop Surat:', err);
        }
        updateLetterTemplateUI();
        generateLetter();
        if (typeof showToast === 'function') showToast(`Kop surat "${file.name}" berhasil diterapkan!`);
    };
    reader.readAsDataURL(file);
    event.target.value = '';
}

function resetLetterTemplate() {
    localStorage.removeItem(CUSTOM_LETTER_STORAGE_KEY);
    localStorage.removeItem(LETTER_TEMPLATES_STORAGE_KEY);
    localStorage.removeItem(LETTER_ACTIVE_TEMPLATE_KEY);
    localStorage.removeItem(CUSTOM_KOP_STORAGE_KEY);
    updateLetterTemplateUI();
    generateLetter();
    if (typeof showToast === 'function') showToast('Template surat dikembalikan ke format bawaan.');
}

function copyLetterVar(token) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(token).then(() => {
            if (typeof showToast === 'function') showToast(`Variabel ${token} disalin ke clipboard!`);
        });
    } else if (typeof showToast === 'function') {
        showToast(`Gunakan variabel: ${token}`);
    }
}

function downloadSampleLetterTemplate() {
    const sample = `PEMERINTAH NAGARI MANDEH
KECAMATAN KOTO XI TARUSAN, KABUPATEN PESISIR SELATAN
====================================================

Nomor    : {{NOMOR_SURAT}}
Lampiran : 1 (satu) berkas Data Pengukuran Sinyal
Perihal  : {{PERIHAL}}

Kepada Yth.
{{TUJUAN}}
di Tempat

Dengan hormat,

Berdasarkan hasil pemantauan jaringan seluler di kawasan Kepulauan Mandeh pada tanggal {{TANGGAL}} (total {{TOTAL_SAMPEL}} sampel pengukuran), diperoleh rata-rata kekuatan sinyal RSRP {{AVG_RSRP}} dBm dengan kecepatan unduh rata-rata {{AVG_DL}} Mbps.

Sebanyak {{WEAK_COUNT}} titik ({{WEAK_PCT}}%) tergolong sinyal lemah/blankspot, antara lain:
{{DAFTAR_BLANKSPOT}}

Demikian surat permohonan ini kami sampaikan untuk ditindaklanjuti.

Mandeh, {{TANGGAL}}
Wali Nagari,

{{WALI_NAGARI}}
`;
    const blob = new Blob([sample], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Contoh_Template_Surat_Mandeh.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    if (typeof showToast === 'function') showToast('Contoh template surat (.txt) berhasil diunduh!');
}

function toggleLetterEditable() {
    const el = document.getElementById('printableOfficialLetter');
    const btnText = document.getElementById('textToggleLetterEdit');
    if (!el) {
        generateLetter();
    }
    const target = document.getElementById('printableOfficialLetter');
    if (!target) return;
    const isEditing = target.getAttribute('contenteditable') === 'true';
    if (isEditing) {
        target.removeAttribute('contenteditable');
        target.style.outline = 'none';
        if (btnText) btnText.textContent = 'Edit Langsung';
        if (typeof showToast === 'function') showToast('Mode edit selesai. Siap diunduh ke Word/PDF.');
    } else {
        target.setAttribute('contenteditable', 'true');
        target.style.outline = '2px dashed #0d9488';
        target.focus();
        if (btnText) btnText.textContent = 'Selesai Edit';
        if (typeof showToast === 'function') showToast('Mode edit aktif — klik teks pada surat untuk mengubahnya langsung.');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    updateLetterTemplateUI();
    renderLetterCustomVariables();
    updateLetterTypeUI();
});
// ============================================================
function getLetterApplicantData() {
    const value = (id) => ((document.getElementById(id) || {}).value || '').trim();
    const safe = (text) => text.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char])).replace(/\r?\n/g, '<br>');
    return { name: safe(value('letterApplicantName') || 'Nama pemohon'), nik: safe(value('letterApplicantNik') || '-'), birth: safe(value('letterApplicantBirth') || '-'), job: safe(value('letterApplicantJob') || '-'), address: safe(value('letterApplicantAddress') || '-'), detail: safe(value('letterApplicantDetail') || '') };
}

function updateLetterTypeUI() {
    const type = (document.getElementById('letterType') || {}).value || 'rekomendasi';
    const fields = document.getElementById('letterApplicantFields');
    const title = document.querySelector('#tab-report-letter h2');
    const isCitizenLetter = type === 'domisili' || type === 'usaha';
    if (fields) fields.classList.toggle('hidden', !isCitizenLetter);
    if (title) title.textContent = type === 'domisili' ? 'Generator Surat Keterangan Domisili' : type === 'usaha' ? 'Generator Surat Keterangan Usaha' : 'Generator Surat Rekomendasi Resmi ke Diskominfo / Operator';
}

function generateLetter() {
    const waliName = (document.getElementById('letterHeadName') || {}).value || 'Wali Nagari';
    const targetEl = document.getElementById('letterTarget');
    const subjectEl = document.getElementById('letterSubject');
    const letterNo = (document.getElementById('letterNumber') || {}).value || '470/01/KNN/X/2026';

    if (!targetEl || !subjectEl) return;
    const targetFull = targetEl.options[targetEl.selectedIndex].text;
    const subject = subjectEl.value;
    const subjectFull = subjectEl.options[subjectEl.selectedIndex].text;
    const letterType = (document.getElementById('letterType') || {}).value || 'rekomendasi';
    const applicant = getLetterApplicantData();
    const typeLabel = letterType === 'domisili' ? 'Surat Keterangan Domisili' : letterType === 'usaha' ? 'Surat Keterangan Usaha' : 'Surat Rekomendasi Jaringan';

    const now = new Date();
    const dateStr = now.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

    const data = typeof activeDataset !== 'undefined' ? activeDataset : [];
    const weak = data.filter(d => (d.rsrp || 0) < -100);
    const avgRsrp = data.length > 0 ? (data.reduce((s, d) => s + (d.rsrp || 0), 0) / data.length).toFixed(1) : '-';
    const avgDl = data.length > 0 ? (data.reduce((s, d) => s + (d.download || 0), 0) / data.length).toFixed(1) : '-';
    const weakPct = data.length > 0 ? ((weak.length / data.length) * 100).toFixed(1) : '0.0';
    const weakLocList = [...new Set(weak.map(d => d.location))].slice(0, 5);
    const blankspotHtmlList = weakLocList.length > 0
        ? weakLocList.map((loc, i) => `${i + 1}. ${loc}`).join('<br>') + (weak.length > 5 ? `<br>... dan ${weak.length - 5} lokasi lainnya.` : '')
        : 'Tidak ada titik blankspot kritis pada filter aktif.';

    const savedTpl = getSavedLetterTemplate();
    const savedKop = getSavedLetterKop();

    if (savedTpl && savedTpl.html) {
        let subjectTextTpl = letterType !== 'rekomendasi'
            ? typeLabel
            : subject === 'blankspot'
            ? 'Permohonan Penanganan Wilayah Blank Spot Jaringan Seluler di Kawasan Wisata Mandeh dan Nagari Sei Nyalo Mudiak Aia'
            : (subjectFull + ' di Kawasan Wisata Mandeh dan Nagari Sei Nyalo Mudiak Aia');
        const hasPlaceholders = /\{\{[A-Z0-9_]+\}\}/i.test(savedTpl.html);
        const vars = {
            NOMOR_SURAT: letterNo,
            TANGGAL: dateStr,
            TUJUAN: targetFull,
            PERIHAL: subjectTextTpl,
            WALI_NAGARI: waliName,
            AVG_RSRP: `${avgRsrp}`,
            AVG_DL: `${avgDl}`,
            WEAK_COUNT: `${weak.length}`,
            WEAK_PCT: `${weakPct}`,
            TOTAL_SAMPEL: `${data.length}`,
            DAFTAR_BLANKSPOT: blankspotHtmlList,
            JENIS_SURAT: typeLabel,
            NAMA_PEMOHON: applicant.name,
            NIK: applicant.nik,
            TEMPAT_TGL_LAHIR: applicant.birth,
            PEKERJAAN: applicant.job,
            ALAMAT: applicant.address,
            KETERANGAN: applicant.detail,
            ...getLetterVariableValues()
        };

        let renderedBody = savedTpl.html;
        Object.keys(vars).forEach(key => {
            const re = new RegExp(`\\{\\{\\s*${key}\\s*\\}\\}`, 'gi');
            renderedBody = renderedBody.replace(re, vars[key]);
        });

        const kopBlock = savedKop
            ? `<div style="text-align: center; margin-bottom: 14px; border-bottom: 2px solid #000000; padding-bottom: 10px;"><img src="${savedKop}" alt="Kop Surat Mandeh" style="max-width: 100%; max-height: 140px; margin: 0 auto; display: block;"></div>`
            : '';

        const dataAppendix = !hasPlaceholders ? `
            <div style="margin-top: 22px; padding-top: 14px; border-top: 1.5px dashed #94a3b8; font-size: 9.5pt;">
                <div style="font-weight: bold; margin-bottom: 6px; text-transform: uppercase;">Lampiran Otomatis: Ringkasan Data Teknis Sinyal Kepulauan Mandeh (${dateStr})</div>
                <table style="width: 100%; border-collapse: collapse; font-size: 9.5pt; margin-bottom: 8px;">
                    <tr>
                        <td style="border: 1px solid #cbd5e1; padding: 5px 8px; background: #f8fafc;"><strong>Total Sampel</strong></td>
                        <td style="border: 1px solid #cbd5e1; padding: 5px 8px;">${data.length} titik</td>
                        <td style="border: 1px solid #cbd5e1; padding: 5px 8px; background: #f8fafc;"><strong>Rata-rata RSRP</strong></td>
                        <td style="border: 1px solid #cbd5e1; padding: 5px 8px;">${avgRsrp} dBm</td>
                    </tr>
                    <tr>
                        <td style="border: 1px solid #cbd5e1; padding: 5px 8px; background: #f8fafc;"><strong>Rata-rata Download</strong></td>
                        <td style="border: 1px solid #cbd5e1; padding: 5px 8px;">${avgDl} Mbps</td>
                        <td style="border: 1px solid #cbd5e1; padding: 5px 8px; background: #f8fafc;"><strong>Titik Lemah / Blankspot</strong></td>
                        <td style="border: 1px solid #cbd5e1; padding: 5px 8px;">${weak.length} titik (${weakPct}%)</td>
                    </tr>
                </table>
                <div><strong>Lokasi Prioritas Blankspot:</strong><br>${blankspotHtmlList}</div>
            </div>` : '';

        const customLetterHtml = `
            <div id="printableOfficialLetter" style="font-family: 'Times New Roman', Times, serif; color: #000000; background: #ffffff; padding: 32px 36px; max-width: 680px; margin: 0 auto; box-shadow: 0 4px 15px rgba(0,0,0,0.06); border-radius: 8px; line-height: 1.5; font-size: 11pt;">
                ${kopBlock}
                <div class="mandeh-custom-template-body">${renderedBody}</div>
                ${dataAppendix}
            </div>`;

        const preview = document.getElementById('letterPreview');
        if (preview) {
            preview.innerHTML = customLetterHtml;
            preview.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        if (typeof showToast === 'function') showToast(`Surat berhasil di-generate menggunakan template "${savedTpl.name}"!`);
        return;
    }

    let subjectText = '';
    let bodyText = '';

    if (letterType === 'domisili' || letterType === 'usaha') {
        subjectText = typeLabel.toUpperCase();
        const detail = applicant.detail || (letterType === 'domisili'
            ? 'benar berdomisili di wilayah Nagari Mandeh, Kecamatan Koto XI Tarusan, Kabupaten Pesisir Selatan.'
            : 'benar memiliki usaha yang berlokasi di wilayah Nagari Mandeh, Kecamatan Koto XI Tarusan, Kabupaten Pesisir Selatan.');
        bodyText = `Yang bertanda tangan di bawah ini menerangkan bahwa:<br><br>
            <table style="width:100%; border-collapse:collapse; margin-bottom:14px;">
                <tr><td style="width:150px;">Nama</td><td style="width:15px;">:</td><td><strong>${applicant.name}</strong></td></tr>
                <tr><td>NIK</td><td>:</td><td>${applicant.nik}</td></tr>
                <tr><td>Tempat, tanggal lahir</td><td>:</td><td>${applicant.birth}</td></tr>
                <tr><td>Pekerjaan</td><td>:</td><td>${applicant.job}</td></tr>
                <tr><td>Alamat</td><td>:</td><td>${applicant.address}</td></tr>
            </table>
            ${detail}<br><br>Demikian surat keterangan ini dibuat untuk dapat dipergunakan sebagaimana mestinya.`;
    } else if (subject === 'blankspot') {
        subjectText = 'Permohonan Penanganan Wilayah Blank Spot Jaringan Seluler di Kawasan Wisata Mandeh dan Nagari Sei Nyalo Mudiak Aia';
        bodyText = `Berdasarkan hasil survei dan pengukuran lapangan yang dilaksanakan oleh Tim Kuliah Kerja Nyata - Pembelajaran Pemberdayaan Masyarakat (KKN-PPM) Universitas Gadjah Mada Sub-unit Nagari Sei Nyalo &amp; Mandeh, Kecamatan Koto XI Tarusan, telah ditemukan <strong>${weak.length} titik lokasi</strong> yang terindikasi sebagai wilayah blank spot dengan kualitas sinyal sangat lemah (RSRP &lt; -100 dBm).

Titik-titik kritis tersebut antara lain:
${weakLocList.map((loc, i) => `${i+1}. ${loc}`).join('<br>')}
${weak.length > 5 ? `... dan ${weak.length - 5} lokasi lainnya.` : ''}

Kondisi ini berdampak langsung pada:
<ol class="list-decimal list-inside space-y-1 mt-2">
  <li>Terhambatnya akses layanan kesehatan digital dan administrasi online warga nagari;</li>
  <li>Tidak optimalnya layanan SPBE (Sistem Pemerintahan Berbasis Elektronik) di kantor nagari;</li>
  <li>Kerugian ekonomi sektor wisata akibat sulitnya transaksi digital QRIS dan pemasaran online bagi pelaku UMKM;</li>
  <li>Terbatasnya akses informasi dan pendidikan digital bagi masyarakat, khususnya pelajar.</li>
</ol>

Rata-rata kualitas sinyal terukur di kawasan ini adalah RSRP <strong>${avgRsrp} dBm</strong> dengan kecepatan unduh rata-rata <strong>${avgDl} Mbps</strong>, di mana <strong>${weakPct}%</strong> dari total sampel tergolong lemah/kritis.`;
    } else {
        subjectText = subjectFull + ' di Kawasan Wisata Mandeh dan Nagari Sei Nyalo Mudiak Aia';
        bodyText = `Berdasarkan hasil survei dan pengukuran lapangan yang dilaksanakan oleh Tim KKN-PPM UGM Sub-unit Nagari Sei Nyalo &amp; Mandeh, diperoleh data bahwa kondisi jaringan seluler di kawasan ini memerlukan perhatian serius.

Data pengukuran menunjukkan rata-rata kualitas sinyal RSRP <strong>${avgRsrp} dBm</strong> dengan throughput unduh rata-rata <strong>${avgDl} Mbps</strong>. Sebanyak <strong>${weakPct}%</strong> dari total <strong>${data.length}</strong> titik sampel terindikasi sinyal lemah/kritis.`;
    }

    const letterHtml = `
        <div id="printableOfficialLetter" style="font-family: 'Times New Roman', Times, serif; color: #000000; background: #ffffff; padding: 32px 36px; max-width: 680px; margin: 0 auto; box-shadow: 0 4px 15px rgba(0,0,0,0.06); border-radius: 8px; line-height: 1.5; font-size: 11pt;">
            <!-- Kop Surat -->
            ${savedKop ? `<div style="text-align: center; margin-bottom: 14px; border-bottom: 2px solid #000000; padding-bottom: 10px;"><img src="${savedKop}" alt="Kop Surat Mandeh" style="max-width: 100%; max-height: 140px; margin: 0 auto; display: block;"></div>` : `<div style="text-align: center; border-bottom: 3px double #000000; padding-bottom: 12px; margin-bottom: 16px;">
                <div style="font-size: 14pt; font-weight: bold; text-transform: uppercase; letter-spacing: 0.5px;">PEMERINTAH NAGARI SEI NYALO MUDIAK AIA</div>
                <div style="font-size: 11pt; font-weight: bold;">Kecamatan Koto XI Tarusan, Kabupaten Pesisir Selatan</div>
                <div style="font-size: 11pt;">Provinsi Sumatera Barat</div>
                <div style="font-size: 8.5pt; color: #555555; margin-top: 2px;">Jl. Mandeh No. 1, Kec. Koto XI Tarusan, Kab. Pesisir Selatan 25664</div>
            </div>`}

            <!-- Nomor Surat & Informasi Header -->
            <table style="width: 100%; font-size: 10.5pt; margin-bottom: 14px; border-collapse: collapse;">
                <tr>
                    <td style="width: 80px; vertical-align: top;">Nomor</td>
                    <td style="width: 15px; vertical-align: top;">:</td>
                    <td style="vertical-align: top; font-weight: bold;">${letterNo}</td>
                    <td style="text-align: right; vertical-align: top;">Sei Nyalo, ${dateStr}</td>
                </tr>
                <tr>
                    <td style="vertical-align: top;">Lampiran</td>
                    <td style="vertical-align: top;">:</td>
                    <td colspan="2" style="vertical-align: top;">1 (satu) berkas Data Pengukuran Sinyal Lapangan</td>
                </tr>
                <tr>
                    <td style="vertical-align: top;">Perihal</td>
                    <td style="vertical-align: top;">:</td>
                    <td colspan="2" style="vertical-align: top; font-weight: bold;">${subjectText}</td>
                </tr>
            </table>

            <!-- Tujuan Surat -->
            <div style="font-size: 10.5pt; margin-bottom: 14px; line-height: 1.4;">
                <div>Kepada Yth.</div>
                <div style="font-weight: bold;">${targetFull}</div>
                <div>di Tempat</div>
            </div>

            <!-- Salam Pembuka -->
            <div style="font-size: 10.5pt; margin-bottom: 8px;">Assalamu'alaikum Warahmatullahi Wabarakatuh,</div>
            <div style="font-size: 10.5pt; margin-bottom: 10px;">Dengan hormat,</div>

            <!-- Isi Surat -->
            <div style="font-size: 10.5pt; text-align: justify; margin-bottom: 12px; line-height: 1.5;">${bodyText}</div>

            <!-- Penutup -->
            ${letterType === 'rekomendasi' ? `<div style="font-size: 10.5pt; text-align: justify; margin-bottom: 12px; line-height: 1.5;">
                Sehubungan dengan hal tersebut di atas, kami sangat mengharapkan perhatian dan tindak lanjut dari Bapak/Ibu untuk segera melakukan evaluasi dan intervensi terhadap kondisi infrastruktur jaringan telekomunikasi di kawasan ini, demi mendukung:
                <ol style="margin-top: 6px; margin-bottom: 6px; padding-left: 22px;">
                    <li style="margin-bottom: 4px;">Pengembangan ekonomi digital UMKM dan wisata bahari Kawasan Mandeh;</li>
                    <li style="margin-bottom: 4px;">Peningkatan kualitas layanan publik berbasis digital di tingkat nagari;</li>
                    <li style="margin-bottom: 4px;">Pemerataan akses internet yang merupakan hak konstitusional warga negara.</li>
                </ol>
            </div>
            <div style="font-size: 10.5pt; text-align: justify; margin-bottom: 8px;">Demikian surat permohonan dan rekomendasi ini kami sampaikan. Atas perhatian dan kerja sama yang baik, kami ucapkan terima kasih.</div>` : ''}
            <div style="font-size: 10.5pt; margin-bottom: 18px;">Wassalamu'alaikum Warahmatullahi Wabarakatuh.</div>

            <!-- Tanda Tangan -->
            <table style="width: 100%; font-size: 10.5pt; margin-top: 24px; border-collapse: collapse;">
                <tr>
                    <td style="width: 50%; text-align: center; vertical-align: top;">
                        <div>Mengetahui,</div>
                        <div style="font-weight: bold;">Koordinator Tim KKN-PPM UGM</div>
                        <div style="font-size: 9.5pt; color: #444444;">Sub-unit Mandeh &amp; Sei Nyalo</div>
                        <div style="height: 65px;"></div>
                        <div style="font-weight: bold; border-top: 1px solid #000000; width: 170px; margin: 0 auto; padding-top: 2px;">Koordinator Lapangan</div>
                        <div style="font-size: 8.5pt; color: #555555;">NIM. 22/XXXXXX/SV/XXXXX</div>
                    </td>
                    <td style="width: 50%; text-align: center; vertical-align: top;">
                        <div>Nagari Sei Nyalo, ${dateStr}</div>
                        <div style="font-weight: bold;">Wali Nagari Sei Nyalo Mudiak Aia</div>
                        <div style="font-size: 9.5pt; color: #444444;">Kec. Koto XI Tarusan</div>
                        <div style="height: 65px;"></div>
                        <div style="font-weight: bold; border-top: 1px solid #000000; width: 170px; margin: 0 auto; padding-top: 2px;">${waliName}</div>
                        <div style="font-size: 8.5pt; color: #555555;">NIP. —</div>
                    </td>
                </tr>
            </table>

            <!-- Tembusan -->
            <div style="margin-top: 24px; padding-top: 8px; border-top: 1px solid #dddddd; font-size: 8.5pt; color: #444444;">
                <div style="font-weight: bold;">Tembusan:</div>
                <ol style="margin-top: 2px; padding-left: 18px; margin-bottom: 0;">
                    <li>Bupati Pesisir Selatan (sebagai laporan)</li>
                    <li>Kepala Dinas Komunikasi dan Informatika Kab. Pesisir Selatan</li>
                    <li>Camat Koto XI Tarusan</li>
                    <li>Arsip Nagari</li>
                </ol>
            </div>
        </div>
    `;

    const preview = document.getElementById('letterPreview');
    if (preview) {
        preview.innerHTML = letterHtml;
        // Scroll otomatis ke pratinjau surat
        preview.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    if (typeof showToast === 'function') showToast(`${typeLabel} berhasil ditampilkan! Silakan pilih Unduh Word atau PDF.`);
}


// ============================================================
// FILTER PANEL (HAMBURGER 3 GARIS) HANDLERS
// ============================================================
function toggleMainMenu() {
    const menu = document.getElementById('mainMenuDropdown');
    const overlay = document.getElementById('mainMenuOverlay');
    if (!menu || !overlay) return;

    if (menu.classList.contains('translate-x-full')) {
        openMainMenu();
    } else {
        closeMainMenu();
    }
}

function openMainMenu() {
    const menu = document.getElementById('mainMenuDropdown');
    const overlay = document.getElementById('mainMenuOverlay');
    if (!menu || !overlay) return;

    overlay.classList.remove('hidden');
    menu.classList.remove('translate-x-full', 'invisible', 'pointer-events-none');
    menu.style.visibility = 'visible';
    menu.style.pointerEvents = 'auto';
    document.body.classList.add('overflow-hidden');
}

function closeMainMenu() {
    const menu = document.getElementById('mainMenuDropdown');
    const overlay = document.getElementById('mainMenuOverlay');
    if (!menu || !overlay) return;

    menu.classList.add('translate-x-full', 'invisible', 'pointer-events-none');
    menu.style.visibility = 'hidden';
    menu.style.pointerEvents = 'none';
    overlay.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
}

document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;

    const mainMenu = document.getElementById('mainMenuDropdown');
    if (mainMenu && !mainMenu.classList.contains('translate-x-full')) {
        closeMainMenu();
        return;
    }

    if (typeof closeAddModal === 'function') closeAddModal();
});

function toggleFilterPanel() {
    const panel = document.getElementById('filterPanel');
    const overlay = document.getElementById('filterOverlay');
    if (!panel || !overlay) return;

    const isHidden = panel.classList.contains('translate-x-full');
    if (isHidden) {
        openFilterPanel();
    } else {
        closeFilterPanel();
    }
}

function openFilterPanel() {
    const panel = document.getElementById('filterPanel');
    const overlay = document.getElementById('filterOverlay');
    if (!panel || !overlay) return;

    overlay.classList.remove('hidden');
    panel.classList.remove('translate-x-full');
    document.body.classList.add('overflow-hidden');
    updateFilterPanelTags();
}

function closeFilterPanel() {
    const panel = document.getElementById('filterPanel');
    const overlay = document.getElementById('filterOverlay');
    if (!panel || !overlay) return;

    panel.classList.add('translate-x-full');
    overlay.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
}

function updateFilterPanelTags() {
    const locFilter = (document.getElementById('locationFilter') || {}).value || 'ALL';
    const opFilter = (document.getElementById('operatorFilter') || {}).value || 'ALL';
    const qualFilter = (document.getElementById('signalQualityFilter') || {}).value || 'ALL';
    const tagsContainer = document.getElementById('filterTagsPanel');
    const dot = document.getElementById('filterActiveDot');

    const isAnyActive = (locFilter !== 'ALL' || opFilter !== 'ALL' || qualFilter !== 'ALL');
    if (dot) {
        if (isAnyActive) dot.classList.remove('hidden');
        else dot.classList.add('hidden');
    }

    if (!tagsContainer) return;

    if (!isAnyActive) {
        tagsContainer.innerHTML = '<span class="px-2.5 py-1 bg-slate-100 text-slate-500 rounded-full text-xs">Belum ada filter aktif</span>';
        return;
    }

    let tagsHtml = '';
    if (locFilter !== 'ALL') {
        tagsHtml += `<span class="inline-flex items-center gap-1 px-2.5 py-1 bg-teal-50 text-teal-700 border border-teal-200 rounded-full text-xs font-medium"><i class="fa-solid fa-map-pin text-[10px]"></i> ${locFilter}</span>`;
    }
    if (opFilter !== 'ALL') {
        tagsHtml += `<span class="inline-flex items-center gap-1 px-2.5 py-1 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-full text-xs font-medium"><i class="fa-solid fa-signal text-[10px]"></i> ${opFilter}</span>`;
    }
    if (qualFilter !== 'ALL') {
        const qText = qualFilter === 'GOOD' ? 'Sangat Baik' : (qualFilter === 'MEDIUM' ? 'Sedang' : 'Lemah/Kritis');
        tagsHtml += `<span class="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-full text-xs font-medium"><i class="fa-solid fa-wifi text-[10px]"></i> ${qText}</span>`;
    }
    tagsContainer.innerHTML = tagsHtml;
}


// Helper: Buka Kawasan Mandeh atau Titik Terpilih di Google Maps
function openMapsCurrentLocation() {
    if (typeof leafletMap !== 'undefined' && leafletMap) {
        const center = leafletMap.getCenter();
        const url = getGoogleMapsDirectUrl(center.lat, center.lng);
        window.open(url, '_blank');
    } else {
        window.open('https://www.google.com/maps/search/?api=1&query=-1.185000,100.415000', '_blank');
    }
}


// ============================================================
// FITUR LEBARKAN PETA (FULLSCREEN / EXPAND VIEW)
// ============================================================
let isMapExpanded = false;

function toggleMapFullscreen() {
    const card = document.getElementById('mapCardContainer');
    const icon = document.getElementById('iconMapFullscreen');
    const text = document.getElementById('textMapFullscreen');
    const btn = document.getElementById('btnMapFullscreen');
    if (!card) return;

    isMapExpanded = !isMapExpanded;

    if (isMapExpanded) {
        card.classList.add('map-fullscreen-card');
        document.body.classList.add('overflow-hidden');
        if (icon) {
            icon.classList.remove('fa-expand');
            icon.classList.add('fa-compress');
        }
        if (text) text.textContent = 'Kecilkan';
        if (btn) {
            btn.classList.remove('bg-slate-100', 'text-slate-700');
            btn.classList.add('bg-teal-600', 'text-white', 'border-teal-600');
        }
        if (typeof showToast === 'function') showToast('Peta dilebarkan ke layar penuh (Tekan Esc untuk keluar).');
    } else {
        card.classList.remove('map-fullscreen-card');
        document.body.classList.remove('overflow-hidden');
        if (icon) {
            icon.classList.remove('fa-compress');
            icon.classList.add('fa-expand');
        }
        if (text) text.textContent = 'Lebarkan';
        if (btn) {
            btn.classList.add('bg-slate-100', 'text-slate-700');
            btn.classList.remove('bg-teal-600', 'text-white', 'border-teal-600');
        }
    }

    // Invalidate size agar leaflet menyesuaikan dimensi layar baru
    setTimeout(() => {
        if (typeof leafletMap !== 'undefined' && leafletMap) {
            leafletMap.invalidateSize();
            if (activeDataset && activeDataset.length > 0) {
                const bounds = activeDataset.map(d => [d.lat, d.lng]);
                leafletMap.fitBounds(bounds, { padding: [50, 50], animate: true });
            }
        }
    }, 200);
}

// Tutup fullscreen saat tekan ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && isMapExpanded) {
        toggleMapFullscreen();
    }
});


// ============================================================
// TOGGLE INDIKATOR SINYAL RSRP (FLOATING LEGEND)
// ============================================================
let isLegendVisible = true;

function toggleMapLegend() {
    const legend = document.getElementById('mapSignalLegend');
    const btn = document.getElementById('btnToggleLegend');
    const text = document.getElementById('textToggleLegend');
    if (!legend) return;

    isLegendVisible = !isLegendVisible;

    if (isLegendVisible) {
        legend.classList.remove('hidden');
        if (btn) {
            btn.classList.remove('bg-slate-100', 'text-slate-600', 'border-slate-300');
            btn.classList.add('bg-teal-50', 'text-teal-700', 'border-teal-200');
        }
        if (text) text.textContent = 'Indikator Sinyal';
        if (typeof showToast === 'function') showToast('Indikator sinyal ditampilkan.');
    } else {
        legend.classList.add('hidden');
        if (btn) {
            btn.classList.remove('bg-teal-50', 'text-teal-700', 'border-teal-200');
            btn.classList.add('bg-slate-100', 'text-slate-600', 'border-slate-300');
        }
        if (text) text.textContent = 'Indikator (Sembunyi)';
        if (typeof showToast === 'function') showToast('Indikator sinyal disembunyikan agar tampilan peta lebih leluasa.');
    }
}

// ============================================================
// GENERATOR & DOWNLOAD DOKUMEN PDF & WORD (TANPA DIALOG PRINT)
// ============================================================
function downloadLetterPDF() {
    // Pastikan surat sudah di-generate
    const checkEl = document.getElementById('printableOfficialLetter');
    if (!checkEl) {
        generateLetter();
    }
    
    const targetElement = document.getElementById('printableOfficialLetter');
    if (!targetElement) return;

    const letterNo = (document.getElementById('letterNumber') || {}).value || 'Surat_Rekomendasi';
    const cleanFileName = `Surat_Rekomendasi_Mandeh_${letterNo.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`;

    // Clone element dan buat wrapper di luar viewport agar styling 100% utuh tanpa pengaruh scroll/overflow
    const clone = targetElement.cloneNode(true);
    clone.style.width = '700px';
    clone.style.maxWidth = '700px';
    clone.style.boxShadow = 'none';
    clone.style.margin = '0';
    clone.style.padding = '24px 30px';
    clone.style.background = '#ffffff';

    const container = document.createElement('div');
    container.style.position = 'fixed';
    container.style.top = '-9999px';
    container.style.left = '0';
    container.style.width = '700px';
    container.style.background = '#ffffff';
    container.style.zIndex = '-9999';
    container.appendChild(clone);
    document.body.appendChild(container);

    const opt = {
        margin:       [8, 10, 8, 10],
        filename:     cleanFileName,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { 
            scale: 2, 
            useCORS: true, 
            letterRendering: true,
            scrollY: 0,
            scrollX: 0
        },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    if (typeof showToast === 'function') showToast('Sedang memproses dan mengunduh berkas PDF resmi...');

    if (typeof html2pdf !== 'undefined') {
        html2pdf().set(opt).from(clone).save().then(() => {
            document.body.removeChild(container);
            if (typeof showToast === 'function') showToast('File PDF Surat Rekomendasi berhasil diunduh!');
        }).catch(err => {
            console.error('PDF error:', err);
            document.body.removeChild(container);
            window.print();
        });
    } else {
        document.body.removeChild(container);
        window.print();
    }
}

// Download Dokumen Surat Format Microsoft Word (.doc)
function downloadLetterWord() {
    const checkEl = document.getElementById('printableOfficialLetter');
    if (!checkEl) {
        generateLetter();
    }

    const targetElement = document.getElementById('printableOfficialLetter');
    if (!targetElement) return;

    const letterNo = (document.getElementById('letterNumber') || {}).value || 'Surat_Rekomendasi';
    const cleanFileName = `Surat_Rekomendasi_Mandeh_${letterNo.replace(/[^a-zA-Z0-9]/g, '_')}.doc`;

    // Buat header HTML yang kompatibel dengan Microsoft Word
    const header = `<html xmlns:o='urn:schemas-microsoft-com:office:office' ` +
                   `xmlns:w='urn:schemas-microsoft-com:office:word' ` +
                   `xmlns='http://www.w3.org/TR/REC-html40'>` +
                   `<head><meta charset='utf-8'><title>Surat Rekomendasi</title>` +
                   `<style>` +
                   `@page Section1 {size:595.3pt 841.9pt; margin:72.0pt 72.0pt 72.0pt 72.0pt; mso-header-margin:35.4pt; mso-footer-margin:35.4pt; mso-paper-source:0;}` +
                   `div.Section1 {page:Section1;}` +
                   `body {font-family: 'Times New Roman', serif; font-size: 11pt; line-height: 1.5; color: #000;}` +
                   `table {border-collapse: collapse; width: 100%;}` +
                   `</style></head><body><div class="Section1">`;
    const footer = `</div></body></html>`;

    const sourceHTML = header + targetElement.innerHTML + footer;
    const blob = new Blob(['\ufeff', sourceHTML], {
        type: 'application/msword'
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = cleanFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    if (typeof showToast === 'function') showToast('Berkas Microsoft Word (.doc) berhasil diunduh!');
}

function downloadReportPDF() {
    // Buat container terisolasi untuk cetak laporan teknis ringkasan
    const summaryContainer = document.querySelector('#tab-report .bg-white') || document.getElementById('tab-report');
    if (!summaryContainer) return;

    const opt = {
        margin:       [10, 10, 10, 10],
        filename:     `Laporan_Teknis_Jaringan_Mandeh_${new Date().toISOString().substring(0, 10)}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'landscape' }
    };

    if (typeof showToast === 'function') showToast('Sedang memproses unduhan PDF Laporan...');

    if (typeof html2pdf !== 'undefined') {
        html2pdf().set(opt).from(summaryContainer).save().then(() => {
            if (typeof showToast === 'function') showToast('File PDF Laporan Teknis berhasil diunduh!');
        }).catch(err => {
            console.error('PDF error:', err);
            window.print();
        });
    } else {
        window.print();
    }
}

// ============================================================
// VISUALISASI LINTASAN DRIVE TEST TELKOMSEL 17.60 KM (G-NETTRACK PRO)
// ============================================================
let driveTestRouteGroup = null;

function getRouteSegmentColor(rsrp, tech) {
    if (tech !== '4G' && tech !== '2G') return '#0f172a'; // Hitam: Tanpa layanan / Blankspot
    if (rsrp >= -80) return '#15803d';  // Hijau tua: Sangat Baik
    if (rsrp > -90) return '#22c55e';   // Hijau: Baik
    if (rsrp > -100) return '#f59e0b';  // Kuning/Jingga: Cukup
    if (rsrp > -110) return '#ef4444';  // Merah: Buruk
    return '#991b1b';                   // Merah tua: Sangat Buruk
}

function renderDriveTestRoute() {
    if (typeof leafletMap === 'undefined' || !leafletMap || typeof DRIVE_TEST_ROUTE === 'undefined') return;
    if (driveTestRouteGroup) {
        leafletMap.removeLayer(driveTestRouteGroup);
    }
    driveTestRouteGroup = L.layerGroup().addTo(leafletMap);

    for (let i = 0; i < DRIVE_TEST_ROUTE.length - 1; i++) {
        const p1 = DRIVE_TEST_ROUTE[i];
        const p2 = DRIVE_TEST_ROUTE[i + 1];
        const color = getRouteSegmentColor(p2[2], p2[3]);

        const seg = L.polyline([[p1[0], p1[1]], [p2[0], p2[1]]], {
            color: color,
            weight: 5,
            opacity: 0.85,
            lineCap: 'round'
        });

        const statusText = (p2[3] !== '4G' && p2[3] !== '2G') ? 'TANPA LAYANAN (Blankspot)' : `${p2[3]} | RSRP ${p2[2]} dBm`;
        seg.bindTooltip(`<strong>Drive Test Telkomsel</strong><br>${statusText}`, { sticky: true });
        driveTestRouteGroup.addLayer(seg);
    }
}

// ============================================================
// LENIS SMOOTH SCROLL, GSAP + SCROLLTRIGGER (WORD REVEAL), & MOTION CARDS
// ============================================================
window.lenisInstance = null;

function initLenisSmoothScroll() {
    if (typeof Lenis === 'undefined') return;
    if (window.lenisInstance) return;

    // Prevent Lenis from hijacking inner scrollable containers
    ['letterPreview', 'qrisRecommendations', 'streamingRecommendations', 'filterPanel', 'mainMenuDropdown'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.setAttribute('data-lenis-prevent', '');
    });

    window.lenisInstance = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.95
    });

    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        window.lenisInstance.on('scroll', ScrollTrigger.update);
        gsap.ticker.add((time) => {
            if (window.lenisInstance) window.lenisInstance.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);
    } else {
        function raf(time) {
            if (window.lenisInstance) window.lenisInstance.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
    }
}

function splitHeadingIntoWords(el) {
    if (!el || el.dataset.wordsSplit === 'true') return;
    el.dataset.wordsSplit = 'true';

    const childNodes = Array.from(el.childNodes);
    const fragment = document.createDocumentFragment();

    childNodes.forEach(node => {
        if (node.nodeType === Node.TEXT_NODE) {
            const parts = node.textContent.split(/(\s+)/);
            parts.forEach(part => {
                if (part.trim().length > 0) {
                    const wrap = document.createElement('span');
                    wrap.className = 'gsap-word-wrap';
                    const inner = document.createElement('span');
                    inner.className = 'gsap-word';
                    inner.textContent = part;
                    wrap.appendChild(inner);
                    fragment.appendChild(wrap);
                } else if (part.length > 0) {
                    fragment.appendChild(document.createTextNode(part));
                }
            });
        } else {
            fragment.appendChild(node.cloneNode(true));
        }
    });

    el.innerHTML = '';
    el.appendChild(fragment);
}

function animateHeadingsInContainer(container) {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined' || !container) return;

    const headings = container.querySelectorAll('h1, h2, h3, h4');
    headings.forEach(h => {
        // Skip hidden headings or inside map popups
        if (h.closest('.hidden') || h.closest('#map')) return;
        splitHeadingIntoWords(h);

        if (h.dataset.gsapAnimated === 'true') return;
        const words = h.querySelectorAll('.gsap-word');
        if (words.length === 0) return;

        h.dataset.gsapAnimated = 'true';
        gsap.fromTo(words,
            { yPercent: 115, opacity: 0 },
            {
                yPercent: 0,
                opacity: 1,
                duration: 0.65,
                stagger: 0.04,
                ease: 'power3.out',
                clearProps: 'transform',
                scrollTrigger: {
                    trigger: h,
                    start: 'top 92%',
                    once: true
                }
            }
        );
    });
}

function attachMotionToCards(container) {
    if (typeof Motion === 'undefined' || !container) return;

    const cards = container.querySelectorAll('.bg-white.rounded-3xl, .bg-white.rounded-2xl, .bg-gradient-to-r.rounded-3xl, #btsTowersSummaryList > div');
    cards.forEach((card, idx) => {
        // Skip map container itself & floating legend to avoid interfering with Leaflet/fullscreen
        if (card.id === 'mapCardContainer' || card.id === 'mapSignalLegend' || card.closest('#map')) return;

        card.classList.add('motion-card-animated');

        // Entrance animation via Motion.inView
        if (card.dataset.motionEntrance !== 'true') {
            card.dataset.motionEntrance = 'true';
            Motion.inView(card, () => {
                Motion.animate(
                    card,
                    { opacity: [0, 1], y: [22, 0], scale: [0.98, 1] },
                    {
                        duration: 0.5,
                        delay: Math.min((idx % 6) * 0.05, 0.25),
                        easing: [0.22, 1, 0.36, 1]
                    }
                );
            }, { amount: 0.05 });
        }

        // Hover animation via Motion.animate on interactive / metric cards
        const isHoverable = card.classList.contains('rounded-2xl') || card.classList.contains('cursor-pointer') || card.closest('#btsTowersSummaryList');
        if (isHoverable && card.dataset.motionHover !== 'true') {
            card.dataset.motionHover = 'true';
            card.addEventListener('mouseenter', () => {
                Motion.animate(card, { y: -4, scale: 1.015 }, { duration: 0.2, easing: 'ease-out' });
            });
            card.addEventListener('mouseleave', () => {
                Motion.animate(card, { y: 0, scale: 1 }, { duration: 0.22, easing: 'ease-out' });
            });
        }
    });
}

function refreshAnimationsForTab(tabId) {
    const activePane = document.getElementById('tab-' + tabId);
    if (!activePane) return;
    animateHeadingsInContainer(activePane);
    attachMotionToCards(activePane);
    if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.refresh();
    }
    if (window.lenisInstance) {
        window.lenisInstance.resize();
    }
}

window.addEventListener('DOMContentLoaded', () => {
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    }
    initLenisSmoothScroll();

    const header = document.querySelector('header');
    if (header) animateHeadingsInContainer(header);

    const activeTab = window.currentActiveTab || 'map';
    setTimeout(() => refreshAnimationsForTab(activeTab), 180);
});
