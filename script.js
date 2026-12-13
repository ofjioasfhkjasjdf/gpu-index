const gpus = [
  {
    name: "RTX 5090",
    architecture: "Blackwell",
    process: "5 нм",
    cuda: 21760,
    base: 2010,
    boost: 2410,
    vram: 32,
    memory: "GDDR7",
    bus: 512,
    bandwidth: 1792,
    tdp: 575,
    scores: [100, 93, 95, 48, 98],
    pros: "Максимальная производительность в линейке; 32 ГБ GDDR7 и шина 512 бит.",
    cons: "Очень высокое энергопотребление — 575 Вт; требуется мощная система питания.",
  },
  {
    name: "RTX 4090",
    architecture: "Ada Lovelace",
    process: "5 нм",
    cuda: 16384,
    base: 2235,
    boost: 2520,
    vram: 24,
    memory: "GDDR6X",
    bus: 384,
    bandwidth: 1008,
    tdp: 450,
    scores: [93, 91, 76, 42, 91],
    pros: "24 ГБ видеопамяти; высокая производительность в играх и рабочих задачах.",
    cons: "Высокое энергопотребление — 450 Вт; крупные требования к охлаждению.",
  },
  {
    name: "RTX 5080",
    architecture: "Blackwell",
    process: "5 нм",
    cuda: 10752,
    base: 2300,
    boost: 2620,
    vram: 16,
    memory: "GDDR7",
    bus: 256,
    bandwidth: 960,
    tdp: 360,
    scores: [88, 85, 70, 48, 86],
    pros: "Быстрая память GDDR7; архитектура Blackwell.",
    cons: "16 ГБ памяти и энергопотребление 360 Вт.",
  },
  {
    name: "RTX 4080 SUPER",
    architecture: "Ada Lovelace",
    process: "5 нм",
    cuda: 10240,
    base: 2295,
    boost: 2550,
    vram: 16,
    memory: "GDDR6X",
    bus: 256,
    bandwidth: 736,
    tdp: 320,
    scores: [78, 76, 66, 45, 77],
    pros: "16 ГБ GDDR6X; мощный GPU для игр и приложений.",
    cons: "Потребление до 320 Вт; карта высокого ценового класса.",
  },
  {
    name: "RTX 5070 Ti",
    architecture: "Blackwell",
    process: "5 нм",
    cuda: 8960,
    base: 2300,
    boost: 2450,
    vram: 16,
    memory: "GDDR7",
    bus: 256,
    bandwidth: 896,
    tdp: 300,
    scores: [76, 74, 66, 48, 75],
    pros: "16 ГБ GDDR7; современная архитектура Blackwell.",
    cons: "Шина памяти 256 бит; энергопотребление 300 Вт.",
  },
  {
    name: "RTX 4080",
    architecture: "Ada Lovelace",
    process: "5 нм",
    cuda: 9728,
    base: 2205,
    boost: 2505,
    vram: 16,
    memory: "GDDR6X",
    bus: 256,
    bandwidth: 716.8,
    tdp: 320,
    scores: [76, 71, 66, 42, 74],
    pros: "16 ГБ GDDR6X; 9728 CUDA-ядер.",
    cons: "Потребление 320 Вт; модель предыдущего поколения.",
  },
  {
    name: "RTX 4070 Ti SUPER",
    architecture: "Ada Lovelace",
    process: "5 нм",
    cuda: 8448,
    base: 2340,
    boost: 2610,
    vram: 16,
    memory: "GDDR6X",
    bus: 256,
    bandwidth: 672,
    tdp: 285,
    scores: [70, 72, 59, 45, 69],
    pros: "16 ГБ памяти; 8448 CUDA-ядер.",
    cons: "Шина 256 бит; потребление 285 Вт.",
  },
  {
    name: "RTX 4070 Ti",
    architecture: "Ada Lovelace",
    process: "5 нм",
    cuda: 7680,
    base: 2310,
    boost: 2610,
    vram: 12,
    memory: "GDDR6X",
    bus: 192,
    bandwidth: 504.2,
    tdp: 285,
    scores: [66, 66, 57, 43, 65],
    pros: "7680 CUDA-ядер; высокая Boost-частота.",
    cons: "12 ГБ памяти; шина 192 бит.",
  },
  {
    name: "RTX 3090 Ti",
    architecture: "Ampere",
    process: "8 нм",
    cuda: 10752,
    base: 1560,
    boost: 1860,
    vram: 24,
    memory: "GDDR6X",
    bus: 384,
    bandwidth: 1008,
    tdp: 450,
    scores: [66, 73, 52, 36, 66],
    pros: "24 ГБ GDDR6X; широкая шина 384 бит.",
    cons: "Высокое энергопотребление — 450 Вт.",
  },
  {
    name: "RTX 5070",
    architecture: "Blackwell",
    process: "5 нм",
    cuda: 6144,
    base: 2160,
    boost: 2510,
    vram: 12,
    memory: "GDDR7",
    bus: 192,
    bandwidth: 672,
    tdp: 250,
    scores: [64, 61, 54, 48, 63],
    pros: "Архитектура Blackwell; память GDDR7.",
    cons: "12 ГБ памяти; шина 192 бит.",
  },
  {
    name: "RTX 4070 SUPER",
    architecture: "Ada Lovelace",
    process: "5 нм",
    cuda: 7168,
    base: 1980,
    boost: 2475,
    vram: 12,
    memory: "GDDR6X",
    bus: 192,
    bandwidth: 504.2,
    tdp: 220,
    scores: [64, 62, 54, 45, 63],
    pros: "Хороший баланс CUDA-ядер и энергопотребления 220 Вт.",
    cons: "12 ГБ видеопамяти.",
  },
  {
    name: "RTX 3090",
    architecture: "Ampere",
    process: "8 нм",
    cuda: 10496,
    base: 1395,
    boost: 1695,
    vram: 24,
    memory: "GDDR6X",
    bus: 384,
    bandwidth: 936.2,
    tdp: 350,
    scores: [61, 69, 53, 35, 62],
    pros: "24 ГБ видеопамяти; шина 384 бит.",
    cons: "Потребление 350 Вт; архитектура Ampere.",
  },
  {
    name: "RTX 3080 Ti",
    architecture: "Ampere",
    process: "8 нм",
    cuda: 10240,
    base: 1365,
    boost: 1665,
    vram: 12,
    memory: "GDDR6X",
    bus: 384,
    bandwidth: 912.4,
    tdp: 350,
    scores: [60, 64, 46, 35, 60],
    pros: "10240 CUDA-ядер; высокая пропускная способность памяти.",
    cons: "12 ГБ памяти; энергопотребление 350 Вт.",
  },
  {
    name: "RTX 4070",
    architecture: "Ada Lovelace",
    process: "5 нм",
    cuda: 5888,
    base: 1920,
    boost: 2475,
    vram: 12,
    memory: "GDDR6X",
    bus: 192,
    bandwidth: 504.2,
    tdp: 200,
    scores: [54, 55, 48, 43, 54],
    pros: "12 ГБ видеопамяти; потребление 200 Вт.",
    cons: "Шина памяти 192 бит.",
  },
  {
    name: "RTX 3080 (10 ГБ)",
    architecture: "Ampere",
    process: "8 нм",
    cuda: 8704,
    base: 1440,
    boost: 1710,
    vram: 10,
    memory: "GDDR6X",
    bus: 320,
    bandwidth: 760.3,
    tdp: 320,
    scores: [54, 56, 43, 35, 53],
    pros: "Широкая шина 320 бит; высокая пропускная способность памяти.",
    cons: "10 ГБ видеопамяти; потребление 320 Вт.",
  },
  {
    name: "RTX 5060 Ti (16GB)",
    architecture: "Blackwell",
    process: "5 нм",
    cuda: 4608,
    base: 2410,
    boost: 2570,
    vram: 16,
    memory: "GDDR7",
    bus: 128,
    bandwidth: 448,
    tdp: 180,
    scores: [50, 50, 46, 47, 50],
    pros: "16 ГБ GDDR7; архитектура Blackwell.",
    cons: "Шина памяти 128 бит.",
  },
  {
    name: "RTX 5060 Ti (8GB)",
    architecture: "Blackwell",
    process: "5 нм",
    cuda: 4608,
    base: 2410,
    boost: 2570,
    vram: 8,
    memory: "GDDR7",
    bus: 128,
    bandwidth: 448,
    tdp: 180,
    scores: [50, 47, 42, 47, 49],
    pros: "Память GDDR7; современная архитектура.",
    cons: "8 ГБ видеопамяти; шина 128 бит.",
  },
  {
    name: "RTX 3070 Ti",
    architecture: "Ampere",
    process: "8 нм",
    cuda: 6144,
    base: 1575,
    boost: 1770,
    vram: 8,
    memory: "GDDR6X",
    bus: 256,
    bandwidth: 608.3,
    tdp: 290,
    scores: [47, 49, 39, 35, 47],
    pros: "6144 CUDA-ядра; память GDDR6X.",
    cons: "8 ГБ памяти; потребление 290 Вт.",
  },
  {
    name: "RTX 4060 Ti (16GB)",
    architecture: "Ada Lovelace",
    process: "5 нм",
    cuda: 4352,
    base: 2310,
    boost: 2535,
    vram: 16,
    memory: "GDDR6",
    bus: 128,
    bandwidth: 288,
    tdp: 165,
    scores: [44, 46, 42, 48, 44],
    pros: "16 ГБ видеопамяти; потребление 165 Вт.",
    cons: "Шина памяти 128 бит.",
  },
  {
    name: "RTX 4060 Ti (8GB)",
    architecture: "Ada Lovelace",
    process: "5 нм",
    cuda: 4352,
    base: 2310,
    boost: 2535,
    vram: 8,
    memory: "GDDR6",
    bus: 128,
    bandwidth: 288,
    tdp: 160,
    scores: [43, 44, 39, 49, 43],
    pros: "Энергоэффективность; 4352 CUDA-ядра.",
    cons: "8 ГБ памяти; шина 128 бит.",
  },
  {
    name: "RTX 2080 Ti",
    architecture: "Turing",
    process: "12 нм",
    cuda: 4352,
    base: 1350,
    boost: 1545,
    vram: 11,
    memory: "GDDR6",
    bus: 352,
    bandwidth: 616,
    tdp: 250,
    scores: [44, 48, 39, 27, 44],
    pros: "11 ГБ видеопамяти; шина 352 бит.",
    cons: "Архитектура Turing; потребление 250 Вт.",
  },
  {
    name: "RTX 5060",
    architecture: "Blackwell",
    process: "5 нм",
    cuda: 3840,
    base: 2280,
    boost: 2500,
    vram: 8,
    memory: "GDDR7",
    bus: 128,
    bandwidth: 448,
    tdp: 145,
    scores: [43, 44, 36, 57, 43],
    pros: "Память GDDR7; потребление 145 Вт.",
    cons: "8 ГБ видеопамяти; шина 128 бит.",
  },
  {
    name: "RTX 3070",
    architecture: "Ampere",
    process: "8 нм",
    cuda: 5888,
    base: 1500,
    boost: 1725,
    vram: 8,
    memory: "GDDR6",
    bus: 256,
    bandwidth: 448,
    tdp: 220,
    scores: [43, 44, 35, 35, 43],
    pros: "5888 CUDA-ядер; шина 256 бит.",
    cons: "8 ГБ видеопамяти; потребление 220 Вт.",
  },
  {
    name: "RTX 4060",
    architecture: "Ada Lovelace",
    process: "5 нм",
    cuda: 3072,
    base: 1830,
    boost: 2460,
    vram: 8,
    memory: "GDDR6",
    bus: 128,
    bandwidth: 272,
    tdp: 115,
    scores: [35, 38, 32, 62, 36],
    pros: "Низкое потребление — 115 Вт; архитектура Ada Lovelace.",
    cons: "8 ГБ памяти; шина 128 бит.",
  },
  {
    name: "RTX 3060 Ti",
    architecture: "Ampere",
    process: "8 нм",
    cuda: 4864,
    base: 1410,
    boost: 1665,
    vram: 8,
    memory: "GDDR6",
    bus: 256,
    bandwidth: 448,
    tdp: 200,
    scores: [38, 42, 31, 35, 38],
    pros: "4864 CUDA-ядра; шина 256 бит.",
    cons: "8 ГБ видеопамяти; потребление 200 Вт.",
  },
  {
    name: "RTX 2080 SUPER",
    architecture: "Turing",
    process: "12 нм",
    cuda: 3072,
    base: 1650,
    boost: 1815,
    vram: 8,
    memory: "GDDR6",
    bus: 256,
    bandwidth: 496,
    tdp: 250,
    scores: [37, 42, 32, 27, 37],
    pros: "Шина 256 бит; пропускная способность 496 ГБ/с.",
    cons: "8 ГБ памяти; потребление 250 Вт.",
  },
  {
    name: "RTX 2080",
    architecture: "Turing",
    process: "12 нм",
    cuda: 2944,
    base: 1515,
    boost: 1710,
    vram: 8,
    memory: "GDDR6",
    bus: 256,
    bandwidth: 448,
    tdp: 215,
    scores: [35, 41, 34, 27, 36],
    pros: "2944 CUDA-ядра; 8 ГБ GDDR6.",
    cons: "Архитектура Turing; потребление 215 Вт.",
  },
  {
    name: "RTX 5050",
    architecture: "Blackwell",
    process: "5 нм",
    cuda: 2560,
    base: 2310,
    boost: 2570,
    vram: 8,
    memory: "GDDR6",
    bus: 128,
    bandwidth: 320,
    tdp: 130,
    scores: [34, 36, 31, 61, 34],
    pros: "Современная архитектура; потребление 130 Вт.",
    cons: "8 ГБ памяти; шина 128 бит.",
  },
  {
    name: "RTX 2070 SUPER",
    architecture: "Turing",
    process: "12 нм",
    cuda: 2560,
    base: 1605,
    boost: 1770,
    vram: 8,
    memory: "GDDR6",
    bus: 256,
    bandwidth: 448,
    tdp: 215,
    scores: [32, 39, 33, 27, 33],
    pros: "8 ГБ GDDR6; шина 256 бит.",
    cons: "Архитектура Turing; потребление 215 Вт.",
  },
  {
    name: "RTX 3060 (12 ГБ)",
    architecture: "Ampere",
    process: "8 нм",
    cuda: 3584,
    base: 1320,
    boost: 1777,
    vram: 12,
    memory: "GDDR6",
    bus: 192,
    bandwidth: 360,
    tdp: 170,
    scores: [31, 37, 29, 37, 32],
    pros: "12 ГБ видеопамяти; неплохой объём для своего класса.",
    cons: "Шина 192 бит; архитектура Ampere.",
  },
  {
    name: "RTX 2060 SUPER",
    architecture: "Turing",
    process: "12 нм",
    cuda: 2176,
    base: 1470,
    boost: 1650,
    vram: 8,
    memory: "GDDR6",
    bus: 256,
    bandwidth: 448,
    tdp: 175,
    scores: [29, 36, 29, 28, 30],
    pros: "8 ГБ GDDR6; шина 256 бит.",
    cons: "Архитектура Turing; потребление 175 Вт.",
  },
  {
    name: "GTX 1080 Ti",
    architecture: "Pascal",
    process: "16 нм",
    cuda: 3584,
    base: 1480,
    boost: 1582,
    vram: 11,
    memory: "GDDR5X",
    bus: 352,
    bandwidth: 484,
    tdp: 250,
    scores: [31, 36, 23, 20, 31],
    pros: "11 ГБ GDDR5X; шина 352 бит.",
    cons: "Старая архитектура Pascal; потребление 250 Вт.",
  },
  {
    name: "RTX 2070",
    architecture: "Turing",
    process: "12 нм",
    cuda: 2304,
    base: 1410,
    boost: 1620,
    vram: 8,
    memory: "GDDR6",
    bus: 256,
    bandwidth: 448,
    tdp: 175,
    scores: [29, 37, 28, 28, 30],
    pros: "8 ГБ GDDR6; шина 256 бит.",
    cons: "Архитектура Turing; потребление 175 Вт.",
  },
  {
    name: "RTX 2060 (6 ГБ)",
    architecture: "Turing",
    process: "12 нм",
    cuda: 1920,
    base: 1365,
    boost: 1680,
    vram: 6,
    memory: "GDDR6",
    bus: 192,
    bandwidth: 336,
    tdp: 160,
    scores: [25, 31, 26, 33, 26],
    pros: "Поддержка RTX; память GDDR6.",
    cons: "6 ГБ видеопамяти; модель старого поколения.",
  },
  {
    name: "GTX 1080",
    architecture: "Pascal",
    process: "16 нм",
    cuda: 2560,
    base: 1607,
    boost: 1733,
    vram: 8,
    memory: "GDDR5X",
    bus: 256,
    bandwidth: 320,
    tdp: 180,
    scores: [24, 30, 17, 20, 25],
    pros: "8 ГБ GDDR5X; шина 256 бит.",
    cons: "Архитектура Pascal; нет RT-ядер.",
  },
  {
    name: "RTX 3050 (8 ГБ)",
    architecture: "Ampere",
    process: "8 нм",
    cuda: 2560,
    base: 1552,
    boost: 1777,
    vram: 8,
    memory: "GDDR6",
    bus: 128,
    bandwidth: 224,
    tdp: 130,
    scores: [22, 29, 22, 49, 23],
    pros: "8 ГБ видеопамяти; сравнительно низкое потребление.",
    cons: "Невысокая пропускная способность памяти.",
  },
  {
    name: "GTX 1660 Ti",
    architecture: "Turing",
    process: "12 нм",
    cuda: 1536,
    base: 1500,
    boost: 1770,
    vram: 6,
    memory: "GDDR6",
    bus: 192,
    bandwidth: 288,
    tdp: 120,
    scores: [20, 29, 18, 44, 22],
    pros: "6 ГБ GDDR6; умеренное энергопотребление.",
    cons: "Нет RT-ядер и тензорных ядер.",
  },
  {
    name: "GTX 1070 Ti",
    architecture: "Pascal",
    process: "16 нм",
    cuda: 2432,
    base: 1607,
    boost: 1683,
    vram: 8,
    memory: "GDDR5",
    bus: 256,
    bandwidth: 256.3,
    tdp: 180,
    scores: [22, 28, 16, 20, 23],
    pros: "8 ГБ видеопамяти; шина 256 бит.",
    cons: "Старая архитектура Pascal.",
  },
  {
    name: "GTX 1660 SUPER",
    architecture: "Turing",
    process: "12 нм",
    cuda: 1408,
    base: 1530,
    boost: 1785,
    vram: 6,
    memory: "GDDR6",
    bus: 192,
    bandwidth: 336,
    tdp: 125,
    scores: [19, 29, 17, 43, 21],
    pros: "6 ГБ GDDR6; потребление 125 Вт.",
    cons: "Нет аппаратных RT-ядер.",
  },
  {
    name: "GTX 1070",
    architecture: "Pascal",
    process: "16 нм",
    cuda: 1920,
    base: 1506,
    boost: 1683,
    vram: 8,
    memory: "GDDR5",
    bus: 256,
    bandwidth: 256.3,
    tdp: 150,
    scores: [20, 27, 15, 28, 21],
    pros: "8 ГБ памяти; умеренное потребление 150 Вт.",
    cons: "Архитектура Pascal; нет RT-ядер.",
  },
  {
    name: "GTX 1660",
    architecture: "Turing",
    process: "12 нм",
    cuda: 1408,
    base: 1530,
    boost: 1785,
    vram: 6,
    memory: "GDDR5",
    bus: 192,
    bandwidth: 192.1,
    tdp: 120,
    scores: [18, 26, 15, 44, 19],
    pros: "6 ГБ видеопамяти; потребление 120 Вт.",
    cons: "Память GDDR5; нет RT-ядер.",
  },
  {
    name: "GTX 1650 SUPER",
    architecture: "Turing",
    process: "12 нм",
    cuda: 1280,
    base: 1530,
    boost: 1725,
    vram: 4,
    memory: "GDDR6",
    bus: 128,
    bandwidth: 192,
    tdp: 100,
    scores: [16, 25, 14, 50, 18],
    pros: "Низкое энергопотребление — 100 Вт; GDDR6.",
    cons: "Всего 4 ГБ видеопамяти.",
  },
  {
    name: "GTX 1650 (GDDR5)",
    architecture: "Turing",
    process: "12 нм",
    cuda: 896,
    base: 1485,
    boost: 1665,
    vram: 4,
    memory: "GDDR5",
    bus: 128,
    bandwidth: 128,
    tdp: 75,
    scores: [11, 20, 13, 58, 13],
    pros: "Низкое энергопотребление — 75 Вт.",
    cons: "4 ГБ GDDR5; узкая пропускная способность.",
  },
  {
    name: "GTX 1060 (6 ГБ)",
    architecture: "Pascal",
    process: "16 нм",
    cuda: 1280,
    base: 1506,
    boost: 1708,
    vram: 6,
    memory: "GDDR5",
    bus: 192,
    bandwidth: 192.2,
    tdp: 120,
    scores: [14, 22, 12, 37, 15],
    pros: "6 ГБ видеопамяти; шина 192 бит.",
    cons: "Старая архитектура Pascal.",
  },
  {
    name: "GTX 1050 Ti",
    architecture: "Pascal",
    process: "14 нм",
    cuda: 768,
    base: 1290,
    boost: 1392,
    vram: 4,
    memory: "GDDR5",
    bus: 128,
    bandwidth: 112.1,
    tdp: 75,
    scores: [8, 17, 8, 54, 10],
    pros: "Низкое энергопотребление — 75 Вт.",
    cons: "4 ГБ памяти; низкая производительность по современным меркам.",
  },
  {
    name: "GTX 1050 (2 ГБ)",
    architecture: "Pascal",
    process: "14 нм",
    cuda: 640,
    base: 1354,
    boost: 1455,
    vram: 2,
    memory: "GDDR5",
    bus: 128,
    bandwidth: 112.1,
    tdp: 75,
    scores: [7, 16, 6, 54, 9],
    pros: "Низкое энергопотребление — 75 Вт.",
    cons: "Всего 2 ГБ видеопамяти.",
  },
  {
    name: "GTX 1630",
    architecture: "Turing",
    process: "12 нм",
    cuda: 512,
    base: 1740,
    boost: 1785,
    vram: 4,
    memory: "GDDR6",
    bus: 64,
    bandwidth: 96,
    tdp: 75,
    scores: [null, null, null, null, null],
    pros: "Низкое энергопотребление — 75 Вт.",
    cons: "512 CUDA-ядер, шина 64 бит и низкая пропускная способность.",
  },
];

