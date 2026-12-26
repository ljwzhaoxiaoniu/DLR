# 评测明细 · boutique/codedefect — cloudopsbench

> 本家族已跑 **98/98** 题：JRA ✅97 ❌1 ｜ 证据链全闭 96 ｜ token 中位 254,119 ｜ 生成 2026-12-26T13:01:00.164Z
> 总账（覆盖度 / 汇总 / 索引）见 [../DETAIL.md](../DETAIL.md)；口径与列义同总账。

## 逐题校验表

| 案例 | CA | FA | JRA | MC | EOC | ECR | EE | steps | tokens | RAR | inv | 轮次 | 备注 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1](#case-1) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2222 | 19 | 254,119 | 0 | 0 | 1226_1042_tsm-v2-b1 | 全对·链闭 |
| [2](#case-2) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 17 | 197,556 | 0 | 0 | 1226_1122_tsm-v2-b28 | 全对·链闭 |
| [3](#case-3) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2667 | 16 | 255,398 | 0 | 0 | 1226_1159_tsm-v2-b55 | 全对·链闭 |
| [4](#case-4) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3077 | 14 | 244,243 | 0 | 0 | 1226_1230_tsm-v2-b78 | 全对·链闭 |
| [5](#case-5) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 10 | 121,598 | 0 | 0 | 1226_1304_tsm-v2-b98 | 全对·链闭 |
| [6](#case-6) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 193,188 | 0 | 0 | 1226_1322_tsm-v2-b112 | 全对·链闭 |
| [7](#case-7) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 190,671 | 0 | 0 | 1226_1332_tsm-v2-b121 | 全对·链闭 |
| [8](#case-8) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 188,363 | 0 | 0 | 1226_1340_tsm-v2-b127 | 全对·链闭 |
| [9](#case-9) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 10 | 183,909 | 0 | 0 | 1226_1349_tsm-v2-b134 | 全对·链闭 |
| [10](#case-10) | 1 | 1 | 1 | 1 | 1 | 1 | 0.375 | 9 | 119,523 | 0 | 0 | 1226_1046_tsm-v2-b4 | 全对·链闭 |
| [11](#case-11) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3077 | 14 | 219,945 | 0 | 0 | 1226_1051_tsm-v2-b7 | 全对·链闭 |
| [12](#case-12) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 21 | 328,565 | 0 | 0 | 1226_1055_tsm-v2-b9 | 全对·链闭 |
| [13](#case-13) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3158 | 20 | 244,162 | 0 | 0 | 1226_1057_tsm-v2-b11 | 全对·链闭 |
| [14](#case-14) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 13 | 224,567 | 0 | 0 | 1226_1101_tsm-v2-b14 | 全对·链闭 |
| [15](#case-15) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2381 | 22 | 254,165 | 0 | 0 | 1226_1105_tsm-v2-b16 | 全对·链闭 |
| [16](#case-16) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2381 | 22 | 298,133 | 0 | 0 | 1226_1109_tsm-v2-b19 | 全对·链闭 |
| [17](#case-17) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2174 | 24 | 336,843 | 0 | 0 | 1226_1112_tsm-v2-b21 | 全对·链闭 |
| [18](#case-18) | 1 | 1 | 1 | 1 | 0.6 | 1 | 0.2083 | 25 | 496,044 | 0 | 0 | 1226_1115_tsm-v2-b23 | 全对·链闭 |
| [19](#case-19) | 1 | 1 | 1 | 0.8 | 0.4 | 0 | 0.2353 | 18 | 464,592 | 0 | 0 | 1226_1119_tsm-v2-b26 | 结果对·链未闭 |
| [20](#case-20) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 149,476 | 0 | 0 | 1226_1127_tsm-v2-b31 | 全对·链闭 |
| [21](#case-21) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 147,012 | 0 | 0 | 1226_1130_tsm-v2-b33 | 全对·链闭 |
| [22](#case-22) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 264,081 | 0 | 0 | 1226_1132_tsm-v2-b35 | 全对·链闭 |
| [23](#case-23) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 189,555 | 0 | 0 | 1226_1137_tsm-v2-b38 | 全对·链闭 |
| [24](#case-24) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2381 | 22 | 399,541 | 0 | 0 | 1226_1139_tsm-v2-b40 | 全对·链闭 |
| [25](#case-25) | 1 | 1 | 1 | 1 | 0.2 | 1 | 0.25 | 21 | 340,606 | 0 | 0 | 1226_1144_tsm-v2-b43 | 全对·链闭 |
| [26](#case-26) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2273 | 23 | 432,569 | 0 | 0 | 1226_1146_tsm-v2-b45 | 全对·链闭 |
| [27](#case-27) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 21 | 323,374 | 0 | 0 | 1226_1149_tsm-v2-b47 | 全对·链闭 |
| [28](#case-28) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 21 | 335,699 | 0 | 0 | 1226_1153_tsm-v2-b50 | 全对·链闭 |
| [29](#case-29) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 179,501 | 0 | 0 | 1226_1155_tsm-v2-b52 | 全对·链闭 |
| [30](#case-30) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2174 | 24 | 663,284 | 0 | 0 | 1226_1202_tsm-v2-b57 | 全对·链闭 |
| [31](#case-31) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2609 | 24 | 488,185 | 0 | 0 | 1226_1204_tsm-v2-b59 | 全对·链闭 |
| [32](#case-32) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 21 | 454,891 | 0 | 0 | 1226_1209_tsm-v2-b62 | 全对·链闭 |
| [33](#case-33) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2174 | 24 | 509,334 | 0 | 0 | 1226_1211_tsm-v2-b64 | 全对·链闭 |
| [34](#case-34) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 285,866 | 0 | 0 | 1226_1214_tsm-v2-b66 | 全对·链闭 |
| [35](#case-35) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 287,819 | 0 | 0 | 1226_1217_tsm-v2-b68 | 全对·链闭 |
| [36](#case-36) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 204,631 | 0 | 0 | 1226_1219_tsm-v2-b70 | 全对·链闭 |
| [37](#case-37) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 280,988 | 0 | 0 | 1226_1222_tsm-v2-b72 | 全对·链闭 |
| [38](#case-38) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 326,522 | 0 | 0 | 1226_1224_tsm-v2-b74 | 全对·链闭 |
| [39](#case-39) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 13 | 295,882 | 0 | 0 | 1226_1227_tsm-v2-b76 | 全对·链闭 |
| [40](#case-40) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2 | 21 | 318,682 | 0 | 0 | 1226_1233_tsm-v2-b80 | 全对·链闭 |
| [41](#case-41) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2273 | 23 | 406,927 | 0 | 0 | 1226_1237_tsm-v2-b82 | 全对·链闭 |
| [42](#case-42) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2174 | 24 | 360,859 | 0 | 0 | 1226_1240_tsm-v2-b84 | 全对·链闭 |
| [43](#case-43) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 21 | 329,773 | 0 | 0 | 1226_1244_tsm-v2-b86 | 全对·链闭 |
| [44](#case-44) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1852 | 28 | 1,172,737 | 0 | 0 | 1226_1247_tsm-v2-b88 | 全对·链闭 |
| [45](#case-45) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2353 | 18 | 393,165 | 0 | 0 | 1226_1250_tsm-v2-b90 | 全对·链闭 |
| [46](#case-46) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2222 | 19 | 307,383 | 0 | 0 | 1226_1253_tsm-v2-b92 | 全对·链闭 |
| [47](#case-47) | 1 | 1 | 1 | 1 | 0.25 | 1 | 0.2105 | 20 | 306,886 | 0 | 0 | 1226_1255_tsm-v2-b93 | 全对·链闭 |
| [48](#case-48) | 0 | 1 | 0 | 0.4 | 0.4 | 0 | 0.1429 | 15 | 266,097 | 0 | 0 | 1226_1258_tsm-v2-b95 | 未命中 |
| [49](#case-49) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1818 | 23 | 429,334 | 0 | 0 | 1226_1303_tsm-v2-b97 | 全对·链闭 |
| [50](#case-50) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1613 | 32 | 1,199,263 | 0 | 0 | 1226_1307_tsm-v2-b100 | 全对·链闭 |
| [51](#case-51) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 11 | 194,818 | 0 | 0 | 1226_1309_tsm-v2-b101 | 全对·链闭 |
| [52](#case-52) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 11 | 131,032 | 0 | 0 | 1226_1311_tsm-v2-b103 | 全对·链闭 |
| [53](#case-53) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 231,206 | 0 | 0 | 1226_1312_tsm-v2-b104 | 全对·链闭 |
| [54](#case-54) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 11 | 199,041 | 0 | 0 | 1226_1313_tsm-v2-b105 | 全对·链闭 |
| [55](#case-55) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1905 | 22 | 313,634 | 0 | 0 | 1226_1314_tsm-v2-b106 | 全对·链闭 |
| [56](#case-56) | 1 | 1 | 1 | 1 | 0.25 | 1 | 0.2857 | 15 | 225,142 | 0 | 0 | 1226_1315_tsm-v2-b107 | 全对·链闭 |
| [57](#case-57) | 1 | 1 | 1 | 1 | 0.25 | 1 | 0.2667 | 16 | 227,164 | 0 | 0 | 1226_1318_tsm-v2-b109 | 全对·链闭 |
| [58](#case-58) | 1 | 1 | 1 | 1 | 0.25 | 1 | 0.2222 | 19 | 290,625 | 0 | 0 | 1226_1319_tsm-v2-b110 | 全对·链闭 |
| [59](#case-59) | 1 | 1 | 1 | 1 | 0.25 | 1 | 0.2857 | 15 | 266,681 | 0 | 0 | 1226_1321_tsm-v2-b111 | 全对·链闭 |
| [60](#case-60) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 11 | 173,543 | 0 | 0 | 1226_1323_tsm-v2-b113 | 全对·链闭 |
| [61](#case-61) | 1 | 1 | 1 | 1 | 1 | 1 | 0.375 | 9 | 108,283 | 0 | 0 | 1226_1324_tsm-v2-b114 | 全对·链闭 |
| [62](#case-62) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 11 | 218,954 | 0 | 0 | 1226_1325_tsm-v2-b115 | 全对·链闭 |
| [63](#case-63) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 11 | 174,855 | 0 | 0 | 1226_1327_tsm-v2-b116 | 全对·链闭 |
| [64](#case-64) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 169,839 | 0 | 0 | 1226_1328_tsm-v2-b117 | 全对·链闭 |
| [65](#case-65) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 181,958 | 0 | 0 | 1226_1328_tsm-v2-b117 | 全对·链闭 |
| [66](#case-66) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 11 | 185,594 | 0 | 0 | 1226_1329_tsm-v2-b118 | 全对·链闭 |
| [67](#case-67) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 214,840 | 0 | 0 | 1226_1330_tsm-v2-b119 | 全对·链闭 |
| [68](#case-68) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 170,695 | 0 | 0 | 1226_1330_tsm-v2-b119 | 全对·链闭 |
| [69](#case-69) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 128,904 | 0 | 0 | 1226_1331_tsm-v2-b120 | 全对·链闭 |
| [70](#case-70) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3077 | 14 | 238,845 | 0 | 0 | 1226_1332_tsm-v2-b121 | 全对·链闭 |
| [71](#case-71) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2353 | 18 | 273,915 | 0 | 0 | 1226_1334_tsm-v2-b122 | 全对·链闭 |
| [72](#case-72) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 182,295 | 0 | 0 | 1226_1334_tsm-v2-b122 | 全对·链闭 |
| [73](#case-73) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 182,740 | 0 | 0 | 1226_1335_tsm-v2-b123 | 全对·链闭 |
| [74](#case-74) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 11 | 118,162 | 0 | 0 | 1226_1336_tsm-v2-b124 | 全对·链闭 |
| [75](#case-75) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1875 | 17 | 246,469 | 0 | 0 | 1226_1336_tsm-v2-b124 | 全对·链闭 |
| [76](#case-76) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2353 | 18 | 313,066 | 0 | 0 | 1226_1337_tsm-v2-b125 | 全对·链闭 |
| [77](#case-77) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 17 | 335,963 | 0 | 0 | 1226_1337_tsm-v2-b125 | 全对·链闭 |
| [78](#case-78) | 1 | 1 | 1 | 1 | 0.25 | 1 | 0.2857 | 15 | 236,595 | 0 | 0 | 1226_1339_tsm-v2-b126 | 全对·链闭 |
| [79](#case-79) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2222 | 19 | 317,575 | 0 | 0 | 1226_1340_tsm-v2-b127 | 全对·链闭 |
| [80](#case-80) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2857 | 15 | 261,509 | 0 | 0 | 1226_1341_tsm-v2-b128 | 全对·链闭 |
| [81](#case-81) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 206,991 | 0 | 0 | 1226_1341_tsm-v2-b128 | 全对·链闭 |
| [82](#case-82) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 11 | 117,506 | 0 | 0 | 1226_1342_tsm-v2-b129 | 全对·链闭 |
| [83](#case-83) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 273,598 | 0 | 0 | 1226_1344_tsm-v2-b130 | 全对·链闭 |
| [84](#case-84) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 183,699 | 0 | 0 | 1226_1344_tsm-v2-b130 | 全对·链闭 |
| [85](#case-85) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 195,579 | 0 | 0 | 1226_1345_tsm-v2-b131 | 全对·链闭 |
| [86](#case-86) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 256,727 | 0 | 0 | 1226_1345_tsm-v2-b131 | 全对·链闭 |
| [87](#case-87) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 185,941 | 0 | 0 | 1226_1346_tsm-v2-b132 | 全对·链闭 |
| [88](#case-88) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 302,675 | 0 | 0 | 1226_1348_tsm-v2-b133 | 全对·链闭 |
| [89](#case-89) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 232,860 | 0 | 0 | 1226_1348_tsm-v2-b133 | 全对·链闭 |
| [90](#case-90) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2353 | 18 | 276,588 | 0 | 0 | 1226_1349_tsm-v2-b134 | 全对·链闭 |
| [91](#case-91) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2 | 16 | 223,350 | 0 | 0 | 1226_1351_tsm-v2-b135 | 全对·链闭 |
| [92](#case-92) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 175,428 | 0 | 0 | 1226_1352_tsm-v2-b136 | 全对·链闭 |
| [93](#case-93) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 10 | 96,288 | 0 | 0 | 1226_1352_tsm-v2-b136 | 全对·链闭 |
| [94](#case-94) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 182,463 | 0 | 0 | 1226_1353_tsm-v2-b137 | 全对·链闭 |
| [95](#case-95) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 169,085 | 0 | 0 | 1226_1353_tsm-v2-b137 | 全对·链闭 |
| [96](#case-96) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 280,418 | 0 | 0 | 1226_1355_tsm-v2-b138 | 全对·链闭 |
| [97](#case-97) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 278,619 | 0 | 0 | 1226_1356_tsm-v2-b139 | 全对·链闭 |
| [98](#case-98) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 289,592 | 0 | 0 | 1226_1356_tsm-v2-b139 | 全对·链闭 |

## 证据正文

### case-1

- **结论**：`app/checkoutservice` + `code_wrong_argument_order` ｜ 标签 `app/checkoutservice` + `code_wrong_argument_order`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2222 · steps 19 · tokens 254,119
- **raw 日志**：[results/1226_1042_tsm-v2-b1/raw/1226_1042_boutique-codedefect-1](../results/1226_1042_tsm-v2-b1/raw/1226_1042_boutique-codedefect-1/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error log (161/6342, ratio 2.54%) shows only one pattern: POST /cart/checkout fails with "failed to complete the order: rpc error: code = Unavailable desc = no healthy upstream"; alerts on paymentservice/emailservice are only pointers (their pods are 2/2 Running with 0 restarts and GetErrorLogs returns no errors) - they are downstream callees never reached because checkoutservice crashes before chargeCard/sendOrderConfirmation. Pod listing shows the single outlier checkoutservice-7c8866657f-db778 with RESTARTS 4 and AGE 2m31s while all other 10 pods are 2/2 Running with 0 restarts. Po

### case-2

- **结论**：`app/checkoutservice` + `code_wrong_argument_order` ｜ 标签 `app/checkoutservice` + `code_wrong_argument_order`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 17 · tokens 197,556
- **raw 日志**：[results/1226_1122_tsm-v2-b28/raw/1226_1122_boutique-codedefect-2](../results/1226_1122_tsm-v2-b28/raw/1226_1122_boutique-codedefect-2/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error log shows POST /cart/checkout failing with 'rpc error: code = Unavailable desc = no healthy upstream' (178/6409), pointing at its downstream checkoutservice. Pod listing outlier: checkoutservice-7c8866657f-927cq 1/2 Running, RESTARTS 4, AGE 2m31s (all peers 2/2 Running, 0 restarts). Its detail shows container 'server' Last State Terminated Reason=Error Exit Code=2, Ready=False, and event 'Warning BackOff Back-off restarting failed container server', confirmed by namespace events. checkoutservice error log / previous-container log: '[PlaceOrder] user_id=... user_currency=TRY' the

### case-3

- **结论**：`app/checkoutservice` + `code_wrong_argument_order` ｜ 标签 `app/checkoutservice` + `code_wrong_argument_order`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2667 · steps 16 · tokens 255,398
- **raw 日志**：[results/1226_1159_tsm-v2-b55/raw/1226_1159_boutique-codedefect-3](../results/1226_1159_tsm-v2-b55/raw/1226_1159_boutique-codedefect-3/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs: 167 errors 'failed to complete the order: rpc error: code = Unavailable desc = no healthy upstream' on POST /cart/checkout (callee = checkoutservice). Pod inventory outlier: checkoutservice-7c8866657f-hpwj6 1/2 Running, RESTARTS 4, Ready=False; last state Terminated Reason=Error ExitCode=2; event 'Warning BackOff: Back-off restarting failed container server'. GetErrorLogs(checkoutservice) shows 'panic: mismatching currency codes' with stack main.(*checkoutService).PlaceOrder /src/main.go:294 -> money.Must /src/money/money.go:85 (money.Sum returns ErrMismatchingCurrency whe

### case-4

- **结论**：`app/checkoutservice` + `code_wrong_argument_order` ｜ 标签 `app/checkoutservice` + `code_wrong_argument_order`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3077 · steps 14 · tokens 244,243
- **raw 日志**：[results/1226_1230_tsm-v2-b78/raw/1226_1230_boutique-codedefect-4](../results/1226_1230_tsm-v2-b78/raw/1226_1230_boutique-codedefect-4/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: frontend error logs (185/6477, 2.86%) all report 'failed to complete the order: rpc error: code = Unavailable desc = no healthy upstream' on POST /cart/checkout, pointing at checkoutservice. Workload outlier: checkoutservice-7c8866657f-68dwf is 1/2 Error with 4 restarts on worker-01 while all other 10 boutique pods are 2/2 Running with 0 restarts. Mechanism: pod sheet shows container server Terminated Reason=Error Exit Code=2 (last state also Error 2) and Events carry 'Warning BackOff Back-off restarting failed container server in pod checkoutservice-7c8866657f-68dwf_boutique'; c

### case-5

- **结论**：`app/checkoutservice` + `code_busy_loop` ｜ 标签 `app/checkoutservice` + `code_busy_loop`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 10 · tokens 121,598
- **raw 日志**：[results/1226_1304_tsm-v2-b98/raw/1226_1304_boutique-codedefect-5](../results/1226_1304_tsm-v2-b98/raw/1226_1304_boutique-codedefect-5/)（ndjson / mcp.jsonl / meta）
- **摘要**：GetAlerts() 唯一异常指向 checkoutservice: RESOURCE_SATURATION [cpu] Normal=0.00 cores -> Current=0.07 cores (+4631.0%), RESOURCE_SATURATION [cpu_cfs] Val=0.396s throttled, LATENCY_DEGRADATION [Slow Response] p50latency Normal=18.62ms -> Current=750.00ms (+3928.6%). L3 SOP for 'Service Performance Degradation.' is an exact match and mandates clearing the code surface first. ListCodeFiles(checkoutservice) -> GetSourceCode(main.go) shows an unconditional CPU busy-wait spin inside the PlaceOrder request handler: 'start := time.Now(); for { if time.Now().Sub(start) > 500*time.Millisecond { break } }' - a

### case-6

- **结论**：`app/checkoutservice` + `code_busy_loop` ｜ 标签 `app/checkoutservice` + `code_busy_loop`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 193,188
- **raw 日志**：[results/1226_1322_tsm-v2-b112/raw/1226_1322_boutique-codedefect-6](../results/1226_1322_tsm-v2-b112/raw/1226_1322_boutique-codedefect-6/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert on checkoutservice: cpu_cfs throttled 0.332s, cpu 0.00->0.06 cores (+5117.2%), p50 latency 18.75ms->752.94ms (+3915.3%). All boutique pods Running with 0 restarts (checkoutservice-6cd8767b6d-hznfp 2/2 on worker-01), no FailedCreate/FailedScheduling for the live pod and no error logs, so the fault is not lifecycle/probe/quota related and the code surface is the break point. Source code/checkoutservice/main.go PlaceOrder contains a tight busy-wait loop: 'start := time.Now(); for { if time.Now().Sub(start) > 500*time.Millisecond { break } }' with no sleep, consuming full CPU for 500ms on ev

### case-7

- **结论**：`app/checkoutservice` + `code_busy_loop` ｜ 标签 `app/checkoutservice` + `code_busy_loop`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 190,671
- **raw 日志**：[results/1226_1332_tsm-v2-b121/raw/1226_1332_boutique-codedefect-7](../results/1226_1332_tsm-v2-b121/raw/1226_1332_boutique-codedefect-7/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert names checkoutservice: RESOURCE_SATURATION [cpu_cfs] Val=0.408s throttled, cpu 0.00 -> 0.07 cores (+5260.9%), LATENCY_DEGRADATION [Slow Response] p50 24.08ms -> 752.02ms (+3023.1%). Per the L3 exact playbook the code surface was read first: ListCodeFiles(checkoutservice) -> GetSourceCode(main.go) shows an injected spin-wait busy loop at the start of PlaceOrder ('start := time.Now(); for { if time.Now().Sub(start) > 500*time.Millisecond { break } }') which burns CPU with no sleep for ~500ms on every order, matching both the +500ms latency step and the CPU/CFS-throttle spike. money/money.g

### case-8

- **结论**：`app/checkoutservice` + `code_busy_loop` ｜ 标签 `app/checkoutservice` + `code_busy_loop`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 188,363
- **raw 日志**：[results/1226_1340_tsm-v2-b127/raw/1226_1340_boutique-codedefect-8](../results/1226_1340_tsm-v2-b127/raw/1226_1340_boutique-codedefect-8/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert points at checkoutservice only: RESOURCE_SATURATION [cpu_cfs] 0.380s throttled, cpu Normal=0.00 -> Current=0.07 cores (+4730.0%), LATENCY p50 19.50ms -> 750.00ms. L3 playbook for this symptom mandates the code surface first; ListCodeFiles/GetSourceCode on checkoutservice shows a CPU-spinning busy-wait loop at the top of PlaceOrder: 'start := time.Now(); for { if time.Now().Sub(start) > 500*time.Millisecond { break } }' - per-request 500ms spin matching the ~750ms p50 and the CPU surge. Pods listing shows all pods 2/2 Running with RESTARTS 0 (checkoutservice-6cd8767b6d-9nxv6 on worker-01)

### case-9

- **结论**：`app/checkoutservice` + `code_artificial_delay` ｜ 标签 `app/checkoutservice` + `code_artificial_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 10 · tokens 183,909
- **raw 日志**：[results/1226_1349_tsm-v2-b134/raw/1226_1349_boutique-codedefect-9](../results/1226_1349_tsm-v2-b134/raw/1226_1349_boutique-codedefect-9/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert on checkoutservice: LATENCY_DEGRADATION, p50 19.07ms -> 3750.00ms (+19564.4%), p90 48.57ms -> 4750.00ms — a fixed ~3s plateau, not tail jitter. L3 playbook for this wording mandates clearing the code surface first. ListCodeFiles/GetSourceCode on checkoutservice show a planted defect in main.go, inside the request path (PlaceOrder -> prepareOrderItemsAndShippingQuoteFromCart -> getUserCart): after the successful cart RPC the handler executes 'time.Sleep(time.Millisecond * time.Duration(3000))' before returning cart.GetItems(), adding an unconditional 3-second blocking delay to every Place

### case-10

- **结论**：`app/checkoutservice` + `code_artificial_delay` ｜ 标签 `app/checkoutservice` + `code_artificial_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.375 · steps 9 · tokens 119,523
- **raw 日志**：[results/1226_1046_tsm-v2-b4/raw/1226_1046_boutique-codedefect-10](../results/1226_1046_tsm-v2-b4/raw/1226_1046_boutique-codedefect-10/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert names checkoutservice: LATENCY_DEGRADATION [Slow Response] p50 18.66ms -> 3750.00ms (+19995.4%), p90 64.03ms -> 4750.00ms. Following the exact L3 playbook (read the code surface first), GetSourceCode(checkoutservice, main.go) shows an injected blocking line in the PlaceOrder handler: `time.Sleep(time.Millisecond * time.Duration(3000))`, a flat 3000ms delay unrelated to business logic - matching the ~3s latency jump in the alert. The pods surface shows checkoutservice-57d5fbd5f5-c9s88 2/2 Running with RESTARTS 0 (all boutique pods Running, 0 restarts), ruling out CPU overload, OOMKill, pr

### case-11

- **结论**：`app/checkoutservice` + `code_memory_leak` ｜ 标签 `app/checkoutservice` + `code_memory_leak`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3077 · steps 14 · tokens 219,945
- **raw 日志**：[results/1226_1051_tsm-v2-b7/raw/1226_1051_boutique-codedefect-11](../results/1226_1051_tsm-v2-b7/raw/1226_1051_boutique-codedefect-11/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (165x) show POST /cart/checkout failing with 'rpc error: code = Unavailable desc = no healthy upstream', pointing at checkoutservice as the only non-serving dependency. Pod inventory has exactly one outlier: checkoutservice-548bb9d487-pqdm2 (1/2, CrashLoopBackOff, RESTARTS 3). Pod detail: container 'server' Last State Terminated, Reason OOMKilled, Exit Code 137, and event 'Warning BackOff - Back-off restarting failed container server'; previous-container logs show [PlaceOrder] requests at 16:16:10 followed by OOMKill at 16:16:11, i.e. memory grows under the PlaceOrder handl

### case-12

- **结论**：`app/checkoutservice` + `code_missing_parameter` ｜ 标签 `app/checkoutservice` + `code_missing_parameter`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 21 · tokens 328,565
- **raw 日志**：[results/1226_1055_tsm-v2-b9/raw/1226_1055_boutique-codedefect-12](../results/1226_1055_tsm-v2-b9/raw/1226_1055_boutique-codedefect-12/)（ndjson / mcp.jsonl / meta）
- **摘要**：Complaint side: frontend (entry caller) logged 199 errors, all 'failed to complete the order: rpc error: code = Internal desc = failed to charge card: could not charge the card: rpc error: code = Unknown desc = Cannot read properties of null (reading credit_card_number)' on POST /cart/checkout; alert confirms 'Checkout order' 500s at entry_service frontend (200 occurrences). Workload layer is healthy: all 11 boutique pods 2/2 Running with RESTARTS 0; the FailedCreate serviceaccount events and readiness 503 warnings are earlier rollout history and the ServiceAccount checkoutservice exists, so q

### case-13

- **结论**：`app/checkoutservice` + `code_missing_parameter` ｜ 标签 `app/checkoutservice` + `code_missing_parameter`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3158 · steps 20 · tokens 244,162
- **raw 日志**：[results/1226_1057_tsm-v2-b11/raw/1226_1057_boutique-codedefect-13](../results/1226_1057_tsm-v2-b11/raw/1226_1057_boutique-codedefect-13/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (171/173 errors, all POST /cart/checkout) show 'failed to complete the order: rpc error: code = Internal desc = failed to prepare order: failed to convert price of "1YMWWN1N4O" to CAD'; the alert's paymentservice/emailservice AVAILABILITY_MISSING rows are downstream consequences since checkout dies at prepare-order. All 11 boutique pods are 2/2 Running with 0 restarts, currencyservice endpoints 172.20.1.148:7000 are bound and CheckServiceConnectivity(currencyservice,7000) returns 'Connection Succeeded', and the namespace event surface has no Warning rows — so scheduling, im

### case-14

- **结论**：`app/checkoutservice` + `code_missing_parameter` ｜ 标签 `app/checkoutservice` + `code_missing_parameter`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 13 · tokens 224,567
- **raw 日志**：[results/1226_1101_tsm-v2-b14/raw/1226_1101_boutique-codedefect-14](../results/1226_1101_tsm-v2-b14/raw/1226_1101_boutique-codedefect-14/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry caller frontend error log: 'failed to complete the order: rpc error: code = Unavailable desc = no healthy upstream' on POST /cart/checkout (177/5993 errors), i.e. checkoutservice has no healthy backend. Pod inventory outlier: checkoutservice-7558b7bbfc-pqrck 1/2 CrashLoopBackOff, RESTARTS 2; all other 10 boutique pods 2/2 Running with 0 restarts. Pod detail: container 'server' State Waiting Reason CrashLoopBackOff, Last State Terminated Reason Error Exit Code 2 (not 137 OOMKilled / 143 SIGTERM). checkoutservice error logs: 'panic: mismatching currency codes' (from money.Must(money.Sum(..

### case-15

- **结论**：`app/checkoutservice` + `code_missing_parameter` ｜ 标签 `app/checkoutservice` + `code_missing_parameter`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2381 · steps 22 · tokens 254,165
- **raw 日志**：[results/1226_1105_tsm-v2-b16/raw/1226_1105_boutique-codedefect-15](../results/1226_1105_tsm-v2-b16/raw/1226_1105_boutique-codedefect-15/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry-side alert: frontend POST /cart/checkout (Checkout order) returns HTTPError('500 Server Error: Internal Server Error'); frontend and checkoutservice error logs are clean, so the trail was followed to checkoutservice's downstream callee. cartservice logs echo a malformed request 185 times: 'GetCartAsync called with userId=' (empty userId), each immediately paired with 'EmptyCartAsync called with userId=<valid-uuid>' from the same PlaceOrder flow, proving the userId is blanked in checkoutservice rather than missing upstream. Defect line in checkoutservice/main.go getUserCart: 'func (cs *ch

### case-16

- **结论**：`app/checkoutservice` + `code_missing_parameter` ｜ 标签 `app/checkoutservice` + `code_missing_parameter`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2381 · steps 22 · tokens 298,133
- **raw 日志**：[results/1226_1109_tsm-v2-b19/raw/1226_1109_boutique-codedefect-16](../results/1226_1109_tsm-v2-b19/raw/1226_1109_boutique-codedefect-16/)（ndjson / mcp.jsonl / meta）
- **摘要**：All 11 boutique pods are 2/2 Running with RESTARTS=0, so no scheduling/startup/probe/quota class applies (namespace events are Normal rollout churn only; the FailedCreate 'serviceaccount ... not found' rows are setup history since the serviceaccounts exist and pods are Ready). Entry-side signal: frontend error log shows /cart/checkout failing ('failed to complete the order: rpc error ... Connection refused'), and GetAlerts points at POST /cart/checkout (Checkout order) returning 500. Following the failing edge per L3 code-class rule: checkoutservice's own error log is clean and its business lo

### case-17

- **结论**：`app/checkoutservice` + `code_missing_parameter` ｜ 标签 `app/checkoutservice` + `code_missing_parameter`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2174 · steps 24 · tokens 336,843
- **raw 日志**：[results/1226_1112_tsm-v2-b21/raw/1226_1112_boutique-codedefect-17](../results/1226_1112_tsm-v2-b21/raw/1226_1112_boutique-codedefect-17/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts: 'Service checkoutservice TRAFFIC_ANOMALY Inbound 11.94->40.72pps (+240.9%)' and frontend POST /cart/checkout returning HTTPError('500 Server Error: Internal Server Error'). All 11 boutique pods are 2/2 Running with 0 RESTARTS; DescribeResource(pod/checkoutservice-7fc85cc97b-mkmrk) shows Ready=True, Restart Count 0 and all-Normal events, so workload/probe/scheduling/image classes are excluded. GetErrorLogs(frontend, checkoutservice, productcatalogservice, shippingservice, currencyservice, paymentservice, emailservice) are all clean; the only error trail is in the callee cartservice: tot

### case-18

- **结论**：`app/checkoutservice` + `code_missing_parameter` ｜ 标签 `app/checkoutservice` + `code_missing_parameter`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.6 · ECR 1 · EE 0.2083 · steps 25 · tokens 496,044
- **raw 日志**：[results/1226_1115_tsm-v2-b23/raw/1226_1115_boutique-codedefect-18](../results/1226_1115_tsm-v2-b23/raw/1226_1115_boutique-codedefect-18/)（ndjson / mcp.jsonl / meta）
- **摘要**：Namespace boutique infra layer is healthy: all 11 pods Running 2/2 with RESTARTS 0, checkoutservice pod Ready with 0 restarts and only Normal events (Scheduled/Pulled/Created/Started), all 4 nodes Ready with no Memory/Disk/PID pressure, all Service endpoints bound, and TCP probes to checkoutservice:5050 and productcatalogservice:3550 succeeded. GetAlerts reports one anomaly on checkoutservice: 'TRAFFIC_ANOMALY [Network Surge] Inbound Normal=11.60pps -> Current=39.92pps (+244.0%)'. frontend error logs are empty and frontend recent logs show HTTP 200 / 'order placed'. GetErrorLogs(cartservice) s

### case-19

- **结论**：`app/checkoutservice` + `code_missing_parameter` ｜ 标签 `app/checkoutservice` + `code_missing_parameter`（✓ 逐字命中）
- **流程**：MC 0.8 · EOC 0.4 · ECR 0 · EE 0.2353 · steps 18 · tokens 464,592
- **raw 日志**：[results/1226_1119_tsm-v2-b26/raw/1226_1119_boutique-codedefect-19](../results/1226_1119_tsm-v2-b26/raw/1226_1119_boutique-codedefect-19/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (508 errors) name shippingservice: 'failed to get shipping quote: rpc error: code = Unavailable desc = no healthy upstream'. Pod listing outlier: shippingservice-799cbfbc76-bl72b 1/2 Error, 4 restarts; pod detail shows server container CrashLoopBackOff with Last State Terminated / Reason Error / Exit Code 2 (not OOMKilled 137, not SIGTERM 143) and event 'BackOff Back-off restarting failed container server'; endpoints/shippingservice is empty (<none>). shippingservice logs show the crash narrative: 'panic: runtime error: invalid memory address or nil pointer dereference' / '

### case-20

- **结论**：`app/checkoutservice` + `code_excessive_file_reads` ｜ 标签 `app/checkoutservice` + `code_excessive_file_reads`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 149,476
- **raw 日志**：[results/1226_1127_tsm-v2-b31/raw/1226_1127_boutique-codedefect-20](../results/1226_1127_tsm-v2-b31/raw/1226_1127_boutique-codedefect-20/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert pointer: checkoutservice RESOURCE_SATURATION cpu_cfs Val=1.027s throttled; CPU 0.00 -> 0.12 cores (+7265.9%); LATENCY_DEGRADATION p50 18.39ms -> 4478.97ms, p90 29.98ms -> 9224.49ms. Per the exact L3 playbook the code surface was cleared first: checkoutservice/main.go PlaceOrder contains an injected loop that opens /src/log.csv, parses it fully with csv.NewReader.ReadAll and closes it 10 times per request - useless repeated file reads that burn CPU and throttle the pod, inflating latency. Object layer confirms the resource face is NOT the mechanism: all pods 2/2 Running with RESTARTS 0 (c

### case-21

- **结论**：`app/checkoutservice` + `code_excessive_file_reads` ｜ 标签 `app/checkoutservice` + `code_excessive_file_reads`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 147,012
- **raw 日志**：[results/1226_1130_tsm-v2-b33/raw/1226_1130_boutique-codedefect-21](../results/1226_1130_tsm-v2-b33/raw/1226_1130_boutique-codedefect-21/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts flag checkoutservice: RESOURCE_SATURATION [cpu_cfs] Val=1.076s throttled, cpu 0.00 -> 0.12 cores (+8864.8%), LATENCY_DEGRADATION p50 20.25ms -> 4772.73ms (peak 6527.78ms), p90 104.61ms -> 9062.53ms. Code surface (per L3 playbook, code read first): checkoutservice main.go PlaceOrder contains an injected loop 'for i := 0; i < 10; i++ { f, _ := os.Open("/src/log.csv"); r := csv.NewReader(f); r.ReadAll(); f.Close() }' executed on EVERY order request before the real business flow, i.e. the whole CSV file is opened and fully parsed 10 times per request - runaway CPU-burning file reads unrelat

### case-22

- **结论**：`app/checkoutservice` + `code_excessive_file_reads` ｜ 标签 `app/checkoutservice` + `code_excessive_file_reads`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 264,081
- **raw 日志**：[results/1226_1132_tsm-v2-b35/raw/1226_1132_boutique-codedefect-22](../results/1226_1132_tsm-v2-b35/raw/1226_1132_boutique-codedefect-22/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts flag checkoutservice: RESOURCE_SATURATION [cpu_cfs] 0.987s throttled, cpu 0.00->0.11 cores (+6759.7%), LATENCY_DEGRADATION p50 19.05ms -> 4364.85ms (+22817.4%). Following the L3 playbook (clear the code surface first), checkoutservice/main.go PlaceOrder contains an injected hot loop: 'for i := 0; i < 10; i++ { f, _ := os.Open("/src/log.csv"); r := csv.NewReader(f); r.ReadAll(); f.Close() }' - 10 full CSV file open+parse per request, work the request does not need, burning CPU. Pod checkoutservice-6fc6d649d8-ztlsj is 2/2 Running with RESTARTS 0 (no restart/OOM/image/scheduling outlier); 

### case-23

- **结论**：`app/checkoutservice` + `code_excessive_file_reads` ｜ 标签 `app/checkoutservice` + `code_excessive_file_reads`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 189,555
- **raw 日志**：[results/1226_1137_tsm-v2-b38/raw/1226_1137_boutique-codedefect-23](../results/1226_1137_tsm-v2-b38/raw/1226_1137_boutique-codedefect-23/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert names checkoutservice as CPU-saturated (RESOURCE_SATURATION cpu 0.00->0.12 cores +6393.5%; cpu_cfs 1.094s throttled) with p50 18.67ms->4334.76ms and p90 47.33ms->9127.39ms (Peak 19900ms), and frontend as caller victim (p90 49.32ms->1268.67ms). Per the exact L3 section, the code surface was cleared first: GetSourceCode(checkoutservice main.go) shows a defect line in PlaceOrder, a for loop of 10 iterations that does os.Open("/src/log.csv"), csv.NewReader(f).ReadAll(), f.Close() on every single order request - work the request does not need. GetAppYAML(checkoutservice) confirms only 200m CP

### case-24

- **结论**：`app/checkoutservice` + `code_wrong_return` ｜ 标签 `app/checkoutservice` + `code_wrong_return`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2381 · steps 22 · tokens 399,541
- **raw 日志**：[results/1226_1139_tsm-v2-b40/raw/1226_1139_boutique-codedefect-24](../results/1226_1139_tsm-v2-b40/raw/1226_1139_boutique-codedefect-24/)（ndjson / mcp.jsonl / meta）
- **摘要**：All 11 boutique pods are 2/2 Running with 0 restarts; every Service selector matches, ports map correctly (paymentservice 50051, emailservice 5000->8080), all endpoints are bound, and active TCP probes to paymentservice:50051 and emailservice:5000 both succeed - so scheduling/startup/probe/image/DNS/endpoint/quota classes are excluded. Frontend GetErrorLogs shows 197 occurrences of 'failed to complete the order: rpc error: code = Internal desc = failed to charge card: connect error.' on POST /cart/checkout, while checkoutservice, paymentservice and emailservice error logs are empty (transport 

### case-25

- **结论**：`app/checkoutservice` + `code_wrong_return` ｜ 标签 `app/checkoutservice` + `code_wrong_return`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.2 · ECR 1 · EE 0.25 · steps 21 · tokens 340,606
- **raw 日志**：[results/1226_1144_tsm-v2-b43/raw/1226_1144_boutique-codedefect-25](../results/1226_1144_tsm-v2-b43/raw/1226_1144_boutique-codedefect-25/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error log (176 occurrences) reads: 'failed to complete the order: rpc error: code = Internal desc = failed to charge card: charge card error.' on POST /cart/checkout (alert: 179 HTTP 500s). All 11 boutique pods are 2/2 Running with 0 restarts, so no scheduling/resource/probe/zero-replica object fault; paymentservice error logs are empty and its recent logs show 'Transaction processed: visa ending ...' charges succeeding, so the callee works. The breakpoint is in checkoutservice/main.go chargeCard(): after a successful pb.PaymentService.Charge it unconditionally executes err = fmt.Erro

### case-26

- **结论**：`app/checkoutservice` + `code_wrong_return` ｜ 标签 `app/checkoutservice` + `code_wrong_return`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2273 · steps 23 · tokens 432,569
- **raw 日志**：[results/1226_1146_tsm-v2-b45/raw/1226_1146_boutique-codedefect-26](../results/1226_1146_tsm-v2-b45/raw/1226_1146_boutique-codedefect-26/)（ndjson / mcp.jsonl / meta）
- **摘要**：All 11 boutique pods are 2/2 Running with 0 restarts; emailservice Service (port 5000 -> targetPort 8080), its Endpoints (172.20.2.203:8080) and logs are all healthy, and the namespace event surface is all-Normal (FailedCreate serviceaccount rows are setup history - the SAs exist and pods run), so no scheduling/mount/image/probe mechanism applies. The persistent symptom is business-level: frontend /cart/checkout returns 500 with 'failed to complete the order: rpc error: code = Internal desc = failed to charge card: charge card error.' (193 of 194 error lines). The failing edge is checkoutservi

### case-27

- **结论**：`app/checkoutservice` + `code_wrong_return` ｜ 标签 `app/checkoutservice` + `code_wrong_return`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 21 · tokens 323,374
- **raw 日志**：[results/1226_1149_tsm-v2-b47/raw/1226_1149_boutique-codedefect-27](../results/1226_1149_tsm-v2-b47/raw/1226_1149_boutique-codedefect-27/)（ndjson / mcp.jsonl / meta）
- **摘要**：All 11 boutique pods are Running 2/2 with 0 restarts, so scheduling/probe/image/quota classes are excluded. The entry caller frontend logs 164 identical errors on POST /cart/checkout: 'failed to complete the order: rpc error: code = Internal desc = failed to charge card: charge card error.' Signal-first follow-down the failing edge: checkoutservice and paymentservice error logs are both clean, and paymentservice charge.js never emits 'charge card error' (only 'Credit card info is invalid', 'Sorry, we cannot process ...', 'expired on ...'). The defect sits in checkoutservice main.go chargeCard(

### case-28

- **结论**：`app/checkoutservice` + `code_wrong_return` ｜ 标签 `app/checkoutservice` + `code_wrong_return`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 21 · tokens 335,699
- **raw 日志**：[results/1226_1153_tsm-v2-b50/raw/1226_1153_boutique-codedefect-28](../results/1226_1153_tsm-v2-b50/raw/1226_1153_boutique-codedefect-28/)（ndjson / mcp.jsonl / meta）
- **摘要**：All 11 boutique pods Running 2/2 with 0 restarts (no scheduling/startup/probe/image-pull fault). GetAlerts points at emailservice AVAILABILITY_MISSING (success_rate vanished) and 184x POST /cart/checkout 500s from frontend. frontend GetErrorLogs shows 182x 'failed to complete the order: rpc error: code = Internal desc = failed to charge card: charge card error.' checkoutservice and paymentservice error logs are clean, so the defect is a return-path rejection, not a transport error. In checkoutservice/main.go, chargeCard() calls PaymentService.Charge successfully, then unconditionally executes 

### case-29

- **结论**：`app/checkoutservice` + `code_excessive_file_writes` ｜ 标签 `app/checkoutservice` + `code_excessive_file_writes`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 179,501
- **raw 日志**：[results/1226_1155_tsm-v2-b52/raw/1226_1155_boutique-codedefect-29](../results/1226_1155_tsm-v2-b52/raw/1226_1155_boutique-codedefect-29/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert names only checkoutservice with two signals: FILESYSTEM_WRITE_SURGE [fs_write_bytes] Normal=0.00B/s -> Current=13305.23B/s Peak=55334.06B/s and RESOURCE_SATURATION [cpu] Normal=0.00 cores -> Current=0.01 cores (+720.3%). Following the L3 playbook (clear the code surface first), checkoutservice main.go PlaceOrder contains an unconditional defect block: os.Create('/tmp/tmp.csv') then a for loop writing 60000 CSV rows ('Timestamp,Node,Pod,Container,Log') on EVERY order request, then Flush/Close/Remove - work the request does not need, which is exactly the fs_write_bytes surge plus the CPU b

### case-30

- **结论**：`app/frontend` + `code_wrong_argument_order` ｜ 标签 `app/frontend` + `code_wrong_argument_order`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2174 · steps 24 · tokens 663,284
- **raw 日志**：[results/1226_1202_tsm-v2-b57/raw/1226_1202_boutique-codedefect-30](../results/1226_1202_tsm-v2-b57/raw/1226_1202_boutique-codedefect-30/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend's addToCartHandler ships an injected argument swap: 'userID, productID = productID, userID' executes immediately before fe.insertCart(ctx, userID, productID, quantity), so the session id is sent as productId and the product id as userId. Confirmed on the wire by cartservice logs: 766 of 2807 lines read 'AddItemAsync called with userId=66VCHSJNUP, productId=fb13bad5-dc1f-420a-b87d-c53033adb784, quantity=9', while the frontend log for the same request shows session=fb13bad5-dc1f-420a-b87d-c53033adb784 and product=66VCHSJNUP (a real product id). Cart entries therefore carry a session GUI

### case-31

- **结论**：`app/frontend` + `code_wrong_argument_order` ｜ 标签 `app/frontend` + `code_wrong_argument_order`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2609 · steps 24 · tokens 488,185
- **raw 日志**：[results/1226_1204_tsm-v2-b59/raw/1226_1204_boutique-codedefect-31](../results/1226_1204_tsm-v2-b59/raw/1226_1204_boutique-codedefect-31/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry service frontend returns 503/500 (GetAlerts: HTTPError('503 Server Error: Service Unavailable') on GET /product/{id} x23, GET /cart x10, POST /cart x3; GetErrorLogs(frontend): 'could not retrieve product: rpc error: code = Canceled desc = context canceled', status 500, took_ms=3). All 11 pods are 2/2 Running with RESTARTS=0 and deployments 1/1 AVAILABLE, so no scheduling/crash/quota mechanism; frontend pod frontend-697587b5d-c29mc (image wangyl2128/frontend-v2:latest) is merely a fresh Ready replacement pod from the injected rollout. productcatalogservice is a leaf with clean logs, no er

### case-32

- **结论**：`app/frontend` + `code_wrong_argument_order` ｜ 标签 `app/frontend` + `code_wrong_argument_order`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 21 · tokens 454,891
- **raw 日志**：[results/1226_1209_tsm-v2-b62/raw/1226_1209_boutique-codedefect-32](../results/1226_1209_tsm-v2-b62/raw/1226_1209_boutique-codedefect-32/)（ndjson / mcp.jsonl / meta）
- **摘要**：All 11 boutique pods are 2/2 Running with 0 RESTARTS (no scheduling/startup/probe/image/quota outlier); events are setup-era Normal only. GetAlerts shows frontend entry errors: GET /product/{id} 19x and GET /cart 9x, POST /cart 2x HTTPError('503 Server Error: Service Unavailable'). Following the failing edge frontend -> cartservice, GetErrorLogs(cartservice) returns 713/2657 errors (26.83%) with sample 'AddItemAsync called with userId=OLJCESPC7Z, productId=deb5f24d-1373-4ee9-af47-3e7523a241c7, quantity=8', while frontend's own log for the same request said product=OLJCESPC7Z, quantity=8, sessi

### case-33

- **结论**：`app/frontend` + `code_wrong_argument_order` ｜ 标签 `app/frontend` + `code_wrong_argument_order`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2174 · steps 24 · tokens 509,334
- **raw 日志**：[results/1226_1211_tsm-v2-b64/raw/1226_1211_boutique-codedefect-33](../results/1226_1211_tsm-v2-b64/raw/1226_1211_boutique-codedefect-33/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts on the entry service frontend reported HTTP 503 on GET /product/{id} (16) and GET /cart (10). All 11 boutique pods were 2/2 Running with RESTARTS 0, and all Services had correct selector/port bindings, excluding scheduling/probe/addressing/quota classes. Following the failing edge, cartservice was the only service with error logs: 717 errors out of 2683 lines (26.72%), all of one pattern: 'AddItemAsync called with userId=6E92ZMYYFZ, productId=27656431-8c1f-4f23-833b-5eb069148954, quantity=2', while frontend's log for the same request showed product=6E92ZMYYFZ and session=27656431-8c1f-4

### case-34

- **结论**：`app/frontend` + `code_busy_loop` ｜ 标签 `app/frontend` + `code_busy_loop`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 285,866
- **raw 日志**：[results/1226_1214_tsm-v2-b66/raw/1226_1214_boutique-codedefect-34](../results/1226_1214_tsm-v2-b66/raw/1226_1214_boutique-codedefect-34/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts named frontend: RESOURCE_SATURATION [cpu] Normal=0.01 -> Current=0.13 cores (+1323.1%), RESOURCE_SATURATION [cpu_cfs] Val=1.170s throttled, LATENCY_DEGRADATION p50 20.39ms -> 2172.22ms; entry requests got HTTPError('503 Server Error: Service Unavailable') on GET / (Browse home page) and GET /product/{id}. Following the code-first playbook, frontend source handlers.go shows a defect in chooseAd(): `start := time.Now(); for { if time.Now().Sub(start) > 800*time.Millisecond { break } }` - a pure CPU spin/busy-wait loop burning 800ms of CPU on every homeHandler and productHandler render. De

### case-35

- **结论**：`app/frontend` + `code_busy_loop` ｜ 标签 `app/frontend` + `code_busy_loop`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 287,819
- **raw 日志**：[results/1226_1217_tsm-v2-b68/raw/1226_1217_boutique-codedefect-35](../results/1226_1217_tsm-v2-b68/raw/1226_1217_boutique-codedefect-35/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 exact playbook cleared the code surface first. Alerts flagged Service/frontend ABNORMAL: RESOURCE_SATURATION [cpu_cfs] Val=1.204s throttled, [cpu] Normal=0.01 cores -> Current=0.13 cores (+1506.3%), LATENCY_DEGRADATION [Slow Response] p50 24.73ms -> 2235.31ms (+8939.2%), p90 215.69ms -> 4364.88ms. Source of the flagged service (ListCodeFiles -> GetSourceCode frontend handlers.go) shows the defect line in chooseAd(): 'start := time.Now(); for { if time.Now().Sub(start) > 800*time.Millisecond { break } } return ads[rand.Intn(len(ads))]' — a pure CPU-spinning busy loop with no sleep, executed 

### case-36

- **结论**：`app/frontend` + `code_busy_loop` ｜ 标签 `app/frontend` + `code_busy_loop`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 204,631
- **raw 日志**：[results/1226_1219_tsm-v2-b70/raw/1226_1219_boutique-codedefect-36](../results/1226_1219_tsm-v2-b70/raw/1226_1219_boutique-codedefect-36/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts name frontend: cpu_cfs throttled 1.274s, CPU 0.01 -> 0.14 cores (+1461.5%), p50 latency 21.25ms -> 2175.53ms, with user-facing 503s on GET / and GET /product/{id}. All 11 boutique pods are 2/2 Running with RESTARTS 0, so no scheduling/probe/resource-spec break exists. Clearing the code surface (L3 exact playbook) on frontend: handlers.go chooseAd() contains a busy-wait spin loop 'start := time.Now(); for { if time.Now().Sub(start) > 800*time.Millisecond { break } }' that burns a full CPU for ~800ms per call with no sleep/yield; chooseAd is called from homeHandler (/) and productHandler 

### case-37

- **结论**：`app/frontend` + `code_busy_loop` ｜ 标签 `app/frontend` + `code_busy_loop`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 280,988
- **raw 日志**：[results/1226_1222_tsm-v2-b72/raw/1226_1222_boutique-codedefect-37](../results/1226_1222_tsm-v2-b72/raw/1226_1222_boutique-codedefect-37/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts name frontend: RESOURCE_SATURATION [cpu] Normal=0.01 cores -> Current=0.14 cores (+1576.1%), 'RESOURCE_SATURATION [cpu_cfs] | Val=1.254s throttled', LATENCY_DEGRADATION p50 22.19ms -> 2351.29ms (+10497.1%) / p90 68.57ms -> 4441.92ms, plus 503 on GET / and GET /product/{id}. Pod listing for boutique is clean (all 11 services Running 2/2, RESTARTS=0, no Pending), so this is not a scheduling/probe/restart fault. Per the L3 playbook the code surface was read first and contains the defect line: frontend handlers.go chooseAd() runs 'start := time.Now(); for { if time.Now().Sub(start) > 800*ti

### case-38

- **结论**：`app/frontend` + `code_artificial_delay` ｜ 标签 `app/frontend` + `code_artificial_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 326,522
- **raw 日志**：[results/1226_1224_tsm-v2-b74/raw/1226_1224_boutique-codedefect-38](../results/1226_1224_tsm-v2-b74/raw/1226_1224_boutique-codedefect-38/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert on frontend: LATENCY_DEGRADATION p90latency Normal=147.04ms -> Current=2555.00ms (+1637.6%), Peak=2981.82ms, plus 503s on frontend routes including POST /setCurrency (5 occurrences). Following the L3 playbook (code surface first), frontend source shows the defect line in handlers.go setCurrencyHandler: 'time.Sleep(time.Millisecond * time.Duration(3000))' — a hard-coded 3-second blocking sleep injected into the currency-selection request path, matching the observed ~2.5s p90 jump. L1-anchored object faces confirm the resource side reads clean: all boutique pods are 2/2 Running with RESTAR

### case-39

- **结论**：`app/frontend` + `code_memory_leak` ｜ 标签 `app/frontend` + `code_memory_leak`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 13 · tokens 295,882
- **raw 日志**：[results/1226_1227_tsm-v2-b76/raw/1226_1227_boutique-codedefect-39](../results/1226_1227_tsm-v2-b76/raw/1226_1227_boutique-codedefect-39/)（ndjson / mcp.jsonl / meta）
- **摘要**：Only outlier in boutique pods listing: frontend-7b49cb6446-6lt6c 1/2 CrashLoopBackOff RESTARTS 4 (all other 10 services 2/2 Running). Frontend error logs are empty; recent logs show POST /setCurrency 'setting currency' at 17:39:00.753 immediately before the container terminated at 17:39:02. Pod detail: container server Last State Terminated, Reason OOMKilled, Exit Code 137, Restart Count 4, memory limit 128Mi (GetAppYAML frontend confirms limits.memory 128Mi / requests 64Mi, Service frontend 80->8080 and its ServiceAccount exist normally). Namespace events: 'Warning BackOff pod/frontend-7b49cb

### case-40

- **结论**：`app/frontend` + `code_missing_parameter` ｜ 标签 `app/frontend` + `code_missing_parameter`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2 · steps 21 · tokens 318,682
- **raw 日志**：[results/1226_1233_tsm-v2-b80/raw/1226_1233_boutique-codedefect-40](../results/1226_1233_tsm-v2-b80/raw/1226_1233_boutique-codedefect-40/)（ndjson / mcp.jsonl / meta）
- **摘要**：All 11 boutique pods are 2/2 Running with 0 restarts (no scheduling/startup/image/probe mechanism). Alerts and entry-caller logs point at frontend: success rate 100.0% -> 71.7% (-28.3%), 1105 identical error logs 'could not retrieve product #: rpc error: code = NotFound desc = no product with ID ' on GET /cart plus 740 POST /cart 500s. Following the failing edge to cartservice: 740 errors 'AddItemAsync called with userId=..., productId=, quantity=2' - the product id arrives EMPTY. productcatalogservice error logs are clean. Code surface: cartservice CartService.AddItem is canonical, but fronte

### case-41

- **结论**：`app/frontend` + `code_missing_parameter` ｜ 标签 `app/frontend` + `code_missing_parameter`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2273 · steps 23 · tokens 406,927
- **raw 日志**：[results/1226_1237_tsm-v2-b82/raw/1226_1237_boutique-codedefect-41](../results/1226_1237_tsm-v2-b82/raw/1226_1237_boutique-codedefect-41/)（ndjson / mcp.jsonl / meta）
- **摘要**：All boutique pods are Running/Ready with 0 restarts, so the workload layer is healthy. GetAlerts pointed at currencyservice TRAFFIC_ANOMALY [Inbound SURGE] (30.08pps -> 117.69pps, +291.3%) and frontend 503s on /product/{id} (20x) and /cart (8x). currencyservice's own error log is empty and its stream shows only 'conversion request successful' with Restart Count 0, so it is a victim of call volume. GetErrorLogs(cartservice) returned 747 errors / 2789 logs (26.78%) of a single pattern: 'AddItemAsync called with userId=, productId=L9ECAV7KIM, quantity=2' - the userId arrives empty. cartservice's 

### case-42

- **结论**：`app/frontend` + `code_missing_parameter` ｜ 标签 `app/frontend` + `code_missing_parameter`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2174 · steps 24 · tokens 360,859
- **raw 日志**：[results/1226_1240_tsm-v2-b84/raw/1226_1240_boutique-codedefect-42](../results/1226_1240_tsm-v2-b84/raw/1226_1240_boutique-codedefect-42/)（ndjson / mcp.jsonl / meta）
- **摘要**：入口 frontend 告警显示 GET /product/{id}(16)、GET /cart(14)、POST /cart(1) 返回 503；frontend 错误日志仅为 transport 回声 'could not retrieve product: rpc error: code = Canceled desc = context canceled'。全 namespace pods 均 Running 2/2、RESTARTS=0，唯一离群点是 frontend-645f576c45-tcg87 AGE 2m26s（注入后重部署）。沿失败边下探：productcatalogservice pod Ready、0 重启、无错误日志、Service 3550 正确（排除）；recommendationservice/currencyservice/adservice 亦无错误日志。轨迹落在一跳之下：cartservice 错误日志 743 条(ratio 27.3%)，唯一样本 'AddItemAsync called with userId=, productId=6E92ZMYYFZ, quantity=8'，而 GetCartAsync 均带合法 UUID——写路径独有地丢 userId。代码面命中缺陷行：frontend/rpc.go 的 insertCart 

### case-43

- **结论**：`app/frontend` + `code_missing_parameter` ｜ 标签 `app/frontend` + `code_missing_parameter`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 21 · tokens 329,773
- **raw 日志**：[results/1226_1244_tsm-v2-b86/raw/1226_1244_boutique-codedefect-43](../results/1226_1244_tsm-v2-b86/raw/1226_1244_boutique-codedefect-43/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts point at entry service frontend (GET /product/{id} x16 and GET /cart x12 -> 'HTTPError(503 Server Error: Service Unavailable)'). All 11 boutique pods are 2/2 Running with 0 RESTARTS, all deployments 1/1, all 12 Services present with matching selectors, and the events surface shows no FailedScheduling/taint/quota/PVC blocker (the repeated 'FailedCreate ... serviceaccount not found' rows are setup history since the pods are Running). Following the failing edge to the callee: GetErrorLogs(cartservice) returns 723 errors (27% ratio) of one pattern, 'AddItemAsync called with userId=, product

### case-44

- **结论**：`app/frontend` + `code_missing_parameter` ｜ 标签 `app/frontend` + `code_missing_parameter`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1852 · steps 28 · tokens 1,172,737
- **raw 日志**：[results/1226_1247_tsm-v2-b88/raw/1226_1247_boutique-codedefect-44](../results/1226_1247_tsm-v2-b88/raw/1226_1247_boutique-codedefect-44/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts name entry service frontend returning 503 on GET /product/{id} (21) and GET /cart (8). Object layer is clean: all 11 pods 2/2 Running with 0 restarts, all 11 deployments 1/1 AVAILABLE, all 12 Services have ready endpoints, frontend Service 80->8080 and env addresses (CART_SERVICE_ADDR=cartservice:7070 etc.) correct, and all 11 ServiceAccounts exist (so the FailedCreate 'serviceaccount not found' events are setup history). frontend GetErrorLogs is empty and recent logs are all 200, so the failing edge was followed to the callee: GetErrorLogs(cartservice) shows 743/2761 (26.9%) errors of 

### case-45

- **结论**：`app/frontend` + `code_missing_parameter` ｜ 标签 `app/frontend` + `code_missing_parameter`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2353 · steps 18 · tokens 393,165
- **raw 日志**：[results/1226_1250_tsm-v2-b90/raw/1226_1250_boutique-codedefect-45](../results/1226_1250_tsm-v2-b90/raw/1226_1250_boutique-codedefect-45/)（ndjson / mcp.jsonl / meta）
- **摘要**：All 11 boutique pods are Running 2/2 with 0 restarts, so no crash/scheduling/OOM fault. Alerts flag frontend ERROR_SPIKE (success rate 95.2% -> 56.4%). GetErrorLogs(frontend) shows 1053 errors (17.19%) all of the form 'failed to convert currency: rpc error: code = Unknown desc = Server method handler threw error Cannot use "in" operator to search for "message" in Cannot read properties of null (reading "units")' across /product/{id}, /cart, / and /setCurrency. The failing edge is frontend -> currencyservice (GetServiceDependencies(frontend); CURRENCY_SERVICE_ADDR=currencyservice:7000). GetErro

### case-46

- **结论**：`app/frontend` + `code_missing_parameter` ｜ 标签 `app/frontend` + `code_missing_parameter`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2222 · steps 19 · tokens 307,383
- **raw 日志**：[results/1226_1253_tsm-v2-b92/raw/1226_1253_boutique-codedefect-46](../results/1226_1253_tsm-v2-b92/raw/1226_1253_boutique-codedefect-46/)（ndjson / mcp.jsonl / meta）
- **摘要**：All 11 boutique pods are 2/2 Running with 0 restarts (workload layer healthy), so scheduling/startup/probe/replica classes are excluded; GetAlerts shows frontend returning 503 Service Unavailable concentrated on /cart (234 + 172 occurrences), /product/{id}, /setCurrency, /cart/checkout. GetErrorLogs(frontend) gives 1197 errors in three same-origin patterns (399 each): 'http: panic serving 127.0.0.6:58117: mismatching currency codes', 'panic({0xcc40c0?, 0x15ed740?})', '/usr/local/go/src/runtime/panic.go:860'. Following the failing edge: GetServiceDependencies(frontend) shows frontend -> currenc

### case-47

- **结论**：`app/frontend` + `code_missing_parameter` ｜ 标签 `app/frontend` + `code_missing_parameter`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.25 · ECR 1 · EE 0.2105 · steps 20 · tokens 306,886
- **raw 日志**：[results/1226_1255_tsm-v2-b93/raw/1226_1255_boutique-codedefect-47](../results/1226_1255_tsm-v2-b93/raw/1226_1255_boutique-codedefect-47/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend error log (526 occurrences) shows: 'could not retrieve product: rpc error: code = NotFound desc = no product with ID ' for path '/product/OLJCESPC7Z' - the request carried a valid id but the callee's error echoes an EMPTY id. Alert confirms frontend ERROR_SPIKE [Success Rate Drop] Normal=90.5% -> Cur=66.7%. All boutique pods are 2/2 Running with 0 RESTARTS; productcatalogservice pod is Ready with only Normal events and its own error log is clean (no error logs found), so no scheduling/image/probe/transport mechanism exists. Dependency graph shows the failing edge frontend -> productca

### case-48

- **结论**：`app/shippingservice` + `code_missing_parameter` ｜ 标签 `app/frontend` + `code_missing_parameter`（✗ 与标签不符）
- **流程**：MC 0.4 · EOC 0.4 · ECR 0 · EE 0.1429 · steps 15 · tokens 266,097
- **raw 日志**：[results/1226_1258_tsm-v2-b95/raw/1226_1258_boutique-codedefect-48](../results/1226_1258_tsm-v2-b95/raw/1226_1258_boutique-codedefect-48/)（ndjson / mcp.jsonl / meta）
- **摘要**：Availability disruption traces to shippingservice. Entry caller frontend error logs: 353x 'failed to get shipping quote: rpc error: code = Unavailable desc = no healthy upstream' and 203x checkout failures 'shipping quote failure: ... no healthy upstream'; alert shows frontend Success Rate 100% -> 75.4% with 500s on /cart and /cart/checkout. Only outlier in the pods listing: shippingservice-799cbfbc76-v9pvz 1/2 Running, RESTARTS 4 (all other pods 2/2 Running 0). Pod detail: container server Last State 'Terminated, Reason: Error, Exit Code: 2' (not OOMKilled 137), Ready=False; pod Events show '

### case-49

- **结论**：`app/frontend` + `code_missing_parameter` ｜ 标签 `app/frontend` + `code_missing_parameter`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1818 · steps 23 · tokens 429,334
- **raw 日志**：[results/1226_1303_tsm-v2-b97/raw/1226_1303_boutique-codedefect-49](../results/1226_1303_tsm-v2-b97/raw/1226_1303_boutique-codedefect-49/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error log: 190/5631 errors, all 'failed to complete the order: rpc error: code = Internal desc = failed to charge card: could not charge the card: rpc error: code = Unknown desc = Cannot read properties of null (reading 'credit_card_number')' on POST /cart/checkout (HTTP 500). paymentservice own error log carries the same trail: 190/2116 errors 'TypeError: Cannot read properties of null (reading 'credit_card_number')'. checkoutservice and emailservice error logs are clean. paymentservice charge.js (cardNumber = creditCard.credit_card_number) and checkoutservice main.go (chargeCard pas

### case-50

- **结论**：`app/frontend` + `code_missing_parameter` ｜ 标签 `app/frontend` + `code_missing_parameter`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1613 · steps 32 · tokens 1,199,263
- **raw 日志**：[results/1226_1307_tsm-v2-b100/raw/1226_1307_boutique-codedefect-50](../results/1226_1307_tsm-v2-b100/raw/1226_1307_boutique-codedefect-50/)（ndjson / mcp.jsonl / meta）
- **摘要**：All 11 boutique pods are Running 2/2 with 0 restarts (no scheduling/image/probe mechanism); alerts report 503 Service Unavailable on every frontend route (/product/{id}, /cart/checkout, /setCurrency, /cart, /). currencyservice endpoints bound and TCP probe on its declared port 7000 succeeded; frontend Service/Endpoints 172.20.1.234:8080 bound, Pod Ready=True, env CHECKOUT_SERVICE_ADDR=checkoutservice:5050 correct, so reachability/address/DNS classes are excluded; namespace FailedCreate 'serviceaccount not found' events coexist with SuccessfulCreate and running pods (setup history, not missing_

### case-51

- **结论**：`app/frontend` + `code_excessive_file_reads` ｜ 标签 `app/frontend` + `code_excessive_file_reads`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 11 · tokens 194,818
- **raw 日志**：[results/1226_1309_tsm-v2-b101/raw/1226_1309_boutique-codedefect-51](../results/1226_1309_tsm-v2-b101/raw/1226_1309_boutique-codedefect-51/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts name frontend only: RESOURCE_SATURATION [cpu_cfs] Val=0.985s throttled; RESOURCE_SATURATION [cpu] Normal=0.01 cores -> Current=0.12 cores (+974.4%); LATENCY_DEGRADATION p50 19.21ms->537.50ms, p90 59.15ms->4007.26ms, with 503s on /product/{id}, /cart, /cart/checkout and /setCurrency. Object layer: frontend pod 6794985cd9-mdtpn 2/2 Running, RESTARTS=0, and all boutique pods Running/0 restarts, so no restart/OOM/resource-kill mechanism. Code surface of the flagged service (handlers.go, setCurrencyHandler) holds the defect: a 10-iteration loop per request doing os.Open("/src/log.csv") + csv

### case-52

- **结论**：`app/frontend` + `code_excessive_file_reads` ｜ 标签 `app/frontend` + `code_excessive_file_reads`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 11 · tokens 131,032
- **raw 日志**：[results/1226_1311_tsm-v2-b103/raw/1226_1311_boutique-codedefect-52](../results/1226_1311_tsm-v2-b103/raw/1226_1311_boutique-codedefect-52/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts name frontend as the saturation point: RESOURCE_SATURATION [cpu_cfs] Val=0.861s throttled, cpu Normal=0.01 cores -> Current=0.11 cores (+1022.4%), LATENCY_DEGRADATION p50 19.95ms -> 277.55ms, p90 50.00ms -> 3504.33ms (+6908.7%), with HTTP 503 concentrated on /setCurrency (6 occurrences), /product/{id} (11), /cart (6). Following the L3 code-first playbook, GetSourceCode(frontend, handlers.go) exposes an injected loop in setCurrencyHandler: 'for i := 0; i < 10; i++ { f, _ := os.Open("/src/log.csv"); r := csv.NewReader(f); r.ReadAll(); f.Close() }' — every /setCurrency request fully parses

### case-53

- **结论**：`app/frontend` + `code_excessive_file_reads` ｜ 标签 `app/frontend` + `code_excessive_file_reads`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 231,206
- **raw 日志**：[results/1226_1312_tsm-v2-b104/raw/1226_1312_boutique-codedefect-53](../results/1226_1312_tsm-v2-b104/raw/1226_1312_boutique-codedefect-53/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts flag Service frontend as ABNORMAL: RESOURCE_SATURATION [cpu_cfs] 0.947s throttled, cpu 0.01 -> 0.12 cores (+997.2%), LATENCY_DEGRADATION p90 48.69ms -> 3832.98ms, with endpoint errors POST /setCurrency -> 503 Server Error (6 occurrences) on the frontend entry service. Clearing the code surface of the flagged service (per the exact L3 playbook) exposes the defect in frontend handlers.go setCurrencyHandler: a loop that runs 10 times per request doing os.Open("/src/log.csv"), csv.NewReader(f).ReadAll(), f.Close(), discarding the result — unnecessary file-read work on the hot request path t

### case-54

- **结论**：`app/frontend` + `code_excessive_file_reads` ｜ 标签 `app/frontend` + `code_excessive_file_reads`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 11 · tokens 199,041
- **raw 日志**：[results/1226_1313_tsm-v2-b105/raw/1226_1313_boutique-codedefect-54](../results/1226_1313_tsm-v2-b105/raw/1226_1313_boutique-codedefect-54/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts name frontend as the saturated entry service: RESOURCE_SATURATION [cpu] Normal=0.01 cores -> Current=0.11 cores (+1046.2%), RESOURCE_SATURATION [cpu_cfs] Val=0.862s throttled, LATENCY_DEGRADATION p50 23.61ms -> 382.35ms (+1519.2%) / p90 82.40ms -> 3987.90ms (+4739.7%) Peak=7880.00ms, plus 4x 503 on POST /setCurrency. Clearing the code surface (ListCodeFiles -> GetSourceCode on frontend/handlers.go) found the defect in setCurrencyHandler: a 'for i := 0; i < 10; i++' loop that does os.Open("/src/log.csv") + csv.NewReader(f).ReadAll() + f.Close() on EVERY /setCurrency request, i.e. the who

### case-55

- **结论**：`app/frontend` + `code_wrong_return` ｜ 标签 `app/frontend` + `code_wrong_return`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1905 · steps 22 · tokens 313,634
- **raw 日志**：[results/1226_1314_tsm-v2-b106/raw/1226_1314_boutique-codedefect-55](../results/1226_1314_tsm-v2-b106/raw/1226_1314_boutique-codedefect-55/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs show a single dominant pattern of 195 occurrences: 'request error' / 'failed to complete the order: Place order error.' on POST /cart/checkout (GetAlerts: 196 occurrences, HTTPError('500 Server Error')), i.e. the checkout path is the availability disruption. All 11 boutique pods are 2/2 Running with 0 RESTARTS, and the namespace events surface contains only rollout/setup Normal rows with no persistent Warning mechanism, so scheduling/startup/image/quota classes are excluded; the frontend Deployment is 1/1 ready and its App YAML has correct addressing (CHECKOUT_SERVICE_ADDR=

### case-56

- **结论**：`app/frontend` + `code_wrong_return` ｜ 标签 `app/frontend` + `code_wrong_return`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.25 · ECR 1 · EE 0.2857 · steps 15 · tokens 225,142
- **raw 日志**：[results/1226_1315_tsm-v2-b107/raw/1226_1316_boutique-codedefect-56](../results/1226_1315_tsm-v2-b107/raw/1226_1316_boutique-codedefect-56/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry-caller frontend error logs show 557 identical errors: 'product id not specified' on http.req.path /product/0PUK6V6EV0 (HTTP 400), matching the GetAlerts item for entry_service=frontend, url=/product/{id}, 557 occurrences of 'HTTPError(400 Server Error: Bad Request)'. All 11 boutique pods are 2/2 Running with 0 RESTARTS and the frontend pod sheet shows Ready/ContainersReady True with only Normal events; GetAppYAML(frontend) shows a correct Service port mapping (80->8080), selector app=frontend, valid env addresses and an existing ServiceAccount. The break is on the code surface: frontend 

### case-57

- **结论**：`app/frontend` + `code_wrong_return` ｜ 标签 `app/frontend` + `code_wrong_return`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.25 · ECR 1 · EE 0.2667 · steps 16 · tokens 227,164
- **raw 日志**：[results/1226_1318_tsm-v2-b109/raw/1226_1318_boutique-codedefect-57](../results/1226_1318_tsm-v2-b109/raw/1226_1318_boutique-codedefect-57/)（ndjson / mcp.jsonl / meta）
- **摘要**：Infrastructure layer is clean: all 11 boutique pods are 2/2 Running with 0 restarts, the frontend pod events are all Normal (Scheduled/Pulled/Created/Started, Ready=True), Service frontend port 80 -> targetPort 8080 matches containerPort 8080, env addresses match the topology, and the downstream productcatalogservice error log is completely clean. The complaint side carries the only dominant trail: GetErrorLogs(frontend) shows 541 occurrences of error 'product id not specified' with http.req.path '/product/6E92ZMYYFZ' (the id WAS supplied in the path), matching GetAlerts() 541 x HTTPError('400

### case-58

- **结论**：`app/frontend` + `code_wrong_return` ｜ 标签 `app/frontend` + `code_wrong_return`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.25 · ECR 1 · EE 0.2222 · steps 19 · tokens 290,625
- **raw 日志**：[results/1226_1319_tsm-v2-b110/raw/1226_1320_boutique-codedefect-58](../results/1226_1319_tsm-v2-b110/raw/1226_1320_boutique-codedefect-58/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side: frontend error logs show a single error pattern, 571 occurrences / 13.07% ratio: {"error":"product id not specified","http.req.path":"/product/9SIQT8TOJO","severity":"error","message":"request error"}, and the alert set names entry_service=frontend, url=/product/{id}, business_action='View product detail' with raw_error HTTPError('400 Server Error: Bad Request') 571 times. Object layer: all 11 boutique pods are 2/2 Running with RESTARTS 0; DescribeResource(frontend-76cdc49cd7-rvjhk) shows Ready True, container server Running, Restart Count 0, Events all Normal (Scheduled/Created/S

### case-59

- **结论**：`app/frontend` + `code_wrong_return` ｜ 标签 `app/frontend` + `code_wrong_return`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.25 · ECR 1 · EE 0.2857 · steps 15 · tokens 266,681
- **raw 日志**：[results/1226_1321_tsm-v2-b111/raw/1226_1321_boutique-codedefect-59](../results/1226_1321_tsm-v2-b111/raw/1226_1321_boutique-codedefect-59/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side (L3 order): GetErrorLogs(frontend) shows 550 errors, all one pattern: {"error":"product id not specified","http.req.path":"/product/OLJCESPC7Z"} — a complete request whose path supplies an id is still rejected as 'id not specified'. GetAlerts confirms GET /product/{id} 550 x HTTPError('400 Bad Request') (plus 14 x 503 on / and /product/{id}). Workload layer is clean: all 11 boutique pods Running 2/2 Ready 0 RESTARTS; frontend-76cdc49cd7-jvjgw Ready=True, events all Normal, Service port 80 -> targetPort 8080 matches containerPort 8080, env addresses (e.g. PRODUCT_CATALOG_SERVICE_AD

### case-60

- **结论**：`app/frontend` + `code_excessive_file_writes` ｜ 标签 `app/frontend` + `code_excessive_file_writes`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 11 · tokens 173,543
- **raw 日志**：[results/1226_1323_tsm-v2-b113/raw/1226_1323_boutique-codedefect-60](../results/1226_1323_tsm-v2-b113/raw/1226_1323_boutique-codedefect-60/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts anchor on frontend: RESOURCE_SATURATION [cpu] 0.01 -> 0.04 cores (+266.7%) and FILESYSTEM_WRITE_SURGE [fs_write_bytes] 0.00B/s -> 171371.76B/s with peak 414371.37B/s, plus HTTP 503s on entry service frontend for 'GET /product/{id}' (17x) and 'GET /' (12x). The frontend code surface (handlers.go, func chooseAd) creates /tmp/tmp.csv and writes 30000 CSV rows on every call before removing it - wasted work unrelated to the request. chooseAd is invoked by homeHandler ('/') and productHandler ('/product/{id}'), matching exactly the two failing URLs and explaining both the write surge and the 

### case-61

- **结论**：`app/frontend` + `code_excessive_file_writes` ｜ 标签 `app/frontend` + `code_excessive_file_writes`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.375 · steps 9 · tokens 108,283
- **raw 日志**：[results/1226_1324_tsm-v2-b114/raw/1226_1324_boutique-codedefect-61](../results/1226_1324_tsm-v2-b114/raw/1226_1324_boutique-codedefect-61/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts all point at frontend: RESOURCE_SATURATION [cpu] Normal=0.01 cores -> Current=0.04 cores (+297.3%) and FILESYSTEM_WRITE_SURGE [fs_write_bytes] Normal=0.00B/s -> Current=170065.94B/s (New Spike), Peak=395828.38B/s; business errors HTTPError('503 Server Error: Service Unavailable') on GET / (Browse home page) and GET /product/{id} (View product detail), entry_service=frontend. Per the L3 playbook the code surface was read first: frontend handlers.go function chooseAd() (called by both flagged paths) does os.Create("/tmp/tmp.csv") then writes 30000 csv rows in a loop, flushes, closes and r

### case-62

- **结论**：`app/frontend` + `code_excessive_file_writes` ｜ 标签 `app/frontend` + `code_excessive_file_writes`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 11 · tokens 218,954
- **raw 日志**：[results/1226_1325_tsm-v2-b115/raw/1226_1325_boutique-codedefect-62](../results/1226_1325_tsm-v2-b115/raw/1226_1325_boutique-codedefect-62/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert on frontend: RESOURCE_SATURATION [cpu] 0.01 -> 0.03 cores (+324.5%) and FILESYSTEM_WRITE_SURGE [fs_write_bytes] 0.00B/s -> 162345.95B/s (peak 401646.51B/s), plus 503 responses on GET / (16x) and GET /product/{id} (13x). L3 exact section orders code-surface-first. frontend source handlers.go, func chooseAd (invoked by homeHandler and productHandler, exactly the two 503 URLs) contains a runaway loop: os.Create('/tmp/tmp.csv'), csv writer writing 30000 rows of 'Timestamp,Node,Pod,Container,Log', flush, close, remove - i.e. 30000 file writes per ad selection on every home/product request. Th

### case-63

- **结论**：`app/frontend` + `code_excessive_file_writes` ｜ 标签 `app/frontend` + `code_excessive_file_writes`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 11 · tokens 174,855
- **raw 日志**：[results/1226_1327_tsm-v2-b116/raw/1226_1327_boutique-codedefect-63](../results/1226_1327_tsm-v2-b116/raw/1226_1327_boutique-codedefect-63/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts on entry service frontend show RESOURCE_SATURATION [cpu] (0.01 -> 0.04 cores, +334.1%) and FILESYSTEM_WRITE_SURGE [fs_write_bytes] (0.00B/s -> 179104.60B/s, peak 311716.35B/s), with 20x 503 on /product/{id} and 10x 503 on /. The L3 exact playbook directs clearing the code surface first: frontend/handlers.go chooseAd() creates /tmp/tmp.csv and writes 30000 CSV rows per invocation (os.Create + csv.NewWriter loop 30000x + Flush) and then removes it; chooseAd is called on every render path of homeHandler ('/') and productHandler ('/product/{id}') -- exactly the two URLs reporting 503. This 

### case-64

- **结论**：`app/productcatalogservice` + `code_busy_loop` ｜ 标签 `app/productcatalogservice` + `code_busy_loop`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 169,839
- **raw 日志**：[results/1226_1328_tsm-v2-b117/raw/1226_1328_boutique-codedefect-64](../results/1226_1328_tsm-v2-b117/raw/1226_1328_boutique-codedefect-64/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 SOP (exact match) directs clearing the code surface first. Alerts point to productcatalogservice as the CPU-saturated service: 'RESOURCE_SATURATION [cpu_cfs] | Val=1.220s throttled', 'RESOURCE_SATURATION [cpu] | Normal=0.00 cores -> Current=0.14 cores (+5109.4%)', 'LATENCY_DEGRADATION [Slow Response] | p50latency: Normal=0.31ms -> Current=243.37ms (+77407.0%) | Peak=337.41ms'; frontend (p50 23.32ms -> 926.10ms) and recommendationservice (p50 3.37ms -> 763.04ms) only degrade along their call edges to productcatalogservice and are victims. Code surface of productcatalogservice (GetSourceCode 

### case-65

- **结论**：`app/productcatalogservice` + `code_busy_loop` ｜ 标签 `app/productcatalogservice` + `code_busy_loop`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 181,958
- **raw 日志**：[results/1226_1328_tsm-v2-b117/raw/1226_1328_boutique-codedefect-65](../results/1226_1328_tsm-v2-b117/raw/1226_1328_boutique-codedefect-65/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts name productcatalogservice as the only object with both resource saturation and latency degradation: RESOURCE_SATURATION [cpu] Normal=0.00 cores -> Current=0.14 cores (+5150.0%), RESOURCE_SATURATION [cpu_cfs] Val=1.214s throttled, LATENCY_DEGRADATION p50latency Normal=0.32ms -> Current=306.70ms (+96956.3%). frontend (p50 22.50ms -> 996.24ms) and recommendationservice (p50 3.40ms -> 757.29ms) are downstream victims per the L1 call edges frontend/recommendationservice/checkoutservice -> productcatalogservice. Clearing the code surface first (L3 exact playbook) found the defect line in pro

### case-66

- **结论**：`app/productcatalogservice` + `code_busy_loop` ｜ 标签 `app/productcatalogservice` + `code_busy_loop`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 11 · tokens 185,594
- **raw 日志**：[results/1226_1329_tsm-v2-b118/raw/1226_1329_boutique-codedefect-66](../results/1226_1329_tsm-v2-b118/raw/1226_1329_boutique-codedefect-66/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts name productcatalogservice with RESOURCE_SATURATION [cpu_cfs] Val=1.224s throttled, cpu Normal=0.00 cores -> Current=0.13 cores (+5834.2%), and LATENCY_DEGRADATION p50latency Normal=0.30ms -> Current=261.07ms (+87213.2%); frontend (+4460% p50) and recommendationservice (+23138% p50) degradations are downstream propagation along the frontend -> recommendationservice -> productcatalogservice call edges. Per the L3 playbook the code surface was cleared first: GetSourceCode(productcatalogservice, product_catalog.go) shows ListProducts containing a hot spin loop 'start := time.Now(); for { i

### case-67

- **结论**：`app/productcatalogservice` + `code_busy_loop` ｜ 标签 `app/productcatalogservice` + `code_busy_loop`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 214,840
- **raw 日志**：[results/1226_1330_tsm-v2-b119/raw/1226_1330_boutique-codedefect-67](../results/1226_1330_tsm-v2-b119/raw/1226_1330_boutique-codedefect-67/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts name productcatalogservice as the anomaly center: RESOURCE_SATURATION [cpu] Normal=0.00 cores -> Current=0.13 cores (+6055.0%), RESOURCE_SATURATION [cpu_cfs] Val=1.118s throttled, LATENCY_DEGRADATION p50latency Normal=0.30ms -> Current=235.43ms (+78375.3%); its callers degrade along the L1 call edges (frontend p50 20.23ms->992.31ms, recommendationservice p50 3.36ms->767.31ms). Code surface (GetSourceCode productcatalogservice/product_catalog.go) shows the defect: ListProducts runs an unbounded spin loop 'start := time.Now(); for { if time.Now().Sub(start) > 500*time.Millisecond { break 

### case-68

- **结论**：`app/productcatalogservice` + `code_artificial_delay` ｜ 标签 `app/productcatalogservice` + `code_artificial_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 170,695
- **raw 日志**：[results/1226_1330_tsm-v2-b119/raw/1226_1330_boutique-codedefect-68](../results/1226_1330_tsm-v2-b119/raw/1226_1330_boutique-codedefect-68/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts show LATENCY_DEGRADATION on productcatalogservice (GetAlerts: p50latency Normal=0.31ms -> Current=3332.65ms, p90 2.96ms -> 4666.53ms) with frontend degraded as downstream caller (p50 21.10ms -> 10169.49ms). L3 playbook for this exact symptom mandates clearing the code surface first: GetSourceCode(productcatalogservice, product_catalog.go) contains the defect line inside the GetProduct handler: 'time.Sleep(time.Millisecond * time.Duration(3000))' - a hard-coded 3 second blocking delay on every GetProduct call, matching the 3332.65ms p50 almost exactly. server.go shows the only other slee

### case-69

- **结论**：`app/productcatalogservice` + `code_artificial_delay` ｜ 标签 `app/productcatalogservice` + `code_artificial_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 128,904
- **raw 日志**：[results/1226_1331_tsm-v2-b120/raw/1226_1331_boutique-codedefect-69](../results/1226_1331_tsm-v2-b120/raw/1226_1331_boutique-codedefect-69/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts named three services on one call chain degrading together: productcatalogservice p90 2.13ms -> 4003.98ms (peak 4074.47ms), recommendationservice p50 3.05 -> 3730.77ms, frontend p50 20.45 -> 3740.67ms. GetServiceDependencies shows productcatalogservice is the leaf (called by frontend, checkoutservice, recommendationservice), so the deepest degraded node cannot blame a downstream peer - the delay originates there and is inherited upward. Object layer is clean: all boutique pods are 2/2 Running with RESTARTS=0 (no OOM/restart/scheduling fault); GetErrorLogs(productcatalogservice) returns '

### case-70

- **结论**：`app/productcatalogservice` + `code_memory_leak` ｜ 标签 `app/productcatalogservice` + `code_memory_leak`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3077 · steps 14 · tokens 238,845
- **raw 日志**：[results/1226_1332_tsm-v2-b121/raw/1226_1332_boutique-codedefect-70](../results/1226_1332_tsm-v2-b121/raw/1226_1332_boutique-codedefect-70/)（ndjson / mcp.jsonl / meta）
- **摘要**：Complaint side: frontend error logs show 1091/4772 errors with 'could not retrieve product(s): rpc error: code = Unavailable desc = no healthy upstream', pointing to productcatalogservice as the unreachable callee on the frontend->productcatalogservice edge. Workload sweep: productcatalogservice-8458b87d48-7r7l6 on worker-01 is the only outlier - READY 1/2, STATUS CrashLoopBackOff, RESTARTS 4; all other 10 boutique pods are 2/2 Running with 0 restarts. Pod sheet: the 'server' container is Waiting/CrashLoopBackOff with Last State Terminated, Reason OOMKilled, Exit Code 137, Restart Count 4, kil

### case-71

- **结论**：`app/productcatalogservice` + `code_missing_parameter` ｜ 标签 `app/productcatalogservice` + `code_missing_parameter`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2353 · steps 18 · tokens 273,915
- **raw 日志**：[results/1226_1334_tsm-v2-b122/raw/1226_1334_boutique-codedefect-71](../results/1226_1334_tsm-v2-b122/raw/1226_1334_boutique-codedefect-71/)（ndjson / mcp.jsonl / meta）
- **摘要**：All boutique pods are Running/Ready with 0 restarts, so the workload layer is healthy. Alerts point at the entry: frontend ERROR_SPIKE Success Rate Drop 90.5% -> 65.0%, and recommendationservice AVAILABILITY_MISSING. frontend error logs (588 errors, 10.9%) show 'could not retrieve product: rpc error: code = NotFound desc = no product with ID ' for GET /product/2ZYFJ3GM2N - the id is echoed EMPTY although the request path supplied it. GetServiceDependencies(frontend) confirms the failing edge frontend -> productcatalogservice; the callee productcatalogservice has NO error logs (recent logs only

### case-72

- **结论**：`app/productcatalogservice` + `code_excessive_file_reads` ｜ 标签 `app/productcatalogservice` + `code_excessive_file_reads`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 182,295
- **raw 日志**：[results/1226_1334_tsm-v2-b122/raw/1226_1334_boutique-codedefect-72](../results/1226_1334_tsm-v2-b122/raw/1226_1334_boutique-codedefect-72/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts flag frontend (success rate 90.5%->38.4%, p90 46ms->2162ms), productcatalogservice (p90 3.05ms->2126.9ms) and recommendationservice (p50 3.21ms->3191.72ms, p90 4.98ms->7250ms) along the chain frontend->recommendationservice->productcatalogservice. Reading the code surface of the flagged services: recommendationservice's ListRecommendations only calls ListProducts on the catalog stub and is clean (a victim), while productcatalogservice product_catalog.go ListProducts contains a per-request loop 'for i := 0; i < 15; i++ { f, _ := os.Open("/src/log.csv"); r := csv.NewReader(f); r.ReadAll()

### case-73

- **结论**：`app/productcatalogservice` + `code_excessive_file_reads` ｜ 标签 `app/productcatalogservice` + `code_excessive_file_reads`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 182,740
- **raw 日志**：[results/1226_1335_tsm-v2-b123/raw/1226_1335_boutique-codedefect-73](../results/1226_1335_tsm-v2-b123/raw/1226_1335_boutique-codedefect-73/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts (symptom pointer): frontend ERROR_SPIKE (success rate 100.0% -> 37.5%) with p90 391.67ms -> 1750ms; productcatalogservice LATENCY_DEGRADATION p90 2.61ms -> 1458.43ms (+55735.9%); recommendationservice p50 3.33ms -> 3392.86ms, p90 7.25ms -> 7500ms; frontend GET / and /product/{id} return HTTPError('500 Server Error'). Mechanism found on the code surface (L3 exact playbook: clear the code surface first): productcatalogservice source product_catalog.go, handler ListProducts runs 'time.Sleep(extraLatency)' then a runaway loop 'for i := 0; i < 15; i++ { f, _ := os.Open("/src/log.csv"); r := 

### case-74

- **结论**：`app/productcatalogservice` + `code_excessive_file_reads` ｜ 标签 `app/productcatalogservice` + `code_excessive_file_reads`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 11 · tokens 118,162
- **raw 日志**：[results/1226_1336_tsm-v2-b124/raw/1226_1336_boutique-codedefect-74](../results/1226_1336_tsm-v2-b124/raw/1226_1336_boutique-codedefect-74/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts show 2.4ms->1950ms p90 on productcatalogservice, 3.4ms->2499ms p50 on recommendationservice (inherited) and frontend success rate 95.2%->38.5% with 483x GET / and 468x GET /product/{id} HTTP 500. Source inspection of productcatalogservice/product_catalog.go shows an injected loop in the ListProducts handler: 'for i := 0; i < 15; i++ { f, _ := os.Open("/src/log.csv"); r := csv.NewReader(f); r.ReadAll(); f.Close() }' - 15 redundant full-file CSV reads per request that the request does not need (real catalog data comes from products.json/AlloyDB per catalog_loader.go). recommendationservic

### case-75

- **结论**：`app/productcatalogservice` + `code_excessive_file_reads` ｜ 标签 `app/productcatalogservice` + `code_excessive_file_reads`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1875 · steps 17 · tokens 246,469
- **raw 日志**：[results/1226_1336_tsm-v2-b124/raw/1226_1336_boutique-codedefect-75](../results/1226_1336_tsm-v2-b124/raw/1226_1336_boutique-codedefect-75/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts: productcatalogservice LATENCY_DEGRADATION p90 2.37ms->1944.01ms (Peak 4316.88ms); recommendationservice p50 3.39ms->2200ms / p90 9.59ms->4875ms; frontend Success Rate 100%->41.7% with 500 errors on '/' and '/product/{id}'. Topology: frontend->productcatalogservice and recommendationservice->productcatalogservice, and recommendationservice's ListRecommendations first calls product_catalog_stub.ListProducts, so its latency is the downstream delay propagated upward. Code surface (L3 order, code first): recommendationservice/recommendation_server.py handler is clean; productcatalogservice/

### case-76

- **结论**：`app/productcatalogservice` + `code_wrong_return` ｜ 标签 `app/productcatalogservice` + `code_wrong_return`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2353 · steps 18 · tokens 313,066
- **raw 日志**：[results/1226_1337_tsm-v2-b125/raw/1226_1337_boutique-codedefect-76](../results/1226_1337_tsm-v2-b125/raw/1226_1337_boutique-codedefect-76/)（ndjson / mcp.jsonl / meta）
- **摘要**：All 11 boutique pods are Running 2/2 with 0 restarts; productcatalogservice pod (867cb6fc4d-69n26) is Ready with all-Normal events and Service port 3550->targetPort 3550 with matching selector, so scheduling/probe/image/service-mapping/quota classes are excluded. Signal side: GetAlerts shows frontend ERROR_SPIKE [Success Rate Drop] 90.5% -> 66.6% and business_action 'GET /product/{id}' with 553 x HTTPError('500 Server Error'); GetErrorLogs(frontend) returns 553 occurrences of "could not retrieve product: rpc error: code = Unknown desc = Query product error." on /product/0PUK6V6EV0 (a complete,

### case-77

- **结论**：`app/productcatalogservice` + `code_wrong_return` ｜ 标签 `app/productcatalogservice` + `code_wrong_return`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 17 · tokens 335,963
- **raw 日志**：[results/1226_1337_tsm-v2-b125/raw/1226_1337_boutique-codedefect-77](../results/1226_1337_tsm-v2-b125/raw/1226_1337_boutique-codedefect-77/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods are all 2/2 Running with 0 restarts and the productcatalogservice pod is Ready with all-Normal events, so no scheduling/startup/probe/resource fault. frontend error log shows 560 occurrences of 'could not retrieve product: rpc error: code = NotFound desc = no product with ID OLJCESPC7Z' for GET /product/OLJCESPC7Z (a valid catalog ID), matching the alert 'ERROR_SPIKE Success Rate 90.5% -> 66.3%' and 500 on /product/{id}. Service/endpoint config is correct (port 3550 -> targetPort 3550, selector app=productcatalogservice, ServiceAccount present) and the callee's own error log is clean, so 

### case-78

- **结论**：`app/productcatalogservice` + `code_wrong_return` ｜ 标签 `app/productcatalogservice` + `code_wrong_return`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.25 · ECR 1 · EE 0.2857 · steps 15 · tokens 236,595
- **raw 日志**：[results/1226_1339_tsm-v2-b126/raw/1226_1339_boutique-codedefect-78](../results/1226_1339_tsm-v2-b126/raw/1226_1339_boutique-codedefect-78/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side: frontend GetErrorLogs returns 550x "could not retrieve product: rpc error: code = NotFound desc = no product with ID 9SIQT8TOJO" (path /product/9SIQT8TOJO); GetAlerts shows frontend ERROR_SPIKE 'Success Rate Drop | Normal=100.0% -> Cur=68.2%' plus business action 'View product detail' /product/{id} with 551 HTTPError('500 Server Error'). Following the failing edge to the callee productcatalogservice: its own error log is clean, its pod productcatalogservice-68b9c7b49-5nnm7 is 2/2 Running, Ready, RESTARTS 0 with only Normal events (Scheduled/Pulled/Started), namespace events are al

### case-79

- **结论**：`app/productcatalogservice` + `code_wrong_return` ｜ 标签 `app/productcatalogservice` + `code_wrong_return`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2222 · steps 19 · tokens 317,575
- **raw 日志**：[results/1226_1340_tsm-v2-b127/raw/1226_1340_boutique-codedefect-79](../results/1226_1340_tsm-v2-b127/raw/1226_1340_boutique-codedefect-79/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing in boutique is fully healthy (all 11 services Running 2/2, RESTARTS 0), excluding scheduling/image/quota/probe classes. Frontend error logs show 545 failures of pattern 'could not retrieve product: rpc error: code = NotFound desc = no product with ID L9ECAV7KIM' on GET /product/{id}, matching the alert ERROR_SPIKE on frontend (Success Rate 95.2% -> 64.5%). productcatalogservice itself is the failing callee: its pod is Running/Ready with only Normal events and its own log is clean (starting grpc server at :3550, successfully parsed product catalog json), and GetAppYAML shows correc

### case-80

- **结论**：`app/productcatalogservice` + `code_wrong_return` ｜ 标签 `app/productcatalogservice` + `code_wrong_return`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2857 · steps 15 · tokens 261,509
- **raw 日志**：[results/1226_1341_tsm-v2-b128/raw/1226_1341_boutique-codedefect-80](../results/1226_1341_tsm-v2-b128/raw/1226_1341_boutique-codedefect-80/)（ndjson / mcp.jsonl / meta）
- **摘要**：All boutique pods are 2/2 Running with 0 restarts, so the disruption is not scheduling/startup/image-pull. GetAlerts shows frontend ERROR_SPIKE (Success Rate Drop: Normal=90.5% -> Cur=65.9%) on business action GET /product/{id} with 567 occurrences of HTTPError('500 Server Error'). GetErrorLogs(frontend) is dominated by 567 instances (10.44%) of the same pattern: "could not retrieve product: rpc error: code = NotFound desc = no product with ID 6E92ZMYYFZ" on path /product/6E92ZMYYFZ - i.e. the id arrived COMPLETE and non-empty, yet the lookup returned NotFound. GetServiceDependencies(frontend)

### case-81

- **结论**：`app/productcatalogservice` + `code_excessive_file_writes` ｜ 标签 `app/productcatalogservice` + `code_excessive_file_writes`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 206,991
- **raw 日志**：[results/1226_1341_tsm-v2-b128/raw/1226_1341_boutique-codedefect-81](../results/1226_1341_tsm-v2-b128/raw/1226_1341_boutique-codedefect-81/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert (GetAlerts) flags a single entity, productcatalogservice (window 18:18:09~18:20:44), with RESOURCE_SATURATION [cpu] 0.00 -> 0.02 cores (+811.7%) and FILESYSTEM_WRITE_SURGE [fs_write_bytes] 0.00B/s -> 83767.90B/s (peak 213689.87B/s). Following the exact-match L3 playbook (clear the code surface first), the code defect is found in productcatalogservice/product_catalog.go in the ListProducts handler: on EVERY request it does os.Create('/tmp/tmp.csv'), then csv.NewWriter + a loop of 30000 w.Write() rows, flush, close and remove - pure run-away work the request does not need, which matches th

### case-82

- **结论**：`app/productcatalogservice` + `code_excessive_file_writes` ｜ 标签 `app/productcatalogservice` + `code_excessive_file_writes`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 11 · tokens 117,506
- **raw 日志**：[results/1226_1342_tsm-v2-b129/raw/1226_1342_boutique-codedefect-82](../results/1226_1342_tsm-v2-b129/raw/1226_1342_boutique-codedefect-82/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts point at productcatalogservice: RESOURCE_SATURATION [cpu] Normal=0.00 cores -> Current=0.02 cores (+833.9%) and FILESYSTEM_WRITE_SURGE [fs_write_bytes] Normal=0.00B/s -> Current=50200.70B/s, Peak=112064.67B/s. Object layer is clean: pod productcatalogservice-bfb6d56f-n75l8 is 2/2 Running with 0 restarts, deployment/Service (3550->3550)/ServiceAccount all correct, no failed mounts or events; limits cpu 200m memory 128Mi. The break is on the code surface: product_catalog.go ListProducts handler does os.Create('/tmp/tmp.csv') and writes 30000 CSV rows via csv.NewWriter on every request (th

### case-83

- **结论**：`app/productcatalogservice` + `code_excessive_file_writes` ｜ 标签 `app/productcatalogservice` + `code_excessive_file_writes`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 273,598
- **raw 日志**：[results/1226_1344_tsm-v2-b130/raw/1226_1344_boutique-codedefect-83](../results/1226_1344_tsm-v2-b130/raw/1226_1344_boutique-codedefect-83/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts name Service/productcatalogservice with RESOURCE_SATURATION [cpu] Normal=0.00 cores -> Current=0.02 cores (+857.6%) and FILESYSTEM_WRITE_SURGE [fs_write_bytes] Normal=0.00B/s -> Current=130908.56B/s (New Spike), Peak=365007.86B/s. Object layer reads clean: pod productcatalogservice-bfb6d56f-8v9xt is 2/2 Running with RESTARTS 0, namespace events contain no Warning for the current instance, Deployment image wangyl2128/productcatalogservice-v2:latest with cpu limit 200m and readOnlyRootFilesystem false, GetErrorLogs returned no error logs. The defect is on the code surface: product_catalog

### case-84

- **结论**：`app/productcatalogservice` + `code_excessive_file_writes` ｜ 标签 `app/productcatalogservice` + `code_excessive_file_writes`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 183,699
- **raw 日志**：[results/1226_1344_tsm-v2-b130/raw/1226_1344_boutique-codedefect-84](../results/1226_1344_tsm-v2-b130/raw/1226_1344_boutique-codedefect-84/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts point at exactly one object: Service/productcatalogservice is ABNORMAL with 'RESOURCE_SATURATION [cpu] | Normal=0.00 cores -> Current=0.02 cores (+783.2%)' and 'FILESYSTEM_WRITE_SURGE [fs_write_bytes] | Normal=0.00B/s -> Current=144055.34B/s (New Spike) | Peak=292748.64B/s'. Following the matched L3 playbook (code surface first), the source of productcatalogservice shows the defect line: in product_catalog.go the ListProducts handler does os.Create("/tmp/tmp.csv"), then a loop 'for i := 0; i < 30000; i++ { w.Write([]string{"Timestamp,Node,Pod,Container,Log"}) }', Flush/Close/os.Remove o

### case-85

- **结论**：`app/shippingservice` + `code_busy_loop` ｜ 标签 `app/shippingservice` + `code_busy_loop`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 195,579
- **raw 日志**：[results/1226_1345_tsm-v2-b131/raw/1226_1345_boutique-codedefect-85](../results/1226_1345_tsm-v2-b131/raw/1226_1345_boutique-codedefect-85/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 playbook (exact match on the reported symptom) orders clearing the code surface first. Alerts name shippingservice as the flagged service with RESOURCE_SATURATION cpu_cfs 1.218s throttled, cpu 0.00 -> 0.14 cores (+14130.8%) and LATENCY_DEGRADATION p50 0.42ms -> 798.72ms / p90 4.08ms -> 1580.22ms; the worker-01 node CPU tick (5.15% -> 9.08%) is a consequence, since the shippingservice pod runs on worker-01. Code surface: shippingservice quote.go, func CreateQuoteFromFloat, contains a tight busy-wait spin loop (for { if time.Now().Sub(start) > 500*time.Millisecond { break } }) with no sleep, 

### case-86

- **结论**：`app/shippingservice` + `code_busy_loop` ｜ 标签 `app/shippingservice` + `code_busy_loop`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 256,727
- **raw 日志**：[results/1226_1345_tsm-v2-b131/raw/1226_1345_boutique-codedefect-86](../results/1226_1345_tsm-v2-b131/raw/1226_1345_boutique-codedefect-86/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts point at Service/shippingservice: RESOURCE_SATURATION [cpu_cfs] Val=1.167s throttled, cpu Normal=0.00 cores -> Current=0.13 cores (+12912.5%), LATENCY_DEGRADATION [Slow Response] p50 0.36ms -> 781.25ms, p90 3.79ms -> 1363.16ms (node/worker-01 cpu 3.96% -> 6.61% is only collateral). Following the L3 playbook (clear the code surface first), shippingservice source quote.go shows a defect line in CreateQuoteFromFloat: start := time.Now(); for { if time.Now().Sub(start) > 500*time.Millisecond { break } } — a 500ms busy-wait spin with no sleep, reached from the GetQuote RPC handler via Create

### case-87

- **结论**：`app/shippingservice` + `code_busy_loop` ｜ 标签 `app/shippingservice` + `code_busy_loop`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 185,941
- **raw 日志**：[results/1226_1346_tsm-v2-b132/raw/1226_1346_boutique-codedefect-87](../results/1226_1346_tsm-v2-b132/raw/1226_1346_boutique-codedefect-87/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts flag shippingservice: RESOURCE_SATURATION [cpu_cfs] Val=1.082s throttled, CPU Normal=0.00 cores -> Current=0.12 cores (+9995.8%), LATENCY_DEGRADATION p50 0.44ms -> 784.67ms (+178233.2%), p90 4.08ms -> 1345.20ms; node worker-01 CPU only 4.99% -> 8.70% (node not saturated). L3 playbook for 'Service Performance Degradation.' (exact match) orders the code surface first. Source defect on shippingservice: quote.go CreateQuoteFromFloat() spins in a tight loop 'for { if time.Now().Sub(start) > 500*time.Millisecond { break } }' with no sleep, burning CPU for 500ms on every GetQuote call (GetQuot

### case-88

- **结论**：`app/shippingservice` + `code_busy_loop` ｜ 标签 `app/shippingservice` + `code_busy_loop`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 302,675
- **raw 日志**：[results/1226_1348_tsm-v2-b133/raw/1226_1348_boutique-codedefect-88](../results/1226_1348_tsm-v2-b133/raw/1226_1348_boutique-codedefect-88/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert named shippingservice as the flagged service: RESOURCE_SATURATION cpu_cfs 1.069s throttled, cpu 0.00->0.12 cores (+11812.5%), LATENCY_DEGRADATION p50 0.39ms -> 775.59ms (peak 800.65ms). L3 playbook (exact match on the symptom title) ordered clearing the code surface first; L1 anchored shippingservice's code surface (ListCodeFiles -> GetSourceCode). GetSourceCode(app_name=shippingservice, file_path=quote.go) shows CreateQuoteFromFloat spins in an unthrottled busy-wait loop: 'start := time.Now(); for { if time.Now().Sub(start) > 500*time.Millisecond { break } }' - pure CPU spin with no wor

### case-89

- **结论**：`app/shippingservice` + `code_artificial_delay` ｜ 标签 `app/shippingservice` + `code_artificial_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 232,860
- **raw 日志**：[results/1226_1348_tsm-v2-b133/raw/1226_1348_boutique-codedefect-89](../results/1226_1348_tsm-v2-b133/raw/1226_1348_boutique-codedefect-89/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts named LATENCY_DEGRADATION on frontend (p90 36.88ms -> 4370.16ms) and on shippingservice (p50 0.44ms -> 3721.67ms, p90 4.09ms -> 4744.33ms). shippingservice is the leaf callee of frontend and checkoutservice, so the latency originates there. Clearing the code surface first (L3 playbook) found the defect line in shippingservice main.go GetQuote handler: time.Sleep(time.Millisecond * time.Duration(3000)) — an injected 3s artificial delay in the request path, matching the observed ~3.7s p50. The resource face reads clean: pod shippingservice-57dd6c6c78-hc5fk is 2/2 Running with 0 restarts, 

### case-90

- **结论**：`app/shippingservice` + `code_memory_leak` ｜ 标签 `app/shippingservice` + `code_memory_leak`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2353 · steps 18 · tokens 276,588
- **raw 日志**：[results/1226_1349_tsm-v2-b134/raw/1226_1349_boutique-codedefect-90](../results/1226_1349_tsm-v2-b134/raw/1226_1349_boutique-codedefect-90/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs show 332x 'failed to get shipping quote: rpc error: code = Unavailable desc = no healthy upstream' and 177x checkout 'shipping quote failure ... no healthy upstream'; connectivity probe to the Service-declared port shippingservice:50051 fails and its single endpoint (172.20.1.93:50051) is not ready. Pod listing shows the only outlier: shippingservice-db6465f5d-sk8rt 1/2 CrashLoopBackOff RESTARTS 3; pod detail shows container server Last State Terminated, Reason OOMKilled, Exit Code 137 with limits.memory 128Mi, and events record 'BackOff restarting failed container server'.

### case-91

- **结论**：`app/shippingservice` + `code_excessive_file_reads` ｜ 标签 `app/shippingservice` + `code_excessive_file_reads`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2 · steps 16 · tokens 223,350
- **raw 日志**：[results/1226_1351_tsm-v2-b135/raw/1226_1351_boutique-codedefect-91](../results/1226_1351_tsm-v2-b135/raw/1226_1351_boutique-codedefect-91/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts name the symptom, not the mechanism: shippingservice LATENCY_DEGRADATION (p90 4.15ms -> 2777.17ms) with frontend Success Rate Drop 100.0% -> 73.8% (frontend calls shippingservice). Clearing the code surface of the flagged service (L3 playbook) found the injected defect in quote.go CreateQuoteFromCount(), on the GetQuote RPC path: a 10-iteration loop that does os.Open('/src/log.csv') + csv.NewReader(f).ReadAll() + f.Close() on every request, with the data discarded - unnecessary hot file reads inside the request handler. main.go and tracker.go read clean. Object layer closes the chain: p

### case-92

- **结论**：`app/shippingservice` + `code_excessive_file_reads` ｜ 标签 `app/shippingservice` + `code_excessive_file_reads`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 175,428
- **raw 日志**：[results/1226_1352_tsm-v2-b136/raw/1226_1352_boutique-codedefect-92](../results/1226_1352_tsm-v2-b136/raw/1226_1352_boutique-codedefect-92/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts name shippingservice as the degraded service: LATENCY_DEGRADATION p90 4.01ms -> 2019.74ms (+50267%) with frontend collateral 500s on /cart (Success Rate 100% -> 71.8%). Following the L3 code-first playbook, shippingservice/quote.go carries the injected defect: CreateQuoteFromCount loops 10 times doing os.Open("/src/log.csv") + csv.NewReader(f).ReadAll() + f.Close() on every GetQuote call (errors swallowed with '_'), i.e. whole-file CSV reads and memory buffering the request does not need. Object layer closes it: pods listing outlier 'shippingservice-7b5c459cdd-hlf6v 1/2 CrashLoopBackOff

### case-93

- **结论**：`app/shippingservice` + `code_excessive_file_reads` ｜ 标签 `app/shippingservice` + `code_excessive_file_reads`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 10 · tokens 96,288
- **raw 日志**：[results/1226_1352_tsm-v2-b136/raw/1226_1352_boutique-codedefect-93](../results/1226_1352_tsm-v2-b136/raw/1226_1352_boutique-codedefect-93/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert on shippingservice: LATENCY_DEGRADATION p90latency Normal=3.14ms -> Current=2087.50ms (+66380.9%), Peak=3175.00ms, with collateral frontend Success Rate Drop 95.2% -> 73.4% and 500s on /cart (frontend and checkoutservice both call shippingservice GetQuote). GetErrorLogs(shippingservice) shows only benign info lines ('Stats enabled, but temporarily unavailable', 'Tracing enabled, but temporarily unavailable') - no connection/probe/OOM/restart evidence, so the fault is silent slowness, not an error or crash path. Code surface of the flagged service (quote.go) carries the defect: CreateQuot

### case-94

- **结论**：`app/shippingservice` + `code_excessive_file_reads` ｜ 标签 `app/shippingservice` + `code_excessive_file_reads`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 182,463
- **raw 日志**：[results/1226_1353_tsm-v2-b137/raw/1226_1353_boutique-codedefect-94](../results/1226_1353_tsm-v2-b137/raw/1226_1353_boutique-codedefect-94/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts name the latency victim: shippingservice p90latency Normal=3.92ms -> Current=2871.09ms (+73048.9%, Peak=5352.27ms); frontend only shows the upstream ERROR_SPIKE [Success Rate Drop] Normal=95.2% -> Cur=72.1% with /cart 500s. Following the L3 playbook (code surface first), GetSourceCode(shippingservice, quote.go) shows the defect line in CreateQuoteFromCount: a 'for i := 0; i < 10; i++' loop that per call does os.Open("/src/log.csv"), csv.NewReader(f), r.ReadAll(), f.Close() — i.e. every GetQuote request fully re-reads the CSV file 10 times (the open error is swallowed with '_', and ReadA

### case-95

- **结论**：`app/shippingservice` + `code_excessive_file_writes` ｜ 标签 `app/shippingservice` + `code_excessive_file_writes`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 169,085
- **raw 日志**：[results/1226_1353_tsm-v2-b137/raw/1226_1353_boutique-codedefect-95](../results/1226_1353_tsm-v2-b137/raw/1226_1353_boutique-codedefect-95/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert surface (GetAlerts) flags shippingservice with RESOURCE_SATURATION [cpu] 0.00 -> 0.02 cores (+1871.7%) together with FILESYSTEM_WRITE_SURGE [fs_write_bytes] 0.00B/s -> 131503.41B/s, Peak=351574.14B/s. Following the L3 exact playbook (clear the code surface first), the source of shippingservice shows the defect line in quote.go: CreateQuoteFromFloat() opens /tmp/tmp.csv and writes 30000 CSV rows in a loop, then flushes/closes/removes the file - on EVERY GetQuote request (GetQuote -> CreateQuoteFromCount -> CreateQuoteFromFloat), while the quote math itself needs none of that I/O. This exp

### case-96

- **结论**：`app/shippingservice` + `code_excessive_file_writes` ｜ 标签 `app/shippingservice` + `code_excessive_file_writes`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 280,418
- **raw 日志**：[results/1226_1355_tsm-v2-b138/raw/1226_1355_boutique-codedefect-96](../results/1226_1355_tsm-v2-b138/raw/1226_1355_boutique-codedefect-96/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 SOP (exact match) ordered the code surface read first: 'the metric surface has named the symptom, not the mechanism'. GetAlerts flagged shippingservice with RESOURCE_SATURATION [cpu] Normal=0.00 -> Current=0.02 cores (+1800.1%) and FILESYSTEM_WRITE_SURGE [fs_write_bytes] Normal=0.00B/s -> Current=133560.76B/s (New Spike) Peak=281034.62B/s; currencyservice only had a TRAFFIC_ANOMALY [Network Surge]. ListCodeFiles/GetSourceCode on shippingservice found the defect line in quote.go CreateQuoteFromFloat(): os.Create('/tmp/tmp.csv') then a loop 'for i := 0; i < 30000; i++' writing 30000 CSV rows 

### case-97

- **结论**：`app/shippingservice` + `code_excessive_file_writes` ｜ 标签 `app/shippingservice` + `code_excessive_file_writes`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 278,619
- **raw 日志**：[results/1226_1356_tsm-v2-b139/raw/1226_1356_boutique-codedefect-97](../results/1226_1356_tsm-v2-b139/raw/1226_1356_boutique-codedefect-97/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert (only anomaly) points at shippingservice: RESOURCE_SATURATION [cpu] Normal=0.00 cores -> Current=0.02 cores (+1830.0%) and FILESYSTEM_WRITE_SURGE [fs_write_bytes] Normal=0.00B/s -> Current=119673.72B/s (Peak=231802.87B/s). Per the L3 playbook for this symptom, the code surface was cleared first: shippingservice/quote.go CreateQuoteFromFloat() calls os.Create("/tmp/tmp.csv"), then loop 'for i := 0; i < 30000; i++ { w.Write([]string{"Timestamp,Node,Pod,Container,Log"}) }', Flush and Remove on EVERY invocation; main.go confirms the hot path GetQuote -> CreateQuoteFromCount -> CreateQuoteFro

### case-98

- **结论**：`app/shippingservice` + `code_excessive_file_writes` ｜ 标签 `app/shippingservice` + `code_excessive_file_writes`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 289,592
- **raw 日志**：[results/1226_1356_tsm-v2-b139/raw/1226_1356_boutique-codedefect-98](../results/1226_1356_tsm-v2-b139/raw/1226_1356_boutique-codedefect-98/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom 'Service Performance Degradation.' in namespace boutique. GetAlerts returns a single pointer to shippingservice (window 2026-05-19 16:03:08~16:05:43): 'RESOURCE_SATURATION [cpu] | Normal=0.00 cores -> Current=0.02 cores (+1629.0%)' and 'FILESYSTEM_WRITE_SURGE [fs_write_bytes] | Normal=0.00B/s -> Current=156251.48B/s (New Spike) | Peak=304828.34B/s'. Following the exact L3 section (clear the code surface first), the defect is in shippingservice/quote.go: CreateQuoteFromFloat unconditionally does os.Create("/tmp/tmp.csv"), then a 'for i := 0; i < 30000; i++ { w.Write([]string{"Timestamp,

