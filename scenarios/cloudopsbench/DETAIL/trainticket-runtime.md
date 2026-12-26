# 评测明细 · train-ticket/runtime — cloudopsbench

> 本家族已跑 **96/96** 题：JRA ✅96 ❌0 ｜ 证据链全闭 95 ｜ token 中位 337,673 ｜ 生成 2026-12-26T13:01:00.164Z
> 总账（覆盖度 / 汇总 / 索引）见 [../DETAIL.md](../DETAIL.md)；口径与列义同总账。

## 逐题校验表

| 案例 | CA | FA | JRA | MC | EOC | ECR | EE | steps | tokens | RAR | inv | 轮次 | 备注 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1](#case-1) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2778 | 19 | 277,419 | 0 | 0 | 1226_1042_tsm-v2-b1 | 全对·链闭 |
| [2](#case-2) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2381 | 22 | 270,585 | 0 | 0 | 1226_1122_tsm-v2-b28 | 全对·链闭 |
| [3](#case-3) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3125 | 17 | 243,202 | 0 | 0 | 1226_1159_tsm-v2-b55 | 全对·链闭 |
| [4](#case-4) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2105 | 20 | 409,420 | 0 | 0 | 1226_1232_tsm-v2-b79 | 全对·链闭 |
| [5](#case-5) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 17 | 238,420 | 0 | 0 | 1226_1304_tsm-v2-b98 | 全对·链闭 |
| [6](#case-6) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 25 | 547,426 | 0 | 0 | 1226_1322_tsm-v2-b112 | 全对·链闭 |
| [7](#case-7) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4286 | 29 | 788,017 | 0 | 0 | 1226_1332_tsm-v2-b121 | 全对·链闭 |
| [8](#case-8) | 1 | 1 | 1 | 1 | 1 | 1 | 0.375 | 25 | 742,374 | 0 | 0 | 1226_1340_tsm-v2-b127 | 全对·链闭 |
| [9](#case-9) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4 | 26 | 859,230 | 0 | 0 | 1226_1349_tsm-v2-b134 | 全对·链闭 |
| [10](#case-10) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2174 | 24 | 556,721 | 0 | 0 | 1226_1046_tsm-v2-b4 | 全对·链闭 |
| [11](#case-11) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3448 | 30 | 525,593 | 0 | 0 | 1226_1051_tsm-v2-b7 | 全对·链闭 |
| [12](#case-12) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 19 | 350,031 | 0 | 0 | 1226_1055_tsm-v2-b9 | 全对·链闭 |
| [13](#case-13) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2632 | 20 | 492,163 | 0 | 0 | 1226_1059_tsm-v2-b12 | 全对·链闭 |
| [14](#case-14) | 1 | 1 | 1 | 1 | 1 | 1 | 0.24 | 26 | 825,011 | 0 | 0 | 1226_1101_tsm-v2-b14 | 全对·链闭 |
| [15](#case-15) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 28 | 582,964 | 0 | 0 | 1226_1105_tsm-v2-b16 | 全对·链闭 |
| [16](#case-16) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2222 | 19 | 614,567 | 0 | 0 | 1226_1109_tsm-v2-b19 | 全对·链闭 |
| [17](#case-17) | 1 | 1 | 1 | 1 | 0.5 | 1 | 0.15 | 21 | 787,583 | 0 | 0 | 1226_1112_tsm-v2-b21 | 全对·链闭 |
| [18](#case-18) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1739 | 24 | 373,613 | 0 | 0 | 1226_1116_tsm-v2-b24 | 全对·链闭 |
| [19](#case-19) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1429 | 22 | 484,219 | 0 | 0 | 1226_1119_tsm-v2-b26 | 全对·链闭 |
| [20](#case-20) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1429 | 22 | 632,498 | 0 | 0 | 1226_1127_tsm-v2-b31 | 全对·链闭 |
| [21](#case-21) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 16 | 532,625 | 0 | 0 | 1226_1130_tsm-v2-b33 | 全对·链闭 |
| [22](#case-22) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2857 | 15 | 271,792 | 0 | 0 | 1226_1134_tsm-v2-b36 | 全对·链闭 |
| [23](#case-23) | 1 | 1 | 1 | 1 | 0.5 | 1 | 0.1 | 21 | 321,250 | 0 | 0 | 1226_1137_tsm-v2-b38 | 全对·链闭 |
| [24](#case-24) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1579 | 20 | 407,281 | 0 | 0 | 1226_1139_tsm-v2-b40 | 全对·链闭 |
| [25](#case-25) | 1 | 1 | 1 | 1 | 0.5 | 1 | 0.1111 | 19 | 341,958 | 0 | 0 | 1226_1144_tsm-v2-b43 | 全对·链闭 |
| [26](#case-26) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1667 | 25 | 476,231 | 0 | 0 | 1226_1146_tsm-v2-b45 | 全对·链闭 |
| [27](#case-27) | 1 | 1 | 1 | 1 | 0.5 | 1 | 0.1111 | 19 | 352,562 | 0 | 0 | 1226_1150_tsm-v2-b48 | 全对·链闭 |
| [28](#case-28) | 1 | 1 | 1 | 1 | 0.5 | 1 | 0.1 | 31 | 725,642 | 0 | 0 | 1226_1153_tsm-v2-b50 | 全对·链闭 |
| [29](#case-29) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1111 | 28 | 610,127 | 0 | 0 | 1226_1155_tsm-v2-b52 | 全对·链闭 |
| [30](#case-30) | 1 | 1 | 1 | 0.5 | 0 | 0 | 0.0833 | 25 | 544,869 | 0 | 0 | 1226_1202_tsm-v2-b57 | 结果对·链未闭 |
| [31](#case-31) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1905 | 22 | 466,959 | 0 | 0 | 1226_1206_tsm-v2-b60 | 全对·链闭 |
| [32](#case-32) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1 | 21 | 400,245 | 0 | 0 | 1226_1209_tsm-v2-b62 | 全对·链闭 |
| [33](#case-33) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 267,572 | 0 | 0 | 1226_1211_tsm-v2-b64 | 全对·链闭 |
| [34](#case-34) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4167 | 13 | 214,110 | 0 | 0 | 1226_1214_tsm-v2-b66 | 全对·链闭 |
| [35](#case-35) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 16 | 347,143 | 0 | 0 | 1226_1217_tsm-v2-b68 | 全对·链闭 |
| [36](#case-36) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4167 | 13 | 244,474 | 0 | 0 | 1226_1220_tsm-v2-b71 | 全对·链闭 |
| [37](#case-37) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 343,134 | 0 | 0 | 1226_1223_tsm-v2-b73 | 全对·链闭 |
| [38](#case-38) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2857 | 15 | 336,052 | 0 | 0 | 1226_1226_tsm-v2-b75 | 全对·链闭 |
| [39](#case-39) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4167 | 13 | 211,822 | 0 | 0 | 1226_1228_tsm-v2-b77 | 全对·链闭 |
| [40](#case-40) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4545 | 12 | 217,229 | 0 | 0 | 1226_1235_tsm-v2-b81 | 全对·链闭 |
| [41](#case-41) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2941 | 18 | 473,832 | 0 | 0 | 1226_1239_tsm-v2-b83 | 全对·链闭 |
| [42](#case-42) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3846 | 14 | 350,869 | 0 | 0 | 1226_1242_tsm-v2-b85 | 全对·链闭 |
| [43](#case-43) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 241,677 | 0 | 0 | 1226_1245_tsm-v2-b87 | 全对·链闭 |
| [44](#case-44) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3846 | 14 | 223,365 | 0 | 0 | 1226_1247_tsm-v2-b88 | 全对·链闭 |
| [45](#case-45) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 16 | 227,066 | 0 | 0 | 1226_1250_tsm-v2-b90 | 全对·链闭 |
| [46](#case-46) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 266,366 | 0 | 0 | 1226_1253_tsm-v2-b92 | 全对·链闭 |
| [47](#case-47) | 1 | 1 | 1 | 1 | 1 | 1 | 0.5 | 11 | 176,434 | 0 | 0 | 1226_1256_tsm-v2-b94 | 全对·链闭 |
| [48](#case-48) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3125 | 17 | 200,451 | 0 | 0 | 1226_1258_tsm-v2-b95 | 全对·链闭 |
| [49](#case-49) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3125 | 17 | 385,593 | 0 | 0 | 1226_1303_tsm-v2-b97 | 全对·链闭 |
| [50](#case-50) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3125 | 17 | 462,790 | 0 | 0 | 1226_1307_tsm-v2-b100 | 全对·链闭 |
| [51](#case-51) | 1 | 1 | 1 | 1 | 0.75 | 1 | 0.4 | 16 | 280,007 | 0 | 0 | 1226_1309_tsm-v2-b101 | 全对·链闭 |
| [52](#case-52) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3846 | 14 | 219,927 | 0 | 0 | 1226_1311_tsm-v2-b103 | 全对·链闭 |
| [53](#case-53) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 16 | 241,621 | 0 | 0 | 1226_1312_tsm-v2-b104 | 全对·链闭 |
| [54](#case-54) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4167 | 13 | 210,878 | 0 | 0 | 1226_1313_tsm-v2-b105 | 全对·链闭 |
| [55](#case-55) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4545 | 12 | 239,711 | 0 | 0 | 1226_1314_tsm-v2-b106 | 全对·链闭 |
| [56](#case-56) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3125 | 17 | 245,258 | 0 | 0 | 1226_1317_tsm-v2-b108 | 全对·链闭 |
| [57](#case-57) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4667 | 16 | 465,262 | 0 | 0 | 1226_1318_tsm-v2-b109 | 全对·链闭 |
| [58](#case-58) | 1 | 1 | 1 | 1 | 1 | 1 | 0.5 | 15 | 242,731 | 0 | 0 | 1226_1319_tsm-v2-b110 | 全对·链闭 |
| [59](#case-59) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4286 | 22 | 487,010 | 0 | 0 | 1226_1321_tsm-v2-b111 | 全对·链闭 |
| [60](#case-60) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4706 | 18 | 378,659 | 0 | 0 | 1226_1323_tsm-v2-b113 | 全对·链闭 |
| [61](#case-61) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4706 | 18 | 272,392 | 0 | 0 | 1226_1324_tsm-v2-b114 | 全对·链闭 |
| [62](#case-62) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4118 | 18 | 267,423 | 0 | 0 | 1226_1325_tsm-v2-b115 | 全对·链闭 |
| [63](#case-63) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4211 | 20 | 521,425 | 0 | 0 | 1226_1327_tsm-v2-b116 | 全对·链闭 |
| [64](#case-64) | 1 | 1 | 1 | 1 | 1 | 1 | 0.5 | 15 | 275,007 | 0 | 0 | 1226_1328_tsm-v2-b117 | 全对·链闭 |
| [65](#case-65) | 1 | 1 | 1 | 1 | 1 | 1 | 0.5556 | 19 | 363,650 | 0 | 0 | 1226_1329_tsm-v2-b118 | 全对·链闭 |
| [66](#case-66) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4444 | 19 | 287,550 | 0 | 0 | 1226_1329_tsm-v2-b118 | 全对·链闭 |
| [67](#case-67) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4375 | 17 | 217,066 | 0 | 0 | 1226_1330_tsm-v2-b119 | 全对·链闭 |
| [68](#case-68) | 1 | 1 | 1 | 1 | 1 | 1 | 0.5 | 17 | 281,426 | 0 | 0 | 1226_1331_tsm-v2-b120 | 全对·链闭 |
| [69](#case-69) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3529 | 18 | 246,711 | 0 | 0 | 1226_1331_tsm-v2-b120 | 全对·链闭 |
| [70](#case-70) | 1 | 1 | 1 | 1 | 0.6 | 1 | 0.5 | 17 | 269,276 | 0 | 0 | 1226_1332_tsm-v2-b121 | 全对·链闭 |
| [71](#case-71) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4706 | 18 | 272,657 | 0 | 0 | 1226_1334_tsm-v2-b122 | 全对·链闭 |
| [72](#case-72) | 1 | 1 | 1 | 1 | 0.6 | 1 | 0.4211 | 20 | 337,673 | 0 | 0 | 1226_1335_tsm-v2-b123 | 全对·链闭 |
| [73](#case-73) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3529 | 18 | 397,633 | 0 | 0 | 1226_1335_tsm-v2-b123 | 全对·链闭 |
| [74](#case-74) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4118 | 18 | 280,241 | 0 | 0 | 1226_1336_tsm-v2-b124 | 全对·链闭 |
| [75](#case-75) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4375 | 17 | 349,638 | 0 | 0 | 1226_1336_tsm-v2-b124 | 全对·链闭 |
| [76](#case-76) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3684 | 20 | 374,432 | 0 | 0 | 1226_1337_tsm-v2-b125 | 全对·链闭 |
| [77](#case-77) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3684 | 20 | 494,704 | 0 | 1 | 1226_1339_tsm-v2-b126 | 全对·链闭 |
| [78](#case-78) | 1 | 1 | 1 | 1 | 1 | 1 | 0.5294 | 18 | 283,086 | 0 | 0 | 1226_1339_tsm-v2-b126 | 全对·链闭 |
| [79](#case-79) | 1 | 1 | 1 | 1 | 0.6667 | 1 | 0.2727 | 12 | 246,785 | 0 | 0 | 1226_1340_tsm-v2-b127 | 全对·链闭 |
| [80](#case-80) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2667 | 16 | 392,914 | 0 | 0 | 1226_1341_tsm-v2-b128 | 全对·链闭 |
| [81](#case-81) | 1 | 1 | 1 | 1 | 0.6667 | 1 | 0.2308 | 14 | 298,943 | 0 | 0 | 1226_1342_tsm-v2-b129 | 全对·链闭 |
| [82](#case-82) | 1 | 1 | 1 | 1 | 0.6667 | 1 | 0.2143 | 15 | 348,669 | 0 | 0 | 1226_1342_tsm-v2-b129 | 全对·链闭 |
| [83](#case-83) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 320,698 | 0 | 0 | 1226_1344_tsm-v2-b130 | 全对·链闭 |
| [84](#case-84) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 303,661 | 0 | 0 | 1226_1344_tsm-v2-b130 | 全对·链闭 |
| [85](#case-85) | 1 | 1 | 1 | 1 | 0.6667 | 1 | 0.25 | 13 | 325,545 | 0 | 0 | 1226_1345_tsm-v2-b131 | 全对·链闭 |
| [86](#case-86) | 1 | 1 | 1 | 1 | 0.6667 | 1 | 0.2308 | 14 | 335,719 | 0 | 0 | 1226_1346_tsm-v2-b132 | 全对·链闭 |
| [87](#case-87) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3125 | 17 | 351,201 | 0 | 0 | 1226_1346_tsm-v2-b132 | 全对·链闭 |
| [88](#case-88) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 201,386 | 0 | 0 | 1226_1348_tsm-v2-b133 | 全对·链闭 |
| [89](#case-89) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2353 | 18 | 363,433 | 0 | 0 | 1226_1348_tsm-v2-b133 | 全对·链闭 |
| [90](#case-90) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 315,532 | 0 | 0 | 1226_1351_tsm-v2-b135 | 全对·链闭 |
| [91](#case-91) | 1 | 1 | 1 | 1 | 0.6667 | 1 | 0.25 | 13 | 304,892 | 0 | 0 | 1226_1351_tsm-v2-b135 | 全对·链闭 |
| [92](#case-92) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2857 | 15 | 333,983 | 0 | 0 | 1226_1352_tsm-v2-b136 | 全对·链闭 |
| [93](#case-93) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2 | 16 | 363,609 | 0 | 0 | 1226_1352_tsm-v2-b136 | 全对·链闭 |
| [94](#case-94) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2222 | 19 | 547,535 | 0 | 0 | 1226_1353_tsm-v2-b137 | 全对·链闭 |
| [95](#case-95) | 1 | 1 | 1 | 1 | 0.6667 | 1 | 0.2308 | 14 | 323,609 | 0 | 0 | 1226_1355_tsm-v2-b138 | 全对·链闭 |
| [96](#case-96) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 244,887 | 0 | 0 | 1226_1355_tsm-v2-b138 | 全对·链闭 |

## 证据正文

### case-1

- **结论**：`app/tsdb-mysql` + `db_connection_exhaustion` ｜ 标签 `app/tsdb-mysql` + `db_connection_exhaustion`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2778 · steps 19 · tokens 277,419
- **raw 日志**：[results/1226_1042_tsm-v2-b1/raw/1226_1042_trainticket-runtime-1](../results/1226_1042_tsm-v2-b1/raw/1226_1042_trainticket-runtime-1/)（ndjson / mcp.jsonl / meta）
- **摘要**：Cluster-wide availability disruption in train-ticket: 14 pods (ts-notification, ts-order-other, ts-payment, ts-price, ts-route, ts-security, ts-station, ts-station-food, ts-train, ts-train-food, ts-travel, ts-travel2, ts-user, ts-wait-order) stuck in CrashLoopBackOff with 0/1 READY and 10 restarts. Error logs of ts-train-service, ts-user-service and ts-security-service all show the identical chain: 'HikariPool-1 - Exception during pool initialization' -> 'java.sql.SQLNonTransientConnectionException: Too many connections' -> 'SQL Error: 1040, SQLState: 08004' -> 'Failed to initialize JPA Entity

### case-2

- **结论**：`app/tsdb-mysql` + `db_connection_exhaustion` ｜ 标签 `app/tsdb-mysql` + `db_connection_exhaustion`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2381 · steps 22 · tokens 270,585
- **raw 日志**：[results/1226_1122_tsm-v2-b28/raw/1226_1122_trainticket-runtime-2](../results/1226_1122_tsm-v2-b28/raw/1226_1122_trainticket-runtime-2/)（ndjson / mcp.jsonl / meta）
- **摘要**：13 DB-backed services (ts-order-other, ts-payment, ts-price, ts-route, ts-security, ts-station, ts-station-food, ts-train, ts-train-food, ts-travel, ts-travel2, ts-user, ts-wait-order) are 0/1 CrashLoopBackOff (RESTARTS 5), while gateway/ui/nacos/tsdb-mysql run 1/1. Signal first: CheckServiceConnectivity on the Service-declared ports failed from all three nodes (ts-security-service:11188, ts-travel-service:12346, ts-user-service:12342 all Connection Failed). Pod detail shows State Waiting/CrashLoopBackOff, Last State Terminated/Error exit 1, Events only 'BackOff restarting failed container' - 

### case-3

- **结论**：`app/tsdb-mysql` + `db_connection_exhaustion` ｜ 标签 `app/tsdb-mysql` + `db_connection_exhaustion`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3125 · steps 17 · tokens 243,202
- **raw 日志**：[results/1226_1159_tsm-v2-b55/raw/1226_1159_trainticket-runtime-3](../results/1226_1159_tsm-v2-b55/raw/1226_1159_trainticket-runtime-3/)（ndjson / mcp.jsonl / meta）
- **摘要**：Namespace train-ticket shows mass crash-looping of 13 ts-* workloads (ts-order-other, ts-payment, ts-price, ts-route, ts-security, ts-station-food, ts-train, ts-travel, ts-travel2, ts-user, ts-wait-order, ts-station, ts-train-food) with READY 0/1 and CrashLoopBackOff. Entry callers ts-gateway-service and ts-ui-dashboard have no error logs. GetErrorLogs on ts-order-other-service and ts-payment-service shows identical startup failures: 'HikariPool-1 - Exception during pool initialization', 'java.sql.SQLNonTransientConnectionException: Too many connections', 'SQL Error: 1040, SQLState: 08004', 'U

### case-4

- **结论**：`app/tsdb-mysql` + `db_connection_exhaustion` ｜ 标签 `app/tsdb-mysql` + `db_connection_exhaustion`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2105 · steps 20 · tokens 409,420
- **raw 日志**：[results/1226_1232_tsm-v2-b79/raw/1226_1232_trainticket-runtime-4](../results/1226_1232_tsm-v2-b79/raw/1226_1232_trainticket-runtime-4/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry callers ts-gateway-service and ts-ui-dashboard have no error logs and GetAlerts() is clean, so the symptom is read from the workload layer: 11 DB-backed services (ts-price, ts-route, ts-security, ts-station, ts-station-food, ts-train, ts-train-food, ts-travel, ts-travel2, ts-user, ts-wait-order) are 0/1 CrashLoopBackOff with RESTARTS 5. Pod sheet of ts-price-service-69f84bfbc4-52626 shows Last State Terminated Reason=Error Exit Code=1, env from Secret ts-price-mysql. GetErrorLogs(ts-price-service) gives the mechanism: 'java.sql.SQLNonTransientConnectionException: Too many connections' / 

### case-5

- **结论**：`app/tsdb-mysql` + `db_connection_exhaustion` ｜ 标签 `app/tsdb-mysql` + `db_connection_exhaustion`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 17 · tokens 238,420
- **raw 日志**：[results/1226_1304_tsm-v2-b98/raw/1226_1304_trainticket-runtime-5](../results/1226_1304_tsm-v2-b98/raw/1226_1304_trainticket-runtime-5/)（ndjson / mcp.jsonl / meta）
- **摘要**：Namespace train-ticket: 10 pods (ts-station-service, ts-route-service, ts-security-service, ts-station-food-service, ts-train-food-service, ts-train-service, ts-travel-service, ts-travel2-service, ts-user-service, ts-wait-order-service) are in Error/CrashLoopBackOff (0/1, RESTARTS 3). Their error logs all show 'java.sql.SQLNonTransientConnectionException: Too many connections' with 'SQL Error: 1040, SQLState: 08004' during 'HikariPool-1 - Exception during pool initialization' -> 'Application run failed', i.e. they fail to open a DB connection at startup. The shared DB tsdb-mysql logs 337 error

### case-6

- **结论**：`app/tsdb-mysql` + `db_readonly_mode` ｜ 标签 `app/tsdb-mysql` + `db_readonly_mode`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 25 · tokens 547,426
- **raw 日志**：[results/1226_1322_tsm-v2-b112/raw/1226_1322_trainticket-runtime-6](../results/1226_1322_tsm-v2-b112/raw/1226_1322_trainticket-runtime-6/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts pointed at entry services ts-inside-payment-service (52x 500 on /api/v1/inside_pay_service/inside_payment) and ts-preserve-service (9x 500 on /api/v1/preserveservice/preserve). Their error logs localize the failing callees: ts-inside-payment-service logged 65x 'HttpServerErrorException$InternalServerError: 500 ... path":"/api/v1/paymentservice/payment"'; ts-preserve-service logged 119x 'getTickets failed' and 9x 500 from '/api/v1/orderservice/order'. Dependency graph confirms ts-payment-service and ts-order-service are downstream of those callers. Both of those independent write-path se

### case-7

- **结论**：`app/tsdb-mysql` + `db_readonly_mode` ｜ 标签 `app/tsdb-mysql` + `db_readonly_mode`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4286 · steps 29 · tokens 788,017
- **raw 日志**：[results/1226_1332_tsm-v2-b121/raw/1226_1332_trainticket-runtime-7](../results/1226_1332_tsm-v2-b121/raw/1226_1332_trainticket-runtime-7/)（ndjson / mcp.jsonl / meta）
- **摘要**：All 48 pods in train-ticket are Running/Ready (no Pending, no image-pull, no probe-driven restarts), so the fault is not at the schedule/start/addressing layer. Alerts name entry services ts-inside-payment-service (54x 500 on /api/v1/inside_pay_service/inside_payment) and ts-preserve-service (11x 500 on /api/v1/preserveservice/preserve). Their error logs escalate downstream: ts-inside-payment-service -> ts-payment-service and ts-preserve-service -> ts-order-service, both returning 500. The mechanism event is in the callees' own logs: ts-payment-service (68x) and ts-order-service (54x) show 'SQ

### case-8

- **结论**：`app/tsdb-mysql` + `db_readonly_mode` ｜ 标签 `app/tsdb-mysql` + `db_readonly_mode`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.375 · steps 25 · tokens 742,374
- **raw 日志**：[results/1226_1340_tsm-v2-b127/raw/1226_1340_trainticket-runtime-8](../results/1226_1340_tsm-v2-b127/raw/1226_1340_trainticket-runtime-8/)（ndjson / mcp.jsonl / meta）
- **摘要**：All 46 business pods and all 3 tsdb-mysql pods are 1/1 READY Running with no Pending/CrashLoop/probe failures, and namespace events show only setup/restart history (no FailedScheduling, image-pull or mount warnings), excluding scheduling/quota/probe classes. Signal side: alerts on ts-inside-payment-service (/api/v1/inside_pay_service/inside_payment, 54x HTTP 500) and ts-preserve-service (/api/v1/preserveservice/preserve, 10x HTTP 500); entry error logs show ts-inside-payment-service failing on /api/v1/paymentservice/payment (68x HttpServerErrorException$InternalServerError: 500) and ts-preserv

### case-9

- **结论**：`app/tsdb-mysql` + `db_readonly_mode` ｜ 标签 `app/tsdb-mysql` + `db_readonly_mode`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4 · steps 26 · tokens 859,230
- **raw 日志**：[results/1226_1349_tsm-v2-b134/raw/1226_1349_trainticket-runtime-9](../results/1226_1349_tsm-v2-b134/raw/1226_1349_trainticket-runtime-9/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side: GetAlerts flagged 500s on ts-inside-payment-service (/api/v1/inside_pay_service/inside_payment, 53x) and ts-preserve-service (/api/v1/preserveservice/preserve, 14x); GetErrorLogs on ts-preserve-service shows 'getTickets failed' and 500 from path /api/v1/orderservice/order, and ts-inside-payment-service shows 500 from path /api/v1/paymentservice/payment. Workload layer is healthy: all 49 pods 1/1 Running with 0 restarts, and GetResources(resourcequotas) returns 'No resources found', so the quota branch is excluded and the two Services absent from the listing (ts-food-delivery-servi

### case-10

- **结论**：`app/tsdb-mysql` + `db_readonly_mode` ｜ 标签 `app/tsdb-mysql` + `db_readonly_mode`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2174 · steps 24 · tokens 556,721
- **raw 日志**：[results/1226_1046_tsm-v2-b4/raw/1226_1046_trainticket-runtime-10](../results/1226_1046_tsm-v2-b4/raw/1226_1046_trainticket-runtime-10/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: ts-gateway-service and ts-ui-dashboard had no error logs; alerts pointed to 500s on ts-inside-payment-service (/api/v1/inside_pay_service/inside_payment, 53 occurrences) and ts-preserve-service (/api/v1/preserveservice/preserve, 11 occurrences). Workload scan: all pods 1/1 Running; the only absent objects (Services for ts-food-delivery-service and ts-wait-order-service) are background because no ResourceQuota object exists in the namespace (quota branch excluded). Following the call chain: ts-preserve-service logged 'getTickets failed' and 500 from /api/v1/orderservice/order; ts-

### case-11

- **结论**：`app/tsdb-mysql` + `db_readonly_mode` ｜ 标签 `app/tsdb-mysql` + `db_readonly_mode`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3448 · steps 30 · tokens 525,593
- **raw 日志**：[results/1226_1051_tsm-v2-b7/raw/1226_1051_trainticket-runtime-11](../results/1226_1051_tsm-v2-b7/raw/1226_1051_trainticket-runtime-11/)（ndjson / mcp.jsonl / meta）
- **摘要**：所有工作负载健康：50 个 pod 均 1/1 Running、RESTARTS 无离群，namespace 无 ResourceQuota，events 全为 Normal，ts-gateway-service 在三节点 18888 端口连接全部成功且其 manifest/Service 端口(18888/nodePort 30467)映射正确，故调度/探针/镜像/配额/网关路由分支均被排除。告警指针指向 ts-inside-payment-service(Process payment, 53 次 HTTP 500)与 ts-preserve-service(Create ticket order)。沿调用链下钻：inside-payment 报 'HttpServerErrorException 500 ... path /api/v1/paymentservice/payment'，preserve 报 'getTickets failed' 与 '/api/v1/orderservice/order 500'；两个互不相干的被调方 ts-payment-service 与 ts-order-service 的错误日志顶部机制完全相同：'SqlExceptionHelper : SQL Error: 1290, SQLState: HY000' + 'The MySQL s

### case-12

- **结论**：`app/tsdb-mysql` + `db_readonly_mode` ｜ 标签 `app/tsdb-mysql` + `db_readonly_mode`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 19 · tokens 350,031
- **raw 日志**：[results/1226_1055_tsm-v2-b9/raw/1226_1055_trainticket-runtime-12](../results/1226_1055_tsm-v2-b9/raw/1226_1055_trainticket-runtime-12/)（ndjson / mcp.jsonl / meta）
- **摘要**：All train-ticket pods are 1/1 Running with no Pending/CrashLoop/restart outliers and the namespace events surface shows no FailedScheduling/FailedCreate/FailedMount/image-pull warnings, so workload objects are healthy. The complaint side shows HTTP 500 alerts on ts-inside-payment-service (Process payment) and ts-preserve-service (Create ticket order). Their error logs point downstream: ts-inside-payment-service gets 'HttpServerErrorException$InternalServerError: 500 ... path: /api/v1/paymentservice/payment' and ts-preserve-service gets '500 ... path: /api/v1/orderservice/order' plus 'getTicket

### case-13

- **结论**：`app/tsdb-mysql` + `db_readonly_mode` ｜ 标签 `app/tsdb-mysql` + `db_readonly_mode`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2632 · steps 20 · tokens 492,163
- **raw 日志**：[results/1226_1059_tsm-v2-b12/raw/1226_1059_trainticket-runtime-13](../results/1226_1059_tsm-v2-b12/raw/1226_1059_trainticket-runtime-13/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: all 46 pods in train-ticket are 1/1 Running with 0 RESTARTS and ts-gateway-service has no error logs; alerts point at ts-inside-payment-service (54x HTTP 500 on /api/v1/inside_pay_service/inside_payment) and ts-preserve-service (12x HTTP 500). Callee error logs localize the mechanism: ts-payment-service logs 68x 'SqlExceptionHelper: SQL Error: 1290, SQLState: HY000' followed by 'The MySQL server is running with the --read-only option so it cannot execute this statement' and 'JpaSystemException: could not execute statement'; ts-order-service logs the identical 56x 'SQL Error: 1290

### case-14

- **结论**：`app/tsdb-mysql` + `db_readonly_mode` ｜ 标签 `app/tsdb-mysql` + `db_readonly_mode`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.24 · steps 26 · tokens 825,011
- **raw 日志**：[results/1226_1101_tsm-v2-b14/raw/1226_1101_trainticket-runtime-14](../results/1226_1101_tsm-v2-b14/raw/1226_1101_trainticket-runtime-14/)（ndjson / mcp.jsonl / meta）
- **摘要**：All workload pods are 1/1 Running with 0 restarts and no ResourceQuota object exists, excluding scheduling/probe/image/quota classes; namespace events show only rebuild churn. Alerts point to POST /api/v1/preserveservice/preserve (ts-preserve-service) and POST /api/v1/inside_pay_service/inside_payment (ts-inside-payment-service) returning 500. ts-preserve-service error logs: 'nested exception is org.springframework.web.client.HttpServerErrorException$InternalServerError: 500 : ... path: "/api/v1/orderservice/order"' and 'getTickets failed'; ts-inside-payment-service: '500 ... path: "/api/v1/pa

### case-15

- **结论**：`app/tsdb-mysql` + `db_readonly_mode` ｜ 标签 `app/tsdb-mysql` + `db_readonly_mode`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 28 · tokens 582,964
- **raw 日志**：[results/1226_1105_tsm-v2-b16/raw/1226_1105_trainticket-runtime-15](../results/1226_1105_tsm-v2-b16/raw/1226_1105_trainticket-runtime-15/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts name ts-inside-payment-service (53x HTTPError 500 on /api/v1/inside_pay_service/inside_payment) and ts-preserve-service (10x 500 on /api/v1/preserveservice/preserve); their error logs show downstream propagation (500 from /api/v1/paymentservice/payment, 500 from /api/v1/orderservice/order, '[preserve][Step 3][Check tickets num] ... getTickets failed'). Workload inventory is clean (all business pods 1/1 Running, RESTARTS 0), no ResourceQuota exists, gateway manifest has no mis-wired route and the gateway has no error logs. The first observation != expectation is on the DB write path: ts-

### case-16

- **结论**：`app/ts-assurance-service` + `deployment_zero_replicas` ｜ 标签 `app/ts-assurance-service` + `deployment_zero_replicas`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2222 · steps 19 · tokens 614,567
- **raw 日志**：[results/1226_1109_tsm-v2-b19/raw/1226_1109_trainticket-runtime-16](../results/1226_1109_tsm-v2-b19/raw/1226_1109_trainticket-runtime-16/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert pointer: ts-assurance-service GET /api/v1/assuranceservice/assurances/types -> HTTPError('503 Server Error: Service Unavailable'), 11 occurrences. Signal probe on the port the Service itself declares (ts-assurance-service:18888) failed from worker-01/02/03 (Connection Failed). Object layer: Endpoints ts-assurance-service has empty Subsets; the pods listing contains no ts-assurance-service pod at all while all other 40+ services are 1/1 Running; deployments listing shows the only outlier 'ts-assurance-service 0/0 0 0'. Mechanism closure: DescribeResource(deployment/ts-assurance-service) r

### case-17

- **结论**：`app/ts-basic-service` + `deployment_zero_replicas` ｜ 标签 `app/ts-basic-service` + `deployment_zero_replicas`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.5 · ECR 1 · EE 0.15 · steps 21 · tokens 787,583
- **raw 日志**：[results/1226_1112_tsm-v2-b21/raw/1226_1112_trainticket-runtime-17](../results/1226_1112_tsm-v2-b21/raw/1226_1112_trainticket-runtime-17/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side: GetAlerts shows entry services ts-preserve-service (Create ticket order, 10x HTTPError 500) and ts-inside-payment-service returning 500. GetErrorLogs(ts-preserve-service) shows 500 propagated from /api/v1/travelservice/trip_detail; GetErrorLogs(ts-travel-service) shows 'java.lang.IllegalArgumentException: Service Instance cannot be null'. Workload layer: pods listing has no ts-basic-service pod at all (all other business pods 2/2 Running), and ts-basic-service is a direct downstream of ts-travel-service (GetServiceDependencies: ts-basic-service, ts-route-service, ts-train-service,

### case-18

- **结论**：`app/ts-contacts-service` + `deployment_zero_replicas` ｜ 标签 `app/ts-contacts-service` + `deployment_zero_replicas`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1739 · steps 24 · tokens 373,613
- **raw 日志**：[results/1226_1116_tsm-v2-b24/raw/1226_1116_trainticket-runtime-18](../results/1226_1116_tsm-v2-b24/raw/1226_1116_trainticket-runtime-18/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts show 20x HTTP 503 Service Unavailable on /api/v1/contactservice/** via ts-contacts-service. Complaint side: GetResources(endpoints, ts-contacts-service) returns ENDPOINTS <none>, and CheckServiceConnectivity on the Service-declared port 12347 fails from worker-01/02/03. Workload face: no ts-contacts-service pod exists in the pods listing (all other 45 pods are 2/2 Running), and the deployments listing has the single outlier row 'ts-contacts-service 0/0 0 0' versus 1/1 1 1 for every other service. Live Deployment object shows spec.replicas: 0 (generation 2) while its last-applied-configu

### case-19

- **结论**：`app/ts-food-service` + `deployment_zero_replicas` ｜ 标签 `app/ts-food-service` + `deployment_zero_replicas`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1429 · steps 22 · tokens 484,219
- **raw 日志**：[results/1226_1119_tsm-v2-b26/raw/1226_1119_trainticket-runtime-19](../results/1226_1119_tsm-v2-b26/raw/1226_1119_trainticket-runtime-19/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side: alerts on ts-preserve-service /preserveservice/preserve (500 x10) and ts-inside-payment-service (500 x5); ts-preserve-service error logs show IllegalArgumentException: 'Service Instance cannot be null' -> a downstream callee has no available instance. Pods listing shows every workload 2/2 Running with 0 restarts except that ts-food-service has no pod at all; endpoints listing shows 'ts-food-service <none>' while its Service object exists (port 18856, selector app=ts-food-service), and CheckServiceConnectivity(ts-food-service, 18856) fails from worker-01/02/03 (Connection Failed). 

### case-20

- **结论**：`app/ts-gateway-service` + `deployment_zero_replicas` ｜ 标签 `app/ts-gateway-service` + `deployment_zero_replicas`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1429 · steps 22 · tokens 632,498
- **raw 日志**：[results/1226_1127_tsm-v2-b31/raw/1226_1127_trainticket-runtime-20](../results/1226_1127_tsm-v2-b31/raw/1226_1127_trainticket-runtime-20/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert pointer: login POST /api/v1/users/login returned HTTPError('503 Server Error: Service Unavailable') x30. All 47 pods are 2/2 Running with no Pending/CrashLoop outlier, but slot-by-slot comparison shows NO ts-gateway-service pod exists. endpoints surface: ts-gateway-service = <none> while all 44 other ts-* Services have backends. deployments surface: ts-gateway-service 0/0 UP-TO-DATE 0 AVAILABLE 0 (every other deployment 1/1). Mechanism event: 'Normal ScalingReplicaSet deployment/ts-gateway-service Scaled down replica set ts-gateway-service-ddc65b886 to 0 from 1' with no subsequent scale-

### case-21

- **结论**：`app/ts-inside-payment-service` + `deployment_zero_replicas` ｜ 标签 `app/ts-inside-payment-service` + `deployment_zero_replicas`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 16 · tokens 532,625
- **raw 日志**：[results/1226_1130_tsm-v2-b33/raw/1226_1130_trainticket-runtime-21](../results/1226_1130_tsm-v2-b33/raw/1226_1130_trainticket-runtime-21/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod inventory shows every service Running 2/2 with 0 restarts except that ts-inside-payment-service has NO pod at all. Alert pointer: HTTPError('503 Server Error: Service Unavailable') on POST /api/v1/inside_pay_service/inside_payment, entry_service ts-inside-payment-service (20 occurrences). Signal side: Service ts-inside-payment-service exists (port 18673, selector app=ts-inside-payment-service) but endpoints are '<none>' and CheckServiceConnectivity on 18673 fails with 'Connection Failed' from worker-01/02/03; GetErrorLogs returns no error logs (no container running). Workload side: Deploym

### case-22

- **结论**：`app/ts-order-service` + `deployment_zero_replicas` ｜ 标签 `app/ts-order-service` + `deployment_zero_replicas`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2857 · steps 15 · tokens 271,792
- **raw 日志**：[results/1226_1134_tsm-v2-b36/raw/1226_1134_trainticket-runtime-22](../results/1226_1134_tsm-v2-b36/raw/1226_1134_trainticket-runtime-22/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side: alerts report HTTP 503 Service Unavailable for ts-order-service endpoints (/api/v1/orderservice/order/refresh, 20 occurrences) and 500 on ts-preserve-service's Create ticket order. Pods listing shows every train-ticket pod 2/2 Running except ts-order-service, whose pod does not exist. Victim-side probe CheckServiceConnectivity(ts-order-service, 12031) fails from worker-01/02/03 and endpoints of Service ts-order-service are '<none>', while the Service object itself is correct (port 12031 -> targetPort 12031, selector app=ts-order-service matching the pod template labels), ruling ou

### case-23

- **结论**：`app/ts-payment-service` + `deployment_zero_replicas` ｜ 标签 `app/ts-payment-service` + `deployment_zero_replicas`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.5 · ECR 1 · EE 0.1 · steps 21 · tokens 321,250
- **raw 日志**：[results/1226_1137_tsm-v2-b38/raw/1226_1137_trainticket-runtime-23](../results/1226_1137_tsm-v2-b38/raw/1226_1137_trainticket-runtime-23/)（ndjson / mcp.jsonl / meta）
- **摘要**：Partial Service Unreachability traced to a drained workload: GetResources(deployments) shows the outlier row 'ts-payment-service 0/0 0 0' while all 42 other workloads are 1/1/1/1; GetResources(pods) contains no ts-payment-service pod at all. Signal side: CheckServiceConnectivity(ts-payment-service, 19001 — the port the Service itself declares) returns 'Connection Failed' from worker-01/02/03, and GetServiceDependencies shows its upstream callers are ts-gateway-service and ts-inside-payment-service (gateway/ui-dashboard error logs empty, GetAlerts clean). Mechanism event in the namespace events

### case-24

- **结论**：`app/ts-preserve-service` + `deployment_zero_replicas` ｜ 标签 `app/ts-preserve-service` + `deployment_zero_replicas`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1579 · steps 20 · tokens 407,281
- **raw 日志**：[results/1226_1139_tsm-v2-b40/raw/1226_1139_trainticket-runtime-24](../results/1226_1139_tsm-v2-b40/raw/1226_1139_trainticket-runtime-24/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert: POST /api/v1/preserveservice/preserve via entry ts-preserve-service returned 503 Service Unavailable (20 occurrences). Connectivity probe to ts-preserve-service's own declared port 14568 failed from worker-01/02/03, while ts-payment-service:19001 succeeded. Endpoints for ts-preserve-service are '<none>' and no ts-preserve-service pod exists in the pods listing. The Deployment ts-preserve-service shows spec.replicas: 0 (observedGeneration 2) although its applied config and GetAppYAML declare replicas: 1; namespace events carry 'ScalingReplicaSet deployment/ts-preserve-service Scaled down

### case-25

- **结论**：`app/ts-price-service` + `deployment_zero_replicas` ｜ 标签 `app/ts-price-service` + `deployment_zero_replicas`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.5 · ECR 1 · EE 0.1111 · steps 19 · tokens 341,958
- **raw 日志**：[results/1226_1144_tsm-v2-b43/raw/1226_1144_trainticket-runtime-25](../results/1226_1144_tsm-v2-b43/raw/1226_1144_trainticket-runtime-25/)（ndjson / mcp.jsonl / meta）
- **摘要**：Chain: entry alerts show ts-preserve-service and ts-inside-payment-service returning HTTP 500. GetErrorLogs(ts-preserve-service) shows 500 from /api/v1/travelservice/trip_detail; GetErrorLogs(ts-travel-service) shows 500 from /api/v1/basicservice/basic/travel; GetErrorLogs(ts-basic-service) shows 20+ occurrences of 'java.lang.IllegalArgumentException: Service Instance cannot be null' - a null-instance signal of its downstream callee. Dependency graph confirms ts-basic-service calls ts-price-service. Workload scan: pods listing has NO ts-price-service pod while all 47 other pods are Running 2/2

### case-26

- **结论**：`app/ts-route-service` + `deployment_zero_replicas` ｜ 标签 `app/ts-route-service` + `deployment_zero_replicas`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1667 · steps 25 · tokens 476,231
- **raw 日志**：[results/1226_1146_tsm-v2-b45/raw/1226_1146_trainticket-runtime-26](../results/1226_1146_tsm-v2-b45/raw/1226_1146_trainticket-runtime-26/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: alerts and ts-preserve-service error logs show 500 cascading from /api/v1/travelservice/trip_detail to ts-travel-service, then to ts-basic-service /api/v1/basicservice/basic/travel, where ts-basic-service repeatedly throws 'java.lang.IllegalArgumentException: Service Instance cannot be null' (discovery returns zero instances). Object layer: pod listing contains no ts-route-service pod at all while all other 47 pods are 2/2 Running with 0 restarts; connectivity probe on the Service-declared port fails from all three nodes for ts-route-service:11178 (Connection Failed) while its si

### case-27

- **结论**：`app/ts-seat-service` + `deployment_zero_replicas` ｜ 标签 `app/ts-seat-service` + `deployment_zero_replicas`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.5 · ECR 1 · EE 0.1111 · steps 19 · tokens 352,562
- **raw 日志**：[results/1226_1150_tsm-v2-b48/raw/1226_1150_trainticket-runtime-27](../results/1226_1150_tsm-v2-b48/raw/1226_1150_trainticket-runtime-27/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry-side signal: alerts on ts-preserve-service ('Create ticket order') and ts-inside-payment-service ('Process payment') both return HTTP 500; GetErrorLogs(ts-preserve-service) shows 500 from '/api/v1/travelservice/trip_detail', and GetErrorLogs(ts-travel-service) shows 'java.lang.IllegalArgumentException: Service Instance cannot be null' - the callee resolves no service instance. Workload layer: GetResources(pods) shows every workload 2/2 Running with 0 restarts and NO ts-seat-service pod at all; GetResources(deployments) shows 'ts-seat-service 0/0 0 0' as the only zero-replica deployment. 

### case-28

- **结论**：`app/ts-security-service` + `deployment_zero_replicas` ｜ 标签 `app/ts-security-service` + `deployment_zero_replicas`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.5 · ECR 1 · EE 0.1 · steps 31 · tokens 725,642
- **raw 日志**：[results/1226_1153_tsm-v2-b50/raw/1226_1153_trainticket-runtime-28](../results/1226_1153_tsm-v2-b50/raw/1226_1153_trainticket-runtime-28/)（ndjson / mcp.jsonl / meta）
- **摘要**：Deployment ts-security-service is the only outlier in the deployments listing: READY 0/0, UP-TO-DATE 0, AVAILABLE 0 (all 44 other ts-* deployments are 1/1/1/1, and all pods are 2/2 Running with 0 RESTARTS). Namespace events bind the mechanism verbatim: "Scaled down replica set ts-security-service-5fb7f7fbff to 0 from 1" followed by "Deleted pod: ts-security-service-5fb7f7fbff-6dztl". The live Deployment object shows spec.replicas: 0 at generation 2 while last-applied-configuration and the static app manifest still declare "replicas":1, no pod exists for the service, and endpoints/ts-security-s

### case-29

- **结论**：`app/ts-station-service` + `deployment_zero_replicas` ｜ 标签 `app/ts-station-service` + `deployment_zero_replicas`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1111 · steps 28 · tokens 610,127
- **raw 日志**：[results/1226_1155_tsm-v2-b52/raw/1226_1155_trainticket-runtime-29](../results/1226_1155_tsm-v2-b52/raw/1226_1155_trainticket-runtime-29/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts point at entry services ts-preserve-service and ts-inside-payment-service returning 500. Error logs walk up the call chain: ts-preserve-service gets 500 from /api/v1/travelservice/trip_detail (ts-travel-service); ts-travel-service gets 500 from /api/v1/basicservice/basic/travel (ts-basic-service); ts-basic-service itself throws java.lang.IllegalArgumentException: Service Instance cannot be null, a null-instance symptom of a downstream callee with no available instance. ts-basic-service downstreams are ts-route/ts-station/ts-train/ts-price; connectivity probes on each Service's own decla

### case-30

- **结论**：`app/ts-train-service` + `deployment_zero_replicas` ｜ 标签 `app/ts-train-service` + `deployment_zero_replicas`（✓ 逐字命中）
- **流程**：MC 0.5 · EOC 0 · ECR 0 · EE 0.0833 · steps 25 · tokens 544,869
- **raw 日志**：[results/1226_1202_tsm-v2-b57/raw/1226_1202_trainticket-runtime-30](../results/1226_1202_tsm-v2-b57/raw/1226_1202_trainticket-runtime-30/)（ndjson / mcp.jsonl / meta）
- **摘要**：Complaint side: alerts point at 500s from ts-preserve-service (/api/v1/preserveservice/preserve) and ts-inside-payment-service (/api/v1/inside_pay_service/inside_payment); gateway had no error logs. The 500 trail walks down the call graph: ts-preserve-service '500 Internal Server Error ... path: /api/v1/travelservice/trip_detail' -> ts-travel-service '500 ... path: /api/v1/basicservice/basic/travel' -> ts-basic-service 'java.lang.IllegalArgumentException: Service Instance cannot be null' (a null-instance symptom of its downstream callee). GetServiceDependencies(ts-basic-service) lists ts-route

### case-31

- **结论**：`app/ts-travel-service` + `deployment_zero_replicas` ｜ 标签 `app/ts-travel-service` + `deployment_zero_replicas`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1905 · steps 22 · tokens 466,959
- **raw 日志**：[results/1226_1206_tsm-v2-b60/raw/1226_1206_trainticket-runtime-31](../results/1226_1206_tsm-v2-b60/raw/1226_1206_trainticket-runtime-31/)（ndjson / mcp.jsonl / meta）
- **摘要**：Complaint side: alerts show ts-travel-service returning 503 Service Unavailable on /api/v1/travelservice/trips/left; ts-preserve-service error logs show 'java.lang.IllegalArgumentException: Service Instance cannot be null', a null-instance symptom whose downstream callee (GetServiceDependencies) includes ts-travel-service. CheckServiceConnectivity on ts-travel-service:12346 (the port its Service declares) fails from worker-01, worker-02 and worker-03, and the Service object has empty Endpoints. GetResources(deployments) shows ts-travel-service is the ONLY drained workload: READY 0/0, UP-TO-DAT

### case-32

- **结论**：`app/ts-user-service` + `deployment_zero_replicas` ｜ 标签 `app/ts-user-service` + `deployment_zero_replicas`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1 · steps 21 · tokens 400,245
- **raw 日志**：[results/1226_1209_tsm-v2-b62/raw/1226_1209_trainticket-runtime-32](../results/1226_1209_tsm-v2-b62/raw/1226_1209_trainticket-runtime-32/)（ndjson / mcp.jsonl / meta）
- **摘要**：Deployment ts-user-service is the only drained workload in train-ticket: deployments listing shows 'ts-user-service 0/0 0 0' and endpoints listing shows 'ts-user-service <none>' while all other 44 ts-* pods run 2/2. Namespace events bind the mechanism literally: '4m58s Normal ScalingReplicaSet deployment/ts-user-service Scaled down replica set ts-user-service-6886cbf9cf to 0 from 1' plus 'SuccessfulDelete replicaset/ts-user-service-6886cbf9cf Deleted pod: ts-user-service-6886cbf9cf-x8hkm'. The Service object itself is sound (selector app: ts-user-service, port 12342), so the empty endpoint set

### case-33

- **结论**：`app/ts-assurance-service` + `mysql_invalid_credentials` ｜ 标签 `app/ts-assurance-service` + `mysql_invalid_credentials`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 267,572
- **raw 日志**：[results/1226_1211_tsm-v2-b64/raw/1226_1211_trainticket-runtime-33](../results/1226_1211_tsm-v2-b64/raw/1226_1211_trainticket-runtime-33/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: GetAlerts points to ts-assurance-service with 70x HTTP 503 on /api/v1/assuranceservice/assurances/types; GetErrorLogs(ts-assurance-service) shows first-level error 'java.sql.SQLException: Access denied for user 'ts'@'172.20.2.87' (using password: YES)' with 'HikariPool-1 - Exception during pool initialization' and 'Application run failed' (Spring context aborted on EntityManagerFactory). Connectivity probe on the Service's own declared port 18888 (services/ts-assurance-service spec port 18888) failed from worker-01, worker-02 and worker-03 ('Connection Failed'). Workload outlier:

### case-34

- **结论**：`app/ts-auth-service` + `mysql_invalid_credentials` ｜ 标签 `app/ts-auth-service` + `mysql_invalid_credentials`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4167 · steps 13 · tokens 214,110
- **raw 日志**：[results/1226_1214_tsm-v2-b66/raw/1226_1214_trainticket-runtime-34](../results/1226_1214_tsm-v2-b66/raw/1226_1214_trainticket-runtime-34/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert on entry ts-auth-service: 370x 503 on POST /api/v1/users/login. Pod listing outlier: ts-auth-service-7689b8d556-hdx9x 0/1 CrashLoopBackOff (4 restarts), Last State Terminated/Reason Error/Exit Code 1. Error logs: 'java.sql.SQLException: Access denied for user ts@172.20.2.227 (using password: YES)', 'SQL Error: 1045, SQLState: 28000', 'HikariPool-1 - Exception during pool initialization', then 'Unable to build Hibernate SessionFactory; Unable to open JDBC Connection for DDL execution' -> 'Application run failed' -> exit 1 loop; readiness tcp-socket :12340 never passes so the Service has n

### case-35

- **结论**：`app/ts-config-service` + `mysql_invalid_credentials` ｜ 标签 `app/ts-config-service` + `mysql_invalid_credentials`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 16 · tokens 347,143
- **raw 日志**：[results/1226_1217_tsm-v2-b68/raw/1226_1217_trainticket-runtime-35](../results/1226_1217_tsm-v2-b68/raw/1226_1217_trainticket-runtime-35/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal: alert on ts-preserve-service POST /api/v1/preserveservice/preserve -> HTTPError('500 Server Error'); GetErrorLogs(ts-preserve-service) shows 'getTickets failed' plus 500 from /api/v1/travelservice/trip_detail; ts-travel-service logs show 500 from /api/v1/seatservice/seats/left_tickets; L1 call edge ts-seat-service -> ts-config-service. Inventory outlier (only unhealthy pod): ts-config-service-778646698d-x8zd7 0/1 CrashLoopBackOff, Restart Count 4, Last State Terminated Reason Error Exit Code 1, event 'Warning BackOff: Back-off restarting failed container ts-config-service'. Mechanism: 

### case-36

- **结论**：`app/ts-contacts-service` + `mysql_invalid_credentials` ｜ 标签 `app/ts-contacts-service` + `mysql_invalid_credentials`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4167 · steps 13 · tokens 244,474
- **raw 日志**：[results/1226_1220_tsm-v2-b71/raw/1226_1221_trainticket-runtime-36](../results/1226_1220_tsm-v2-b71/raw/1226_1221_trainticket-runtime-36/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert on entry service ts-contacts-service: GET /api/v1/contactservice/contacts/account/{userId} -> HTTPError('503 Server Error') x91. Pods listing outlier: ts-contacts-service-878884888-g7blb 0/1 CrashLoopBackOff, RESTARTS 4 on worker-02 (all other 45 pods 1/1 Running). GetErrorLogs(ts-contacts-service): 'java.sql.SQLException: Access denied for user \'ts\'@\'172.20.2.147\' (using password: YES)', 'SQL Error: 1045, SQLState: 28000', 'HikariPool-1 - Exception during pool initialization', 'Failed to initialize JPA EntityManagerFactory', 'Application run failed'. DescribeResource(pod): State Wai

### case-37

- **结论**：`app/ts-delivery-service` + `mysql_invalid_credentials` ｜ 标签 `app/ts-delivery-service` + `mysql_invalid_credentials`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 343,134
- **raw 日志**：[results/1226_1223_tsm-v2-b73/raw/1226_1223_trainticket-runtime-37](../results/1226_1223_tsm-v2-b73/raw/1226_1223_trainticket-runtime-37/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod ts-delivery-service-787cbf858d-lt9ss is the only outlier in namespace train-ticket: 0/1 CrashLoopBackOff with 4 restarts on worker-03, Last State Terminated Reason 'Error' Exit Code 1, Ready False (BackOff warning: 'Back-off restarting failed container ts-delivery-service'). Its error log shows HikariPool-1 pool initialization failure: 'java.sql.SQLException: Access denied for user ts@172.20.3.207 (using password: YES)', 'SQL Error: 1045, SQLState: 28000', then 'Failed to initialize JPA EntityManagerFactory ... Unable to open JDBC Connection for DDL execution' and 'Application run failed' 

### case-38

- **结论**：`app/ts-food-delivery-service` + `mysql_invalid_credentials` ｜ 标签 `app/ts-food-delivery-service` + `mysql_invalid_credentials`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2857 · steps 15 · tokens 336,052
- **raw 日志**：[results/1226_1226_tsm-v2-b75/raw/1226_1226_trainticket-runtime-38](../results/1226_1226_tsm-v2-b75/raw/1226_1226_trainticket-runtime-38/)（ndjson / mcp.jsonl / meta）
- **摘要**：Namespace train-ticket pods listing: only outlier is ts-food-delivery-service-d7f948cf4-q5jjp (0/1 CrashLoopBackOff, 4 restarts) while all other 45 pods are 1/1 Running. Error logs of ts-food-delivery-service show the startup mechanism verbatim: 'java.sql.SQLException: Access denied for user ts@172.20.1.16 (using password: YES)', 'SQL Error: 1045, SQLState: 28000', 'HikariPool-1 - Exception during pool initialization' leading to 'Failed to initialize JPA EntityManagerFactory' and 'Application run failed' - i.e. the container dies during DB pool init, not from OOM, probes or scheduling. Namespa

### case-39

- **结论**：`app/ts-food-service` + `mysql_invalid_credentials` ｜ 标签 `app/ts-food-service` + `mysql_invalid_credentials`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4167 · steps 13 · tokens 211,822
- **raw 日志**：[results/1226_1228_tsm-v2-b77/raw/1226_1228_trainticket-runtime-39](../results/1226_1228_tsm-v2-b77/raw/1226_1228_trainticket-runtime-39/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod ts-food-service-6bdb8b7ddb-dm8sx is the only outlier: READY 0/1, STATUS CrashLoopBackOff, RESTARTS 4, Last State Terminated with Reason=Error and Exit Code=1; kubelet events show 'Back-off restarting failed container ts-food-service'. GetErrorLogs(ts-food-service) shows the mechanism: 'java.sql.SQLException: Access denied for user \'ts\'@\'172.20.2.124\' (using password: YES)', 'SQL Error: 1045, SQLState: 28000', HikariPool-1 pool initialization exception, then 'Failed to initialize JPA EntityManagerFactory ... Unable to open JDBC Connection for DDL execution' and 'Application run failed'.

### case-40

- **结论**：`app/ts-inside-payment-service` + `mysql_invalid_credentials` ｜ 标签 `app/ts-inside-payment-service` + `mysql_invalid_credentials`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4545 · steps 12 · tokens 217,229
- **raw 日志**：[results/1226_1235_tsm-v2-b81/raw/1226_1235_trainticket-runtime-40](../results/1226_1235_tsm-v2-b81/raw/1226_1235_trainticket-runtime-40/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert: POST /api/v1/inside_pay_service/inside_payment on ts-inside-payment-service returned HTTPError('503 Server Error') x8. Pods listing shows the only outlier row: ts-inside-payment-service-5d5bd5c84d-cp9g6 0/1 CrashLoopBackOff, 4 restarts, node worker-03. Pod detail: Last State Terminated, Reason Error, Exit Code 1, events only 'BackOff restarting failed container ts-inside-payment-service' (no scheduling/mount/image errors). Error logs: 'HikariPool-1 - Exception during pool initialization' -> 'java.sql.SQLException: Access denied for user ts@172.20.3.41 (using password: YES)' (SQL Error 1

### case-41

- **结论**：`app/ts-notification-service` + `mysql_invalid_credentials` ｜ 标签 `app/ts-notification-service` + `mysql_invalid_credentials`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2941 · steps 18 · tokens 473,832
- **raw 日志**：[results/1226_1239_tsm-v2-b83/raw/1226_1239_trainticket-runtime-41](../results/1226_1239_tsm-v2-b83/raw/1226_1239_trainticket-runtime-41/)（ndjson / mcp.jsonl / meta）
- **摘要**：Inventory listing shows a single outlier: pod ts-notification-service-675d7d65b4-lgcfw is 0/1 CrashLoopBackOff with 4 restarts (all other 45 pods Running 1/1); GetAlerts is clean. Complaint side: TCP probe to the port the Service itself declares (ts-notification-service, port 17853) fails from worker-01/02/03 ('Connection Failed') and endpoints/ts-notification-service is empty (no ready backend). Pod detail: State Waiting Reason CrashLoopBackOff, Last State Terminated Reason Error Exit Code 1, Restart Count 4, owned by ReplicaSet/ts-notification-service-675d7d65b4; pod events show 'Warning Bac

### case-42

- **结论**：`app/ts-order-other-service` + `mysql_invalid_credentials` ｜ 标签 `app/ts-order-other-service` + `mysql_invalid_credentials`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3846 · steps 14 · tokens 350,869
- **raw 日志**：[results/1226_1242_tsm-v2-b85/raw/1226_1242_trainticket-runtime-42](../results/1226_1242_tsm-v2-b85/raw/1226_1242_trainticket-runtime-42/)（ndjson / mcp.jsonl / meta）
- **摘要**：Single outlier in namespace train-ticket: pod ts-order-other-service-77f574b58b-sxg86 is 0/1 CrashLoopBackOff (4 restarts, exit code 1). Error logs of ts-order-other-service: 'HikariPool-1 - Exception during pool initialization', 'java.sql.SQLException: Access denied for user ts@172.20.2.194 (using password: YES)', 'SQL Error: 1045, SQLState: 28000', followed by 'Application run failed' -> container exits 1. GetAppYAML shows env injected via envFrom secretRef ts-order-other-mysql; that Secret carries ORDER_OTHER_MYSQL_USER=ts and ORDER_OTHER_MYSQL_PASSWORD=Alsqotpaa298, while the healthy sibli

### case-43

- **结论**：`app/ts-order-service` + `mysql_invalid_credentials` ｜ 标签 `app/ts-order-service` + `mysql_invalid_credentials`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 241,677
- **raw 日志**：[results/1226_1245_tsm-v2-b87/raw/1226_1246_trainticket-runtime-43](../results/1226_1245_tsm-v2-b87/raw/1226_1246_trainticket-runtime-43/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing shows the single outlier ts-order-service-57d9f6ffbd-2p24f at 0/1 CrashLoopBackOff with Restart Count 4 (all other workloads 1/1 Running). Alerts point to the complaint side: ts-order-service /api/v1/orderservice/order/refresh returning 503 (54 occurrences) and ts-preserve-service /preserve returning 500 (91), ts-preserve-service calls ts-order-service per the L1 call graph. Error logs of ts-order-service show the startup mechanism verbatim: 'HikariPool-1 - Exception during pool initialization', 'java.sql.SQLException: Access denied for user ts@172.20.2.81 (using password: YES)', 

### case-44

- **结论**：`app/ts-payment-service` + `mysql_invalid_credentials` ｜ 标签 `app/ts-payment-service` + `mysql_invalid_credentials`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3846 · steps 14 · tokens 223,365
- **raw 日志**：[results/1226_1247_tsm-v2-b88/raw/1226_1247_trainticket-runtime-44](../results/1226_1247_tsm-v2-b88/raw/1226_1247_trainticket-runtime-44/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom pointer: alert on ts-inside-payment-service POST /api/v1/inside_pay_service/inside_payment returning HTTP 500 (13 occurrences). Complaint-side logs show repeated 'java.lang.IllegalArgumentException: Service Instance cannot be null' - a null-instance symptom of its downstream callee ts-payment-service (call edge confirmed by GetServiceDependencies). Workload scan shows a single outlier: pod ts-payment-service-76d7d44b5b-xjcsw on worker-01 is 0/1 CrashLoopBackOff with Restart Count 4, Last State Terminated Reason=Error Exit Code=1; pod events and the namespace event surface show 'Warning

### case-45

- **结论**：`app/ts-price-service` + `mysql_invalid_credentials` ｜ 标签 `app/ts-price-service` + `mysql_invalid_credentials`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 16 · tokens 227,066
- **raw 日志**：[results/1226_1250_tsm-v2-b90/raw/1226_1250_trainticket-runtime-45](../results/1226_1250_tsm-v2-b90/raw/1226_1250_trainticket-runtime-45/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert: POST /api/v1/preserveservice/preserve (ts-preserve-service) 5x HTTPError 500. ts-preserve-service error logs: 'getTickets failed' and 500 from /api/v1/travelservice/trip_detail; ts-travel-service logs: 500 from /api/v1/basicservice/basic/travel (chain preserve->travel->basic->price). Pod inventory outlier: ts-price-service-69f84bfbc4-lhrjp 0/1 CrashLoopBackOff 4 restarts; pod describe shows Last State Terminated Reason Error Exit Code 1 (not 137/143), event 'Warning BackOff Back-off restarting failed container ts-price-service', namespace events confirm BackOff on pod/ts-price-service-6

### case-46

- **结论**：`app/ts-route-service` + `mysql_invalid_credentials` ｜ 标签 `app/ts-route-service` + `mysql_invalid_credentials`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 266,366
- **raw 日志**：[results/1226_1253_tsm-v2-b92/raw/1226_1253_trainticket-runtime-46](../results/1226_1253_tsm-v2-b92/raw/1226_1253_trainticket-runtime-46/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 exact playbook followed (signal first). Complaint side: GetAlerts shows 70x HTTPError('500 Server Error') on POST /api/v1/preserveservice/preserve (entry ts-preserve-service); GetErrorLogs(ts-preserve-service) shows 73x 'HttpServerErrorException$InternalServerError: 500 ... path:/api/v1/travelservice/trip_detail' and '[preserve][Step 3][Check tickets num][Search For Trip Detail Information error][TripId: G1236, message: getTickets failed]' - i.e. the failure enters from ts-travel-service, which calls ts-route-service per L1 relations. Object layer scan: GetResources(pods -o wide) shows exac

### case-47

- **结论**：`app/ts-security-service` + `mysql_invalid_credentials` ｜ 标签 `app/ts-security-service` + `mysql_invalid_credentials`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.5 · steps 11 · tokens 176,434
- **raw 日志**：[results/1226_1256_tsm-v2-b94/raw/1226_1256_trainticket-runtime-47](../results/1226_1256_tsm-v2-b94/raw/1226_1256_trainticket-runtime-47/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert: ts-preserve-service POST /api/v1/preserveservice/preserve 94x HTTPError('500 Server Error') (create ticket order). Pod inventory single outlier: ts-security-service-64cb5fb74d-w7425 0/1 CrashLoopBackOff, restarts=4, node worker-01, IP 172.20.1.36; DescribeResource shows Last State Terminated Reason=Error ExitCode=1 and event Warning BackOff: 'Back-off restarting failed container ts-security-service' (also on previous pod -gbgb8, workload-level). Error logs: 'HikariPool-1 - Exception during pool initialization', 'java.sql.SQLException: Access denied for user ts@172.20.1.36 (using passwor

### case-48

- **结论**：`app/ts-station-food-service` + `mysql_invalid_credentials` ｜ 标签 `app/ts-station-food-service` + `mysql_invalid_credentials`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3125 · steps 17 · tokens 200,451
- **raw 日志**：[results/1226_1258_tsm-v2-b95/raw/1226_1258_trainticket-runtime-48](../results/1226_1258_tsm-v2-b95/raw/1226_1258_trainticket-runtime-48/)（ndjson / mcp.jsonl / meta）
- **摘要**：Isolated outlier in pods listing: ts-station-food-service-68497bf65b-pdhfm 0/1 READY, CrashLoopBackOff with 4 restarts while all other 44 pods are 1/1 Running. Signal side: ts-food-service error logs flood with 'java.lang.IllegalArgumentException: Service Instance cannot be null' (callee has no live instance), and CheckServiceConnectivity on the Service-declared port 18855 fails from worker-01/02/03 (Connection Failed). Pod sheet: Ready False, Last State Terminated Reason Error Exit Code 1, readiness tcpSocket:18855, events show 'Warning BackOff Back-off restarting failed container ts-station-

### case-49

- **结论**：`app/ts-station-service` + `mysql_invalid_credentials` ｜ 标签 `app/ts-station-service` + `mysql_invalid_credentials`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3125 · steps 17 · tokens 385,593
- **raw 日志**：[results/1226_1303_tsm-v2-b97/raw/1226_1303_trainticket-runtime-49](../results/1226_1303_tsm-v2-b97/raw/1226_1303_trainticket-runtime-49/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry selector: no service named, so pod inventory was read and it shows exactly one outlier row: ts-station-service-fd984464d-g552p 0/1 CrashLoopBackOff with 4-5 restarts (all other 45 pods 1/1 Running). Complaint side confirms the symptom: GetErrorLogs(ts-preserve-service) shows 164 errors dominated by downstream 500 passthrough from path /api/v1/travelservice/trip_detail ('getTickets failed'), and CheckServiceConnectivity(ts-station-service, 12345 - the port declared by its Service spec) returns 'Connection Failed' from worker-01/02/03. Object layer: DescribeResource(pod) shows Ready=False,

### case-50

- **结论**：`app/ts-ticket-office-service` + `mysql_invalid_credentials` ｜ 标签 `app/ts-ticket-office-service` + `mysql_invalid_credentials`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3125 · steps 17 · tokens 462,790
- **raw 日志**：[results/1226_1307_tsm-v2-b100/raw/1226_1307_trainticket-runtime-50](../results/1226_1307_tsm-v2-b100/raw/1226_1307_trainticket-runtime-50/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom 'Partial Service Unreachability' maps to exactly one outlier in train-ticket: pod ts-ticket-office-service-588b66bc4b-ztkhq is 0/1 CrashLoopBackOff with RESTARTS 5 while all peer services are 1/1 Running. Pod detail shows Last State Terminated Reason=Error Exit Code=1 and kubelet event 'Backoff restarting failed container ts-ticket-office-service'; the pod is Scheduled on worker-02 and its image was already present, so scheduling/image are healthy. First-level error logs of the service show it dies in the MySQL handshake: 'initMysql连接上数据库啦！' followed by 'Error: Cannot enqueue Query aft

### case-51

- **结论**：`app/ts-train-food-service` + `mysql_invalid_credentials` ｜ 标签 `app/ts-train-food-service` + `mysql_invalid_credentials`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.75 · ECR 1 · EE 0.4 · steps 16 · tokens 280,007
- **raw 日志**：[results/1226_1309_tsm-v2-b101/raw/1226_1309_trainticket-runtime-51](../results/1226_1309_tsm-v2-b101/raw/1226_1309_trainticket-runtime-51/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: connectivity probe on the Service-declared port ts-train-food-service:19999 failed from all three nodes (worker-01/02/03: Connection Failed); pods listing shows the single outlier ts-train-food-service-54754ff6f6-t6sj2 0/1 CrashLoopBackOff RESTARTS 4 while all other 46 pods are 1/1 Running. Object layer: pod detail shows Last State Terminated, Reason Error, Exit Code 1 (not OOMKilled 137, no probe killing) => process startup failure. Error log evidence: 'HikariPool-1 - Exception during pool initialization' / 'java.sql.SQLException: Access denied for user ts@172.20.3.85 (using pas

### case-52

- **结论**：`app/ts-train-service` + `mysql_invalid_credentials` ｜ 标签 `app/ts-train-service` + `mysql_invalid_credentials`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3846 · steps 14 · tokens 219,927
- **raw 日志**：[results/1226_1311_tsm-v2-b103/raw/1226_1311_trainticket-runtime-52](../results/1226_1311_tsm-v2-b103/raw/1226_1311_trainticket-runtime-52/)（ndjson / mcp.jsonl / meta）
- **摘要**：在 train-ticket 命名空间全量 pod 扫描中唯一离群行是 ts-train-service-79b45885dd-smhv9（0/1 READY, CrashLoopBackOff, Restarts 4；Last State Terminated Reason=Error Exit Code=1），事件面为 'Back-off restarting failed container ts-train-service'。信号侧 GetErrorLogs(ts-preserve-service) 显示 500 来自 /api/v1/travelservice/trip_detail，及 '[preserve][Step 3][Check tickets num][Search For Trip Detail Information error][TripId: G1234, message: getTickets failed]'；调用链 ts-preserve-service -> ts-travel-service -> ts-train-service。ts-train-service 容器日志给出机制：'HikariPool-1 - Exception during pool initialization' -> 'java.sql.SQLException: 

### case-53

- **结论**：`app/ts-travel2-service` + `mysql_invalid_credentials` ｜ 标签 `app/ts-travel2-service` + `mysql_invalid_credentials`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 16 · tokens 241,621
- **raw 日志**：[results/1226_1312_tsm-v2-b104/raw/1226_1312_trainticket-runtime-53](../results/1226_1312_tsm-v2-b104/raw/1226_1312_trainticket-runtime-53/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing outlier: ts-travel2-service-c56664fd-x6mc6 0/1 CrashLoopBackOff (4 restarts) on worker-03; all other train-ticket pods 1/1 Running. Connectivity probe on the Service-declared port 16346 failed from all three workers. GetErrorLogs(ts-travel2-service) shows the causal narrative: 'HikariPool-1 - Exception during pool initialization', 'java.sql.SQLException: Access denied for user ts@172.20.3.40 (using password: YES)', 'SQL Error: 1045, SQLState: 28000', 'Failed to initialize JPA EntityManagerFactory ... Unable to open JDBC Connection for DDL execution', 'Application run failed'. Pod 

### case-54

- **结论**：`app/ts-travel-service` + `mysql_invalid_credentials` ｜ 标签 `app/ts-travel-service` + `mysql_invalid_credentials`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4167 · steps 13 · tokens 210,878
- **raw 日志**：[results/1226_1313_tsm-v2-b105/raw/1226_1313_trainticket-runtime-54](../results/1226_1313_tsm-v2-b105/raw/1226_1313_trainticket-runtime-54/)（ndjson / mcp.jsonl / meta）
- **摘要**：唯一异常对象为 pod/ts-travel-service-55fd6fc94d-sfbc6（0/1 CrashLoopBackOff, RESTARTS=4, Ready=False）；事件面绑定到该 pod：Warning BackOff 'Back-off restarting failed container ts-travel-service'，Pod 详情 Last State Terminated Reason=Error Exit Code=1。GetErrorLogs(ts-travel-service) 给出机制：'HikariPool-1 - Exception during pool initialization' -> 'java.sql.SQLException: Access denied for user ts@172.20.1.165 (using password: YES)' -> 'SQL Error: 1045, SQLState: 28000' -> 'Failed to initialize JPA EntityManagerFactory ... Unable to open JDBC Connection for DDL execution' -> 'Application run failed'。配置面 GetAppYAML 显示

### case-55

- **结论**：`app/ts-user-service` + `mysql_invalid_credentials` ｜ 标签 `app/ts-user-service` + `mysql_invalid_credentials`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4545 · steps 12 · tokens 239,711
- **raw 日志**：[results/1226_1314_tsm-v2-b106/raw/1226_1314_trainticket-runtime-55](../results/1226_1314_tsm-v2-b106/raw/1226_1314_trainticket-runtime-55/)（ndjson / mcp.jsonl / meta）
- **摘要**：唯一离群对象为 ts-user-service pod（0/1, CrashLoopBackOff, RESTARTS 4, Last State Terminated Reason=Error ExitCode=1, node worker-03）；其内部错误日志显示 'java.sql.SQLException: Access denied for user 'ts'@'172.20.3.35' (using password: YES)' 与 'SQL Error: 1045, SQLState: 28000'，随后 'HikariPool-1 - Exception during pool initialization'、'Failed to initialize JPA EntityManagerFactory ... Unable to open JDBC Connection'、'Application run failed'。连接成功到达 MySQL 服务端并被认证拒绝，说明 host/port（tsdb-mysql-leader:3306）可达且正确，失败点在凭据本身。配置面确认：Deployment 通过 envFrom secretRef ts-user-mysql 注入 DB 配置，该 Secret 存在且含 USER_MYSQL_USER=ts / USE

### case-56

- **结论**：`app/ts-voucher-service` + `mysql_invalid_credentials` ｜ 标签 `app/ts-voucher-service` + `mysql_invalid_credentials`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3125 · steps 17 · tokens 245,258
- **raw 日志**：[results/1226_1317_tsm-v2-b108/raw/1226_1317_trainticket-runtime-56](../results/1226_1317_tsm-v2-b108/raw/1226_1317_trainticket-runtime-56/)（ndjson / mcp.jsonl / meta）
- **摘要**：Outlier row in train-ticket pods listing: ts-voucher-service-5b8bd94c88-g25t5 0/1 CrashLoopBackOff with 5 restarts while all 48 other pods are 1/1 Running. Signal side: GetResources(endpoints, ts-voucher-service) returns empty ENDPOINTS (no ready address) and CheckServiceConnectivity on the Service-declared port 16101 fails from worker-01/02/03. Pod detail: State Waiting/CrashLoopBackOff, Last State Terminated Reason Error Exit Code 1 (not 137 OOMKilled, not 143 SIGTERM); Events show 'Warning BackOff  Back-off restarting failed container ts-voucher-service'; image already present (no image-pul

### case-57

- **结论**：`app/ts-assurance-service` + `mysql_invalid_port` ｜ 标签 `app/ts-assurance-service` + `mysql_invalid_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4667 · steps 16 · tokens 465,262
- **raw 日志**：[results/1226_1318_tsm-v2-b109/raw/1226_1318_trainticket-runtime-57](../results/1226_1318_tsm-v2-b109/raw/1226_1318_trainticket-runtime-57/)（ndjson / mcp.jsonl / meta）
- **摘要**：Only outlier in train-ticket: pod ts-assurance-service-85577d9b4d-gnn7w 0/1 CrashLoopBackOff (RESTARTS 4, Last State Terminated Reason Error Exit Code 1, event 'Warning BackOff Back-off restarting failed container ts-assurance-service'). GetErrorLogs(ts-assurance-service) shows startup failure: 'HikariPool-1 - Exception during pool initialization ... CommunicationsException: Communications link failure ... Caused by: java.net.ConnectException: Connection refused (Connection refused)' then 'Failed to initialize JPA EntityManagerFactory / Application run failed'. Service is a leaf (no downstream

### case-58

- **结论**：`app/ts-auth-service` + `mysql_invalid_port` ｜ 标签 `app/ts-auth-service` + `mysql_invalid_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.5 · steps 15 · tokens 242,731
- **raw 日志**：[results/1226_1319_tsm-v2-b110/raw/1226_1320_trainticket-runtime-58](../results/1226_1319_tsm-v2-b110/raw/1226_1320_trainticket-runtime-58/)（ndjson / mcp.jsonl / meta）
- **摘要**：Namespace train-ticket: only outlier pod is ts-auth-service-7689b8d556-gmft2 (0/1, CrashLoopBackOff, 4 restarts, Last State Terminated/Exit Code 1); alert reports 370x HTTPError('503 Server Error') on POST /api/v1/users/login for entry service ts-auth-service. GetErrorLogs(ts-auth-service) shows HikariPool-1 Exception during pool initialization -> CommunicationsException: Communications link failure -> 'Caused by: java.net.ConnectException: Connection refused (Connection refused)', SQLState 08S01, then 'Failed to initialize JPA EntityManagerFactory' and 'Application run failed' (exit code 1), 

### case-59

- **结论**：`app/ts-config-service` + `mysql_invalid_port` ｜ 标签 `app/ts-config-service` + `mysql_invalid_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4286 · steps 22 · tokens 487,010
- **raw 日志**：[results/1226_1321_tsm-v2-b111/raw/1226_1321_trainticket-runtime-59](../results/1226_1321_tsm-v2-b111/raw/1226_1321_trainticket-runtime-59/)（ndjson / mcp.jsonl / meta）
- **摘要**：Namespace train-ticket shows exactly one outlier pod: ts-config-service-778646698d-qmbf9 is 0/1 CrashLoopBackOff with 4 restarts (Last State: Terminated, Reason: Error, Exit Code: 1; event 'BackOff: Back-off restarting failed container ts-config-service'). Its own error logs show the mechanism: 'HikariPool-1 - Exception during pool initialization' / 'Caused by: java.net.ConnectException: Connection refused (Connection refused)' / 'Failed to initialize JPA EntityManagerFactory ... Unable to open JDBC Connection for DDL execution', so the Spring context never starts. GetAppYAML(ts-config-service

### case-60

- **结论**：`app/ts-contacts-service` + `mysql_invalid_port` ｜ 标签 `app/ts-contacts-service` + `mysql_invalid_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4706 · steps 18 · tokens 378,659
- **raw 日志**：[results/1226_1323_tsm-v2-b113/raw/1226_1323_trainticket-runtime-60](../results/1226_1323_tsm-v2-b113/raw/1226_1323_trainticket-runtime-60/)（ndjson / mcp.jsonl / meta）
- **摘要**：Complaint side: GetAlerts shows ts-contacts-service 'Get contacts' returning HTTPError('503 Server Error') x92 and ts-preserve-service order creation 500; CheckServiceConnectivity(ts-contacts-service,12347) fails from worker-01/02/03. GetErrorLogs(ts-contacts-service) shows startup failure: 'HikariPool-1 - Exception during pool initialization' with 'com.mysql.cj.jdbc.exceptions.CommunicationsException: Communications link failure' and 'Caused by: java.net.ConnectException: Connection refused', ending in 'Error starting ApplicationContext' / 'Application run failed' (connection refused, not acc

### case-61

- **结论**：`app/ts-delivery-service` + `mysql_invalid_port` ｜ 标签 `app/ts-delivery-service` + `mysql_invalid_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4706 · steps 18 · tokens 272,392
- **raw 日志**：[results/1226_1324_tsm-v2-b114/raw/1226_1324_trainticket-runtime-61](../results/1226_1324_tsm-v2-b114/raw/1226_1324_trainticket-runtime-61/)（ndjson / mcp.jsonl / meta）
- **摘要**：Inventory scan showed exactly one outlier: pod ts-delivery-service-787cbf858d-2hs67 is 0/1 CrashLoopBackOff with 4 restarts (Last State: Terminated, Reason: Error, Exit Code: 1). Signal side: TCP probe of ts-delivery-service on the port its own Service declares (18808) failed from worker-01/02/03, and GetErrorLogs shows HikariPool-1 initialization failing with 'Caused by: java.net.ConnectException: Connection refused', then 'Failed to initialize JPA EntityManagerFactory ... Unable to build Hibernate SessionFactory' and 'Application run failed' - Spring aborts startup on its DB dependency, so t

### case-62

- **结论**：`app/ts-food-delivery-service` + `mysql_invalid_port` ｜ 标签 `app/ts-food-delivery-service` + `mysql_invalid_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4118 · steps 18 · tokens 267,423
- **raw 日志**：[results/1226_1325_tsm-v2-b115/raw/1226_1325_trainticket-runtime-62](../results/1226_1325_tsm-v2-b115/raw/1226_1325_trainticket-runtime-62/)（ndjson / mcp.jsonl / meta）
- **摘要**：Namespace train-ticket: only outlier pod in the whole inventory is ts-food-delivery-service-d7f948cf4-kzzn8 (0/1 CrashLoopBackOff, 4 restarts). Its error log shows 'HikariPool-1 - Exception during pool initialization' / 'com.mysql.cj.jdbc.exceptions.CommunicationsException: Communications link failure' / 'Caused by: java.net.ConnectException: Connection refused (Connection refused)' followed by 'Unable to build Hibernate SessionFactory' and 'Application run failed'. GetAppYAML(ts-food-delivery-service) injects DB settings via envFrom secretRef ts-food-delivery-mysql, and the Secret itself carr

### case-63

- **结论**：`app/ts-food-service` + `mysql_invalid_port` ｜ 标签 `app/ts-food-service` + `mysql_invalid_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4211 · steps 20 · tokens 521,425
- **raw 日志**：[results/1226_1327_tsm-v2-b116/raw/1226_1327_trainticket-runtime-63](../results/1226_1327_tsm-v2-b116/raw/1226_1327_trainticket-runtime-63/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom 'Partial Service Unreachability.': the only outlier row in the train-ticket pod inventory is ts-food-service-6bdb8b7ddb-m7p6z (0/1 READY, STATUS CrashLoopBackOff, RESTARTS 4, Last State Terminated/Reason Error/Exit Code 1); Deployment ts-food-service shows 0/1 AVAILABLE. Complaint side confirms the victim: caller ts-preserve-service error logs are flooded with 'Service Instance cannot be null' and 'getTickets failed', and a TCP probe on the port the ts-food-service Service itself declares (18856) returns Connection Failed from worker-01, worker-02 and worker-03. ts-food-service error l

### case-64

- **结论**：`app/ts-inside-payment-service` + `mysql_invalid_port` ｜ 标签 `app/ts-inside-payment-service` + `mysql_invalid_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.5 · steps 15 · tokens 275,007
- **raw 日志**：[results/1226_1328_tsm-v2-b117/raw/1226_1328_trainticket-runtime-64](../results/1226_1328_tsm-v2-b117/raw/1226_1328_trainticket-runtime-64/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert points at ts-inside-payment-service POST /api/v1/inside_pay_service/inside_payment returning HTTPError('503 Server Error'). Pod ts-inside-payment-service-5d5bd5c84d-5hfgx is 0/1 CrashLoopBackOff with 4 restarts, Last State Terminated Reason=Error Exit Code=1 (not OOM 137), pod event 'Warning BackOff: Back-off restarting failed container'. GetErrorLogs shows 'HikariPool-1 - Exception during pool initialization', 'com.mysql.cj.jdbc.exceptions.CommunicationsException: Communications link failure', 'Caused by: java.net.ConnectException: Connection refused', then 'Failed to initialize JPA Ent

### case-65

- **结论**：`app/ts-notification-service` + `mysql_invalid_port` ｜ 标签 `app/ts-notification-service` + `mysql_invalid_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.5556 · steps 19 · tokens 363,650
- **raw 日志**：[results/1226_1329_tsm-v2-b118/raw/1226_1329_trainticket-runtime-65](../results/1226_1329_tsm-v2-b118/raw/1226_1329_trainticket-runtime-65/)（ndjson / mcp.jsonl / meta）
- **摘要**：ts-notification-service pod is 0/1 CrashLoopBackOff (4 restarts, Last State Terminated Reason=Error ExitCode=1), the only outlier among 48 Running pods. GetErrorLogs shows startup failure: HikariPool-1 pool initialization failed with 'CommunicationsException: Communications link failure' and 'Caused by: java.net.ConnectException: Connection refused', then 'Application run failed' (Hibernate SessionFactory could not open JDBC connection). GetAppYAML shows the Deployment injects DB settings via envFrom secretRef 'ts-notification-mysql'; reading the Secret itself gives NOTIFICATION_MYSQL_HOST=tsd

### case-66

- **结论**：`app/ts-order-other-service` + `mysql_invalid_port` ｜ 标签 `app/ts-order-other-service` + `mysql_invalid_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4444 · steps 19 · tokens 287,550
- **raw 日志**：[results/1226_1329_tsm-v2-b118/raw/1226_1329_trainticket-runtime-66](../results/1226_1329_tsm-v2-b118/raw/1226_1329_trainticket-runtime-66/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: GetAlerts names entry ts-preserve-service POST /api/v1/preserveservice/preserve returning HTTPError 500 (66x); GetErrorLogs(ts-preserve-service) shows nested 500 from /api/v1/securityservice/securityConfigs/...; GetErrorLogs(ts-security-service) shows 'java.lang.IllegalArgumentException: Service Instance cannot be null' (null downstream instance). Pod inventory has exactly one outlier: ts-order-other-service-77f574b58b-gqrnq 0/1 CrashLoopBackOff RESTARTS 4, with pod events 'Warning BackOff: Back-off restarting failed container ts-order-other-service' and Last State Terminated Rea

### case-67

- **结论**：`app/ts-order-service` + `mysql_invalid_port` ｜ 标签 `app/ts-order-service` + `mysql_invalid_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4375 · steps 17 · tokens 217,066
- **raw 日志**：[results/1226_1330_tsm-v2-b119/raw/1226_1330_trainticket-runtime-67](../results/1226_1330_tsm-v2-b119/raw/1226_1330_trainticket-runtime-67/)（ndjson / mcp.jsonl / meta）
- **摘要**：全 namespace 唯一离群 Pod: ts-order-service-57d9f6ffbd-ptbwc 0/1 CrashLoopBackOff, Restarts 4, Last State Terminated/Error exit 1, 事件 'Back-off restarting failed container ts-order-service'. 其错误日志显示启动即失败: 'HikariPool-1 - Exception during pool initialization' -> 'com.mysql.cj.jdbc.exceptions.CommunicationsException: Communications link failure' -> 'Caused by: java.net.ConnectException: Connection refused' -> 'Application run failed'. 配置面: Deployment 通过 envFrom secretRef 'ts-order-mysql' 注入数据库地址，该 Secret 值为 ORDER_MYSQL_HOST=tsdb-mysql-leader, ORDER_MYSQL_PORT=34012; 但 Service 'tsdb-mysql-leader' 仅声明 

### case-68

- **结论**：`app/ts-payment-service` + `mysql_invalid_port` ｜ 标签 `app/ts-payment-service` + `mysql_invalid_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.5 · steps 17 · tokens 281,426
- **raw 日志**：[results/1226_1331_tsm-v2-b120/raw/1226_1331_trainticket-runtime-68](../results/1226_1331_tsm-v2-b120/raw/1226_1331_trainticket-runtime-68/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: alert on ts-inside-payment-service POST /api/v1/inside_pay_service/inside_payment returning HTTP 500; its error log repeats 'java.lang.IllegalArgumentException: Service Instance cannot be null' and GetServiceDependencies shows ts-payment-service as its downstream callee. Object layer: the only outlier in the pods listing is ts-payment-service-76d7d44b5b-2bvw2, 0/1 READY, STATUS CrashLoopBackOff, RESTARTS 4. Pod detail: State Waiting Reason CrashLoopBackOff, Last State Terminated Reason Error Exit Code 1 (not OOMKilled 137 / not 143), Events carry 'Warning BackOff Back-off restart

### case-69

- **结论**：`app/ts-price-service` + `mysql_invalid_port` ｜ 标签 `app/ts-price-service` + `mysql_invalid_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3529 · steps 18 · tokens 246,711
- **raw 日志**：[results/1226_1331_tsm-v2-b120/raw/1226_1331_trainticket-runtime-69](../results/1226_1331_tsm-v2-b120/raw/1226_1331_trainticket-runtime-69/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: alert on entry service ts-preserve-service POST /api/v1/preserveservice/preserve -> HTTPError('500 Server Error'), and its error logs show 70x '[preserve][Step 3][Check tickets num][Search For Trip Detail Information error] ... message: getTickets failed' plus 'InternalServerError: 500 ... path:"/api/v1/travelservice/trip_detail"'. Anchor: pods listing has exactly one outlier - ts-price-service-69f84bfbc4-qcf2l 0/1 CrashLoopBackOff with 4 restarts (all other 45 app pods 1/1 Running); pod detail shows Last State Terminated Reason=Error Exit Code=1 and event 'Warning BackOff Back-o

### case-70

- **结论**：`app/ts-route-service` + `mysql_invalid_port` ｜ 标签 `app/ts-route-service` + `mysql_invalid_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.6 · ECR 1 · EE 0.5 · steps 17 · tokens 269,276
- **raw 日志**：[results/1226_1332_tsm-v2-b121/raw/1226_1332_trainticket-runtime-70](../results/1226_1332_tsm-v2-b121/raw/1226_1332_trainticket-runtime-70/)（ndjson / mcp.jsonl / meta）
- **摘要**：Namespace train-ticket, symptom Partial Service Unreachability. Complaint side: connectivity probe to ts-route-service on its own Service-declared port 11178 returns 'Connection Failed' from worker-01/02/03. Pod inventory has exactly one outlier: ts-route-service-84fdb67598-pvp7g 0/1 CrashLoopBackOff (4 restarts); all other 40+ business pods are 1/1 Running. Pod sheet: Last State Terminated, Reason Error, Exit Code 1, Events show 'Warning BackOff  Back-off restarting failed container ts-route-service'. Error logs: 'com.mysql.cj.jdbc.exceptions.CommunicationsException: Communications link failu

### case-71

- **结论**：`app/ts-security-service` + `mysql_invalid_port` ｜ 标签 `app/ts-security-service` + `mysql_invalid_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4706 · steps 18 · tokens 272,657
- **raw 日志**：[results/1226_1334_tsm-v2-b122/raw/1226_1334_trainticket-runtime-71](../results/1226_1334_tsm-v2-b122/raw/1226_1334_trainticket-runtime-71/)（ndjson / mcp.jsonl / meta）
- **摘要**：Namespace train-ticket: only outlier pod is ts-security-service-64cb5fb74d-sjbz4 (0/1 CrashLoopBackOff, RESTARTS 4) while all other 45 business pods are 1/1 Running. Entry caller ts-preserve-service returns 109x 'java.lang.IllegalArgumentException: Service Instance cannot be null' (alert: POST /api/v1/preserveservice/preserve, 94 occurrences, HTTPError 500), and CheckServiceConnectivity on the Service's own declared port ts-security-service:11188 fails from worker-01/02/03. Pod detail: Last State Terminated Reason=Error Exit Code=1; pod Events plus namespace events show 'Warning BackOff Back-o

### case-72

- **结论**：`app/ts-station-food-service` + `mysql_invalid_port` ｜ 标签 `app/ts-station-food-service` + `mysql_invalid_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.6 · ECR 1 · EE 0.4211 · steps 20 · tokens 337,673
- **raw 日志**：[results/1226_1335_tsm-v2-b123/raw/1226_1335_trainticket-runtime-72](../results/1226_1335_tsm-v2-b123/raw/1226_1335_trainticket-runtime-72/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side first: alert shows HTTP 500 (78x); inventory listing names the single outlier pod ts-station-food-service-68497bf65b-d5ptz with READY 0/1, STATUS CrashLoopBackOff, RESTARTS 4 (all other 46 pods 1/1 Running). Connectivity probe on the Service's own declared port 18855 fails from worker-01/02/03, and the caller ts-food-service error log shows the downstream null-instance symptom 'java.lang.IllegalArgumentException: Service Instance cannot be null'. Pod detail shows Last State Terminated, Reason Error, Exit Code 1 (not 137 OOMKilled), Readiness False, and the mechanism event 'BackOff

### case-73

- **结论**：`app/ts-station-service` + `mysql_invalid_port` ｜ 标签 `app/ts-station-service` + `mysql_invalid_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3529 · steps 18 · tokens 397,633
- **raw 日志**：[results/1226_1335_tsm-v2-b123/raw/1226_1335_trainticket-runtime-73](../results/1226_1335_tsm-v2-b123/raw/1226_1335_trainticket-runtime-73/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: alert on ts-preserve-service POST /api/v1/preserveservice/preserve returning HTTPError('500 Server Error'), and GetErrorLogs(ts-preserve-service) shows 65x HttpServerErrorException 500 from path /api/v1/travelservice/trip_detail plus '[preserve][Step 3][Check tickets num][Search For Trip Detail Information error][TripId: G1237, message: getTickets failed]' - the chain ts-preserve-service -> ts-travel-service -> ts-station-service. Inventory outlier: the only non-healthy pod is ts-station-service-fd984464d-lbpfp (READY 0/1, STATUS CrashLoopBackOff, RESTARTS 4), all other ts-* pods

### case-74

- **结论**：`app/ts-train-food-service` + `mysql_invalid_port` ｜ 标签 `app/ts-train-food-service` + `mysql_invalid_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4118 · steps 18 · tokens 280,241
- **raw 日志**：[results/1226_1336_tsm-v2-b124/raw/1226_1336_trainticket-runtime-74](../results/1226_1336_tsm-v2-b124/raw/1226_1336_trainticket-runtime-74/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side: pods listing outlier ts-train-food-service-54754ff6f6-phsqh 0/1 CrashLoopBackOff RESTARTS 4; caller ts-food-service GetErrorLogs shows 'Service Instance cannot be null'; CheckServiceConnectivity(ts-train-food-service, 19999) Connection Failed on worker-01/02/03. Workload: pod Last State Terminated Reason Error Exit Code 1 (not OOMKilled); events show Normal Scheduled/Pulled/Created/Started plus only 'Warning BackOff - Back-off restarting failed container ts-train-food-service'. Mechanism: container logs show HikariPool-1 Exception during pool initialization -> CommunicationsExcept

### case-75

- **结论**：`app/ts-train-service` + `mysql_invalid_port` ｜ 标签 `app/ts-train-service` + `mysql_invalid_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4375 · steps 17 · tokens 349,638
- **raw 日志**：[results/1226_1336_tsm-v2-b124/raw/1226_1336_trainticket-runtime-75](../results/1226_1336_tsm-v2-b124/raw/1226_1336_trainticket-runtime-75/)（ndjson / mcp.jsonl / meta）
- **摘要**：Partial unreachability traced to a single workload. Caller side: alert entry ts-preserve-service POST /api/v1/preserveservice/preserve 63x HTTPError('500 Server Error'); GetErrorLogs(ts-preserve-service) shows 'HttpServerErrorException$InternalServerError: 500 ... path:/api/v1/travelservice/trip_detail' (67x) and '[preserve][Step 3][Check tickets num][Search For Trip Detail Information error][TripId: G1236, message: getTickets failed]', i.e. the preserve->travel->train chain is broken. Connectivity probe on the port the Service declares: CheckServiceConnectivity(ts-train-service, 14567) => Con

### case-76

- **结论**：`app/ts-travel2-service` + `mysql_invalid_port` ｜ 标签 `app/ts-travel2-service` + `mysql_invalid_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3684 · steps 20 · tokens 374,432
- **raw 日志**：[results/1226_1337_tsm-v2-b125/raw/1226_1337_trainticket-runtime-76](../results/1226_1337_tsm-v2-b125/raw/1226_1337_trainticket-runtime-76/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods inventory shows a single outlier: ts-travel2-service-c56664fd-f7ddw 0/1 CrashLoopBackOff (RESTARTS 4), every other workload 1/1 Running; deployment ts-travel2-service reports 0/1 AVAILABLE. Connectivity probe on the port its own Service declares (16346) fails from worker-01/02/03. First-level error logs of ts-travel2-service show 'HikariPool-1 - Exception during pool initialization', 'com.mysql.cj.jdbc.exceptions.CommunicationsException: Communications link failure', 'Caused by: java.net.ConnectException: Connection refused (Connection refused)', 'Failed to initialize JPA EntityManagerFac

### case-77

- **结论**：`app/ts-travel-service` + `mysql_invalid_port` ｜ 标签 `app/ts-travel-service` + `mysql_invalid_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3684 · steps 20 · tokens 494,704
- **raw 日志**：[results/1226_1339_tsm-v2-b126/raw/1226_1339_trainticket-runtime-77](../results/1226_1339_tsm-v2-b126/raw/1226_1339_trainticket-runtime-77/)（ndjson / mcp.jsonl / meta）
- **摘要**：Partial unreachability enters at ts-preserve-service (POST /api/v1/preserveservice/preserve -> 500) whose error log shows 'java.lang.IllegalArgumentException: Service Instance cannot be null' (a null Nacos instance = downstream callee symptom). Connectivity probe to ts-travel-service:12346 (the port its own Service declares) fails on worker-01/02/03. Inventory shows the single outlier pod ts-travel-service-55fd6fc94d-dlhf4: READY 0/1, STATUS CrashLoopBackOff, RESTARTS 4, with Events 'Warning BackOff Back-off restarting failed container' and container Last State Terminated Reason=Error ExitCode

### case-78

- **结论**：`app/ts-user-service` + `mysql_invalid_port` ｜ 标签 `app/ts-user-service` + `mysql_invalid_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.5294 · steps 18 · tokens 283,086
- **raw 日志**：[results/1226_1339_tsm-v2-b126/raw/1226_1339_trainticket-runtime-78](../results/1226_1339_tsm-v2-b126/raw/1226_1339_trainticket-runtime-78/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry side: alert points to entry_service ts-preserve-service (POST /api/v1/preserveservice/preserve, HTTPError('500 Server Error'), 4 occurrences) and its error log shows 'getTickets failed' plus 'java.lang.IllegalArgumentException: Service Instance cannot be null' — a downstream-callee unreachability symptom. Pod inventory shows exactly one outlier: ts-user-service-b795844f6-v5kft 0/1 CrashLoopBackOff, RESTARTS 4 (all other 44 pods 1/1 Running). Pod detail: Last State Terminated, Reason Error, Exit Code 1, Restart Count 4; Warning event 'BackOff ... Back-off restarting failed container ts-us

### case-79

- **结论**：`app/ts-assurance-service` + `service_sidecar_port_conflict` ｜ 标签 `app/ts-assurance-service` + `service_sidecar_port_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.6667 · ECR 1 · EE 0.2727 · steps 12 · tokens 246,785
- **raw 日志**：[results/1226_1340_tsm-v2-b127/raw/1226_1340_trainticket-runtime-79](../results/1226_1340_tsm-v2-b127/raw/1226_1340_trainticket-runtime-79/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side: GetAlerts flags ts-assurance-service GET /api/v1/assuranceservice/assurances/types returning HTTPError('503 Server Error: Service Unavailable') x15; the Service ts-assurance-service declares port 18888 / targetPort 18888. Workload outlier: the only off-baseline pod is ts-assurance-service-5df4cbbdc-5wkbb, READY 1/2, Running, RESTARTS 4. Pod describe shows container 'ts-assurance-service' Ready=False, Restart Count 4, Last State Terminated reason Error exit code 1, while container 'istio-proxy' is Running/Ready with Restart Count 0 (no OOMKilled 137, no probe kill). First-level err

### case-80

- **结论**：`app/ts-basic-service` + `service_sidecar_port_conflict` ｜ 标签 `app/ts-basic-service` + `service_sidecar_port_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2667 · steps 16 · tokens 392,914
- **raw 日志**：[results/1226_1341_tsm-v2-b128/raw/1226_1341_trainticket-runtime-80](../results/1226_1341_tsm-v2-b128/raw/1226_1341_trainticket-runtime-80/)（ndjson / mcp.jsonl / meta）
- **摘要**：Outlier pod ts-basic-service-664d46695c-v75jc (worker-01) is 1/2 CrashLoopBackOff with 4 restarts while all 45 other pods are Running. Connectivity to ts-basic-service on its Service-declared port 15680 fails from worker-01/02/03 and the ts-basic-service Endpoints object is empty, so callers (ts-gateway-service, ts-preserve-service, ts-travel-service...) get 500s. Pod last termination: Reason=Error, Exit Code=1 (not OOMKilled 137/SIGTERM 143) and no liveness probe exists. App error log: 'PortInUseException: Port 15680 is already in use' / 'Web server failed to start. Port 15680 was already in 

### case-81

- **结论**：`app/ts-cancel-service` + `service_sidecar_port_conflict` ｜ 标签 `app/ts-cancel-service` + `service_sidecar_port_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.6667 · ECR 1 · EE 0.2308 · steps 14 · tokens 298,943
- **raw 日志**：[results/1226_1342_tsm-v2-b129/raw/1226_1342_trainticket-runtime-81](../results/1226_1342_tsm-v2-b129/raw/1226_1342_trainticket-runtime-81/)（ndjson / mcp.jsonl / meta）
- **摘要**：Complaint side: alert reports 32x HTTP 503 on ts-cancel-service cancel API; its Service (port 18885 -> targetPort 18885, selector app=ts-cancel-service) has EMPTY endpoints. Outlier pod ts-cancel-service-7f57f4856f-thzp5 is READY 1/2 with 3 restarts while all other pods are 2/2 Running 0 restarts. GetErrorLogs on ts-cancel-service shows first-hand evidence: 'PortInUseException: Port 18885 is already in use' and 'APPLICATION FAILED TO START' (app container Last State Terminated, Reason Error, Exit Code 1, Ready False). Events surface: 'Warning BackOff: Back-off restarting failed container ts-ca

### case-82

- **结论**：`app/ts-contacts-service` + `service_sidecar_port_conflict` ｜ 标签 `app/ts-contacts-service` + `service_sidecar_port_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.6667 · ECR 1 · EE 0.2143 · steps 15 · tokens 348,669
- **raw 日志**：[results/1226_1342_tsm-v2-b129/raw/1226_1342_trainticket-runtime-82](../results/1226_1342_tsm-v2-b129/raw/1226_1342_trainticket-runtime-82/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts on ts-contacts-service (503 Service Unavailable, 20+20 occurrences) led to the callee: CheckServiceConnectivity(ts-contacts-service, 12347 - the port declared by its Service spec) failed from all three worker nodes and the Service's endpoints list is empty. The only outlier pod is ts-contacts-service-7946b749bf-m8ps8 (1/2 CrashLoopBackOff, Restart Count 2, last state Terminated Reason Error Exit Code 1) on worker-01. Application error logs state verbatim: 'PortInUseException: Port 12347 is already in use' and 'Web server failed to start. Port 12347 was already in use.' The Deployment ma

### case-83

- **结论**：`app/ts-food-service` + `service_sidecar_port_conflict` ｜ 标签 `app/ts-food-service` + `service_sidecar_port_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 320,698
- **raw 日志**：[results/1226_1344_tsm-v2-b130/raw/1226_1344_trainticket-runtime-83](../results/1226_1344_tsm-v2-b130/raw/1226_1344_trainticket-runtime-83/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side: ts-preserve-service error logs show 'java.lang.IllegalArgumentException: Service Instance cannot be null' on Create ticket order (500), and ts-preserve-service calls ts-food-service. Inventory outlier: pod ts-food-service-5744cc6666-5gs7t READY 1/2, RESTARTS 4 (78s ago), the only failing pod. Pod sheet: container ts-food-service Last State Terminated Reason Error Exit Code 1, Ready False, event 'Warning BackOff Back-off restarting failed container ts-food-service'; previous container log: 'Failed to start bean webServerStartStop; PortInUseException: Port 18856 is already in use'. 

### case-84

- **结论**：`app/ts-gateway-service` + `service_sidecar_port_conflict` ｜ 标签 `app/ts-gateway-service` + `service_sidecar_port_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 303,661
- **raw 日志**：[results/1226_1344_tsm-v2-b130/raw/1226_1344_trainticket-runtime-84](../results/1226_1344_tsm-v2-b130/raw/1226_1344_trainticket-runtime-84/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert: POST /api/v1/users/login (entry ts-auth-service) returns 503 Service Unavailable x30. Direct TCP probe of ts-auth-service:12340 (the port its own Service declares) succeeds from worker-01/02/03, and ts-auth-service has no error logs -> backend is healthy, the break is at the front-door gateway. Pod inventory shows the single outlier ts-gateway-service-7d97d56b56-6wwkf 1/2 CrashLoopBackOff RESTARTS 4; all other 47 pods are 2/2 Running. Pod describe: container ts-gateway-service Last State Terminated Reason Error Exit Code 1; events 'Warning BackOff Back-off restarting failed container ts

### case-85

- **结论**：`app/ts-inside-payment-service` + `service_sidecar_port_conflict` ｜ 标签 `app/ts-inside-payment-service` + `service_sidecar_port_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.6667 · ECR 1 · EE 0.25 · steps 13 · tokens 325,545
- **raw 日志**：[results/1226_1345_tsm-v2-b131/raw/1226_1345_trainticket-runtime-85](../results/1226_1345_tsm-v2-b131/raw/1226_1345_trainticket-runtime-85/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert: POST /api/v1/inside_pay_service/inside_payment on ts-inside-payment-service returns 503 Service Unavailable (20 occurrences). Pod ts-inside-payment-service-6db9d96587-s6459 is the only outlier: READY 1/2, RESTARTS 4, container ts-inside-payment-service Terminated Reason=Error Exit Code=1. GetErrorLogs shows the mechanism: 'PortInUseException: Port 18673 is already in use' (Failed to start bean webServerStartStop). Pod Events: 'Warning BackOff - Back-off restarting failed container ts-inside-payment-service'. The Pod runs an Istio sidecar istio-proxy whose env PROXY_CONFIG contains "stat

### case-86

- **结论**：`app/ts-order-service` + `service_sidecar_port_conflict` ｜ 标签 `app/ts-order-service` + `service_sidecar_port_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.6667 · ECR 1 · EE 0.2308 · steps 14 · tokens 335,719
- **raw 日志**：[results/1226_1346_tsm-v2-b132/raw/1226_1346_trainticket-runtime-86](../results/1226_1346_tsm-v2-b132/raw/1226_1346_trainticket-runtime-86/)（ndjson / mcp.jsonl / meta）
- **摘要**：Only ts-order-service is abnormal in namespace train-ticket: pod ts-order-service-64776c8b87-5qf8p is 1/2 Running with RESTARTS 4, container ts-order-service Ready=False, Last State Terminated Reason Error Exit Code 1, event Warning BackOff restarting failed container ts-order-service. Its first-level error log shows 'Failed to start bean webServerStartStop ... PortInUseException: Port 12031 is already in use', and TCP connectivity to the Service's own declared port 12031 failed from all three workers, matching the 503 alerts on /api/v1/orderservice/order/refresh. The config closes it: the pod

### case-87

- **结论**：`app/ts-payment-service` + `service_sidecar_port_conflict` ｜ 标签 `app/ts-payment-service` + `service_sidecar_port_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3125 · steps 17 · tokens 351,201
- **raw 日志**：[results/1226_1346_tsm-v2-b132/raw/1226_1346_trainticket-runtime-87](../results/1226_1346_tsm-v2-b132/raw/1226_1346_trainticket-runtime-87/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: alert on POST /api/v1/inside_pay_service/inside_payment returning HTTP 500 from entry service ts-inside-payment-service, whose error log shows IllegalArgumentException: Service Instance cannot be null (no ready load-balancer instance); GetServiceDependencies confirms it calls ts-payment-service. Workload scan: the only outlier pod is ts-payment-service-6cbd66f447-ks5sb (1/2 Ready, STATUS Error, RESTARTS 4); container ts-payment-service is Terminated with Reason Error / Exit Code 1 (not 137 OOMKilled, not 143 SIGTERM) and events show Warning BackOff 'Back-off restarting failed con

### case-88

- **结论**：`app/ts-preserve-service` + `service_sidecar_port_conflict` ｜ 标签 `app/ts-preserve-service` + `service_sidecar_port_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 201,386
- **raw 日志**：[results/1226_1348_tsm-v2-b133/raw/1226_1348_trainticket-runtime-88](../results/1226_1348_tsm-v2-b133/raw/1226_1348_trainticket-runtime-88/)（ndjson / mcp.jsonl / meta）
- **摘要**：入口侧告警指向 ts-preserve-service（POST /api/v1/preserveservice/preserve 20 次 503）；namespaces 唯一的离群 Pod 是 ts-preserve-service-d9d44bb7c-vctxl（1/2, CrashLoopBackOff, RESTARTS 4, worker-03），主容器 Last State Terminated/Reason Error/Exit Code 1，事件为 'Warning BackOff Back-off restarting failed container ts-preserve-service'。GetErrorLogs(ts-preserve-service) 给出机制原文：'PortInUseException: Port 14568 is already in use' 与 'Web Application FAILED TO START / Web server failed to start. Port 14568 was already in use.'。配置面确认：Deployment 注解 proxy.istio.io/config: '{ "statusPort": 14568 }' 使 istio 边车占用 14568，而业务容器 contai

### case-89

- **结论**：`app/ts-price-service` + `service_sidecar_port_conflict` ｜ 标签 `app/ts-price-service` + `service_sidecar_port_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2353 · steps 18 · tokens 363,433
- **raw 日志**：[results/1226_1348_tsm-v2-b133/raw/1226_1348_trainticket-runtime-89](../results/1226_1348_tsm-v2-b133/raw/1226_1348_trainticket-runtime-89/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod ts-price-service-58cd9cbd76-jft7k is the only outlier (READY 1/2, RESTARTS 4): container ts-price-service last state Terminated Reason=Error ExitCode=1 with event 'BackOff restarting failed container ts-price-service'. Its logs show 'APPLICATION FAILED TO START … Web server failed to start. Port 16579 was already in use' / PortInUseException, while the istio-proxy sidecar in the same pod logs 'Apply proxy config from annotation { statusPort: 16579 }' and 'Opening status port 16579'. GetAppYAML(ts-price-service) confirms the collision: annotation proxy.istio.io/config '{ "statusPort": 16579

### case-90

- **结论**：`app/ts-route-service` + `service_sidecar_port_conflict` ｜ 标签 `app/ts-route-service` + `service_sidecar_port_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 315,532
- **raw 日志**：[results/1226_1351_tsm-v2-b135/raw/1226_1351_trainticket-runtime-90](../results/1226_1351_tsm-v2-b135/raw/1226_1351_trainticket-runtime-90/)（ndjson / mcp.jsonl / meta）
- **摘要**：Isolated outlier in the namespace pod inventory: ts-route-service-66696fb9bd-8fg55 is 1/2 READY with RESTARTS 4 while all other 50+ pods are 2/2 Running with 0 restarts. Complaint side: ts-preserve-service error logs show 21x HttpServerErrorException 500 on path '/api/v1/travelservice/trip_detail' and alerts report 11 failures of POST /api/v1/preserveservice/preserve; ts-travel-service calls ts-route-service. Pod detail: app container ts-route-service Last State Terminated, Reason Error, Exit Code 1, Ready False; its declared containerPort is 11178 and readinessProbe tcpSocket 11178, while the

### case-91

- **结论**：`app/ts-seat-service` + `service_sidecar_port_conflict` ｜ 标签 `app/ts-seat-service` + `service_sidecar_port_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.6667 · ECR 1 · EE 0.25 · steps 13 · tokens 304,892
- **raw 日志**：[results/1226_1351_tsm-v2-b135/raw/1226_1351_trainticket-runtime-91](../results/1226_1351_tsm-v2-b135/raw/1226_1351_trainticket-runtime-91/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: alerts report 10x HTTP 500 on ts-preserve-service POST /api/v1/preserveservice/preserve; its error log shows 'HttpServerErrorException$InternalServerError: 500 ... "path":"/api/v1/travelservice/trip_detail"' and ts-travel-service logs 'java.lang.IllegalArgumentException: Service Instance cannot be null' - the call chain ts-preserve/ts-travel -> ts-seat-service is broken. Workload listing shows exactly one outlier: ts-seat-service-74c885bd58-48kmm 1/2 CrashLoopBackOff, 4 restarts (all other pods 2/2 Running 0 restarts). Pod sheet: container ts-seat-service Last State Terminated, R

### case-92

- **结论**：`app/ts-security-service` + `service_sidecar_port_conflict` ｜ 标签 `app/ts-security-service` + `service_sidecar_port_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2857 · steps 15 · tokens 333,983
- **raw 日志**：[results/1226_1352_tsm-v2-b136/raw/1226_1352_trainticket-runtime-92](../results/1226_1352_tsm-v2-b136/raw/1226_1352_trainticket-runtime-92/)（ndjson / mcp.jsonl / meta）
- **摘要**：ts-security-service is unavailable: endpoints/ts-security-service has no ready addresses and CheckServiceConnectivity(ts-security-service:11188) fails from worker-01/02/03. The sole outlier pod ts-security-service-6b55fdd59-99nzl is READY 1/2 with RESTARTS 4 and Last State Terminated Reason Error Exit Code 1 (not OOMKilled 137); its events carry 'Warning BackOff Back-off restarting failed container ts-security-service'. Error logs give the mechanism: 'org.springframework.boot.web.server.PortInUseException: Port 11188 is already in use' -> 'APPLICATION FAILED TO START: Web server failed to star

### case-93

- **结论**：`app/ts-station-service` + `service_sidecar_port_conflict` ｜ 标签 `app/ts-station-service` + `service_sidecar_port_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2 · steps 16 · tokens 363,609
- **raw 日志**：[results/1226_1352_tsm-v2-b136/raw/1226_1352_trainticket-runtime-93](../results/1226_1352_tsm-v2-b136/raw/1226_1352_trainticket-runtime-93/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod ts-station-service-5ffd899745-qgmd6 is the sole outlier (READY 1/2, RESTARTS 4, Ready=False). DescribeResource(pod) shows business container Last State Terminated Reason=Error Exit Code=1 (not OOM 137), event 'Warning BackOff Back-off restarting failed container ts-station-service', and pod template annotation proxy.istio.io/config: '{ "statusPort": 12345 }' while the app declares containerPort 12345. GetErrorLogs(ts-station-service) gives the mechanism verbatim: 'org.springframework.boot.web.server.PortInUseException: Port 12345 is already in use' and 'APPLICATION FAILED TO START / Web se

### case-94

- **结论**：`app/ts-train-service` + `service_sidecar_port_conflict` ｜ 标签 `app/ts-train-service` + `service_sidecar_port_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2222 · steps 19 · tokens 547,535
- **raw 日志**：[results/1226_1353_tsm-v2-b137/raw/1226_1353_trainticket-runtime-94](../results/1226_1353_tsm-v2-b137/raw/1226_1353_trainticket-runtime-94/)（ndjson / mcp.jsonl / meta）
- **摘要**：Chain: alerts on ts-preserve-service (500 on /api/v1/travelservice/trip_detail) -> ts-travel-service (500 on /api/v1/basicservice/basic/travel) -> ts-basic-service throwing 'java.lang.IllegalArgumentException: Service Instance cannot be null' (a downstream-callee symptom, not its own defect). Pruned pods listing shows the only outlier: ts-train-service-54dc44c8b9-wsb6b 1/2 Running, RESTARTS 4; pod sheet shows container ts-train-service Terminated Reason Error Exit Code 1 (not OOMKilled 137, not SIGTERM 143) with 4 restarts, Ready False, and Warning BackOff 'Back-off restarting failed container

### case-95

- **结论**：`app/ts-travel-service` + `service_sidecar_port_conflict` ｜ 标签 `app/ts-travel-service` + `service_sidecar_port_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.6667 · ECR 1 · EE 0.2308 · steps 14 · tokens 323,609
- **raw 日志**：[results/1226_1355_tsm-v2-b138/raw/1226_1355_trainticket-runtime-95](../results/1226_1355_tsm-v2-b138/raw/1226_1355_trainticket-runtime-95/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: alert shows ts-travel-service trips/left returning 503 Service Unavailable (18 occurrences); Service ts-travel-service declares port 12346 and CheckServiceConnectivity(ts-travel-service,12346) fails from all three nodes. Error logs of ts-travel-service show the app container dies at startup: 'Failed to start bean webServerStartStop; nested exception is org.springframework.boot.web.server.PortInUseException: Port 12346 is already in use'. Workload: only outlier in the pods listing is ts-travel-service-795b58f7cd-rknnk (READY 1/2, RESTARTS 4); it is Ready=False with app container L

### case-96

- **结论**：`app/ts-user-service` + `service_sidecar_port_conflict` ｜ 标签 `app/ts-user-service` + `service_sidecar_port_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 244,887
- **raw 日志**：[results/1226_1355_tsm-v2-b138/raw/1226_1355_trainticket-runtime-96](../results/1226_1355_tsm-v2-b138/raw/1226_1355_trainticket-runtime-96/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: ts-gateway-service has no error logs, but GetAlerts reports ts-preserve-service (an upstream caller of ts-user-service) returning 500 on /api/v1/preserveservice/preserve; GetServiceDependencies(ts-user-service) lists callers gateway/preserve/preserve-other/cancel; active TCP probe on the Service-declared port 12342 fails from worker-01, worker-02 and worker-03. Pod inventory shows the single outlier ts-user-service-57d8854584-gnftk 1/2 Running with 4 restarts (83s ago) while all other pods are 2/2 with 0 restarts. Pod detail: container ts-user-service Last State Terminated, Reaso