const ratingNames = [
  "Игры",
  "Профессиональные приложения",
  "Искусственный интеллект",
  "Энергоэффективность",
  "Общая оценка",
];

const grid = document.getElementById("gpuGrid");
const searchInput = document.getElementById("searchInput");
const generationFilter = document.getElementById("generationFilter");
const sortSelect = document.getElementById("sortSelect");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");

const modalBackdrop = document.getElementById("modalBackdrop");
const modalContent = document.getElementById("modalContent");
const modalClose = document.getElementById("modalClose");

const format = (value) =>
  Number.isInteger(value) ? String(value) : String(value).replace(".", ",");

const scoreText = (value) => (value === null ? "—" : value);

const safe = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[char],
  );

function renderCards() {
  const query = searchInput.value.trim().toLowerCase();
  const generation = generationFilter.value;

  let visible = gpus.filter((gpu) => {
    const matchesName = gpu.name.toLowerCase().includes(query);

    const matchesGeneration =
      generation === "all" || gpu.name.startsWith(generation);

    return matchesName && matchesGeneration;
  });

  if (sortSelect.value === "score") {
    visible.sort((a, b) => (b.scores[4] ?? -1) - (a.scores[4] ?? -1));
  }

  if (sortSelect.value === "score-low") {
    visible.sort((a, b) => (a.scores[4] ?? 101) - (b.scores[4] ?? 101));
  }

  if (sortSelect.value === "vram") {
    visible.sort((a, b) => b.vram - a.vram);
  }

  if (sortSelect.value === "tdp") {
    visible.sort((a, b) => a.tdp - b.tdp);
  }

  resultCount.textContent = `${visible.length} из ${gpus.length} моделей`;

  emptyState.hidden = visible.length !== 0;

  grid.innerHTML = visible
    .map((gpu) => {
      const originalRank = gpus.indexOf(gpu) + 1;
      const overall = scoreText(gpu.scores[4]);

      return `
      <article
        class="gpu-card"
        data-name="${safe(gpu.name)}"
        tabindex="0"
        role="button"
        aria-label="Подробнее: ${safe(gpu.name)}"
      >
        <div class="card-top">
          <span class="rank">
            #${String(originalRank).padStart(2, "0")} · NVIDIA
          </span>

          <span class="series">
            ${gpu.name.startsWith("RTX") ? "GEFORCE RTX" : "GEFORCE GTX"}
          </span>
        </div>

        <h3>${safe(gpu.name)}</h3>

        <div class="card-architecture">
          ${safe(gpu.architecture)} · ${gpu.process}
        </div>

        <div class="card-specs">
          <div class="spec-item">
            <span>Видеопамять</span>
            <strong>${gpu.vram} ГБ ${gpu.memory}</strong>
          </div>

          <div class="spec-item">
            <span>CUDA-ядра</span>
            <strong>${gpu.cuda.toLocaleString("ru-RU")}</strong>
          </div>

          <div class="spec-item">
            <span>Пропускная способность</span>
            <strong>${format(gpu.bandwidth)} ГБ/с</strong>
          </div>

          <div class="spec-item">
            <span>Энергопотребление</span>
            <strong>${gpu.tdp} Вт</strong>
          </div>
        </div>

        <div class="card-rating">
          <span>Общая оценка</span>
          <strong class="${overall === "—" ? "no-score" : ""}">
            ${overall}
          </strong>
        </div>

        <div class="card-footer">
          <span>${gpu.architecture}</span>
          <span>Подробнее ↗</span>
        </div>
      </article>
    `;
    })
    .join("");

  grid.querySelectorAll(".gpu-card").forEach((card) => {
    const open = () => {
      const gpu = gpus.find((item) => item.name === card.dataset.name);
      openModal(gpu);
    };

    card.addEventListener("click", open);

    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
  });
}

function openModal(gpu) {
  if (!gpu) return;

  const specs = [
    ["Архитектура", gpu.architecture],
    ["Техпроцесс", gpu.process],
    ["Количество CUDA-ядер", gpu.cuda.toLocaleString("ru-RU")],
    ["Базовая частота GPU", `${gpu.base} МГц`],
    ["Boost-частота GPU", `${gpu.boost} МГц`],
    ["Объём видеопамяти", `${gpu.vram} ГБ`],
    ["Тип видеопамяти", gpu.memory],
    ["Ширина шины памяти", `${gpu.bus} бит`],
    ["Пропускная способность", `${format(gpu.bandwidth)} ГБ/с`],
    ["Энергопотребление", `${gpu.tdp} Вт`],
  ];

  const scores = gpu.scores
    .map(
      (value, index) => `
    <div class="score-row">
      <span class="score-name">${ratingNames[index]}</span>

      <div class="score-track">
        <div
          class="score-fill"
          data-width="${value === null ? 0 : value}"
        ></div>
      </div>

      <span class="score-value">${scoreText(value)}</span>
    </div>
  `,
    )
    .join("");

  modalContent.innerHTML = `
    <div class="eyebrow">NVIDIA GRAPHICS PROCESSOR</div>

    <h2 class="modal-title" id="modalTitle">
      ${safe(gpu.name)}
    </h2>

    <div class="modal-subtitle">
      ${safe(gpu.architecture)} · ${gpu.vram} ГБ видеопамяти
    </div>

    <div class="modal-section">
      <h3>Технические характеристики</h3>

      <div class="detail-grid">
        ${specs
          .map(
            ([label, value]) => `
          <div class="detail-item">
            <span>${label}</span>
            <strong>${safe(value)}</strong>
          </div>
        `,
          )
          .join("")}
      </div>
    </div>

    <div class="modal-section">
      <h3>Оценки по категориям</h3>

      <div class="score-list">
        ${scores}
      </div>
    </div>

    <div class="modal-section">
      <h3>Кратко о видеокарте</h3>

      <div class="pros-cons">
        <div class="pros-box">
          <h4>Преимущества</h4>
          <p>${safe(gpu.pros)}</p>
        </div>

        <div class="cons-box">
          <h4>Особенности</h4>
          <p>${safe(gpu.cons)}</p>
        </div>
      </div>
    </div>
  `;

  modalBackdrop.classList.add("active");
  modalBackdrop.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  requestAnimationFrame(() => {
    modalContent.querySelectorAll(".score-fill").forEach((bar) => {
      bar.style.width = `${bar.dataset.width}%`;
    });
  });

  modalClose.focus();
}

function closeModal() {
  modalBackdrop.classList.remove("active");
  modalBackdrop.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

searchInput.addEventListener("input", renderCards);

generationFilter.addEventListener("change", renderCards);

sortSelect.addEventListener("change", renderCards);

modalClose.addEventListener("click", closeModal);

modalBackdrop.addEventListener("click", (event) => {
  if (event.target === modalBackdrop) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});

renderCards();
