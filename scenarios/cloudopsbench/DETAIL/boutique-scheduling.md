# 评测明细 · boutique/scheduling — cloudopsbench

> 本家族已跑 **164/164** 题：JRA ✅162 ❌2 ｜ 证据链全闭 161 ｜ token 中位 163,941 ｜ 生成 2026-12-26T07:24:07.028Z
> 总账（覆盖度 / 汇总 / 索引）见 [../DETAIL.md](../DETAIL.md)；口径与列义同总账。

## 逐题校验表

| 案例 | CA | FA | JRA | MC | EOC | ECR | EE | steps | tokens | RAR | inv | 轮次 | 备注 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1](#case-1) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 11 | 134,219 | 0 | 0 | 1226_1042_tsm-v2-b1 | 全对·链闭 |
| [2](#case-2) | 1 | 1 | 1 | 0.6667 | 0.6667 | 0 | 0.1538 | 14 | 141,556 | 0 | 0 | 1226_1339_tsm-v2-b126 | 结果对·链未闭 |
| [3](#case-3) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4167 | 13 | 74,781 | 0 | 0 | 1226_1348_tsm-v2-b133 | 全对·链闭 |
| [4](#case-4) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 161,274 | 0 | 0 | 1226_1356_tsm-v2-b139 | 全对·链闭 |
| [5](#case-5) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2667 | 16 | 176,962 | 0 | 0 | 1226_1359_tsm-v2-b141 | 全对·链闭 |
| [6](#case-6) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 139,953 | 0 | 0 | 1226_1403_tsm-v2-b144 | 全对·链闭 |
| [7](#case-7) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 133,583 | 0 | 0 | 1226_1406_tsm-v2-b146 | 全对·链闭 |
| [8](#case-8) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3125 | 17 | 188,690 | 0 | 0 | 1226_1410_tsm-v2-b148 | 全对·链闭 |
| [9](#case-9) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 131,991 | 0 | 0 | 1226_1412_tsm-v2-b150 | 全对·链闭 |
| [10](#case-10) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 205,355 | 0 | 0 | 1226_1507_tsm-v2-fix1 | 全对·链闭 |
| [11](#case-11) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1765 | 18 | 200,345 | 0 | 0 | 1226_1126_tsm-v2-b30 | 全对·链闭 |
| [12](#case-12) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1579 | 20 | 235,637 | 0 | 0 | 1226_1202_tsm-v2-b57 | 全对·链闭 |
| [13](#case-13) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 128,467 | 0 | 0 | 1226_1233_tsm-v2-b80 | 全对·链闭 |
| [14](#case-14) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 155,149 | 0 | 0 | 1226_1307_tsm-v2-b100 | 全对·链闭 |
| [15](#case-15) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 136,381 | 0 | 0 | 1226_1323_tsm-v2-b113 | 全对·链闭 |
| [16](#case-16) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2 | 16 | 170,520 | 0 | 0 | 1226_1332_tsm-v2-b121 | 全对·链闭 |
| [17](#case-17) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 201,736 | 0 | 0 | 1226_1511_tsm-v2-fix4 | 全对·链闭 |
| [18](#case-18) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3077 | 14 | 149,903 | 0 | 0 | 1226_1337_tsm-v2-b125 | 全对·链闭 |
| [19](#case-19) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2857 | 15 | 156,407 | 0 | 0 | 1226_1339_tsm-v2-b126 | 全对·链闭 |
| [20](#case-20) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4 | 11 | 107,211 | 0 | 0 | 1226_1340_tsm-v2-b127 | 全对·链闭 |
| [21](#case-21) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4167 | 13 | 136,338 | 0 | 0 | 1226_1341_tsm-v2-b128 | 全对·链闭 |
| [22](#case-22) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 13 | 109,697 | 0 | 0 | 1226_1341_tsm-v2-b128 | 全对·链闭 |
| [23](#case-23) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 17 | 158,653 | 0 | 0 | 1226_1342_tsm-v2-b129 | 全对·链闭 |
| [24](#case-24) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2667 | 16 | 180,213 | 0 | 0 | 1226_1342_tsm-v2-b129 | 全对·链闭 |
| [25](#case-25) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3125 | 17 | 179,742 | 0 | 0 | 1226_1344_tsm-v2-b130 | 全对·链闭 |
| [26](#case-26) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 19 | 183,738 | 0 | 0 | 1226_1345_tsm-v2-b131 | 全对·链闭 |
| [27](#case-27) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 16 | 178,240 | 0 | 0 | 1226_1345_tsm-v2-b131 | 全对·链闭 |
| [28](#case-28) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2353 | 18 | 162,461 | 0 | 0 | 1226_1346_tsm-v2-b132 | 全对·链闭 |
| [29](#case-29) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2353 | 18 | 186,662 | 0 | 0 | 1226_1346_tsm-v2-b132 | 全对·链闭 |
| [30](#case-30) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2222 | 19 | 195,480 | 0 | 0 | 1226_1349_tsm-v2-b134 | 全对·链闭 |
| [31](#case-31) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3077 | 14 | 162,374 | 0 | 0 | 1226_1349_tsm-v2-b134 | 全对·链闭 |
| [32](#case-32) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2222 | 19 | 192,098 | 0 | 0 | 1226_1351_tsm-v2-b135 | 全对·链闭 |
| [33](#case-33) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2941 | 18 | 188,627 | 0 | 0 | 1226_1351_tsm-v2-b135 | 全对·链闭 |
| [34](#case-34) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3077 | 14 | 190,959 | 0 | 0 | 1226_1352_tsm-v2-b136 | 全对·链闭 |
| [35](#case-35) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3636 | 12 | 134,515 | 0 | 0 | 1226_1353_tsm-v2-b137 | 全对·链闭 |
| [36](#case-36) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 13 | 133,742 | 0 | 0 | 1226_1353_tsm-v2-b137 | 全对·链闭 |
| [37](#case-37) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4545 | 12 | 130,321 | 0 | 0 | 1226_1355_tsm-v2-b138 | 全对·链闭 |
| [38](#case-38) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3636 | 12 | 129,765 | 0 | 0 | 1226_1355_tsm-v2-b138 | 全对·链闭 |
| [39](#case-39) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 17 | 172,495 | 0 | 0 | 1226_1356_tsm-v2-b139 | 全对·链闭 |
| [40](#case-40) | 0 | 0 | 0 | 1 | 1 | 1 | 0.2727 | 11 | 108,525 | 0 | 0 | 1226_1356_tsm-v2-b139 | 错误: unparsed_final_answer |
| [41](#case-41) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2857 | 15 | 136,050 | 0 | 0 | 1226_1357_tsm-v2-b140 | 全对·链闭 |
| [42](#case-42) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2667 | 16 | 156,276 | 0 | 0 | 1226_1357_tsm-v2-b140 | 全对·链闭 |
| [43](#case-43) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 13 | 134,432 | 0 | 0 | 1226_1357_tsm-v2-b140 | 全对·链闭 |
| [44](#case-44) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2222 | 19 | 166,011 | 0 | 0 | 1226_1357_tsm-v2-b140 | 全对·链闭 |
| [45](#case-45) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 17 | 144,377 | 0 | 0 | 1226_1357_tsm-v2-b140 | 全对·链闭 |
| [46](#case-46) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 13 | 136,620 | 0 | 0 | 1226_1359_tsm-v2-b141 | 全对·链闭 |
| [47](#case-47) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3846 | 14 | 139,749 | 0 | 0 | 1226_1359_tsm-v2-b141 | 全对·链闭 |
| [48](#case-48) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 17 | 187,252 | 0 | 0 | 1226_1359_tsm-v2-b141 | 全对·链闭 |
| [49](#case-49) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2353 | 18 | 157,876 | 0 | 0 | 1226_1359_tsm-v2-b141 | 全对·链闭 |
| [50](#case-50) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 17 | 192,404 | 0 | 0 | 1226_1400_tsm-v2-b142 | 全对·链闭 |
| [51](#case-51) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2105 | 20 | 224,183 | 0 | 0 | 1226_1400_tsm-v2-b142 | 全对·链闭 |
| [52](#case-52) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2667 | 16 | 180,970 | 0 | 0 | 1226_1400_tsm-v2-b142 | 全对·链闭 |
| [53](#case-53) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3158 | 20 | 222,977 | 0 | 0 | 1226_1400_tsm-v2-b142 | 全对·链闭 |
| [54](#case-54) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2857 | 22 | 202,209 | 0 | 0 | 1226_1400_tsm-v2-b142 | 全对·链闭 |
| [55](#case-55) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 172,919 | 0 | 0 | 1226_1401_tsm-v2-b143 | 全对·链闭 |
| [56](#case-56) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 13 | 138,344 | 0 | 0 | 1226_1510_tsm-v2-fix3 | 全对·链闭 |
| [57](#case-57) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 16 | 168,278 | 0 | 0 | 1226_1401_tsm-v2-b143 | 全对·链闭 |
| [58](#case-58) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 17 | 208,464 | 0 | 0 | 1226_1401_tsm-v2-b143 | 全对·链闭 |
| [59](#case-59) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1818 | 23 | 241,751 | 0 | 0 | 1226_1401_tsm-v2-b143 | 全对·链闭 |
| [60](#case-60) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2667 | 16 | 185,312 | 0 | 0 | 1226_1403_tsm-v2-b144 | 全对·链闭 |
| [61](#case-61) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2857 | 15 | 187,281 | 0 | 0 | 1226_1403_tsm-v2-b144 | 全对·链闭 |
| [62](#case-62) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 17 | 194,289 | 0 | 0 | 1226_1403_tsm-v2-b144 | 全对·链闭 |
| [63](#case-63) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 17 | 199,269 | 0 | 0 | 1226_1403_tsm-v2-b144 | 全对·链闭 |
| [64](#case-64) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3077 | 14 | 173,371 | 0 | 0 | 1226_1405_tsm-v2-b145 | 全对·链闭 |
| [65](#case-65) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3125 | 17 | 156,780 | 0 | 0 | 1226_1521_tsm-v2-fix6 | 全对·链闭 |
| [66](#case-66) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1818 | 23 | 339,028 | 0 | 0 | 1226_1509_tsm-v2-fix2 | 全对·链闭 |
| [67](#case-67) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4444 | 10 | 133,103 | 0 | 0 | 1226_1510_tsm-v2-fix3 | 全对·链闭 |
| [68](#case-68) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2857 | 15 | 188,477 | 0 | 0 | 1226_1405_tsm-v2-b145 | 全对·链闭 |
| [69](#case-69) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4 | 11 | 90,355 | 0 | 0 | 1226_1521_tsm-v2-fix6 | 全对·链闭 |
| [70](#case-70) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2667 | 16 | 172,313 | 0 | 0 | 1226_1511_tsm-v2-fix4 | 全对·链闭 |
| [71](#case-71) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3636 | 12 | 164,575 | 0 | 0 | 1226_1511_tsm-v2-fix4 | 全对·链闭 |
| [72](#case-72) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 17 | 229,072 | 0 | 0 | 1226_1406_tsm-v2-b146 | 全对·链闭 |
| [73](#case-73) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2353 | 18 | 237,304 | 0 | 0 | 1226_1408_tsm-v2-b147 | 全对·链闭 |
| [74](#case-74) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3125 | 17 | 178,269 | 0 | 0 | 1226_1408_tsm-v2-b147 | 全对·链闭 |
| [75](#case-75) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2857 | 15 | 127,496 | 0 | 0 | 1226_1408_tsm-v2-b147 | 全对·链闭 |
| [76](#case-76) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3846 | 14 | 159,878 | 0 | 0 | 1226_1408_tsm-v2-b147 | 全对·链闭 |
| [77](#case-77) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2857 | 15 | 155,541 | 0 | 0 | 1226_1408_tsm-v2-b147 | 全对·链闭 |
| [78](#case-78) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2778 | 19 | 214,498 | 0 | 0 | 1226_1410_tsm-v2-b148 | 全对·链闭 |
| [79](#case-79) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3077 | 14 | 156,677 | 0 | 0 | 1226_1410_tsm-v2-b148 | 全对·链闭 |
| [80](#case-80) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 200,671 | 0 | 0 | 1226_1410_tsm-v2-b148 | 全对·链闭 |
| [81](#case-81) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 135,290 | 0 | 0 | 1226_1410_tsm-v2-b148 | 全对·链闭 |
| [82](#case-82) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1765 | 18 | 205,332 | 0 | 0 | 1226_1411_tsm-v2-b149 | 全对·链闭 |
| [83](#case-83) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2 | 16 | 173,398 | 0 | 0 | 1226_1411_tsm-v2-b149 | 全对·链闭 |
| [84](#case-84) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 97,127 | 0 | 0 | 1226_1521_tsm-v2-fix6 | 全对·链闭 |
| [85](#case-85) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2 | 16 | 181,200 | 0 | 0 | 1226_1411_tsm-v2-b149 | 全对·链闭 |
| [86](#case-86) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1765 | 18 | 215,969 | 0 | 0 | 1226_1411_tsm-v2-b149 | 全对·链闭 |
| [87](#case-87) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1875 | 17 | 197,220 | 0 | 0 | 1226_1412_tsm-v2-b150 | 全对·链闭 |
| [88](#case-88) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 155,587 | 0 | 0 | 1226_1412_tsm-v2-b150 | 全对·链闭 |
| [89](#case-89) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 139,944 | 0 | 0 | 1226_1521_tsm-v2-fix6 | 全对·链闭 |
| [90](#case-90) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2353 | 18 | 173,976 | 0 | 0 | 1226_1412_tsm-v2-b150 | 全对·链闭 |
| [91](#case-91) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 136,951 | 0 | 0 | 1226_1414_tsm-v2-b151 | 全对·链闭 |
| [92](#case-92) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2 | 16 | 199,178 | 0 | 0 | 1226_1414_tsm-v2-b151 | 全对·链闭 |
| [93](#case-93) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2667 | 16 | 142,248 | 0 | 0 | 1226_1414_tsm-v2-b151 | 全对·链闭 |
| [94](#case-94) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 11 | 119,530 | 0 | 0 | 1226_1521_tsm-v2-fix6 | 全对·链闭 |
| [95](#case-95) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 147,908 | 0 | 0 | 1226_1414_tsm-v2-b151 | 全对·链闭 |
| [96](#case-96) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 184,424 | 0 | 0 | 1226_1415_tsm-v2-b152 | 全对·链闭 |
| [97](#case-97) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 159,127 | 0 | 0 | 1226_1415_tsm-v2-b152 | 全对·链闭 |
| [98](#case-98) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 133,868 | 0 | 0 | 1226_1415_tsm-v2-b152 | 全对·链闭 |
| [99](#case-99) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1667 | 19 | 228,966 | 0 | 0 | 1226_1415_tsm-v2-b152 | 全对·链闭 |
| [100](#case-100) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 184,906 | 0 | 0 | 1226_1509_tsm-v2-fix2 | 全对·链闭 |
| [101](#case-101) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 140,818 | 0 | 0 | 1226_1055_tsm-v2-b9 | 全对·链闭 |
| [102](#case-102) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2 | 16 | 168,118 | 0 | 0 | 1226_1057_tsm-v2-b11 | 全对·链闭 |
| [103](#case-103) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 192,470 | 0 | 0 | 1226_1101_tsm-v2-b14 | 全对·链闭 |
| [104](#case-104) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 166,182 | 0 | 0 | 1226_1105_tsm-v2-b16 | 全对·链闭 |
| [105](#case-105) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 136,908 | 0 | 0 | 1226_1107_tsm-v2-b18 | 全对·链闭 |
| [106](#case-106) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2 | 16 | 170,117 | 0 | 0 | 1226_1112_tsm-v2-b21 | 全对·链闭 |
| [107](#case-107) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 158,776 | 0 | 0 | 1226_1115_tsm-v2-b23 | 全对·链闭 |
| [108](#case-108) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 112,159 | 0 | 0 | 1226_1119_tsm-v2-b26 | 全对·链闭 |
| [109](#case-109) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 137,059 | 0 | 0 | 1226_1122_tsm-v2-b28 | 全对·链闭 |
| [110](#case-110) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1667 | 19 | 196,606 | 0 | 0 | 1226_1130_tsm-v2-b33 | 全对·链闭 |
| [111](#case-111) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2 | 16 | 150,030 | 0 | 0 | 1226_1132_tsm-v2-b35 | 全对·链闭 |
| [112](#case-112) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2222 | 19 | 178,768 | 0 | 0 | 1226_1511_tsm-v2-fix4 | 全对·链闭 |
| [113](#case-113) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1429 | 29 | 360,135 | 0 | 0 | 1226_1139_tsm-v2-b40 | 全对·链闭 |
| [114](#case-114) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3077 | 14 | 136,540 | 0 | 0 | 1226_1142_tsm-v2-b42 | 全对·链闭 |
| [115](#case-115) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 21 | 183,940 | 0 | 0 | 1226_1146_tsm-v2-b45 | 全对·链闭 |
| [116](#case-116) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2857 | 15 | 157,183 | 0 | 0 | 1226_1521_tsm-v2-fix6 | 全对·链闭 |
| [117](#case-117) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2857 | 15 | 116,129 | 0 | 0 | 1226_1509_tsm-v2-fix2 | 全对·链闭 |
| [118](#case-118) | 1 | 1 | 1 | 1 | 1 | 1 | 0.12 | 26 | 358,383 | 0 | 0 | 1226_1155_tsm-v2-b52 | 全对·链闭 |
| [119](#case-119) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2857 | 15 | 120,162 | 0 | 0 | 1226_1158_tsm-v2-b54 | 全对·链闭 |
| [120](#case-120) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2 | 16 | 144,968 | 0 | 0 | 1226_1204_tsm-v2-b59 | 全对·链闭 |
| [121](#case-121) | 1 | 1 | 1 | 0.6667 | 0 | 0 | 0.1667 | 13 | 114,959 | 0 | 0 | 1226_1207_tsm-v2-b61 | 结果对·链未闭 |
| [122](#case-122) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2 | 16 | 164,141 | 0 | 0 | 1226_1211_tsm-v2-b64 | 全对·链闭 |
| [123](#case-123) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 140,580 | 0 | 0 | 1226_1214_tsm-v2-b66 | 全对·链闭 |
| [124](#case-124) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 156,603 | 0 | 0 | 1226_1217_tsm-v2-b68 | 全对·链闭 |
| [125](#case-125) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 132,945 | 0 | 0 | 1226_1219_tsm-v2-b70 | 全对·链闭 |
| [126](#case-126) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 156,421 | 0 | 0 | 1226_1222_tsm-v2-b72 | 全对·链闭 |
| [127](#case-127) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 68,267 | 0 | 0 | 1226_1224_tsm-v2-b74 | 全对·链闭 |
| [128](#case-128) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4375 | 17 | 174,650 | 0 | 0 | 1226_1227_tsm-v2-b76 | 全对·链闭 |
| [129](#case-129) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2778 | 19 | 202,214 | 0 | 0 | 1226_1230_tsm-v2-b78 | 全对·链闭 |
| [130](#case-130) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3043 | 24 | 253,238 | 0 | 0 | 1226_1237_tsm-v2-b82 | 全对·链闭 |
| [131](#case-131) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4375 | 17 | 172,247 | 0 | 0 | 1226_1240_tsm-v2-b84 | 全对·链闭 |
| [132](#case-132) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 22 | 250,372 | 0 | 0 | 1226_1244_tsm-v2-b86 | 全对·链闭 |
| [133](#case-133) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 19 | 201,616 | 0 | 0 | 1226_1247_tsm-v2-b88 | 全对·链闭 |
| [134](#case-134) | 1 | 1 | 1 | 0.75 | 0.75 | 0 | 0.2222 | 19 | 227,954 | 0 | 0 | 1226_1250_tsm-v2-b90 | 结果对·链未闭 |
| [135](#case-135) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3846 | 14 | 163,941 | 0 | 0 | 1226_1253_tsm-v2-b92 | 全对·链闭 |
| [136](#case-136) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2778 | 19 | 170,591 | 0 | 0 | 1226_1255_tsm-v2-b93 | 全对·链闭 |
| [137](#case-137) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1905 | 22 | 245,691 | 0 | 0 | 1226_1511_tsm-v2-fix4 | 全对·链闭 |
| [138](#case-138) | 0 | 0 | 0 | 1 | 1 | 1 | 0.1579 | 19 | 166,357 | 0 | 0 | 1226_1259_tsm-v2-b96 | 错误: unparsed_final_answer |
| [139](#case-139) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1765 | 18 | 174,298 | 0 | 0 | 1226_1304_tsm-v2-b98 | 全对·链闭 |
| [140](#case-140) | 1 | 1 | 1 | 1 | 1 | 1 | 0.15 | 21 | 178,892 | 0 | 0 | 1226_1309_tsm-v2-b101 | 全对·链闭 |
| [141](#case-141) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 136,634 | 0 | 0 | 1226_1510_tsm-v2-fix3 | 全对·链闭 |
| [142](#case-142) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 141,772 | 0 | 0 | 1226_1507_tsm-v2-fix1 | 全对·链闭 |
| [143](#case-143) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 136,772 | 0 | 0 | 1226_1313_tsm-v2-b105 | 全对·链闭 |
| [144](#case-144) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1875 | 17 | 190,808 | 0 | 0 | 1226_1314_tsm-v2-b106 | 全对·链闭 |
| [145](#case-145) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2 | 16 | 189,211 | 0 | 0 | 1226_1315_tsm-v2-b107 | 全对·链闭 |
| [146](#case-146) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 136,868 | 0 | 0 | 1226_1317_tsm-v2-b108 | 全对·链闭 |
| [147](#case-147) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2353 | 18 | 200,253 | 0 | 0 | 1226_1319_tsm-v2-b110 | 全对·链闭 |
| [148](#case-148) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 151,273 | 0 | 0 | 1226_1321_tsm-v2-b111 | 全对·链闭 |
| [149](#case-149) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 117,044 | 0 | 0 | 1226_1322_tsm-v2-b112 | 全对·链闭 |
| [150](#case-150) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2 | 16 | 168,663 | 0 | 0 | 1226_1324_tsm-v2-b114 | 全对·链闭 |
| [151](#case-151) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1364 | 23 | 309,676 | 0 | 0 | 1226_1325_tsm-v2-b115 | 全对·链闭 |
| [152](#case-152) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1875 | 17 | 162,661 | 0 | 0 | 1226_1327_tsm-v2-b116 | 全对·链闭 |
| [153](#case-153) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 112,599 | 0 | 0 | 1226_1327_tsm-v2-b116 | 全对·链闭 |
| [154](#case-154) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 142,999 | 0 | 0 | 1226_1328_tsm-v2-b117 | 全对·链闭 |
| [155](#case-155) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2 | 16 | 203,714 | 0 | 0 | 1226_1329_tsm-v2-b118 | 全对·链闭 |
| [156](#case-156) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 13 | 134,372 | 0 | 0 | 1226_1330_tsm-v2-b119 | 全对·链闭 |
| [157](#case-157) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 13 | 138,963 | 0 | 0 | 1226_1509_tsm-v2-fix2 | 全对·链闭 |
| [158](#case-158) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 140,461 | 0 | 0 | 1226_1331_tsm-v2-b120 | 全对·链闭 |
| [159](#case-159) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 158,230 | 0 | 0 | 1226_1331_tsm-v2-b120 | 全对·链闭 |
| [160](#case-160) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1364 | 23 | 291,719 | 0 | 0 | 1226_1334_tsm-v2-b122 | 全对·链闭 |
| [161](#case-161) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 146,130 | 0 | 0 | 1226_1334_tsm-v2-b122 | 全对·链闭 |
| [162](#case-162) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 156,582 | 0 | 0 | 1226_1335_tsm-v2-b123 | 全对·链闭 |
| [163](#case-163) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 135,284 | 0 | 0 | 1226_1335_tsm-v2-b123 | 全对·链闭 |
| [164](#case-164) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3077 | 14 | 146,602 | 0 | 0 | 1226_1336_tsm-v2-b124 | 全对·链闭 |

## 证据正文

### case-1

- **结论**：`app/cartservice` + `node_cordon_mismatch` ｜ 标签 `app/cartservice` + `node_cordon_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 11 · tokens 134,219
- **raw 日志**：[results/1226_1042_tsm-v2-b1/raw/1226_1042_boutique-scheduling-1](../results/1226_1042_tsm-v2-b1/raw/1226_1042_boutique-scheduling-1/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 SOP match=exact for 'Service Availability Disruption.' drove the walk (signal first). Signal side: GetErrorLogs(frontend) shows 153+97 errors 'could not retrieve cart / failed to add to cart: rpc error: code = Unavailable ... dial tcp 10.68.221.180:7070: connect: connection refused' - the entry caller is refused by cartservice's declared Service port 7070. Workload layer (only outlier row): cartservice-79b49f5555-rl2kp 0/1 Pending, Node: <none>, while all other 10 pods are 1/1 Running. Pod sheet: PodScheduled=False, Node-Selectors <none>, tolerations only not-ready/unreachable, Events: 'War

### case-2

- **结论**：`app/checkoutservice` + `node_cordon_mismatch` ｜ 标签 `app/checkoutservice` + `node_cordon_mismatch`（✓ 逐字命中）
- **流程**：MC 0.6667 · EOC 0.6667 · ECR 0 · EE 0.1538 · steps 14 · tokens 141,556
- **raw 日志**：[results/1226_1339_tsm-v2-b126/raw/1226_1339_boutique-scheduling-2](../results/1226_1339_tsm-v2-b126/raw/1226_1339_boutique-scheduling-2/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side (entry caller frontend, GetErrorLogs): 39 errors on POST /cart/checkout, 20x 'lookup checkoutservice on 169.254.20.10:53: no such host' and 17x 'shipping quote failure ... lookup shippingservice ... no such host'. Workload outlier (GetResources pods, boutique): checkoutservice has 4 of 5 pods 0/1 Pending (checkoutservice-8445f8b6cb-9tn5x/lwccw/mbgpt/rbllp), 1 Running, 0 restarts; all other services 1/1 Running. Pod sheet (DescribeResource pod checkoutservice-8445f8b6cb-9tn5x): Status Pending, Node: <none>, PodScheduled False, Events: Warning FailedScheduling 70s default-scheduler '

### case-3

- **结论**：`app/emailservice` + `node_cordon_mismatch` ｜ 标签 `app/emailservice` + `node_cordon_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4167 · steps 13 · tokens 74,781
- **raw 日志**：[results/1226_1348_tsm-v2-b133/raw/1226_1348_boutique-scheduling-3](../results/1226_1348_tsm-v2-b133/raw/1226_1348_boutique-scheduling-3/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod 清单显示只有 emailservice 异常：emailservice-b78fc569b-k97zm 与 -vz8nv 处于 Pending(0/1)，仅 h9dtk 为 1/1 Running，Service emailservice 的 Endpoints 只有 172.20.3.56:8080（CheckServiceConnectivity emailservice:5000 返回 open，属部分可达）。DescribeResource(pod) 给出断点：Conditions PodScheduled False，Warning FailedScheduling '0/4 nodes are available: 4 node(s) were unschedulable. preemption: 0/4 nodes are available: 4 Preemption is not helpful for scheduling.'；Pod 无 nodeSelector（Node-Selectors: <none>），Tolerations 仅为默认 not-ready/unreachable:NoExecute。节点一般面确认：4 个节点 master/worker-01/worker-02/worker-03 全部 Ready,SchedulingDisa

### case-4

- **结论**：`app/frontend` + `node_cordon_mismatch` ｜ 标签 `app/frontend` + `node_cordon_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 161,274
- **raw 日志**：[results/1226_1356_tsm-v2-b139/raw/1226_1356_boutique-scheduling-4](../results/1226_1356_tsm-v2-b139/raw/1226_1356_boutique-scheduling-4/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend is the only outlier in the boutique pods listing: 4 of 5 pods (frontend-6778bd7b8b-97ct2/cvphb/fxkmb/svvtj) are Pending with Node: <none> and PodScheduled False, while all other boutique services are Running 1/1. The pod's own Events carry the scheduling line: 'Warning FailedScheduling 71s default-scheduler 0/4 nodes are available: 4 node(s) were unschedulable. preemption: 0/4 nodes are available: 4 Preemption is not helpful for scheduling.' The node side confirms the mechanism: GetResources(nodes) shows master, worker-01, worker-02, worker-03 all as 'Ready,SchedulingDisabled'; GetClu

### case-5

- **结论**：`app/paymentservice` + `node_cordon_mismatch` ｜ 标签 `app/paymentservice` + `node_cordon_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2667 · steps 16 · tokens 176,962
- **raw 日志**：[results/1226_1359_tsm-v2-b141/raw/1226_1359_boutique-scheduling-5](../results/1226_1359_tsm-v2-b141/raw/1226_1359_boutique-scheduling-5/)（ndjson / mcp.jsonl / meta）
- **摘要**：Complaint side: frontend/checkoutservice error logs carry no payment call errors, but GetResources(endpoints, name=paymentservice) shows only ONE ready address (172.20.3.57:50051) of 5 replicas while the Service spec (selector app=paymentservice, port 50051 -> targetPort 50051) is correct -> partial unreachability. Pods listing outlier: 4 of 5 paymentservice pods are 0/1 Pending (paymentservice-78c5996648-lgxtf/rjkp5/t7ckh/t82nf), 1 Running. DescribeResource on the pending pod: Node: <none>, PodScheduled False, Events = 'Warning FailedScheduling 71s default-scheduler 0/4 nodes are available: 4

### case-6

- **结论**：`app/productcatalogservice` + `node_cordon_mismatch` ｜ 标签 `app/productcatalogservice` + `node_cordon_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 139,953
- **raw 日志**：[results/1226_1403_tsm-v2-b144/raw/1226_1403_boutique-scheduling-6](../results/1226_1403_tsm-v2-b144/raw/1226_1403_boutique-scheduling-6/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (182/726 errors) show the dominant pattern 'could not retrieve products: rpc error: code = Unavailable ... dial tcp 10.68.235.126:3550: connect: connection refused' - 10.68.235.126:3550 is productcatalogservice's Service ClusterIP and its declared port, so the failing edge is frontend -> productcatalogservice. Namespace pod inventory shows the only outlier workload: all 3 replicas productcatalogservice-ddb46fc86-{2fqgv,69krc,xm7ln} are 0/1 Pending with Node: <none> (PodScheduled False), while every other boutique pod is 1/1 Running. Each pod's own Events carry the schedulin

### case-7

- **结论**：`app/redis-cart` + `node_cordon_mismatch` ｜ 标签 `app/redis-cart` + `node_cordon_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 133,583
- **raw 日志**：[results/1226_1406_tsm-v2-b146/raw/1226_1406_boutique-scheduling-7](../results/1226_1406_tsm-v2-b146/raw/1226_1406_boutique-scheduling-7/)（ndjson / mcp.jsonl / meta）
- **摘要**：Namespace boutique: pods listing shows the only outlier is redis-cart — 4 of 5 replicas Pending with NODE=<none> (redis-cart-68db7b6f97-5nwwk/-hlbw9/-qg6gh/-v8qkf), only -9chqj Running on worker-03; deployment redis-cart reports READY 1/5. The pending pod's own Events carry the scheduling line: Warning FailedScheduling 73s default-scheduler '0/4 nodes are available: 4 node(s) were unschedulable. preemption: 0/4 nodes are available: 4 Preemption is not helpful for scheduling.' Node side: nodes listing shows all four nodes master/worker-01/worker-02/worker-03 in status 'Ready,SchedulingDisabled'

### case-8

- **结论**：`app/shippingservice` + `node_cordon_mismatch` ｜ 标签 `app/shippingservice` + `node_cordon_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3125 · steps 17 · tokens 188,690
- **raw 日志**：[results/1226_1410_tsm-v2-b148/raw/1226_1410_boutique-scheduling-8](../results/1226_1410_tsm-v2-b148/raw/1226_1410_boutique-scheduling-8/)（ndjson / mcp.jsonl / meta）
- **摘要**：shippingservice has 3/5 pods Pending with identical Events: 'Warning FailedScheduling: 0/4 nodes are available: 4 node(s) were unschedulable. preemption: 0/4 nodes are available: 4 Preemption is not helpful for scheduling.' (no 'had untolerated taint' or affinity/selector line; Node-Selectors: <none>). Node side: all 4 nodes are 'Ready,SchedulingDisabled' carrying taint 'node.kubernetes.io/unschedulable:NoSchedule' with MemoryPressure/DiskPressure/PIDPressure False and 8 CPU / ~15Gi allocatable, so this is a cordon, not node health or capacity. Deployment shows 'shippingservice 2/5 READY, AVAI

### case-9

- **结论**：`app/cartservice` + `node_cordon_mismatch` ｜ 标签 `app/cartservice` + `node_cordon_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 131,991
- **raw 日志**：[results/1226_1412_tsm-v2-b150/raw/1226_1412_boutique-scheduling-9](../results/1226_1412_tsm-v2-b150/raw/1226_1412_boutique-scheduling-9/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs show 287 errors dialing the cartservice ClusterIP on its declared port (dial tcp 10.68.243.208:7070: connect: connection refused), so the complaint is scoped to cartservice. Pod listing has one outlier: cartservice-5955678f49-ct98j 0/1 Pending (all other 10 pods 1/1 Running, 0 restarts). Its pod sheet shows Node: <none>, PodScheduled False, Node-Selectors: hardware-type=gpu, and the mechanism event 'Warning FailedScheduling: 0/4 nodes are available: 2 node(s) didn't match Pod's node affinity/selector, 2 node(s) were unschedulable'. Cluster configuration shows the ONLY node 

### case-10

- **结论**：`app/checkoutservice` + `node_cordon_mismatch` ｜ 标签 `app/checkoutservice` + `node_cordon_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 205,355
- **raw 日志**：[results/1226_1507_tsm-v2-fix1/raw/1226_1507_boutique-scheduling-10](../results/1226_1507_tsm-v2-fix1/raw/1226_1507_boutique-scheduling-10/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs show 184/186 errors as 'failed to complete the order: rpc error: code = Unavailable ... dial tcp 10.68.228.249:5050: connect: connection refused' on POST /cart/checkout, pointing at checkoutservice. The boutique pods listing has exactly one outlier: checkoutservice-6b448f7956-xbc46 READY 0/1 STATUS Pending, NODE <none> (all 10 other pods are 1/1 Running). Its own Events carry the mechanism: 'Warning FailedScheduling 0/4 nodes are available: 2 node(s) didn't match Pod's node affinity/selector, 2 node(s) were unschedulable.' The pod template (GetAppYAML checkoutservice) decla

### case-11

- **结论**：`app/currencyservice` + `node_cordon_mismatch` ｜ 标签 `app/currencyservice` + `node_cordon_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1765 · steps 18 · tokens 200,345
- **raw 日志**：[results/1226_1126_tsm-v2-b30/raw/1226_1126_boutique-scheduling-11](../results/1226_1126_tsm-v2-b30/raw/1226_1126_boutique-scheduling-11/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend error logs (153/165 errors) show 'could not retrieve currencies: ... dial tcp 10.68.108.3:7000: connect: connection refused'; 10.68.108.3:7000 is the declared port of the currencyservice Service, whose endpoints are <none>. Active TCP probe on currencyservice:7000 returns 'Connection Failed'. Workload scan (label app=currencyservice) shows the single pod currencyservice-6f654d5956-ff8rt is 0/1 Pending with Node: <none> and PodScheduled False. Its Events carry 'Warning FailedScheduling 0/4 nodes are available: 2 node(s) didn't match Pod's node affinity/selector, 2 node(s) were unschedu

### case-12

- **结论**：`app/emailservice` + `node_cordon_mismatch` ｜ 标签 `app/emailservice` + `node_cordon_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1579 · steps 20 · tokens 235,637
- **raw 日志**：[results/1226_1202_tsm-v2-b57/raw/1226_1202_boutique-scheduling-12](../results/1226_1202_tsm-v2-b57/raw/1226_1202_boutique-scheduling-12/)（ndjson / mcp.jsonl / meta）
- **摘要**：Complaint side: frontend GetErrorLogs shows 46x 'lookup productcatalogservice ... no such host', but the Service exists (CLUSTER-IP 10.68.206.131:3550), its endpoints are bound to 172.20.1.144:3550, CheckServiceConnectivity(productcatalogservice,3550) returned Connection Succeeded, and frontend recent logs after 09:13:36 are healthy HTTP 200 - so that DNS noise is startup-transient. Pods listing has exactly one outlier: emailservice-66975b79b8-8k46l 0/1 Pending, Node <none>. Pod sheet: Node-Selectors hardware-type=gpu, PodScheduled False, Event Warning FailedScheduling: 0/4 nodes are available

### case-13

- **结论**：`app/frontend` + `node_cordon_mismatch` ｜ 标签 `app/frontend` + `node_cordon_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 128,467
- **raw 日志**：[results/1226_1233_tsm-v2-b80/raw/1226_1233_boutique-scheduling-13](../results/1226_1233_tsm-v2-b80/raw/1226_1233_boutique-scheduling-13/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend is the only unhealthy workload: pod frontend-6d8845c9d6-9l86h is 0/1 Pending with Node: <none>, while all 10 other boutique services are 1/1 Running. Its own Events carry the mechanism verbatim: 'Warning FailedScheduling 0/4 nodes are available: 2 node(s) didn't match Pod's node affinity/selector, 2 node(s) were unschedulable.' The Deployment config (GetAppYAML frontend) pins nodeSelector: hardware-type: gpu, and GetClusterConfiguration shows only worker-02 carries hardware-type=gpu — but that node is cordoned (taint node.kubernetes.io/unschedulable:NoSchedule). DescribeResource node/

### case-14

- **结论**：`app/paymentservice` + `node_cordon_mismatch` ｜ 标签 `app/paymentservice` + `node_cordon_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 155,149
- **raw 日志**：[results/1226_1307_tsm-v2-b100/raw/1226_1307_boutique-scheduling-14](../results/1226_1307_tsm-v2-b100/raw/1226_1307_boutique-scheduling-14/)（ndjson / mcp.jsonl / meta）
- **摘要**：Anchor: only outlier pod in boutique is paymentservice-649775dc6-r5gvj (0/1 Pending, Node: <none>). Complaint side: frontend error log shows 132x 'failed to charge card: rpc error: code = Unavailable ... dial tcp 10.68.185.152:50051: connect: connection refused', and 10.68.185.152:50051 is exactly the ClusterIP/port of the paymentservice Service; endpoints of paymentservice are <none>. Pod sheet: PodScheduled False, Node-Selectors: hardware-type=gpu, Events: 'Warning FailedScheduling 0/4 nodes are available: 2 node(s) didn't match Pod's node affinity/selector, 2 node(s) were unschedulable.' No

### case-15

- **结论**：`app/productcatalogservice` + `node_cordon_mismatch` ｜ 标签 `app/productcatalogservice` + `node_cordon_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 136,381
- **raw 日志**：[results/1226_1323_tsm-v2-b113/raw/1226_1323_boutique-scheduling-15](../results/1226_1323_tsm-v2-b113/raw/1226_1323_boutique-scheduling-15/)（ndjson / mcp.jsonl / meta）
- **摘要**：boutique 全量 pod 列举仅 productcatalogservice-cd5dd69d6-66hjl 离群：0/1 Pending、Node <none>；GetAlerts 无异常排除性能类。pod 详情页调度行：Warning FailedScheduling 'default-scheduler 0/4 nodes are available: 2 node(s) didn't match Pod's node affinity/selector, 2 node(s) were unschedulable.'，Node-Selectors: hardware-type=gpu。节点面证实：worker-01 带 hardware-type=gpu 标签却为 Ready,SchedulingDisabled（taint node.kubernetes.io/unschedulable:NoSchedule），master 亦 SchedulingDisabled，worker-02/worker-03 可调度但无 gpu 标签，故唯一匹配 nodeSelector 的节点被 cordon，pod 无法调度。配置面 GetAppYAML(productcatalogservice) 确认 spec.template.spec.nodeSelector: hardwa

### case-16

- **结论**：`app/redis-cart` + `node_cordon_mismatch` ｜ 标签 `app/redis-cart` + `node_cordon_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2 · steps 16 · tokens 170,520
- **raw 日志**：[results/1226_1332_tsm-v2-b121/raw/1226_1332_boutique-scheduling-16](../results/1226_1332_tsm-v2-b121/raw/1226_1332_boutique-scheduling-16/)（ndjson / mcp.jsonl / meta）
- **摘要**：redis-cart is the only unschedulable workload: pod redis-cart-59f87cbf9-9d5p4 is Pending 0/1 with Node: <none> and event 'Warning FailedScheduling 0/4 nodes are available: 2 node(s) didn't match Pod's node affinity/selector, 2 node(s) were unschedulable'. The Service redis-cart (ClusterIP 10.68.101.171, port 6379/TCP) has ENDPOINTS <none>, and cartservice/frontend error logs show 'Can't access cart storage ... UnableToConnect on redis-cart:6379/Interactive, state: Connecting' (291/784 and 145/578 error ratios). GetAppYAML(redis-cart) shows the Deployment pins nodeSelector hardware-type: gpu. O

### case-17

- **结论**：`app/cartservice` + `cpu_capacity_mismatch` ｜ 标签 `app/cartservice` + `cpu_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 201,736
- **raw 日志**：[results/1226_1511_tsm-v2-fix4/raw/1226_1511_boutique-scheduling-17](../results/1226_1511_tsm-v2-fix4/raw/1226_1511_boutique-scheduling-17/)（ndjson / mcp.jsonl / meta）
- **摘要**：Complaint side: cartservice Service declares port 7070/TCP but its endpoints are <none> and CheckServiceConnectivity(cartservice, 7070) returned 'Connection Failed'; frontend error logs showed only GCE metadata noise. Pod listing outlier: cartservice-6b9c55fd97-hxwnf 0/1 Pending with Node <none>. Pod sheet Events: 'FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient cpu. preemption: 0/4 nodes are available: 1 Preemption is not helpful for scheduling, 3 No preemption victims found for incoming pod.' The specific blocker is 'Insufficient cpu'; the single 'unsch

### case-18

- **结论**：`app/checkoutservice` + `cpu_capacity_mismatch` ｜ 标签 `app/checkoutservice` + `cpu_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3077 · steps 14 · tokens 149,903
- **raw 日志**：[results/1226_1337_tsm-v2-b125/raw/1226_1337_boutique-scheduling-18](../results/1226_1337_tsm-v2-b125/raw/1226_1337_boutique-scheduling-18/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing in boutique shows a single outlier: checkoutservice-78dd6d5b78-csrlh is 0/1 Pending with Node: <none> (all other 10 pods 1/1 Running), and endpoints/checkoutservice = '<none>', which is the reported partial unreachability (Service selector app=checkoutservice and port 5050->targetPort 5050 are correct, so it is not a selector/port fault). The pod sheet shows PodScheduled False with events: 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient cpu.' Cluster configuration shows every node (master, worker-01, worker-02, worker-03) has allocat

### case-19

- **结论**：`app/emailservice` + `cpu_capacity_mismatch` ｜ 标签 `app/emailservice` + `cpu_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2857 · steps 15 · tokens 156,407
- **raw 日志**：[results/1226_1339_tsm-v2-b126/raw/1226_1339_boutique-scheduling-19](../results/1226_1339_tsm-v2-b126/raw/1226_1339_boutique-scheduling-19/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing in namespace boutique shows a single outlier: emailservice-bb4fd5fd6-fq5hz 0/1 Pending, Node: <none> (all 10 peer pods 1/1 Running, 0 restarts). Complaint side: Service emailservice exists (ClusterIP 10.68.64.170, port 5000/TCP) but its Endpoints are <none> and an active TCP probe to emailservice:5000 returns 'Connection Failed'. Pod detail shows PodScheduled False with event 'Warning FailedScheduling: 0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient cpu. preemption: 0/4 nodes are available: 1 Preemption is not helpful for scheduling, 3 No preemption victims f

### case-20

- **结论**：`app/frontend` + `cpu_capacity_mismatch` ｜ 标签 `app/frontend` + `cpu_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4 · steps 11 · tokens 107,211
- **raw 日志**：[results/1226_1340_tsm-v2-b127/raw/1226_1340_boutique-scheduling-20](../results/1226_1340_tsm-v2-b127/raw/1226_1340_boutique-scheduling-20/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing in boutique shows a single outlier: frontend-6ffb85fd4-fc6tb is 0/1 Pending with NODE <none>, while all 10 other services are 1/1 Running. GetErrorLogs(frontend) is empty (the entry service never started). The pod's own sheet gives the mechanism event verbatim: 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient cpu. preemption: 0/4 nodes are available: 1 Preemption is not helpful for scheduling, 3 No preemption victims found for incoming pod.', with PodScheduled False and container Requests cpu: 12. GetClusterConfiguration shows every n

### case-21

- **结论**：`app/paymentservice` + `cpu_capacity_mismatch` ｜ 标签 `app/paymentservice` + `cpu_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4167 · steps 13 · tokens 136,338
- **raw 日志**：[results/1226_1341_tsm-v2-b128/raw/1226_1341_boutique-scheduling-21](../results/1226_1341_tsm-v2-b128/raw/1226_1341_boutique-scheduling-21/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry scan of boutique pods shows a single outlier: paymentservice-6cff9d48f4-mwggd is 0/1 Pending with NODE=<none> (all other 10 services are 1/1 Running, RESTARTS=0). The pod's own Events carry the mechanism verbatim: 'Warning FailedScheduling 31s default-scheduler 0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient cpu.' Conditions show PodScheduled=False. Node side: GetClusterConfiguration reports allocatable cpu = 8 on ALL four nodes (master, worker-01/02/03); master also carries the taint node.kubernetes.io/unschedulable:NoSchedule (control-plane baseline), but it too h

### case-22

- **结论**：`app/productcatalogservice` + `cpu_capacity_mismatch` ｜ 标签 `app/productcatalogservice` + `cpu_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 13 · tokens 109,697
- **raw 日志**：[results/1226_1341_tsm-v2-b128/raw/1226_1341_boutique-scheduling-22](../results/1226_1341_tsm-v2-b128/raw/1226_1341_boutique-scheduling-22/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom-side: frontend error logs show only harmless GCE metadata noise; endpoints of productcatalogservice are '<none>'. Inventory outlier: pod productcatalogservice-5d475f9fb-7nrnf is 0/1 Pending (Node: <none>, PodScheduled False) while all 10 other boutique pods are 1/1 Running. Pod events: 'Warning FailedScheduling default-scheduler 0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient cpu. preemption: 0/4 nodes are available: 3 No preemption victims found for incoming pod.' The pod requests cpu 12000m (GetAppYAML: requests cpu 12000m / limits cpu 12000m, memory 64Mi/128Mi)

### case-23

- **结论**：`app/recommendationservice` + `cpu_capacity_mismatch` ｜ 标签 `app/recommendationservice` + `cpu_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 17 · tokens 158,653
- **raw 日志**：[results/1226_1342_tsm-v2-b129/raw/1226_1342_boutique-scheduling-23](../results/1226_1342_tsm-v2-b129/raw/1226_1342_boutique-scheduling-23/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend error logs show only GCE-metadata noise, so the signal was taken on the named victim: Service recommendationservice declares port 8080/TCP, CheckServiceConnectivity(recommendationservice:8080) returned 'Connection Failed' and its endpoints are '<none>'. Pod listing shows exactly one outlier: recommendationservice-94fcdb6bd-gshxk 0/1 Pending, Node <none>, all other 10 pods 1/1 Running. The pod sheet carries PodScheduled False and the mechanism event 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient cpu; preemption: 3 No preemption victims f

### case-24

- **结论**：`app/redis-cart` + `cpu_capacity_mismatch` ｜ 标签 `app/redis-cart` + `cpu_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2667 · steps 16 · tokens 180,213
- **raw 日志**：[results/1226_1342_tsm-v2-b129/raw/1226_1342_boutique-scheduling-24](../results/1226_1342_tsm-v2-b129/raw/1226_1342_boutique-scheduling-24/)（ndjson / mcp.jsonl / meta）
- **摘要**：Namespace boutique shows a single outlier in the pods listing: redis-cart-54754cc77c-qgnv6 is 0/1 Pending with Node: <none>, while all other 10 pods are 1/1 Running. Connectivity probe on the Service-declared port fails (CheckServiceConnectivity(redis-cart, 6379) -> Connection Failed) and the Service redis-cart (ClusterIP 10.68.99.208, 6379/TCP) has no running backend, so the availability disruption is localized to redis-cart's instance layer, not to DNS or the caller (cartservice GetErrorLogs empty, no alerts). The pod's own Events carry the mechanism: 'Warning FailedScheduling 0/4 nodes are 

### case-25

- **结论**：`app/shippingservice` + `cpu_capacity_mismatch` ｜ 标签 `app/shippingservice` + `cpu_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3125 · steps 17 · tokens 179,742
- **raw 日志**：[results/1226_1344_tsm-v2-b130/raw/1226_1344_boutique-scheduling-25](../results/1226_1344_tsm-v2-b130/raw/1226_1344_boutique-scheduling-25/)（ndjson / mcp.jsonl / meta）
- **摘要**：shippingservice pod shippingservice-6bb75d8c98-zd62f is stuck Pending (0/1, Node: <none>, PodScheduled False) while all 10 other boutique pods are 1/1 Running. Signal side: Service shippingservice declares 50051/TCP (selector app=shippingservice and port mapping correct) but Endpoints is <none> and CheckServiceConnectivity(shippingservice,50051) returned 'Connection Failed' -> partial unreachability. Pod Events: 'Warning FailedScheduling default-scheduler 0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient cpu.' Node side: master is Ready,SchedulingDisabled (taint node.kubern

### case-26

- **结论**：`app/adservice` + `cpu_capacity_mismatch` ｜ 标签 `app/adservice` + `cpu_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 19 · tokens 183,738
- **raw 日志**：[results/1226_1345_tsm-v2-b131/raw/1226_1345_boutique-scheduling-26](../results/1226_1345_tsm-v2-b131/raw/1226_1345_boutique-scheduling-26/)（ndjson / mcp.jsonl / meta）
- **摘要**：adservice is unavailable because its only pod adservice-55f4bdbfc8-q5r4z is stuck Pending (PodScheduled False, Node: <none>), so Service adservice (9555/TCP) has endpoints <none> and a TCP probe to 9555 returns 'Connection Failed'. The mechanism event on the pod sheet and the namespace events surface is 'Warning FailedScheduling: 0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient cpu.' The 'unschedulable' node is master, which is Ready,SchedulingDisabled with taint node.kubernetes.io/unschedulable:NoSchedule (pre-existing control-plane cordon, role=master, age 91d). The deci

### case-27

- **结论**：`app/cartservice` + `cpu_capacity_mismatch` ｜ 标签 `app/cartservice` + `cpu_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 16 · tokens 178,240
- **raw 日志**：[results/1226_1345_tsm-v2-b131/raw/1226_1345_boutique-scheduling-27](../results/1226_1345_tsm-v2-b131/raw/1226_1345_boutique-scheduling-27/)（ndjson / mcp.jsonl / meta）
- **摘要**：cartservice pod cartservice-5cddc7cc77-cxhfn is Pending with Node: <none> and PodScheduled False; its own Events show 'Warning FailedScheduling: 0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient cpu. preemption: ... 3 No preemption victims found for incoming pod.' GetAppYAML(cartservice) shows the container requests cpu: "5" (limit 5). Node side: all 4 nodes report allocatable cpu=8; master is Ready,SchedulingDisabled since 91d (the '1 node(s) were unschedulable' line, background), while worker-01/02/03 are Ready with no taints, but the cpu-hog DaemonSet already requests cp

### case-28

- **结论**：`app/checkoutservice` + `cpu_capacity_mismatch` ｜ 标签 `app/checkoutservice` + `cpu_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2353 · steps 18 · tokens 162,461
- **raw 日志**：[results/1226_1346_tsm-v2-b132/raw/1226_1346_boutique-scheduling-28](../results/1226_1346_tsm-v2-b132/raw/1226_1346_boutique-scheduling-28/)（ndjson / mcp.jsonl / meta）
- **摘要**：checkoutservice 唯一 Pod checkoutservice-7587897bf4-m6x7w 处于 Pending (0/1, Node: <none>)；Service checkoutservice 声明端口 5050/TCP，其 Endpoints 为 <none>，CheckServiceConnectivity(checkoutservice,5050) 返回 Connection Failed。Pod 事件给出机制：Warning FailedScheduling — '0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient cpu. preemption: 0/4 nodes are available: 1 Preemption is not helpful for scheduling, 3 No preemption victims found for incoming pod.'。节点侧：4 节点 allocatable cpu 各 8 核，master 为 Ready,SchedulingDisabled（taint node.kubernetes.io/unschedulable:NoSchedule，属集群固有形态），worker-01/02/03 无 

### case-29

- **结论**：`app/currencyservice` + `cpu_capacity_mismatch` ｜ 标签 `app/currencyservice` + `cpu_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2353 · steps 18 · tokens 186,662
- **raw 日志**：[results/1226_1346_tsm-v2-b132/raw/1226_1346_boutique-scheduling-29](../results/1226_1346_tsm-v2-b132/raw/1226_1346_boutique-scheduling-29/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom 'Partial Service Unreachability' localizes to currencyservice: CheckServiceConnectivity(currencyservice, 7000) (the port its Service declares) returns 'Connection Failed', and it is the only workload outlier in the namespace — pod currencyservice-6669d77476-7l6wl is 0/1 Pending with Node: <none>, PodScheduled False, while all 14 other boutique pods are 1/1 Running. Pod Events carry the mechanism verbatim: 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient cpu. preemption: ... 3 No preemption victims found for incoming pod.' Node side: all no

### case-30

- **结论**：`app/emailservice` + `cpu_capacity_mismatch` ｜ 标签 `app/emailservice` + `cpu_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2222 · steps 19 · tokens 195,480
- **raw 日志**：[results/1226_1349_tsm-v2-b134/raw/1226_1349_boutique-scheduling-30](../results/1226_1349_tsm-v2-b134/raw/1226_1349_boutique-scheduling-30/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side: the emailservice Service exists (port 5000/TCP per its own spec) but endpoints are '<none>' and a TCP probe on port 5000 returned 'Connection Failed'; frontend's error logs contain only GCE metadata noise and its caller checkoutservice has no error logs. Inventory outlier: emailservice-6cc965cc46-x4xnv is 0/1 Pending with Node '<none>' while all other boutique pods are 1/1 Running. Mechanism: the pod's own Events show 'Warning FailedScheduling ... 0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient cpu'. The unschedulable node is master (Ready,SchedulingDisabled 

### case-31

- **结论**：`app/frontend` + `cpu_capacity_mismatch` ｜ 标签 `app/frontend` + `cpu_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3077 · steps 14 · tokens 162,374
- **raw 日志**：[results/1226_1349_tsm-v2-b134/raw/1226_1349_boutique-scheduling-31](../results/1226_1349_tsm-v2-b134/raw/1226_1349_boutique-scheduling-31/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend pod frontend-849b4c58f6-vnz5p is 0/1 Pending with Node: <none>; its own Events carry FailedScheduling: '0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient cpu'. Namespace events surface is empty (No resources found in boutique namespace); no nodeSelector/affinity line in the pod spec. Node side: master is Ready,SchedulingDisabled with taint node.kubernetes.io/unschedulable:NoSchedule (role=master, 91d, cluster design, not the injected fault); worker-01/02/03 are Ready, untainted, Allocatable cpu 8 each, but DescribeResource(node worker-01) shows Allocated cpu 6025m 

### case-32

- **结论**：`app/paymentservice` + `cpu_capacity_mismatch` ｜ 标签 `app/paymentservice` + `cpu_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2222 · steps 19 · tokens 192,098
- **raw 日志**：[results/1226_1351_tsm-v2-b135/raw/1226_1351_boutique-scheduling-32](../results/1226_1351_tsm-v2-b135/raw/1226_1351_boutique-scheduling-32/)（ndjson / mcp.jsonl / meta）
- **摘要**：Paymentservice is the sole availability outlier: pod paymentservice-6d68bc998-996g5 is 0/1 Pending with Node <none>, its Service (ClusterIP 10.68.5.217, port 50051/TCP per its own spec) fails an active probe ('Connection Failed') and its endpoints list is '<none>', while frontend and checkoutservice error logs are clean. The pod's own sheet carries the mechanism event: Warning FailedScheduling '0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient cpu. preemption: 0/4 nodes are available: 1 Preemption is not helpful for scheduling, 3 No preemption victims found for incoming pod

### case-33

- **结论**：`app/recommendationservice` + `cpu_capacity_mismatch` ｜ 标签 `app/recommendationservice` + `cpu_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2941 · steps 18 · tokens 188,627
- **raw 日志**：[results/1226_1351_tsm-v2-b135/raw/1226_1351_boutique-scheduling-33](../results/1226_1351_tsm-v2-b135/raw/1226_1351_boutique-scheduling-33/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side: GetResources(endpoints, recommendationservice) = '<none>' and CheckServiceConnectivity(recommendationservice, 8080) (the port the Service itself declares) = Connection Failed, so frontend -> recommendationservice has no serving backend. Workload: GetResources(pods, boutique) shows the single outlier 'recommendationservice-7d45bcf848-mzsmj 0/1 Pending' with Node: <none>. Mechanism: DescribeResource(pod) Events 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient cpu. preemption: 3 No preemption victims found for incoming pod'; the pod spec

### case-34

- **结论**：`app/shippingservice` + `cpu_capacity_mismatch` ｜ 标签 `app/shippingservice` + `cpu_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3077 · steps 14 · tokens 190,959
- **raw 日志**：[results/1226_1352_tsm-v2-b136/raw/1226_1352_boutique-scheduling-34](../results/1226_1352_tsm-v2-b136/raw/1226_1352_boutique-scheduling-34/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing in boutique shows exactly one outlier: shippingservice-5449885c98-jtww7 0/1 Pending with Node: <none> (all 14 other pods 1/1 Running, 0 restarts). Pod describe gives PodScheduled=False and the mechanism event: 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient cpu.' GetClusterConfiguration shows the single unschedulable node is master (baseline taint node.kubernetes.io/unschedulable:NoSchedule), while worker-01/02/03 are Ready, untainted, allocatable cpu=8. Each worker already carries a cpu-pod DaemonSet pod (cpu-pod-zf8cn on worker-01)

### case-35

- **结论**：`app/cartservice` + `memory_capacity_mismatch` ｜ 标签 `app/cartservice` + `memory_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3636 · steps 12 · tokens 134,515
- **raw 日志**：[results/1226_1353_tsm-v2-b137/raw/1226_1353_boutique-scheduling-35](../results/1226_1353_tsm-v2-b137/raw/1226_1353_boutique-scheduling-35/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing shows exactly one outlier in boutique: cartservice-7f8574fc8d-gv26b is 0/1 Pending with NODE <none>, while all other 10 pods are 1/1 Running. Signal side confirms the disruption: CheckServiceConnectivity(cartservice, 7070) on the port its Service declares returns 'Connection Failed'. The pod's own sheet carries the mechanism verbatim: Warning FailedScheduling '0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient memory'. GetClusterConfiguration shows the single unschedulable node is master (taint node.kubernetes.io/unschedulable:NoSchedule, role label master) whic

### case-36

- **结论**：`app/checkoutservice` + `memory_capacity_mismatch` ｜ 标签 `app/checkoutservice` + `memory_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 13 · tokens 133,742
- **raw 日志**：[results/1226_1353_tsm-v2-b137/raw/1226_1353_boutique-scheduling-36](../results/1226_1353_tsm-v2-b137/raw/1226_1353_boutique-scheduling-36/)（ndjson / mcp.jsonl / meta）
- **摘要**：Only outlier in namespace boutique pods listing: checkoutservice-86b8558dc-wbpvr 0/1 Pending, Node <none> (all other 10 pods 1/1 Running); frontend error logs carry only GCE-metadata noise. Pod sheet: Conditions PodScheduled False, Events 'Warning FailedScheduling default-scheduler 0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient memory. preemption: 3 No preemption victims found'. Pod requests memory: 30Gi (limit 30Gi), confirmed by GetAppYAML(checkoutservice) resources.requests.memory: 30Gi. GetClusterConfiguration: all four nodes Ready with allocatable memory ~15671352Ki

### case-37

- **结论**：`app/currencyservice` + `memory_capacity_mismatch` ｜ 标签 `app/currencyservice` + `memory_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4545 · steps 12 · tokens 130,321
- **raw 日志**：[results/1226_1355_tsm-v2-b138/raw/1226_1355_boutique-scheduling-37](../results/1226_1355_tsm-v2-b138/raw/1226_1355_boutique-scheduling-37/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side: pods inventory shows the single outlier currencyservice-6dddb8ccb5-4hbm5 (0/1 Pending), all other 10 boutique pods 1/1 Running -- matching 'Partial' unreachability of currencyservice (called by frontend and checkoutservice). Pod sheet: Status Pending, Node: <none>, PodScheduled=False, with Warning FailedScheduling from default-scheduler: '0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient memory. preemption: 0/4 nodes are available: 1 Preemption is not helpful for scheduling, 3 No preemption victims found for incoming pod.' Node side (GetClusterConfiguration): a

### case-38

- **结论**：`app/frontend` + `memory_capacity_mismatch` ｜ 标签 `app/frontend` + `memory_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3636 · steps 12 · tokens 129,765
- **raw 日志**：[results/1226_1355_tsm-v2-b138/raw/1226_1355_boutique-scheduling-38](../results/1226_1355_tsm-v2-b138/raw/1226_1355_boutique-scheduling-38/)（ndjson / mcp.jsonl / meta）
- **摘要**：Only frontend is affected: pods listing shows frontend-54565b4ccc-9hn89 Pending 0/1 with Node <none> while all other boutique pods are Running 1/1. DescribeResource(pod) gives PodScheduled False and the mechanism event 'Warning FailedScheduling: 0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient memory. preemption: 3 No preemption victims found for incoming pod.' The pod's container requests memory 20Gi. GetClusterConfiguration/nodes show worker-01/02/03 Ready and schedulable with allocatable memory about 15671348Ki (~15Gi) each (the single unschedulable node is master, Read

### case-39

- **结论**：`app/paymentservice` + `memory_capacity_mismatch` ｜ 标签 `app/paymentservice` + `memory_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 17 · tokens 172,495
- **raw 日志**：[results/1226_1356_tsm-v2-b139/raw/1226_1356_boutique-scheduling-39](../results/1226_1356_tsm-v2-b139/raw/1226_1356_boutique-scheduling-39/)（ndjson / mcp.jsonl / meta）
- **摘要**：paymentservice pod paymentservice-9c44ddcbf-g9t92 is Pending with Node: <none> while all 10 other pods in boutique are Running 1/1. Pod detail: 'PodScheduled False' and Warning FailedScheduling: '0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient memory. preemption: 0/4 nodes are available: 1 Preemption is not helpful for scheduling, 3 No preemption victims found for incoming pod.' GetAppYAML(paymentservice) shows resources requests/limits memory: 22Gi (cpu 100m, 1 replica, Node-Selectors: <none>), but GetClusterConfiguration shows every node's allocatable memory is only ~15

### case-40

- **结论**：`` + `` ｜ 标签 `app/productcatalogservice` + `memory_capacity_mismatch`（✗ 与标签不符）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 11 · tokens 108,525
- **raw 日志**：[results/1226_1356_tsm-v2-b139/raw/1226_1356_boutique-scheduling-40](../results/1226_1356_tsm-v2-b139/raw/1226_1356_boutique-scheduling-40/)（ndjson / mcp.jsonl / meta）
- **错误**：unparsed_final_answer

### case-41

- **结论**：`app/recommendationservice` + `memory_capacity_mismatch` ｜ 标签 `app/recommendationservice` + `memory_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2857 · steps 15 · tokens 136,050
- **raw 日志**：[results/1226_1357_tsm-v2-b140/raw/1226_1357_boutique-scheduling-41](../results/1226_1357_tsm-v2-b140/raw/1226_1357_boutique-scheduling-41/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing in boutique shows a single outlier: recommendationservice-7f9977467f-t66vg is 0/1 Pending with Node: <none>. Complaint side confirms caller-visible disruption: endpoints of Service recommendationservice are '<none>' and an active probe on the Service-declared port 8080 returns 'Connection Failed' (frontend error logs carry only GCE metadata noise, no business error). The pod's own Events carry the mechanism: 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient memory', with PodScheduled=False. Node surface: master is SchedulingDisabled wi

### case-42

- **结论**：`app/redis-cart` + `memory_capacity_mismatch` ｜ 标签 `app/redis-cart` + `memory_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2667 · steps 16 · tokens 156,276
- **raw 日志**：[results/1226_1357_tsm-v2-b140/raw/1226_1357_boutique-scheduling-42](../results/1226_1357_tsm-v2-b140/raw/1226_1357_boutique-scheduling-42/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry inventory showed a single outlier: redis-cart-d9c95f94d-tshkh 0/1 Pending with no node (all other 10 boutique services 1/1 Running). Signal side: redis-cart Service (ClusterIP 10.68.53.73, port 6379/TCP) has empty endpoints ('redis-cart   <none>') and CheckServiceConnectivity(redis-cart,6379) returned 'Connection Failed'. Pod sheet shows PodScheduled=False with mechanism event: 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient memory'. Closure config: GetAppYAML(redis-cart) requests.memory=20Gi and limits.memory=20Gi, while GetClusterConfigur

### case-43

- **结论**：`app/shippingservice` + `memory_capacity_mismatch` ｜ 标签 `app/shippingservice` + `memory_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 13 · tokens 134,432
- **raw 日志**：[results/1226_1357_tsm-v2-b140/raw/1226_1357_boutique-scheduling-43](../results/1226_1357_tsm-v2-b140/raw/1226_1357_boutique-scheduling-43/)（ndjson / mcp.jsonl / meta）
- **摘要**：shippingservice pod shippingservice-c57f8c997-nmvm2 is 0/1 Pending with Node: <none> while all 10 peer pods are 1/1 Running; its Service endpoints are <none>, so callers frontend/checkoutservice lose all backends (the reported availability disruption). The pod's own Events carry the mechanism: 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient memory. preemption: 0/4 nodes are available: 1 Preemption is not helpful for scheduling, 3 No preemption victims found for incoming pod.' Node side: worker-01/02/03 are Ready with no taints but allocatable mem

### case-44

- **结论**：`app/cartservice` + `memory_capacity_mismatch` ｜ 标签 `app/cartservice` + `memory_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2222 · steps 19 · tokens 166,011
- **raw 日志**：[results/1226_1357_tsm-v2-b140/raw/1226_1357_boutique-scheduling-44](../results/1226_1357_tsm-v2-b140/raw/1226_1357_boutique-scheduling-44/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: cartservice Service declares port 7070/TCP; CheckServiceConnectivity(cartservice,7070) returned 'Connection Failed' and GetResources(endpoints, cartservice) shows ENDPOINTS '<none>'. Pod inventory outlier: cartservice-985bc9ccd-nb525 0/1 Pending, NODE '<none>'. Pod detail Events carry the mechanism: 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient memory. preemption: 0/4 nodes are available: 1 Preemption is not helpful for scheduling, 3 No preemption victims found for incoming pod.' and the pod requests memory: 8Gi (QoS Guaranteed). 

### case-45

- **结论**：`app/checkoutservice` + `memory_capacity_mismatch` ｜ 标签 `app/checkoutservice` + `memory_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 17 · tokens 144,377
- **raw 日志**：[results/1226_1357_tsm-v2-b140/raw/1226_1357_boutique-scheduling-45](../results/1226_1357_tsm-v2-b140/raw/1226_1357_boutique-scheduling-45/)（ndjson / mcp.jsonl / meta）
- **摘要**：Namespace boutique outage localized to checkoutservice: its Service (declared port 5050/TCP) has ENDPOINTS <none> and CheckServiceConnectivity(checkoutservice,5050) returned Connection Failed, while all other boutique services are 1/1 Running. The single outlier pod is checkoutservice-77499d48c9-5ggrs, 0/1 Pending with Node: <none>. Its own Events carry the mechanism: 'Warning FailedScheduling ... 0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient memory'. The one unschedulable node is master (Ready,SchedulingDisabled, taint node.kubernetes.io/unschedulable:NoSchedule, basel

### case-46

- **结论**：`app/emailservice` + `memory_capacity_mismatch` ｜ 标签 `app/emailservice` + `memory_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 13 · tokens 136,620
- **raw 日志**：[results/1226_1359_tsm-v2-b141/raw/1226_1359_boutique-scheduling-46](../results/1226_1359_tsm-v2-b141/raw/1226_1359_boutique-scheduling-46/)（ndjson / mcp.jsonl / meta）
- **摘要**：Only outlier in the boutique namespace: pod emailservice-7b8b9859b5-8sw52 is 0/1 Pending with Node <none>, PodScheduled False; its Events carry the mechanism: 'Warning FailedScheduling default-scheduler 0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient memory. preemption: 3 No preemption victims found for incoming pod.' The pod template (DescribeResource + GetAppYAML) requests memory 8Gi (limits 8Gi, cpu 100m/200m), while each node has only ~15671348Ki (~14.9Gi) allocatable and worker-01 already has 11563Mi (75%) memory requested because a testpod3-* pod on each worker rese

### case-47

- **结论**：`app/frontend` + `memory_capacity_mismatch` ｜ 标签 `app/frontend` + `memory_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3846 · steps 14 · tokens 139,749
- **raw 日志**：[results/1226_1359_tsm-v2-b141/raw/1226_1359_boutique-scheduling-47](../results/1226_1359_tsm-v2-b141/raw/1226_1359_boutique-scheduling-47/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend is the only unavailable service: pod frontend-9cf46975c-6lhkj is 0/1 Pending with Node: <none> and PodScheduled False, Event: 'Warning FailedScheduling default-scheduler 0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient memory.' Node side: worker-01/02/03 are Ready with allocatable memory 15671348Ki (~14.9Gi) and no MemoryPressure, while master is Ready,SchedulingDisabled (taint node.kubernetes.io/unschedulable:NoSchedule) which is the single unschedulable node (baseline cordon, not the blocker for frontend). A DaemonSet memory-hog pins each node with a 10Gi memory

### case-48

- **结论**：`app/paymentservice` + `memory_capacity_mismatch` ｜ 标签 `app/paymentservice` + `memory_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 17 · tokens 187,252
- **raw 日志**：[results/1226_1359_tsm-v2-b141/raw/1226_1359_boutique-scheduling-48](../results/1226_1359_tsm-v2-b141/raw/1226_1359_boutique-scheduling-48/)（ndjson / mcp.jsonl / meta）
- **摘要**：All boutique pods are 1/1 Running except paymentservice-6bb6859449-wfld5 (0/1 Pending, Node: <none>). Service paymentservice declares 50051/TCP but its Endpoints are '<none>' and CheckServiceConnectivity(paymentservice:50051) returns 'Connection Failed' — callers of paymentservice cannot reach it. The pod detail shows PodScheduled False with the mechanism event '"Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient memory. preemption: 0/4 nodes are available: 1 Preemption is not helpful for scheduling, 3 No preemption victims found for incoming pod."'.

### case-49

- **结论**：`app/productcatalogservice` + `memory_capacity_mismatch` ｜ 标签 `app/productcatalogservice` + `memory_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2353 · steps 18 · tokens 157,876
- **raw 日志**：[results/1226_1359_tsm-v2-b141/raw/1226_1359_boutique-scheduling-49](../results/1226_1359_tsm-v2-b141/raw/1226_1359_boutique-scheduling-49/)（ndjson / mcp.jsonl / meta）
- **摘要**：Only outlier in boutique: pod productcatalogservice-d84897895-bvcdj is 0/1 Pending with Node:<none>; DescribeResource shows PodScheduled=False and Warning FailedScheduling from default-scheduler: '0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient memory. preemption: ... 3 No preemption victims found for incoming pod.' Endpoints for the productcatalogservice Service are '<none>' while the Service itself is correct (ClusterIP 10.68.3.35, port 3550 -> targetPort 3550, selector app=productcatalogservice), so callers (frontend, checkoutservice, recommendationservice) get connect

### case-50

- **结论**：`app/recommendationservice` + `memory_capacity_mismatch` ｜ 标签 `app/recommendationservice` + `memory_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 17 · tokens 192,404
- **raw 日志**：[results/1226_1400_tsm-v2-b142/raw/1226_1400_boutique-scheduling-50](../results/1226_1400_tsm-v2-b142/raw/1226_1400_boutique-scheduling-50/)（ndjson / mcp.jsonl / meta）
- **摘要**：boutique namespace: only outlier pod is recommendationservice-79579f557f-vjbwq (0/1 Pending, Node: <none>). Signal side: Endpoints for service recommendationservice = '<none>' and a TCP probe on the Service's declared port 8080 returns 'Connection Failed', so the service is unreachable. The pod's own Events carry the mechanism verbatim: 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient memory. preemption: 0/4 nodes are available: 1 Preemption is not helpful for scheduling, 3 No preemption victims found for incoming pod.' Node side: master is Ready,

### case-51

- **结论**：`app/redis-cart` + `memory_capacity_mismatch` ｜ 标签 `app/redis-cart` + `memory_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2105 · steps 20 · tokens 224,183
- **raw 日志**：[results/1226_1400_tsm-v2-b142/raw/1226_1400_boutique-scheduling-51](../results/1226_1400_tsm-v2-b142/raw/1226_1400_boutique-scheduling-51/)（ndjson / mcp.jsonl / meta）
- **摘要**：boutique 命名空间清单中唯一离群对象是 redis-cart-56496f856-rzsz7（0/1 Pending，NODE=<none>），其余 14 个 Pod 均 1/1 Running。其 Pod 详情给出机制事件：'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient memory.'（PodScheduled False，无 nodeSelector/affinity，tolerations 仅含 not-ready/unreachable）。节点侧：4 节点均 Ready 且 MemoryPressure False；master 带 taint node.kubernetes.io/unschedulable:NoSchedule（即那 1 个 unschedulable）；worker-01/02/03 无 taint、allocatable memory 仅 15671348Ki（约 14.9Gi），却全部报 Insufficient memory。容量占用方为 DaemonSet/memory-hog（每节点 1 个，requests/limits memory 10Gi），使每台 worker 剩余可分配内存约 5

### case-52

- **结论**：`app/shippingservice` + `memory_capacity_mismatch` ｜ 标签 `app/shippingservice` + `memory_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2667 · steps 16 · tokens 180,970
- **raw 日志**：[results/1226_1400_tsm-v2-b142/raw/1226_1400_boutique-scheduling-52](../results/1226_1400_tsm-v2-b142/raw/1226_1400_boutique-scheduling-52/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods outlier: shippingservice-5d5dbb88bf-vmczd is 0/1 Pending, Node: <none>, PodScheduled False, all other 13 boutique pods 1/1 Running. Pod Events: Warning FailedScheduling '0/4 nodes are available: 1 node(s) were unschedulable, 3 Insufficient memory. preemption: 0/4 nodes are available: 1 Preemption is not helpful for scheduling, 3 No preemption victims found for incoming pod.' Service shippingservice (ClusterIP 10.68.13.232, port 50051) has ENDPOINTS <none> and CheckServiceConnectivity(shippingservice, 50051) returned Connection Failed, while frontend/checkoutservice callers show no other d

### case-53

- **结论**：`app/redis-cart` + `pvc_capacity_mismatch` ｜ 标签 `app/redis-cart` + `pvc_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3158 · steps 20 · tokens 222,977
- **raw 日志**：[results/1226_1400_tsm-v2-b142/raw/1226_1400_boutique-scheduling-53](../results/1226_1400_tsm-v2-b142/raw/1226_1400_boutique-scheduling-53/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: frontend error logs (116 errors, 22.9%) show cartservice failing to reach its cart store - 'Cannot access cart storage. StackExchange.Redis.RedisConnectionException: UnableToConnect on redis-cart:6379, state: Connecting, last-heartbeat: never'. Connectivity probe on the port the Service itself declares (redis-cart 6379/TCP) fails from worker-01/02/03 and endpoints/redis-cart is <none>. Pruned workload: the only pod redis-cart-68db7b6f97-f2skx is 0/1 Pending with Node <none>, RESTARTS 0. Its own Events give the mechanism: 'FailedScheduling ... 0/4 nodes are available: pod has unbo

### case-54

- **结论**：`app/redis-cart` + `pvc_capacity_mismatch` ｜ 标签 `app/redis-cart` + `pvc_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2857 · steps 22 · tokens 202,209
- **raw 日志**：[results/1226_1400_tsm-v2-b142/raw/1226_1400_boutique-scheduling-54](../results/1226_1400_tsm-v2-b142/raw/1226_1400_boutique-scheduling-54/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry-side signal: frontend GetErrorLogs shows 71+14+14 errors 'could not retrieve cart / failed to complete the order ... Can't access cart storage ... It was not possible to connect to the redis server(s). ConnectTimeout, serverEndpoint: redis-cart:6379'; cartservice GetErrorLogs repeats UnableToConnect on redis-cart:6379/Interactive. The only outlier in the pods listing is redis-cart-68db7b6f97-krnq9 0/1 Pending Node:<none> (all 10 other pods 1/1 Running). Connectivity probe on the port the Service declares (CheckServiceConnectivity redis-cart:6379) fails from worker-01/02/03, and endpoints

### case-55

- **结论**：`app/redis-cart` + `pvc_capacity_mismatch` ｜ 标签 `app/redis-cart` + `pvc_capacity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 172,919
- **raw 日志**：[results/1226_1401_tsm-v2-b143/raw/1226_1401_boutique-scheduling-55](../results/1226_1401_tsm-v2-b143/raw/1226_1401_boutique-scheduling-55/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side: frontend error logs show 122/537 errors, dominated by cart failures - 'could not retrieve cart: rpc error: code = FailedPrecondition desc = Can't access cart storage ... It was not possible to connect to the redis server(s). ConnectTimeout ... serverEndpoint: redis-cart:6379' (81 occurrences); GetServiceDependencies(frontend) confirms the call edge frontend -> cartservice -> redis-cart. Workload inventory outlier: only redis-cart-68db7b6f97-7vdqn is 0/1 Pending (all 10 other pods 1/1 Running, 0 restarts). Pod sheet: Node <none>, PodScheduled False, volume redis-data -> PVC redis-c

### case-56

- **结论**：`app/adservice` + `node_affinity_mismatch` ｜ 标签 `app/adservice` + `node_affinity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 13 · tokens 138,344
- **raw 日志**：[results/1226_1510_tsm-v2-fix3/raw/1226_1510_boutique-scheduling-56](../results/1226_1510_tsm-v2-fix3/raw/1226_1510_boutique-scheduling-56/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (162/175 errors) show 'failed to get ads: rpc error: code = Unavailable ... dial tcp 10.68.65.128:9555: connect: connection refused'; pods listing shows the single outlier adservice-5db445fc48-txrtd 0/1 Pending with Node <none>, while all other boutique pods are 1/1 Running; the pod detail carries PodScheduled False with FailedScheduling event '0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector' (the 1 unschedulable node is the baseline cordoned master, so the specific blocker is the affinity mismatch on the 3 workers)

### case-57

- **结论**：`app/cartservice` + `node_affinity_mismatch` ｜ 标签 `app/cartservice` + `node_affinity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 16 · tokens 168,278
- **raw 日志**：[results/1226_1401_tsm-v2-b143/raw/1226_1401_boutique-scheduling-57](../results/1226_1401_tsm-v2-b143/raw/1226_1401_boutique-scheduling-57/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: frontend error logs (302 errors, 180+120 patterns) show 'could not retrieve cart' / 'failed to add to cart: rpc error: code = Unavailable ... dial tcp 10.68.59.81:7070: connect: connection refused' — cartservice unreachable on its declared Service port 7070. Workload outlier: only cartservice-6dc446b96c-bpxgc is 0/1 Pending (all other boutique pods 1/1 Running). Pod sheet: Node: <none>, PodScheduled False, Event 'Warning FailedScheduling default-scheduler 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector'; Node-Selectors: <

### case-58

- **结论**：`app/currencyservice` + `node_affinity_mismatch` ｜ 标签 `app/currencyservice` + `node_affinity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 17 · tokens 208,464
- **raw 日志**：[results/1226_1401_tsm-v2-b143/raw/1226_1401_boutique-scheduling-58](../results/1226_1401_tsm-v2-b143/raw/1226_1401_boutique-scheduling-58/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend (entry caller) error log: 174x 'could not retrieve currencies: rpc error: code = Unavailable ... dial tcp 10.68.245.251:7000: connect: connection refused'. currencyservice Service exists with selector app=currencyservice and port 7000 (env address CURRENCY_SERVICE_ADDR=currencyservice:7000 is correct), but GetResources(endpoints, currencyservice) shows ENDPOINTS: <none> and CheckServiceConnectivity(currencyservice,7000) fails. Only workload outlier in boutique: pod currencyservice-6999d4d666-c4bs8 0/1 Pending, Node <none>; its describe shows PodScheduled False with 'Warning FailedSche

### case-59

- **结论**：`app/emailservice` + `node_affinity_mismatch` ｜ 标签 `app/emailservice` + `node_affinity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1818 · steps 23 · tokens 241,751
- **raw 日志**：[results/1226_1401_tsm-v2-b143/raw/1226_1401_boutique-scheduling-59](../results/1226_1401_tsm-v2-b143/raw/1226_1401_boutique-scheduling-59/)（ndjson / mcp.jsonl / meta）
- **摘要**：Complaint side (frontend error logs) showed transient 'lookup productcatalogservice ... no such host', but productcatalogservice is healthy (Service/Endpoints 172.20.2.150:3550 bound, pod 1/1 Running 0 restarts, CheckServiceConnectivity = Connection Succeeded), so it is startup noise. The only outlier in the pruned workload scan is emailservice-df95f74cd-srzrm: 0/1 Pending, Node: <none>. Pod events: 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector.' GetAppYAML(emailservice) shows a hard nodeAffinity requiredDur

### case-60

- **结论**：`app/frontend` + `node_affinity_mismatch` ｜ 标签 `app/frontend` + `node_affinity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2667 · steps 16 · tokens 185,312
- **raw 日志**：[results/1226_1403_tsm-v2-b144/raw/1226_1403_boutique-scheduling-60](../results/1226_1403_tsm-v2-b144/raw/1226_1403_boutique-scheduling-60/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend is the sole outage: its pod frontend-6499cbd48d-5859c is 0/1 Pending with Node <none>, while all other 10 boutique pods are 1/1 Running on worker-01/worker-02; the frontend Service (ClusterIP 10.68.129.59, port 80 -> targetPort 8080) therefore has Endpoints <none> and GetErrorLogs(frontend) returns nothing (container never started). DescribeResource(pod) shows PodScheduled False with event: 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector.' Nodes: worker-01/02/03 Ready, untainted, labels env=dev, 8 CPU

### case-61

- **结论**：`app/productcatalogservice` + `node_affinity_mismatch` ｜ 标签 `app/productcatalogservice` + `node_affinity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2857 · steps 15 · tokens 187,281
- **raw 日志**：[results/1226_1403_tsm-v2-b144/raw/1226_1403_boutique-scheduling-61](../results/1226_1403_tsm-v2-b144/raw/1226_1403_boutique-scheduling-61/)（ndjson / mcp.jsonl / meta）
- **摘要**：Complaint side: frontend logs show 181/722 errors (25%), dominantly 'could not retrieve products: rpc error: code = Unavailable ... dial tcp 10.68.127.164:3550: connect: connection refused'; 10.68.127.164 is productcatalogservice's ClusterIP and 3550 its Service-declared port, and GetResources(endpoints, productcatalogservice) returns '<none>' (no serving pod). Workload side: productcatalogservice-799cc5ccb4-fnxqw is the only outlier in the pods listing (0/1 Pending, Node: <none>, READY 0/1) while the other ten boutique pods are 1/1 Running; its pod sheet shows 'PodScheduled False' and the mec

### case-62

- **结论**：`app/recommendationservice` + `node_affinity_mismatch` ｜ 标签 `app/recommendationservice` + `node_affinity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 17 · tokens 194,289
- **raw 日志**：[results/1226_1403_tsm-v2-b144/raw/1226_1403_boutique-scheduling-62](../results/1226_1403_tsm-v2-b144/raw/1226_1403_boutique-scheduling-62/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend GetErrorLogs: 73x 'failed to get product recommendations' with 'dial tcp 10.68.145.254:8080: connect: connection refused'; CheckServiceConnectivity(recommendationservice:8080) = Connection Failed and endpoints of recommendationservice = <none>. Pods listing shows the only outlier recommendationservice-f498857d6-rv5bj 0/1 Pending (Node: <none>). Its pod sheet Events: 'Warning FailedScheduling ... default-scheduler 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector'. Nodes: master is Ready,SchedulingDisabled (taint node.kubernetes.

### case-63

- **结论**：`app/redis-cart` + `node_affinity_mismatch` ｜ 标签 `app/redis-cart` + `node_affinity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 17 · tokens 199,269
- **raw 日志**：[results/1226_1403_tsm-v2-b144/raw/1226_1403_boutique-scheduling-63](../results/1226_1403_tsm-v2-b144/raw/1226_1403_boutique-scheduling-63/)（ndjson / mcp.jsonl / meta）
- **摘要**：redis-cart pod redis-cart-6b998586b5-mwkcl is 0/1 Pending with Node: <none>; its PodScheduled=False Events row reads 'FailedScheduling: 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector'. The complaint side confirms the availability disruption: Service redis-cart declares 6379/TCP but its endpoints are <none>, and cartservice GetErrorLogs shows 276/744 errors (37.1%) with 'StackExchange.Redis.RedisConnectionException: UnableToConnect on redis-cart:6379'. The blocking config is the Deployment pod template: affinity.nodeAffinity.requiredDu

### case-64

- **结论**：`app/cartservice` + `node_affinity_mismatch` ｜ 标签 `app/cartservice` + `node_affinity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3077 · steps 14 · tokens 173,371
- **raw 日志**：[results/1226_1405_tsm-v2-b145/raw/1226_1405_boutique-scheduling-64](../results/1226_1405_tsm-v2-b145/raw/1226_1405_boutique-scheduling-64/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: frontend error logs show 302/305 errors as dial tcp 10.68.122.249:7070: connect: connection refused for cart calls (could not retrieve cart / failed to add to cart), and cartservice Service has ENDPOINTS <none> (Service declares port 7070, matching the failing port). Object layer: only outlier pod is cartservice-55b495c7ff-cwvgb 0/1 Pending, Node <none>, PodScheduled False; all other boutique pods are 1/1 Running. Pod sheet Events: Warning FailedScheduling: '0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector.' Node side: wor

### case-65

- **结论**：`app/currencyservice` + `node_affinity_mismatch` ｜ 标签 `app/currencyservice` + `node_affinity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3125 · steps 17 · tokens 156,780
- **raw 日志**：[results/1226_1521_tsm-v2-fix6/raw/1226_1521_boutique-scheduling-65](../results/1226_1521_tsm-v2-fix6/raw/1226_1521_boutique-scheduling-65/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (153/177 errors) show 'could not retrieve currencies: rpc error: code = Unavailable ... dial tcp 10.68.6.50:7000: connect: connection refused'; currencyservice Service declares ClusterIP 10.68.6.50 port 7000/TCP (matching the caller address) but its Endpoints are <none> and CheckServiceConnectivity(currencyservice,7000) returns 'Connection Failed'. In the boutique namespace pods listing the only outlier is currencyservice-68dfd644cd-njq8p: READY 0/1, STATUS Pending, NODE <none> (all other 10 pods are 1/1 Running). Its pod sheet shows the mechanism event: Warning FailedSched

### case-66

- **结论**：`app/emailservice` + `node_affinity_mismatch` ｜ 标签 `app/emailservice` + `node_affinity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1818 · steps 23 · tokens 339,028
- **raw 日志**：[results/1226_1509_tsm-v2-fix2/raw/1226_1509_boutique-scheduling-66](../results/1226_1509_tsm-v2-fix2/raw/1226_1509_boutique-scheduling-66/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom 'Partial Service Unreachability' is carried by emailservice: pod emailservice-5b8845df78-rbs5x is 0/1 Pending with Node: <none>, and its Service has no endpoints (GetResources endpoints emailservice -> '<none>'), active probe CheckServiceConnectivity(emailservice, 5000) -> 'Connection Failed'; all 10 other pods are 1/1 Running with 0 restarts. Pod detail Events: 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector' - the single unschedulable node is the baseline master (taint node.kubernetes.io/unschedulabl

### case-67

- **结论**：`app/frontend` + `node_affinity_mismatch` ｜ 标签 `app/frontend` + `node_affinity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4444 · steps 10 · tokens 133,103
- **raw 日志**：[results/1226_1510_tsm-v2-fix3/raw/1226_1510_boutique-scheduling-67](../results/1226_1510_tsm-v2-fix3/raw/1226_1510_boutique-scheduling-67/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing shows a single outlier: frontend-77cf88bb6d-swpvk 0/1 Pending with NODE=<none> (all other 10 boutique pods are 1/1 Running). DescribeResource(pod frontend-77cf88bb6d-swpvk) gives PodScheduled False with Event 'Warning FailedScheduling: 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector.' GetClusterConfiguration shows master is the baseline SchedulingDisabled node (1 unschedulable, background), while all three workers worker-01/02/03 carry label 'state: maintenance' with no taints and 8 CPU / ~15.6Gi allocatable (so taint/capa

### case-68

- **结论**：`app/productcatalogservice` + `node_affinity_mismatch` ｜ 标签 `app/productcatalogservice` + `node_affinity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2857 · steps 15 · tokens 188,477
- **raw 日志**：[results/1226_1405_tsm-v2-b145/raw/1226_1405_boutique-scheduling-68](../results/1226_1405_tsm-v2-b145/raw/1226_1405_boutique-scheduling-68/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: productcatalogservice Service (port 3550, ClusterIP 10.68.139.45) has endpoints <none> and entry caller frontend error logs show 164/654 errors with 'dial tcp 10.68.139.45:3550: connect: connection refused'. Pod listing has exactly one outlier: productcatalogservice-768c4964d8-2tvlg 0/1 Pending, Node: <none>. Pod sheet: PodScheduled False and event 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector'. Node side: master is Ready,SchedulingDisabled with node.kubernetes.io/unschedulable:NoSchedule taint

### case-69

- **结论**：`app/recommendationservice` + `node_affinity_mismatch` ｜ 标签 `app/recommendationservice` + `node_affinity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4 · steps 11 · tokens 90,355
- **raw 日志**：[results/1226_1521_tsm-v2-fix6/raw/1226_1521_boutique-scheduling-69](../results/1226_1521_tsm-v2-fix6/raw/1226_1521_boutique-scheduling-69/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend error logs show 69 hits of 'failed to get product recommendations' with rpc error Unavailable: dial tcp 10.68.76.96:8080: connect: connection refused, i.e. recommendationservice has no serving backend. Pod listing shows the single outlier recommendationservice-797c4ccc78-mqh4f 0/1 Pending (all other 10 pods 1/1 Running). Its own sheet: Node: <none>, PodScheduled False, Warning FailedScheduling 72s 'default-scheduler 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector'; Node-Selectors: <none>. GetAppYAML(recommendationservice) decl

### case-70

- **结论**：`app/redis-cart` + `node_affinity_mismatch` ｜ 标签 `app/redis-cart` + `node_affinity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2667 · steps 16 · tokens 172,313
- **raw 日志**：[results/1226_1511_tsm-v2-fix4/raw/1226_1511_boutique-scheduling-70](../results/1226_1511_tsm-v2-fix4/raw/1226_1511_boutique-scheduling-70/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend 错误日志显示 cart 存储不可达: 'failed to add to cart: rpc error: code = FailedPrecondition desc = Can't access cart storage. ... RedisConnectionException: UnableToConnect on redis-cart:6379' (cartservice 客户端), 服务不可用。pod 清单唯一离群行: redis-cart-5884778669-tr7fc 0/1 Pending, NODE=<none>; deployments app=redis-cart READY 0/1 AVAILABLE 0。DescribeResource(pod) Events 给出机制: 'Warning FailedScheduling 73s default-scheduler 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector.' GetAppYAML(redis-cart) 显示 pod 模板声明 nodeAffinity requiredDuringSchedulingIgnore

### case-71

- **结论**：`app/shippingservice` + `node_affinity_mismatch` ｜ 标签 `app/shippingservice` + `node_affinity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3636 · steps 12 · tokens 164,575
- **raw 日志**：[results/1226_1511_tsm-v2-fix4/raw/1226_1511_boutique-scheduling-71](../results/1226_1511_tsm-v2-fix4/raw/1226_1511_boutique-scheduling-71/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs are dominated by 152 occurrences of 'failed to get shipping quote: rpc error: code = Unavailable desc = connection error: transport: Error while dialing: dial tcp 10.68.190.4:50051: connect: connection refused', and 10.68.190.4:50051 is exactly shippingservice's own Service ClusterIP/port, anchoring the victim to shippingservice. Pods listing shows the only outlier row: shippingservice-847dfd5ff4-wnwc9 0/1 Pending (all peers 1/1 Running, 0 restarts). The pod sheet reports Node: <none>, PodScheduled False, with the mechanism event 'Warning FailedScheduling 0/4 nodes are avai

### case-72

- **结论**：`app/adservice` + `node_affinity_mismatch` ｜ 标签 `app/adservice` + `node_affinity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 17 · tokens 229,072
- **raw 日志**：[results/1226_1406_tsm-v2-b146/raw/1226_1406_boutique-scheduling-72](../results/1226_1406_tsm-v2-b146/raw/1226_1406_boutique-scheduling-72/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (138x, 16.8%) show 'failed to get ads: rpc error: code = Unavailable ... dial tcp 10.68.172.63:9555: connect: connection refused' — that IP/port is the adservice Service ClusterIP declared port 9555. CheckServiceConnectivity(adservice,9555) failed; adservice endpoints are '<none>'; pods app=adservice shows adservice-7fcbc7446f-ndl8v 0/1 Pending, Node: <none>, RESTARTS 0. Its mechanism event: 'FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector.' GetAppYAML(adservice) shows the blocker is a required node

### case-73

- **结论**：`app/cartservice` + `node_affinity_mismatch` ｜ 标签 `app/cartservice` + `node_affinity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2353 · steps 18 · tokens 237,304
- **raw 日志**：[results/1226_1408_tsm-v2-b147/raw/1226_1408_boutique-scheduling-73](../results/1226_1408_tsm-v2-b147/raw/1226_1408_boutique-scheduling-73/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: frontend error logs dominated by cartservice unreachability - "could not retrieve cart: rpc error: code = Unavailable ... dial tcp 10.68.122.197:7070: connect: connection refused" (147) and "failed to add to cart ... 7070 connection refused" (97); port 7070 is cartservice's declared Service port and endpoints/cartservice shows ENDPOINTS <none>. Pod inventory outlier (anchor app=cartservice): cartservice-55cd596fdb-75wdb 0/1 Pending, Node: <none>. Its own Events: "Warning FailedScheduling ... 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node 

### case-74

- **结论**：`app/currencyservice` + `node_affinity_mismatch` ｜ 标签 `app/currencyservice` + `node_affinity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3125 · steps 17 · tokens 178,269
- **raw 日志**：[results/1226_1408_tsm-v2-b147/raw/1226_1408_boutique-scheduling-74](../results/1226_1408_tsm-v2-b147/raw/1226_1408_boutique-scheduling-74/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend error logs show 171/690 errors 'could not retrieve currencies: rpc error: code = Unavailable desc = connection error ... dial tcp 10.68.111.217:7000: connect: connection refused'. Service currencyservice (ClusterIP 10.68.111.217, declared port 7000/TCP) has ENDPOINTS <none> and CheckServiceConnectivity(currencyservice:7000) returns 'Connection Failed'. Pod currencyservice-75688b6455-clv5l is 0/1 Pending with Node: <none> and PodScheduled=False; its Events show 'Warning FailedScheduling ... 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinit

### case-75

- **结论**：`app/emailservice` + `node_affinity_mismatch` ｜ 标签 `app/emailservice` + `node_affinity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2857 · steps 15 · tokens 127,496
- **raw 日志**：[results/1226_1408_tsm-v2-b147/raw/1226_1408_boutique-scheduling-75](../results/1226_1408_tsm-v2-b147/raw/1226_1408_boutique-scheduling-75/)（ndjson / mcp.jsonl / meta）
- **摘要**：Inventory entry: emailservice-79d96f6bc9-4gxqr is the only outlier (0/1 Pending, Node: <none>), deployment emailservice 0/1 AVAILABLE, while the other 10 boutique pods (created 72s ago, same rollout) are 1/1 Running. Pod sheet mechanism event verbatim: 'Warning FailedScheduling  default-scheduler  0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector. preemption: 0/4 nodes are available: 4 Preemption is not helpful for scheduling.' Pod detail: PodScheduled False, Node-Selectors: <none>. Config face GetAppYAML(emailservice) shows the pod temp

### case-76

- **结论**：`app/paymentservice` + `node_affinity_mismatch` ｜ 标签 `app/paymentservice` + `node_affinity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3846 · steps 14 · tokens 159,878
- **raw 日志**：[results/1226_1408_tsm-v2-b147/raw/1226_1408_boutique-scheduling-76](../results/1226_1408_tsm-v2-b147/raw/1226_1408_boutique-scheduling-76/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs show 160/646 (24.8%) failures: 'failed to charge card ... dial tcp 10.68.226.91:50051: connect: connection refused' — that address is paymentservice's own Service ClusterIP and declared port, and GetResources(endpoints, paymentservice) returns <none>. The only outlier pod is paymentservice-6bc9cd4c79-c9lmd, 0/1 Pending with Node: <none>; its Events record 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector'. GetAppYAML(paymentservice) shows the pod template requires nodeAffinity 'requiredDuring

### case-77

- **结论**：`app/productcatalogservice` + `node_affinity_mismatch` ｜ 标签 `app/productcatalogservice` + `node_affinity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2857 · steps 15 · tokens 155,541
- **raw 日志**：[results/1226_1408_tsm-v2-b147/raw/1226_1408_boutique-scheduling-77](../results/1226_1408_tsm-v2-b147/raw/1226_1408_boutique-scheduling-77/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend error logs (180 errors) show 'could not retrieve products: rpc error: code = Unavailable ... dial tcp 10.68.195.174:3550: connect: connection refused' — that IP:port is productcatalogservice's own Service ClusterIP/port (3550/TCP). Endpoints for productcatalogservice are '<none>' (no serving backend). The only outlier pod in boutique is productcatalogservice-656b5cf4cc-d5gvg: 0/1 Pending, Node: <none>. Its own Events carry the mechanism: 'Warning FailedScheduling ... 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector', while the 

### case-78

- **结论**：`app/redis-cart` + `node_affinity_mismatch` ｜ 标签 `app/redis-cart` + `node_affinity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2778 · steps 19 · tokens 214,498
- **raw 日志**：[results/1226_1410_tsm-v2-b148/raw/1226_1410_boutique-scheduling-78](../results/1226_1410_tsm-v2-b148/raw/1226_1410_boutique-scheduling-78/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs are dominated by cart failures (79/108 errors): 'Can't access cart storage ... RedisConnectionException: UnableToConnect on redis-cart:6379'; CheckServiceConnectivity(redis-cart,6379) returns 'Connection Failed' and endpoints/redis-cart is '<none>'. Pod inventory has exactly one outlier: redis-cart-695798d76d-2c7jc 0/1 Pending with Node: <none> and PodScheduled False. Its Events show Warning FailedScheduling: '0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector.' The pod detail reports Node-Selectors: <none>, and GetApp

### case-79

- **结论**：`app/shippingservice` + `node_affinity_mismatch` ｜ 标签 `app/shippingservice` + `node_affinity_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3077 · steps 14 · tokens 156,677
- **raw 日志**：[results/1226_1410_tsm-v2-b148/raw/1226_1410_boutique-scheduling-79](../results/1226_1410_tsm-v2-b148/raw/1226_1410_boutique-scheduling-79/)（ndjson / mcp.jsonl / meta）
- **摘要**：Inventory scan of namespace boutique shows a single outlier: pod shippingservice-5c476cd7dc-9wbbp is 0/1 Pending with NODE <none>, while all 10 other boutique pods are 1/1 Running. Complaint side: Service shippingservice (ClusterIP 10.68.246.42, declared port 50051/TCP) has ENDPOINTS <none>, and CheckServiceConnectivity on that declared port returns Connection Failed, confirming the availability disruption. The pod sheet shows PodScheduled False with Event Warning FailedScheduling: 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector. Node 

### case-80

- **结论**：`app/adservice` + `node_selector_mismatch` ｜ 标签 `app/adservice` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 200,671
- **raw 日志**：[results/1226_1410_tsm-v2-b148/raw/1226_1410_boutique-scheduling-80](../results/1226_1410_tsm-v2-b148/raw/1226_1410_boutique-scheduling-80/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 exact playbook followed (complaint side -> pruned workload -> Pending branch). Frontend error logs (Complaint side) show 139x dominant pattern 'failed to get ads: rpc error: code = Unavailable ... dial tcp 10.68.135.94:9555: connect: connection refused'; 9555 is adservice's declared Service port. Pods listing outlier: adservice-74f5c86c49-2lhwq 0/1 Pending while all other 10 boutique pods are 1/1 Running. Pod sheet: Node <none>, PodScheduled False, Node-Selectors: environment=production, Warning FailedScheduling '0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match 

### case-81

- **结论**：`app/cartservice` + `node_selector_mismatch` ｜ 标签 `app/cartservice` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 135,290
- **raw 日志**：[results/1226_1410_tsm-v2-b148/raw/1226_1410_boutique-scheduling-81](../results/1226_1410_tsm-v2-b148/raw/1226_1410_boutique-scheduling-81/)（ndjson / mcp.jsonl / meta）
- **摘要**：cartservice pod cartservice-6d9fc79f96-4bhwx is 0/1 Pending with Node: <none> (all other boutique pods 1/1 Running); its pod Events show 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector'. Node side: worker-01/02/03 are Ready with label env=staging and no taints, master is Ready,SchedulingDisabled with taint node.kubernetes.io/unschedulable:NoSchedule and no env label at all - i.e. no node in the cluster carries env=prod. GetAppYAML(cartservice) confirms the injected config: pod template sets nodeSelector env: p

### case-82

- **结论**：`app/checkoutservice` + `node_selector_mismatch` ｜ 标签 `app/checkoutservice` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1765 · steps 18 · tokens 205,332
- **raw 日志**：[results/1226_1411_tsm-v2-b149/raw/1226_1411_boutique-scheduling-82](../results/1226_1411_tsm-v2-b149/raw/1226_1411_boutique-scheduling-82/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side: frontend error logs show 167/169 errors as "failed to complete the order: rpc error: code = Unavailable ... dial tcp 10.68.84.231:5050: connect: connection refused" on /cart/checkout; 10.68.84.231:5050 is exactly the ClusterIP and declared port of the checkoutservice Service, and GetResources(endpoints, checkoutservice) returns ENDPOINTS: <none>. Workload layer: only checkoutservice is 0/1 AVAILABLE (all 10 other deployments 1/1), so the fault is partial. Its pod checkoutservice-86c9b9f9d7-646lz is 0/1 Pending with NODE=<none> (no restart, no image-pull, no probe loops) and PodSch

### case-83

- **结论**：`app/emailservice` + `node_selector_mismatch` ｜ 标签 `app/emailservice` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2 · steps 16 · tokens 173,398
- **raw 日志**：[results/1226_1411_tsm-v2-b149/raw/1226_1411_boutique-scheduling-83](../results/1226_1411_tsm-v2-b149/raw/1226_1411_boutique-scheduling-83/)（ndjson / mcp.jsonl / meta）
- **摘要**：Namespace boutique: 10/11 services Running and healthy, but emailservice-5798db5787-k7dqf is the only outlier: STATUS Pending, READY 0/1, Node: <none> (deployment emailservice 0/1 AVAILABLE). Pod detail shows PodScheduled=False and Node-Selectors: env=prod, with the mechanism event: 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector.' Node side (GetClusterConfiguration/GetResources nodes): master is Ready,SchedulingDisabled (taint node.kubernetes.io/unschedulable:NoSchedule) with no env label, and worker-01/worke

### case-84

- **结论**：`app/paymentservice` + `node_selector_mismatch` ｜ 标签 `app/paymentservice` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 97,127
- **raw 日志**：[results/1226_1521_tsm-v2-fix6/raw/1226_1521_boutique-scheduling-84](../results/1226_1521_tsm-v2-fix6/raw/1226_1521_boutique-scheduling-84/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend GetErrorLogs: 131x 'failed to charge card: rpc error: code = Unavailable ... dial tcp 10.68.121.232:50051: connect: connection refused' on POST /cart/checkout (paymentservice path). Pods listing outlier: paymentservice-d556f5dc9-ht672 0/1 Pending, all other pods 1/1 Running. Pod sheet: Node <none>, Node-Selectors: env=prod, Warning FailedScheduling: '0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector' (the 1 unschedulable is the baseline cordoned master; the specific blocker is the selector mismatch). Nodes listing (namespace=bou

### case-85

- **结论**：`app/recommendationservice` + `node_selector_mismatch` ｜ 标签 `app/recommendationservice` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2 · steps 16 · tokens 181,200
- **raw 日志**：[results/1226_1411_tsm-v2-b149/raw/1226_1411_boutique-scheduling-85](../results/1226_1411_tsm-v2-b149/raw/1226_1411_boutique-scheduling-85/)（ndjson / mcp.jsonl / meta）
- **摘要**：Complaint side: frontend error logs show 72/94 errors (ratio 0.0981) of 'failed to get product recommendations' with 'rpc error: code = Unavailable desc = connection error: desc = "transport: Error while dialing: dial tcp 10.68.102.255:8080: connect: connection refused"' — the ClusterIP:8080 of the recommendationservice Service, i.e. no serving endpoints. Pod inventory: 10 of 11 pods are 1/1 Running; the single outlier is recommendationservice-67bdbb7947-4t798 (0/1 Pending, NODE <none>, IP <none>). Pod sheet: PodScheduled=False, Node-Selectors: env=prod, Events 'Warning FailedScheduling 0/4 no

### case-86

- **结论**：`app/redis-cart` + `node_selector_mismatch` ｜ 标签 `app/redis-cart` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1765 · steps 18 · tokens 215,969
- **raw 日志**：[results/1226_1411_tsm-v2-b149/raw/1226_1411_boutique-scheduling-86](../results/1226_1411_tsm-v2-b149/raw/1226_1411_boutique-scheduling-86/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (129/514 errors) show 'could not retrieve cart / failed to add to cart ... Can't access cart storage ... UnableToConnect on redis-cart:6379' (59+21 samples) - the entry-point signal points at redis-cart. Pod listing: only outlier is redis-cart-644b57d75d-wqwbl, 0/1 Pending, Node: <none>; all other 10 pods 1/1 Running with 0 restarts. endpoints/redis-cart = <none>, so cartservice cannot reach it. Pod Events: 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector', and the pod sheet shows Node-Selec

### case-87

- **结论**：`app/shippingservice` + `node_selector_mismatch` ｜ 标签 `app/shippingservice` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1875 · steps 17 · tokens 197,220
- **raw 日志**：[results/1226_1412_tsm-v2-b150/raw/1226_1412_boutique-scheduling-87](../results/1226_1412_tsm-v2-b150/raw/1226_1412_boutique-scheduling-87/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error log (entry caller) dominated by 163x 'failed to get shipping quote: rpc error: code = Unavailable ... dial tcp 10.68.244.153:50051: connect: connection refused' against shippingservice's ClusterIP and its Service-declared port 50051; GetResources(endpoints, shippingservice) returned '<none>'. Pod inventory shows the single outlier shippingservice-5b9b6c5499-brpw5 0/1 Pending with NODE=<none>; DescribeResource(pod) shows PodScheduled False and the mechanism event 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node aff

### case-88

- **结论**：`app/adservice` + `node_selector_mismatch` ｜ 标签 `app/adservice` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 155,587
- **raw 日志**：[results/1226_1412_tsm-v2-b150/raw/1226_1412_boutique-scheduling-88](../results/1226_1412_tsm-v2-b150/raw/1226_1412_boutique-scheduling-88/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend error logs (entry service) show 129/828 errors: "failed to get ads: rpc error: code = Unavailable ... dial tcp 10.68.171.201:9555: connect: connection refused" - the ClusterIP/port of the adservice Service, i.e. no serving endpoint behind it. Pod listing shows the only outlier: adservice-6b5d9b4d-db6sr 0/1 Pending, all other boutique pods 1/1 Running. Its pod sheet gives Node: <none>, PodScheduled False and Event 'Warning FailedScheduling 70s default-scheduler 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector', with Node-Selecto

### case-89

- **结论**：`app/cartservice` + `node_selector_mismatch` ｜ 标签 `app/cartservice` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 139,944
- **raw 日志**：[results/1226_1521_tsm-v2-fix6/raw/1226_1521_boutique-scheduling-89](../results/1226_1521_tsm-v2-fix6/raw/1226_1521_boutique-scheduling-89/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: frontend error logs (303/1210 errors) are dominated by gRPC 'Unavailable' on the cart path - 'could not retrieve cart' (151) and 'failed to add to cart' (98) both reporting 'dial tcp 10.68.162.3:7070: connect: connection refused'. The cartservice Service declares ClusterIP 10.68.162.3 port 7070, so the refused address is the cartservice Service port. Workload side: the single outlier pod cartservice-7c8d449dcf-js2xd is 0/1 Pending with Node: <none>, Deployment cartservice is READY 0/1 / AVAILABLE 0, while all 10 other pods are Running 1/1 - a drained Service with no ready endpoin

### case-90

- **结论**：`app/currencyservice` + `node_selector_mismatch` ｜ 标签 `app/currencyservice` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2353 · steps 18 · tokens 173,976
- **raw 日志**：[results/1226_1412_tsm-v2-b150/raw/1226_1412_boutique-scheduling-90](../results/1226_1412_tsm-v2-b150/raw/1226_1412_boutique-scheduling-90/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal first: frontend error logs (155/180 errors) show 'could not retrieve currencies: rpc error: code = Unavailable ... dial tcp 10.68.187.178:7000: connect: connection refused', and 10.68.187.178:7000 is exactly the ClusterIP/port declared by the currencyservice Service; GetResources(endpoints, currencyservice) returns ENDPOINTS <none>, so the Service has no ready backend. Workload scan: the only outlier pod is currencyservice-57d67bb57d-75r4c, 0/1 Pending with Node: <none>; all other 10 pods are 1/1 Running. Pod sheet: PodScheduled False, Node-Selectors: region=cn-north, Events: Warning Fa

### case-91

- **结论**：`app/paymentservice` + `node_selector_mismatch` ｜ 标签 `app/paymentservice` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 136,951
- **raw 日志**：[results/1226_1414_tsm-v2-b151/raw/1226_1414_boutique-scheduling-91](../results/1226_1414_tsm-v2-b151/raw/1226_1414_boutique-scheduling-91/)（ndjson / mcp.jsonl / meta）
- **摘要**：入口服务 frontend 的错误日志占主导（135/168）的报错是 'failed to charge card: ... dial tcp 10.68.180.200:50051: connect: connection refused'，即 checkout 调用 paymentservice(Service ClusterIP 10.68.180.200，声明端口 50051) 被拒；另有 30 次 'lookup shippingservice ... no such host' 属次级噪声（shippingservice Service 存在、pod 1/1 Running）。对象层按 app=paymentservice 收窄后，pods 清单中唯一离群行为 paymentservice-5fc94bc4cd-ww7gc 0/1 Pending（其余 10 个服务全 1/1 Running），DescribeResource(pod) 显示 Node: <none>、PodScheduled False、Node-Selectors: region=cn-north，Events 中 Warning FailedScheduling '0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) d

### case-92

- **结论**：`app/productcatalogservice` + `node_selector_mismatch` ｜ 标签 `app/productcatalogservice` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2 · steps 16 · tokens 199,178
- **raw 日志**：[results/1226_1414_tsm-v2-b151/raw/1226_1414_boutique-scheduling-92](../results/1226_1414_tsm-v2-b151/raw/1226_1414_boutique-scheduling-92/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (169/674, 25%) show 'could not retrieve products: rpc error: code = Unavailable ... dial tcp 10.68.193.81:3550: connect: connection refused' pointing at productcatalogservice. That Service declares port 3550 (correct target), but CheckServiceConnectivity(productcatalogservice:3550) failed and GetResources(endpoints, productcatalogservice) returned '<none>' - no ready address behind the Service. The only workload pod productcatalogservice-5ddd857cb-xr5m9 is 0/1 Pending with Node: <none>, PodScheduled False, and Event 'Warning FailedScheduling: 0/4 nodes are available: 1 node

### case-93

- **结论**：`app/recommendationservice` + `node_selector_mismatch` ｜ 标签 `app/recommendationservice` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2667 · steps 16 · tokens 142,248
- **raw 日志**：[results/1226_1414_tsm-v2-b151/raw/1226_1414_boutique-scheduling-93](../results/1226_1414_tsm-v2-b151/raw/1226_1414_boutique-scheduling-93/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error log (108 errors, dominant 80x) shows 'failed to get product recommendations' with 'dial tcp 10.68.77.135:8080: connect: connection refused' - 10.68.77.135:8080 is the recommendationservice ClusterIP/port, and GetResources(endpoints, recommendationservice) returns '<none>'. Pod listing shows the single outlier: recommendationservice-697dc746b-tjglc 0/1 Pending (all other 10 pods 1/1 Running, 0 restarts). Its pod detail shows PodScheduled=False and 'FailedScheduling ... 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector', wit

### case-94

- **结论**：`app/redis-cart` + `node_selector_mismatch` ｜ 标签 `app/redis-cart` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 11 · tokens 119,530
- **raw 日志**：[results/1226_1521_tsm-v2-fix6/raw/1226_1521_boutique-scheduling-94](../results/1226_1521_tsm-v2-fix6/raw/1226_1521_boutique-scheduling-94/)（ndjson / mcp.jsonl / meta）
- **摘要**：Complaint side (GetErrorLogs frontend): 148/590 errors, dominant patterns 'could not retrieve cart' / 'failed to add to cart: ... UnableToConnect on redis-cart:6379' (cartservice -> redis-cart cart path broken). Inventory outlier: only redis-cart-5cfb66988f-hmgdm is 0/1 Pending with Node: <none>; all 10 peers are 1/1 Running. Pod sheet: PodScheduled False, Events show 'Warning FailedScheduling ... 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector.' (the single unschedulable line is the baseline SchedulingDisabled master, so the specific 

### case-95

- **结论**：`app/shippingservice` + `node_selector_mismatch` ｜ 标签 `app/shippingservice` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 147,908
- **raw 日志**：[results/1226_1414_tsm-v2-b151/raw/1226_1414_boutique-scheduling-95](../results/1226_1414_tsm-v2-b151/raw/1226_1414_boutique-scheduling-95/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend 错误日志 141 次主导模式为 'failed to get shipping quote: rpc error: code = Unavailable ... dial tcp 10.68.151.79:50051: connect: connection refused'，指向 shippingservice。pods 清单唯一离群行 shippingservice-6d69747df4-sk9mj 0/1 Pending 且 Node=<none>，endpoints/shippingservice=<none>、deployment 0/1 AVAILABLE 与 caller 的 connection refused 闭环。DescribeResource(pod) 显示 PodScheduled False、Node-Selectors: region=cn-north，Events: Warning FailedScheduling '0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector.'。节点面：master 为 Ready,SchedulingDisabled（98d 基线 cordon

### case-96

- **结论**：`app/cartservice` + `node_selector_mismatch` ｜ 标签 `app/cartservice` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 184,424
- **raw 日志**：[results/1226_1415_tsm-v2-b152/raw/1226_1415_boutique-scheduling-96](../results/1226_1415_tsm-v2-b152/raw/1226_1415_boutique-scheduling-96/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (167+116 hits) show 'dial tcp 10.68.203.73:7070: connect: connection refused' for cart calls; the cartservice Service exists with port 7070/TCP but CheckServiceConnectivity(cartservice, 7070) returned Connection Failed. Pods listing: cartservice-57585bd6c8-rcxq7 is 0/1 Pending, Node: <none>. Pod Events: 'Warning FailedScheduling ... 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector', and the pod spec carries Node-Selectors: env=prod, hardware=high-mem (confirmed by GetAppYAML nodeSelector: env: prod, hardware: high-me

### case-97

- **结论**：`app/checkoutservice` + `node_selector_mismatch` ｜ 标签 `app/checkoutservice` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 159,127
- **raw 日志**：[results/1226_1415_tsm-v2-b152/raw/1226_1415_boutique-scheduling-97](../results/1226_1415_tsm-v2-b152/raw/1226_1415_boutique-scheduling-97/)（ndjson / mcp.jsonl / meta）
- **摘要**：Complaint side: frontend GetErrorLogs shows 183 errors (24.8%), 181 identical samples of 'failed to complete the order: rpc error: code = Unavailable desc = connection error: transport: Error while dialing: dial tcp 10.68.124.133:5050: connect: connection refused' on POST /cart/checkout; 10.68.124.133:5050 is exactly checkoutservice's declared Service ClusterIP/port, and GetResources(endpoints, checkoutservice) returns '<none>' with deployment AVAILABLE 0/1. Pod inventory outlier: checkoutservice-65954496c7-gl7tx 0/1 Pending, Node: <none>, PodScheduled False (all other boutique pods Running 1/

### case-98

- **结论**：`app/currencyservice` + `node_selector_mismatch` ｜ 标签 `app/currencyservice` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 133,868
- **raw 日志**：[results/1226_1415_tsm-v2-b152/raw/1226_1415_boutique-scheduling-98](../results/1226_1415_tsm-v2-b152/raw/1226_1415_boutique-scheduling-98/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (182/726, 25% error ratio) are dominated by 180 hits of 'could not retrieve currencies: rpc error: code = Unavailable desc = connection error: transport: Error while dialing: dial tcp 10.68.227.6:7000: connect: connection refused' — a connection refusal on the currencyservice Service ClusterIP port 7000 as declared in the Service spec. GetResources(endpoints, name=currencyservice) shows ENDPOINTS <none> and Deployment currencyservice is READY 0/1, AVAILABLE 0, so the Service has zero bound endpoints. The only outlier pod in the namespace is currencyservice-5499d6c69c-b9x5n 

### case-99

- **结论**：`app/emailservice` + `node_selector_mismatch` ｜ 标签 `app/emailservice` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1667 · steps 19 · tokens 228,966
- **raw 日志**：[results/1226_1415_tsm-v2-b152/raw/1226_1415_boutique-scheduling-99](../results/1226_1415_tsm-v2-b152/raw/1226_1415_boutique-scheduling-99/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side: frontend error logs show DNS 'no such host' for shippingservice/productcatalogservice, but both Service objects exist, their pods are 1/1 Running, and a probe on shippingservice's declared port 50051 returned 'open / Connection Succeeded' - a transient startup artifact, not the breakpoint. Object layer: the only outlier in the boutique pod listing is 'emailservice-5968ff544f-nq5sc 0/1 Pending Node: <none>' (all other 10 services 1/1 Running). Pod sheet mechanism event: 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's nod

### case-100

- **结论**：`app/paymentservice` + `node_selector_mismatch` ｜ 标签 `app/paymentservice` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 184,906
- **raw 日志**：[results/1226_1509_tsm-v2-fix2/raw/1226_1509_boutique-scheduling-100](../results/1226_1509_tsm-v2-fix2/raw/1226_1509_boutique-scheduling-100/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend error logs (158/630 errors, ratio 0.2508) are dominated by 125 occurrences of 'failed to charge card: ... dial tcp 10.68.105.105:50051: connect: connection refused' — 10.68.105.105 is paymentservice's ClusterIP and 50051 its declared Service port. Pod scan shows one outlier: paymentservice-76df88bfb9-9wlfv 0/1 Pending (all other 10 pods 1/1 Running), and endpoints paymentservice = <none>, explaining the connection refused at ClusterIP level. The pod's own sheet carries the scheduling mechanism: 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) 

### case-101

- **结论**：`app/productcatalogservice` + `node_selector_mismatch` ｜ 标签 `app/productcatalogservice` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 140,818
- **raw 日志**：[results/1226_1055_tsm-v2-b9/raw/1226_1055_boutique-scheduling-101](../results/1226_1055_tsm-v2-b9/raw/1226_1055_boutique-scheduling-101/)（ndjson / mcp.jsonl / meta）
- **摘要**：Complaint side: frontend GetErrorLogs shows 168/670 errors, dominant patterns (85+81) 'could not retrieve product(s): rpc error: code = Unavailable desc = connection error: desc = transport: Error while dialing: dial tcp 10.68.40.126:3550: connect: connection refused' — i.e. its callee productcatalogservice:3550 (the port its Service declares) is unreachable. Object layer: GetResources(endpoints, productcatalogservice) returns ENDPOINTS <none>; the pods listing shows 10 of 11 pods Running 1/1 and the single outlier productcatalogservice-75c47675bc-b75ft as 0/1 Pending with NODE <none>. Mechani

### case-102

- **结论**：`app/redis-cart` + `node_selector_mismatch` ｜ 标签 `app/redis-cart` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2 · steps 16 · tokens 168,118
- **raw 日志**：[results/1226_1057_tsm-v2-b11/raw/1226_1057_boutique-scheduling-102](../results/1226_1057_tsm-v2-b11/raw/1226_1057_boutique-scheduling-102/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod redis-cart-7f99cf664-2pv92 is the single outlier in the boutique pods listing: 0/1 Pending, NODE=<none>, PodScheduled=False, events showing 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector.' Consequence chain: GetResources(endpoints, redis-cart) returns ENDPOINTS <none>; CheckServiceConnectivity(redis-cart, 6379) returns Connection Failed; frontend GetErrorLogs shows 114/454 errors (ratio 0.2511) with 'Can't access cart storage ... UnableToConnect on redis-cart:6379' from cartservice-79b49f5555-45kn6. Confi

### case-103

- **结论**：`app/shippingservice` + `node_selector_mismatch` ｜ 标签 `app/shippingservice` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 192,470
- **raw 日志**：[results/1226_1101_tsm-v2-b14/raw/1226_1101_boutique-scheduling-103](../results/1226_1101_tsm-v2-b14/raw/1226_1101_boutique-scheduling-103/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs: 142x 'failed to get shipping quote ... dial tcp 10.68.44.161:50051: connect: connection refused' (shippingservice ClusterIP, port 50051 as declared by its Service). Pods listing shows the single outlier: shippingservice-655675bf97-nv6rv 0/1 Pending (all other 10 services 1/1 Running); endpoints/shippingservice = <none>, i.e. no ready backend behind the Service. Pod detail: Node: <none>, PodScheduled False, Node-Selectors: env=prod, hardware=high-mem, with Events 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's no

### case-104

- **结论**：`app/adservice` + `node_selector_mismatch` ｜ 标签 `app/adservice` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 166,182
- **raw 日志**：[results/1226_1105_tsm-v2-b16/raw/1226_1105_boutique-scheduling-104](../results/1226_1105_tsm-v2-b16/raw/1226_1105_boutique-scheduling-104/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error log dominant pattern (149/181 errors): "failed to get ads: rpc error: code = Unavailable ... transport: Error while dialing: dial tcp 10.68.238.12:9555: connect: connection refused"; CheckServiceConnectivity(adservice, 9555, from Service spec port 9555) = Connection Failed. Pods listing shows the single outlier adservice-64c49bc688-bjcjw 0/1 Pending with Node <none> (all other 10 boutique pods 1/1 Running). Pod detail: PodScheduled False, Node-Selectors: disktype=ssd, Warning FailedScheduling "0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's no

### case-105

- **结论**：`app/cartservice` + `node_selector_mismatch` ｜ 标签 `app/cartservice` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 136,908
- **raw 日志**：[results/1226_1107_tsm-v2-b18/raw/1226_1107_boutique-scheduling-105](../results/1226_1107_tsm-v2-b18/raw/1226_1107_boutique-scheduling-105/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend (entry caller) error logs show 297 gRPC failures to cartservice only: 'could not retrieve cart: rpc error: code = Unavailable ... dial tcp 10.68.121.101:7070: connect: connection refused' - a partial unreachability confined to the cart path; the dialed port 7070 matches Service/cartservice's own declared port. Pod inventory has a single outlier: cartservice-6dd77c7477-glvbg 0/1 Pending with Node: <none> while the other 10 pods are 1/1 Running, so the Service has no ready endpoints and refuses connections. DescribeResource on that pod gives PodScheduled=False and the mechanism event: '

### case-106

- **结论**：`app/checkoutservice` + `node_selector_mismatch` ｜ 标签 `app/checkoutservice` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2 · steps 16 · tokens 170,117
- **raw 日志**：[results/1226_1112_tsm-v2-b21/raw/1226_1112_boutique-scheduling-106](../results/1226_1112_tsm-v2-b21/raw/1226_1112_boutique-scheduling-106/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend (entry caller) error log: 'failed to complete the order: rpc error: code = Unavailable desc = connection error: transport: Error while dialing: dial tcp 10.68.25.140:5050: connect: connection refused' on POST /cart/checkout (187/189 errors), and 10.68.25.140:5050 is exactly checkoutservice's Service ClusterIP and declared port. Pod inventory shows a single outlier: checkoutservice-7d6f67c45d-mclbm 0/1 Pending (Node: <none>), all other 10 pods 1/1 Running; endpoints for checkoutservice are <none> and an active TCP probe to 5050 returns Connection Failed. The pod's own Events record the

### case-107

- **结论**：`app/frontend` + `node_selector_mismatch` ｜ 标签 `app/frontend` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 158,776
- **raw 日志**：[results/1226_1115_tsm-v2-b23/raw/1226_1115_boutique-scheduling-107](../results/1226_1115_tsm-v2-b23/raw/1226_1115_boutique-scheduling-107/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend pod is the only outlier: frontend-9797cdb96-njsgm 0/1 Pending with Node: <none>; endpoints for Service frontend are '<none>' and CheckServiceConnectivity(frontend:80) returned 'Connection Failed', while all other 10 pods are 1/1 Running and all other Services resolve. Pod detail shows Node-Selectors: disktype=ssd and Events: 'Warning FailedScheduling 72s default-scheduler 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector.' GetClusterConfiguration / nodes listing show every worker is labeled disk-type=ssd (hyphenated) and no node

### case-108

- **结论**：`app/productcatalogservice` + `node_selector_mismatch` ｜ 标签 `app/productcatalogservice` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 112,159
- **raw 日志**：[results/1226_1119_tsm-v2-b26/raw/1226_1119_boutique-scheduling-108](../results/1226_1119_tsm-v2-b26/raw/1226_1119_boutique-scheduling-108/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend (entry service) error logs show 'dial tcp 10.68.248.225:3550: connect: connection refused' (182 of 184 errors) on productcatalogservice's declared Service port 3550. The only productcatalogservice pod (productcatalogservice-78dcf65f44-v85nt) is 0/1 Pending with Node: <none>, PodScheduled False, deployment 0/1 AVAILABLE; its Events read 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector'. The pod sheet shows Node-Selectors: disktype=ssd, while GetClusterConfiguration shows the worker nodes are labeled 'di

### case-109

- **结论**：`app/recommendationservice` + `node_selector_mismatch` ｜ 标签 `app/recommendationservice` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 137,059
- **raw 日志**：[results/1226_1122_tsm-v2-b28/raw/1226_1122_boutique-scheduling-109](../results/1226_1122_tsm-v2-b28/raw/1226_1122_boutique-scheduling-109/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs show 83/87 errors as 'failed to get product recommendations' with 'rpc error: code = Unavailable ... dial tcp 10.68.199.56:8080: connect: connection refused'. That ClusterIP is exactly the recommendationservice Service (port 8080), whose endpoints are '<none>'. The only outlier pod in the namespace is recommendationservice-54c95657c8-r4jxw: 0/1 Pending, Node: <none>, PodScheduled=False, with pod Event 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match Pod's node affinity/selector'. The pod sheet shows 'Node-Selectors: dis

### case-110

- **结论**：`app/redis-cart` + `node_selector_mismatch` ｜ 标签 `app/redis-cart` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1667 · steps 19 · tokens 196,606
- **raw 日志**：[results/1226_1130_tsm-v2-b33/raw/1226_1130_boutique-scheduling-110](../results/1226_1130_tsm-v2-b33/raw/1226_1130_boutique-scheduling-110/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: frontend error logs show 131/522 errors (25.1%), dominated by 'could not retrieve cart: rpc error: code = FailedPrecondition desc = Can't access cart storage ... UnableToConnect on redis-cart:6379' (60x) and 'failed to add to cart ... Can't access cart storage' (36x). Pod sweep: 10 of 11 pods Running 1/1 with 0 restarts; the only outlier is redis-cart-5d5fdb58ff-4xdq6 = 0/1 Pending, Node: <none>. Pod detail shows PodScheduled False, Node-Selectors: disktype=ssd, and the mechanism event 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn

### case-111

- **结论**：`app/shippingservice` + `node_selector_mismatch` ｜ 标签 `app/shippingservice` + `node_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2 · steps 16 · tokens 150,030
- **raw 日志**：[results/1226_1132_tsm-v2-b35/raw/1226_1132_boutique-scheduling-111](../results/1226_1132_tsm-v2-b35/raw/1226_1132_boutique-scheduling-111/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: frontend error logs (GetErrorLogs) show 151x 'failed to get shipping quote: rpc error: code = Unavailable ... dial tcp 10.68.6.225:50051: connect: connection refused' — 10.68.6.225:50051 is exactly the shippingservice Service's own declared ClusterIP:port. Inventory outlier: only pod shippingservice-6c796c756b-895lq is 0/1 Pending with Node: <none>, while all other 10 pods are 1/1 Running with 0 restarts; endpoints/shippingservice = <none>; deployment shippingservice 0/1 AVAILABLE. Mechanism event on the pod sheet: PodScheduled False, 'Warning FailedScheduling 0/4 nodes are avail

### case-112

- **结论**：`app/adservice` + `pod_anti_affinity_conflict` ｜ 标签 `app/adservice` + `pod_anti_affinity_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2222 · steps 19 · tokens 178,768
- **raw 日志**：[results/1226_1511_tsm-v2-fix4/raw/1226_1511_boutique-scheduling-112](../results/1226_1511_tsm-v2-fix4/raw/1226_1511_boutique-scheduling-112/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs point at adservice degradation ('failed to get ads: rpc error: code = DeadlineExceeded'); the productcatalogservice DNS lines are transient noise (Service 10.68.131.81:3550 exists, endpoints bound to 172.20.2.47:3550, pod 1/1 Running, connectivity probe on declared port 3550 = 'Connection Succeeded'). The only workload outlier is adservice: 5 desired replicas but 2 pods Pending (adservice-ffb868985-2qdss, adservice-ffb868985-jp22l), Node: <none>, PodScheduled: False. Both carry the mechanism event 'Warning FailedScheduling: 0/4 nodes are available: 1 node(s) were unschedula

### case-113

- **结论**：`app/cartservice` + `pod_anti_affinity_conflict` ｜ 标签 `app/cartservice` + `pod_anti_affinity_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1429 · steps 29 · tokens 360,135
- **raw 日志**：[results/1226_1139_tsm-v2-b40/raw/1226_1139_boutique-scheduling-113](../results/1226_1139_tsm-v2-b40/raw/1226_1139_boutique-scheduling-113/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side (entry service frontend) shows partial downstream call failures. Address layer ruled out: productcatalogservice and recommendationservice Services exist with correct Endpoints (productcatalogservice -> 172.20.1.157:3550), CheckServiceConnectivity succeeded on both declared ports (3550, 8080), frontend env addresses are correct (productcatalogservice:3550, recommendationservice:8080), no ResourceQuota exists in boutique, and those pods are 1/1 Running with 0 restarts. The object-layer outlier is cartservice: Deployment cartservice is 3/5 READY (3 AVAILABLE) and two pods (cartservic

### case-114

- **结论**：`app/checkoutservice` + `pod_anti_affinity_conflict` ｜ 标签 `app/checkoutservice` + `pod_anti_affinity_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3077 · steps 14 · tokens 136,540
- **raw 日志**：[results/1226_1142_tsm-v2-b42/raw/1226_1142_boutique-scheduling-114](../results/1226_1142_tsm-v2-b42/raw/1226_1142_boutique-scheduling-114/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error log shows checkout-service calls failing: 'failed to complete the order: rpc error: code = Unavailable ... lookup checkoutservice on 169.254.20.10:53: no such host'; the checkoutservice Service does exist (ClusterIP 10.68.50.212:5050) and binds only 3 endpoints (172.20.1.176, 172.20.2.73, 172.20.3.19) while the Deployment declares replicas: 5. Pods listing outliers: checkoutservice-fd5c7b5c4-m2xx8 and -mxfgs are 0/1 Pending with Node: <none>; all other boutique pods are 1/1 Running, 0 restarts. Both pending pods show 'Warning FailedScheduling: 0/4 nodes are available: 1 node(s) 

### case-115

- **结论**：`app/frontend` + `pod_anti_affinity_conflict` ｜ 标签 `app/frontend` + `pod_anti_affinity_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 21 · tokens 183,940
- **raw 日志**：[results/1226_1146_tsm-v2-b45/raw/1226_1146_boutique-scheduling-115](../results/1226_1146_tsm-v2-b45/raw/1226_1146_boutique-scheduling-115/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: frontend error logs show 'lookup productcatalogservice on 169.254.20.10:53: no such host', but the callee is healthy (productcatalogservice Service ClusterIP 10.68.217.141:3550 present, endpoints 172.20.1.219:3550 bound, CheckServiceConnectivity 'Connection Succeeded'), and no ResourceQuota exists in the namespace - so DNS/quota branches are excluded. Object layer outlier: Deployment frontend is READY 3/5, AVAILABLE 3, with 5 replicas; pods frontend-6bddc48849-nrmns and frontend-6bddc48849-rjn8t are Pending. Mechanism event on both Pending pods (DescribeResource pod Events): 'Fai

### case-116

- **结论**：`app/paymentservice` + `pod_anti_affinity_conflict` ｜ 标签 `app/paymentservice` + `pod_anti_affinity_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2857 · steps 15 · tokens 157,183
- **raw 日志**：[results/1226_1521_tsm-v2-fix6/raw/1226_1522_boutique-scheduling-116](../results/1226_1521_tsm-v2-fix6/raw/1226_1522_boutique-scheduling-116/)（ndjson / mcp.jsonl / meta）
- **摘要**：Two paymentservice pods (paymentservice-67987f6464-bzdlh, paymentservice-67987f6464-fg2kz) are Pending with PodScheduled=False; each pod's own sheet carries Warning FailedScheduling: '0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match pod anti-affinity rules.' The master node is Ready,SchedulingDisabled (baseline background), leaving 3 schedulable workers (worker-01/02/03), which already host one Running paymentservice pod each (172.20.1.238, 172.20.2.103, 172.20.3.23). GetAppYAML(paymentservice) shows spec.replicas=5 with a required podAntiAffinity (requiredDuringSc

### case-117

- **结论**：`app/productcatalogservice` + `pod_anti_affinity_conflict` ｜ 标签 `app/productcatalogservice` + `pod_anti_affinity_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2857 · steps 15 · tokens 116,129
- **raw 日志**：[results/1226_1509_tsm-v2-fix2/raw/1226_1509_boutique-scheduling-117](../results/1226_1509_tsm-v2-fix2/raw/1226_1509_boutique-scheduling-117/)（ndjson / mcp.jsonl / meta）
- **摘要**：Inventory scan of namespace boutique showed productcatalogservice as the only outlier: 2 of its 5 pods (productcatalogservice-647dd4d4fd-kz9dz, productcatalogservice-647dd4d4fd-ndzwh) are Pending with Node <none> while all other services are 1/1 Running. Complaint side (entry caller frontend) logged 22 errors: 'could not retrieve products: rpc error: code = Unavailable ... dial tcp: lookup productcatalogservice on 169.254.20.10:53: no such host'. Ruled out addressing: the Service object exists (ClusterIP 10.68.249.140, port 3550), endpoints are populated (172.20.1.244:3550,172.20.2.120:3550,17

### case-118

- **结论**：`app/redis-cart` + `pod_anti_affinity_conflict` ｜ 标签 `app/redis-cart` + `pod_anti_affinity_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.12 · steps 26 · tokens 358,383
- **raw 日志**：[results/1226_1155_tsm-v2-b52/raw/1226_1155_boutique-scheduling-118](../results/1226_1155_tsm-v2-b52/raw/1226_1155_boutique-scheduling-118/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry signal: frontend error logs show unreachability ("lookup productcatalogservice on 169.254.20.10:53: no such host") but those lines are 29 min older than the live pod generation; the callee is healthy (pod productcatalogservice-ddb46fc86-84rnx 1/1 Running, Service 10.68.245.30:3550 present, Endpoints 172.20.1.22:3550 bound, CheckServiceConnectivity 3550 = Connection Succeeded). No ResourceQuota object exists in boutique (quota branch excluded) and the namespace events surface is empty. The only workload outlier in the pod sheet is redis-cart: 3 pods Running (one per worker node) and 2 pod

### case-119

- **结论**：`app/shippingservice` + `pod_anti_affinity_conflict` ｜ 标签 `app/shippingservice` + `pod_anti_affinity_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2857 · steps 15 · tokens 120,162
- **raw 日志**：[results/1226_1158_tsm-v2-b54/raw/1226_1158_boutique-scheduling-119](../results/1226_1158_tsm-v2-b54/raw/1226_1158_boutique-scheduling-119/)（ndjson / mcp.jsonl / meta）
- **摘要**：boutique 里唯一离群对象是 shippingservice：5 个副本中 3 个 Running（worker-01/02/03 各一），2 个 pod（shippingservice-57cffd957b-nk5sm / -wrdd2）永久 Pending 且 Node: <none>。两者 DescribeResource 的 Events 一致给出: 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match pod anti-affinity rules.'，PodScheduled=False；无 FailedCreate/FailedMount/image-pull 行，ServiceAccount shippingservice 存在。节点侧一般面：master 为 Ready,SchedulingDisabled（控制面常态），worker-01/02/03 均 Ready 可调度，故实际只有 3 个可放置节点，且已被 3 个 Running pod 各占其一。GetAppYAML(shippingservice) 逐字确认机制配置：replicas: 5 且 deployment 带 affinity.podA

### case-120

- **结论**：`app/adservice` + `pod_anti_affinity_conflict` ｜ 标签 `app/adservice` + `pod_anti_affinity_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2 · steps 16 · tokens 144,968
- **raw 日志**：[results/1226_1204_tsm-v2-b59/raw/1226_1204_boutique-scheduling-120](../results/1226_1204_tsm-v2-b59/raw/1226_1204_boutique-scheduling-120/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs are dominated by 136/170 'failed to get ads: rpc error code=Unavailable ... dial tcp 10.68.217.124:9555: connect: connection refused'. That IP:port is exactly the adservice Service (ClusterIP 10.68.217.124, port 9555/TCP, selector app=adservice), so addressing is intact; CheckServiceConnectivity(adservice,9555) = Connection Failed and GetResources(endpoints, adservice) = ENDPOINTS <none>. The only outlier in the pod inventory is adservice-5fb4d887f7-whb5t 0/1 Pending with Node: <none>; its pod detail shows PodScheduled False and the mechanism event 'Warning FailedScheduling

### case-121

- **结论**：`app/cartservice` + `pod_anti_affinity_conflict` ｜ 标签 `app/cartservice` + `pod_anti_affinity_conflict`（✓ 逐字命中）
- **流程**：MC 0.6667 · EOC 0 · ECR 0 · EE 0.1667 · steps 13 · tokens 114,959
- **raw 日志**：[results/1226_1207_tsm-v2-b61/raw/1226_1207_boutique-scheduling-121](../results/1226_1207_tsm-v2-b61/raw/1226_1207_boutique-scheduling-121/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs show the dominant failure is cartservice unreachable: 165x 'could not retrieve cart' + 102x 'failed to add to cart' with 'dial tcp 10.68.106.185:7070: connect: connection refused'. Endpoints for Service cartservice are '<none>'. Pod listing shows the single outlier cartservice-66bc57588b-tpnjj 0/1 Pending (all other services 1/1 Running). DescribeResource(pod) gives Node: <none>, PodScheduled False, Warning FailedScheduling: '0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match pod anti-affinity rules'. GetClusterConfiguration shows all 4 nodes Read

### case-122

- **结论**：`app/checkoutservice` + `pod_anti_affinity_conflict` ｜ 标签 `app/checkoutservice` + `pod_anti_affinity_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2 · steps 16 · tokens 164,141
- **raw 日志**：[results/1226_1211_tsm-v2-b64/raw/1226_1211_boutique-scheduling-122](../results/1226_1211_tsm-v2-b64/raw/1226_1211_boutique-scheduling-122/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side: frontend error logs show 184 identical failures — "failed to complete the order: rpc error: code = Unavailable desc = connection error: ... dial tcp 10.68.191.242:5050: connect: connection refused" on POST /cart/checkout; 10.68.191.242:5050 is checkoutservice's ClusterIP and its Service-declared port. endpoints/checkoutservice is <none> and the TCP probe on checkoutservice:5050 returns Connection Failed, so the Service has no ready backend. Workload inventory outlier: checkoutservice-776b564747-8rxf9 is 0/1 Pending with Node: <none> (all 14 peer pods are 1/1 Running, RESTARTS=0). 

### case-123

- **结论**：`app/currencyservice` + `pod_anti_affinity_conflict` ｜ 标签 `app/currencyservice` + `pod_anti_affinity_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 140,580
- **raw 日志**：[results/1226_1214_tsm-v2-b66/raw/1226_1214_boutique-scheduling-123](../results/1226_1214_tsm-v2-b66/raw/1226_1214_boutique-scheduling-123/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (171/175 errors) show 'could not retrieve currencies: rpc error: code = Unavailable ... dial tcp 10.68.88.199:7000: connect: connection refused', naming currencyservice (Service port 7000) as the unreachable victim. The only outlier pod in the boutique namespace is currencyservice-8c5948dc9-c2v8j: READY 0/1, STATUS Pending, NODE <none>, PodScheduled False, with event 'Warning FailedScheduling: 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match pod anti-affinity rules.' Node listing shows only master is Ready,SchedulingDisabled (baseline cordon, ta

### case-124

- **结论**：`app/emailservice` + `pod_anti_affinity_conflict` ｜ 标签 `app/emailservice` + `pod_anti_affinity_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 156,603
- **raw 日志**：[results/1226_1217_tsm-v2-b68/raw/1226_1217_boutique-scheduling-124](../results/1226_1217_tsm-v2-b68/raw/1226_1217_boutique-scheduling-124/)（ndjson / mcp.jsonl / meta）
- **摘要**：Namespace boutique: emailservice pod emailservice-7cbb96f5c5-w6n56 is stuck in Pending with Node: <none> (all other 15 pods 1/1 Running, 0 restarts). Its own Events show 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match pod anti-affinity rules'. Node listing: master is Ready,SchedulingDisabled (explains the 1 unschedulable), while worker-01/02/03 are Ready and untainted. GetAppYAML(emailservice) shows a HARD podAntiAffinity (requiredDuringSchedulingIgnoredDuringExecution) with labelSelector service In [backend] and topologyKey kubernetes.io

### case-125

- **结论**：`app/frontend` + `pod_anti_affinity_conflict` ｜ 标签 `app/frontend` + `pod_anti_affinity_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 132,945
- **raw 日志**：[results/1226_1219_tsm-v2-b70/raw/1226_1219_boutique-scheduling-125](../results/1226_1219_tsm-v2-b70/raw/1226_1219_boutique-scheduling-125/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry service frontend is unschedulable: pod frontend-556c8b56f-n7fhk is 0/1 Pending with Node <none>, PodScheduled=False, and Service frontend has ENDPOINTS <none>, so user traffic has no serving backend (availability disruption). The pod's own Events show the mechanism: Warning FailedScheduling - '0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match pod anti-affinity rules.' Node listing explains the first count (master is Ready,SchedulingDisabled/cordoned, 94d) while worker-01/02/03 are Ready. GetAppYAML(frontend) shows a hard podAntiAffinity rule: requiredDuringSch

### case-126

- **结论**：`app/paymentservice` + `pod_anti_affinity_conflict` ｜ 标签 `app/paymentservice` + `pod_anti_affinity_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 156,421
- **raw 日志**：[results/1226_1222_tsm-v2-b72/raw/1226_1222_boutique-scheduling-126](../results/1226_1222_tsm-v2-b72/raw/1226_1222_boutique-scheduling-126/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom 'Service Availability Disruption.' in boutique. Inventory listing showed the single outlier paymentservice-594d87444c-pwk96 as 0/1 Pending with NODE <none> while all other 14 pods were 1/1 Running. Signal side first: Service paymentservice declares port 50051/TCP, CheckServiceConnectivity(paymentservice:50051) returned 'Connection Failed' and GetResources(endpoints, name=paymentservice) returned 'ENDPOINTS: <none>'. The pod's own Events record the mechanism: Warning FailedScheduling from default-scheduler, '0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match p

### case-127

- **结论**：`app/redis-cart` + `pod_anti_affinity_conflict` ｜ 标签 `app/redis-cart` + `pod_anti_affinity_conflict`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 68,267
- **raw 日志**：[results/1226_1224_tsm-v2-b74/raw/1226_1224_boutique-scheduling-127](../results/1226_1224_tsm-v2-b74/raw/1226_1224_boutique-scheduling-127/)（ndjson / mcp.jsonl / meta）
- **摘要**：Scheduling-stage break: pod redis-cart-8454c66588-pf7bs is Pending with PodScheduled=False and event 'Warning FailedScheduling: 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) didn't match pod anti-affinity rules.' GetAppYAML(redis-cart) shows the Deployment template carries requiredDuringSchedulingIgnoredDuringExecution podAntiAffinity with labelSelector matchExpressions service In [backend] on topologyKey kubernetes.io/hostname. GetResources(pods, label_selector=service=backend) shows 4 backend-service-* pods, one per node (master, worker-01, worker-02, worker-03), satisfyin

### case-128

- **结论**：`app/redis-cart` + `pvc_access_mode_mismatch` ｜ 标签 `app/redis-cart` + `pvc_access_mode_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4375 · steps 17 · tokens 174,650
- **raw 日志**：[results/1226_1227_tsm-v2-b76/raw/1226_1227_boutique-scheduling-128](../results/1226_1227_tsm-v2-b76/raw/1226_1227_boutique-scheduling-128/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry-side signal: frontend error logs (124/527, 23.5%) all report cart storage unreachable - 'Can't access cart storage. StackExchange.Redis.RedisConnectionException: UnableToConnect on redis-cart:6379' from cartservice-7c5f46fc47-xh86l, failing /cart, /product/* and /cart/checkout. Pod inventory outlier: redis-cart-68db7b6f97-qt7nr is 0/1 Pending while all 10 other pods are 1/1 Running. Pod sheet: Node <none>, PodScheduled False, Events 'Warning FailedScheduling 0/4 nodes are available: pod has unbound immediate PersistentVolumeClaims' - the blocker is an unbound PVC, not taint/cordon/select

### case-129

- **结论**：`app/redis-cart` + `pvc_access_mode_mismatch` ｜ 标签 `app/redis-cart` + `pvc_access_mode_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2778 · steps 19 · tokens 202,214
- **raw 日志**：[results/1226_1230_tsm-v2-b78/raw/1226_1230_boutique-scheduling-129](../results/1226_1230_tsm-v2-b78/raw/1226_1230_boutique-scheduling-129/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing shows redis-cart-68db7b6f97-fqzcz as the only outlier: 0/1 Pending, Node <none>. Its Service redis-cart declares 6379/TCP but GetResources(endpoints, name=redis-cart) returns ENDPOINTS <none>, i.e. the reachability break. Pod sheet: PodScheduled False and Warning FailedScheduling from default-scheduler: '0/4 nodes are available: pod has unbound immediate PersistentVolumeClaims'; the pod mounts PVC redis-cart-pvc. PVC redis-cart-pvc is Pending with event 'no persistent volumes available for this claim and no storage class is set'. No ResourceQuota object exists in boutique (quota b

### case-130

- **结论**：`app/redis-cart` + `pvc_access_mode_mismatch` ｜ 标签 `app/redis-cart` + `pvc_access_mode_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3043 · steps 24 · tokens 253,238
- **raw 日志**：[results/1226_1237_tsm-v2-b82/raw/1226_1237_boutique-scheduling-130](../results/1226_1237_tsm-v2-b82/raw/1226_1237_boutique-scheduling-130/)（ndjson / mcp.jsonl / meta）
- **摘要**：入口 frontend 错误日志仅为 GCE metadata 噪声；boutique pods 清单唯一离群行为 redis-cart-68db7b6f97-8w4pp（0/1 Pending, Node: <none>），其余 10 个 pod 均 1/1 Running。pod 详情机制事件: 'Warning FailedScheduling 0/4 nodes are available: pod has unbound immediate PersistentVolumeClaims', PodScheduled=False, 卷 redis-data 引用 ClaimName redis-cart-pvc。namespace 无任何 ResourceQuota（No resources found），配额分支排除。PVC redis-cart-pvc 状态 Pending，事件 'FailedBinding: no persistent volumes available for this claim and no storage class is set'。配置面 GetAppYAML(redis-cart) 显示 PVC 请求 accessModes: [ReadWriteOnce, ReadOnlyMany]、storage 1Gi、storageClassNa

### case-131

- **结论**：`app/redis-cart` + `pvc_selector_mismatch` ｜ 标签 `app/redis-cart` + `pvc_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4375 · steps 17 · tokens 172,247
- **raw 日志**：[results/1226_1240_tsm-v2-b84/raw/1226_1240_boutique-scheduling-131](../results/1226_1240_tsm-v2-b84/raw/1226_1240_boutique-scheduling-131/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side (complaint first): frontend GetErrorLogs shows 116/522 errors, all on cart paths - 'could not retrieve cart: rpc error: code = FailedPrecondition desc = Can't access cart storage ... RedisConnectionException ... Last Connection Exception: UnableToConnect on redis-cart:6379 ... serverEndpoint: redis-cart:6379'; product/recommendation paths stay healthy => partial unreachability. Pod inventory has exactly one outlier: redis-cart-68db7b6f97-h6h7k 0/1 Pending (all 10 other pods 1/1 Running). Pod sheet: Node: <none>, PodScheduled False, Events 'Warning FailedScheduling 0/4 nodes are av

### case-132

- **结论**：`app/redis-cart` + `pvc_selector_mismatch` ｜ 标签 `app/redis-cart` + `pvc_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 22 · tokens 250,372
- **raw 日志**：[results/1226_1244_tsm-v2-b86/raw/1226_1244_boutique-scheduling-132](../results/1226_1244_tsm-v2-b86/raw/1226_1244_boutique-scheduling-132/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal first: frontend error logs (117/511 errors) show 67x 'could not retrieve cart: rpc error: code = FailedPrecondition desc = Can't access cart storage ... UnableToConnect on redis-cart:6379/Interactive' plus 'failed to add to cart' and 'failed to complete the order: cart failure', i.e. only the cart path is broken (partial unreachability). Dependency graph: frontend -> cartservice -> redis-cart (leaf DB). Object layer: Service redis-cart (ClusterIP 10.68.15.125, 6379/TCP) has Endpoints <none>; pod redis-cart-68db7b6f97-4ql95 is Pending with Node: <none>, READY 0/1. Pod Events: 'Warning Fa

### case-133

- **结论**：`app/redis-cart` + `pvc_selector_mismatch` ｜ 标签 `app/redis-cart` + `pvc_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 19 · tokens 201,616
- **raw 日志**：[results/1226_1247_tsm-v2-b88/raw/1226_1247_boutique-scheduling-133](../results/1226_1247_tsm-v2-b88/raw/1226_1247_boutique-scheduling-133/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: frontend error logs carry only GCE metadata noise; pods listing shows exactly one outlier - redis-cart-68db7b6f97-gcxs9 0/1 Pending with Node <none>, all other 10 boutique services are 1/1 Running (matching 'Partial' unreachability). Pod sheet: PodScheduled False with Warning FailedScheduling '0/4 nodes are available: pod has unbound immediate PersistentVolumeClaims' - a storage binding blocker, not node capacity/taint/cordon. The pod mounts PVC redis-cart-pvc, which is itself Pending with event 'FailedBinding: no persistent volumes available for this claim and no storage class i

### case-134

- **结论**：`app/redis-cart` + `pvc_storage_class_mismatch` ｜ 标签 `app/redis-cart` + `pvc_storage_class_mismatch`（✓ 逐字命中）
- **流程**：MC 0.75 · EOC 0.75 · ECR 0 · EE 0.2222 · steps 19 · tokens 227,954
- **raw 日志**：[results/1226_1250_tsm-v2-b90/raw/1226_1250_boutique-scheduling-134](../results/1226_1250_tsm-v2-b90/raw/1226_1250_boutique-scheduling-134/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (122/546, 22.3%) all funnel to cartservice -> redis-cart:6379 'UnableToConnect'; cartservice error logs (360/968, 37.2%) show the same 'UnableToConnect on redis-cart:6379' and endpoints of Service redis-cart are '<none>'. Pod scan shows the single outlier redis-cart-68db7b6f97-hfwt6 0/1 Pending with Events 'Warning FailedScheduling: 0/4 nodes are available: pod has unbound immediate PersistentVolumeClaims'. Its PVC redis-cart-pvc is Pending with STORAGECLASS 'fast-sdd' and Events 'Warning ProvisioningFailed: storageclass.storage.k8s.io "fast-sdd" not found', while the clust

### case-135

- **结论**：`app/redis-cart` + `pvc_storage_class_mismatch` ｜ 标签 `app/redis-cart` + `pvc_storage_class_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3846 · steps 14 · tokens 163,941
- **raw 日志**：[results/1226_1253_tsm-v2-b92/raw/1226_1253_boutique-scheduling-135](../results/1226_1253_tsm-v2-b92/raw/1226_1253_boutique-scheduling-135/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (120/517, 23.2%) show cart calls failing with 'Can't access cart storage ... RedisConnectionException: It was not possible to connect to the redis server(s). ConnectTimeout ... serverEndpoint: redis-cart:6379' from cartservice. Pod inventory shows the single outlier redis-cart-68db7b6f97-kksc7 0/1 Pending (all other 10 boutique pods Running 1/1, 0 restarts). DescribeResource(pod) gives Node: <none>, PodScheduled False and event 'Warning FailedScheduling 0/4 nodes are available: pod has unbound immediate PersistentVolumeClaims.', with volume redis-data -> PVC redis-cart-pvc.

### case-136

- **结论**：`app/redis-cart` + `pvc_storage_class_mismatch` ｜ 标签 `app/redis-cart` + `pvc_storage_class_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2778 · steps 19 · tokens 170,591
- **raw 日志**：[results/1226_1255_tsm-v2-b93/raw/1226_1255_boutique-scheduling-136](../results/1226_1255_tsm-v2-b93/raw/1226_1255_boutique-scheduling-136/)（ndjson / mcp.jsonl / meta）
- **摘要**：Only outlier in pods listing: redis-cart-68db7b6f97-2jwj6 0/1 Pending (Node: <none>); connectivity probe on the Service-declared port CheckServiceConnectivity(redis-cart,6379) = Connection Failed and endpoints/redis-cart = <none>. Pod sheet shows 'FailedScheduling: 0/4 nodes are available: pod has unbound immediate PersistentVolumeClaims'. No ResourceQuota exists in namespace boutique (quota branch excluded). PVC redis-cart-pvc is Pending with VOLUME empty and STORAGECLASS fast-ssd; its own event: 'Warning ProvisioningFailed persistentvolume-controller storageclass.storage.k8s.io "fast-ssd" no

### case-137

- **结论**：`app/redis-cart` + `pv_binding_occupied` ｜ 标签 `app/redis-cart` + `pv_binding_occupied`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1905 · steps 22 · tokens 245,691
- **raw 日志**：[results/1226_1511_tsm-v2-fix4/raw/1226_1511_boutique-scheduling-137](../results/1226_1511_tsm-v2-fix4/raw/1226_1511_boutique-scheduling-137/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (119/525, ratio 0.227) are dominated by 79x 'could not retrieve cart ... Can't access cart storage ... It was not possible to connect to the redis server(s). ConnectTimeout ... serverEndpoint: redis-cart:6379, clientName: cartservice-7c5f46fc47-vwv8w' - the failing target is redis-cart:6379, matching the redis-cart Service spec (port 6379/targetPort 6379); all other boutique services are Running, hence 'partial' unreachability. Pod inventory shows exactly one outlier: redis-cart-68db7b6f97-tl7f5 0/1 Pending, Node: <none>; endpoints/redis-cart is <none>. The pod sheet shows 

### case-138

- **结论**：`` + `` ｜ 标签 `app/redis-cart` + `pv_binding_occupied`（✗ 与标签不符）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1579 · steps 19 · tokens 166,357
- **raw 日志**：[results/1226_1259_tsm-v2-b96/raw/1226_1259_boutique-scheduling-138](../results/1226_1259_tsm-v2-b96/raw/1226_1259_boutique-scheduling-138/)（ndjson / mcp.jsonl / meta）
- **错误**：unparsed_final_answer

### case-139

- **结论**：`app/redis-cart` + `pv_binding_occupied` ｜ 标签 `app/redis-cart` + `pv_binding_occupied`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1765 · steps 18 · tokens 174,298
- **raw 日志**：[results/1226_1304_tsm-v2-b98/raw/1226_1304_boutique-scheduling-139](../results/1226_1304_tsm-v2-b98/raw/1226_1304_boutique-scheduling-139/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs: 'could not retrieve cart ... Can't access cart storage. RedisConnectionException: UnableToConnect on redis-cart:6379/Interactive, state: Connecting' (cartservice cannot reach redis-cart:6379). Pod listing shows the single outlier redis-cart-68db7b6f97-v52rv 0/1 Pending on no node; endpoints/redis-cart is <none>. DescribeResource(pod) Events: 'Warning FailedScheduling 0/4 nodes are available: pod has unbound immediate PersistentVolumeClaims.' DescribeResource(pvc redis-cart-pvc): 'Normal FailedBinding ... no persistent volumes available for this claim and no storage class i

### case-140

- **结论**：`app/redis-cart` + `pv_binding_occupied` ｜ 标签 `app/redis-cart` + `pv_binding_occupied`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.15 · steps 21 · tokens 178,892
- **raw 日志**：[results/1226_1309_tsm-v2-b101/raw/1226_1309_boutique-scheduling-140](../results/1226_1309_tsm-v2-b101/raw/1226_1309_boutique-scheduling-140/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: CheckServiceConnectivity(redis-cart, 6379) returned 'Connection Failed' and endpoints/redis-cart is '<none>' (6379 is the port the redis-cart Service spec declares). Pods listing: 10/11 pods Running 1/1, the sole outlier is redis-cart-68db7b6f97-gr64j READY 0/1 STATUS Pending NODE <none>. Pod detail: PodScheduled False with Event 'Warning FailedScheduling ... 0/4 nodes are available: pod has unbound immediate PersistentVolumeClaims'; the pod mounts claimName redis-cart-pvc. PVC redis-cart-pvc is Status Pending with Event 'FailedBinding ... no persistent volumes available for this

### case-141

- **结论**：`app/adservice` + `taint_toleration_mismatch` ｜ 标签 `app/adservice` + `taint_toleration_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 136,634
- **raw 日志**：[results/1226_1510_tsm-v2-fix3/raw/1226_1510_boutique-scheduling-141](../results/1226_1510_tsm-v2-fix3/raw/1226_1510_boutique-scheduling-141/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend error logs are dominated by 'failed to get ads: rpc error: code = Unavailable ... dial tcp 10.68.204.227:9555: connect: connection refused' (145/167 errors), and the adservice Service has no ready addresses (endpoints: adservice <none>). The only outlier pod is adservice-84dbdf99d-rhfrm 0/1 Pending (all 10 peer pods 1/1 Running). Its own Events record the mechanism: 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) had untolerated taint {critical: true}'. GetClusterConfiguration shows worker-01/02/03 each tainted 'critical=true:NoSchedule' and 

### case-142

- **结论**：`app/cartservice` + `taint_toleration_mismatch` ｜ 标签 `app/cartservice` + `taint_toleration_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 141,772
- **raw 日志**：[results/1226_1507_tsm-v2-fix1/raw/1226_1507_boutique-scheduling-142](../results/1226_1507_tsm-v2-fix1/raw/1226_1507_boutique-scheduling-142/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend (entry caller) error logs show 250/285 errors as 'dial tcp 10.68.180.199:7070: connect: connection refused' when calling cartservice (could not retrieve cart / failed to add to cart), naming cartservice as the unreachable service. Pod inventory outlier: cartservice-79b49f5555-pzjnb is 0/1 Pending with Node: <none>, while all other boutique pods are 1/1 Running. The pod's own Events carry the mechanism: 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) had untolerated taint {critical: true}' — the specific taint blocker wins over the single base

### case-143

- **结论**：`app/currencyservice` + `taint_toleration_mismatch` ｜ 标签 `app/currencyservice` + `taint_toleration_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 136,772
- **raw 日志**：[results/1226_1313_tsm-v2-b105/raw/1226_1313_boutique-scheduling-143](../results/1226_1313_tsm-v2-b105/raw/1226_1313_boutique-scheduling-143/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (158/172 errors) show 'could not retrieve currencies: rpc error: code = Unavailable ... dial tcp 10.68.227.117:7000: connect: connection refused'. Pod inventory outlier: currencyservice-75686c9564-x92gx 0/1 Pending, Node: <none>; endpoints for service currencyservice are <none>, so the Service has no backend. Pod detail Events: 'Warning FailedScheduling default-scheduler 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) had untolerated taint {critical: true}'. The pod's tolerations cover only node.kubernetes.io/not-ready and unreachable; GetAppYAML(currencyse

### case-144

- **结论**：`app/emailservice` + `taint_toleration_mismatch` ｜ 标签 `app/emailservice` + `taint_toleration_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1875 · steps 17 · tokens 190,808
- **raw 日志**：[results/1226_1314_tsm-v2-b106/raw/1226_1314_boutique-scheduling-144](../results/1226_1314_tsm-v2-b106/raw/1226_1314_boutique-scheduling-144/)（ndjson / mcp.jsonl / meta）
- **摘要**：Only emailservice is unreachable: GetResources(pods) shows emailservice-b78fc569b-htzsw 0/1 Pending with Node: <none> while all 10 peer pods are 1/1 Running with 0 restarts; endpoints for Service emailservice are <none> and CheckServiceConnectivity(emailservice, 5000) (the port the Service itself declares) returns 'Connection Failed'. The pod's own Events give the mechanism: 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) had untolerated taint {critical: true}. preemption: 0/4 ...'. GetClusterConfiguration shows worker-01/worker-02/worker-03 all carry

### case-145

- **结论**：`app/paymentservice` + `taint_toleration_mismatch` ｜ 标签 `app/paymentservice` + `taint_toleration_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2 · steps 16 · tokens 189,211
- **raw 日志**：[results/1226_1315_tsm-v2-b107/raw/1226_1316_boutique-scheduling-145](../results/1226_1315_tsm-v2-b107/raw/1226_1316_boutique-scheduling-145/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs show 171/173 errors of the same pattern: 'failed to complete the order: ... failed to charge card: ... dial tcp 10.68.228.198:50051: connect: connection refused' at POST /cart/checkout. Service paymentservice declares ClusterIP 10.68.228.198 port 50051/TCP (address correct), but CheckServiceConnectivity(paymentservice:50051) = 'Connection Failed' and GetResources(endpoints, paymentservice) = '<none>' (no ready backend). Deployment paymentservice is 0/1 AVAILABLE; pod paymentservice-78c5996648-qdrgb is 0/1 Pending with Node:<none>, PodScheduled False. Pod Events carry the me

### case-146

- **结论**：`app/productcatalogservice` + `taint_toleration_mismatch` ｜ 标签 `app/productcatalogservice` + `taint_toleration_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 136,868
- **raw 日志**：[results/1226_1317_tsm-v2-b108/raw/1226_1317_boutique-scheduling-146](../results/1226_1317_tsm-v2-b108/raw/1226_1317_boutique-scheduling-146/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (184 errors, 25% ratio) show 182 failures with 'could not retrieve products/product: rpc error: code = Unavailable ... dial tcp 10.68.24.13:3550: connect: connection refused'; 10.68.24.13:3550 is exactly productcatalogservice's ClusterIP/port from the Service spec, and its Endpoints object is '<none>'. Pod inventory shows a single outlier: productcatalogservice-ddb46fc86-hw4ft 0/1 Pending (all 10 other pods Running). Its pod sheet reports Node: <none>, PodScheduled False, and Events: Warning FailedScheduling 72s default-scheduler '0/4 nodes are available: 1 node(s) were uns

### case-147

- **结论**：`app/redis-cart` + `taint_toleration_mismatch` ｜ 标签 `app/redis-cart` + `taint_toleration_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2353 · steps 18 · tokens 200,253
- **raw 日志**：[results/1226_1319_tsm-v2-b110/raw/1226_1320_boutique-scheduling-147](../results/1226_1319_tsm-v2-b110/raw/1226_1320_boutique-scheduling-147/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side (frontend error logs) shows the entry caller failing on the cart path: 56x 'could not retrieve cart' and 25x 'failed to add to cart' with 'rpc error: code = FailedPrecondition desc = Can't access cart storage ... UnableToConnect on redis-cart:6379/Interactive ... last-heartbeat: never'. Object layer: the only outlier in the boutique pods listing is 'redis-cart-68db7b6f97-2s5j9 0/1 Pending 0 <none> <none>' (every other service pod is Running 1/1), and GetResources(endpoints, redis-cart) returns '<none>' - the Service has no bound backends. Mechanism event on the pod's own sheet: 'W

### case-148

- **结论**：`app/shippingservice` + `taint_toleration_mismatch` ｜ 标签 `app/shippingservice` + `taint_toleration_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 151,273
- **raw 日志**：[results/1226_1321_tsm-v2-b111/raw/1226_1321_boutique-scheduling-148](../results/1226_1321_tsm-v2-b111/raw/1226_1321_boutique-scheduling-148/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal first: frontend error logs (147/210 errors) show 'failed to get shipping quote: rpc error ... dial tcp 10.68.253.87:50051: connect: connection refused'; that IP:port is exactly the shippingservice ClusterIP (10.68.253.87:50051) whose endpoints are '<none>'. Inventory outlier: shippingservice-7cbfcb6d68-mzdls 0/1 Pending, Node: <none> (all other 10 pods 1/1 Running). Mechanism event on the pod sheet: Warning FailedScheduling '0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) had untolerated taint {critical: true}'. Node side: master is Ready,SchedulingDisabled (baseline); 

### case-149

- **结论**：`app/adservice` + `taint_toleration_mismatch` ｜ 标签 `app/adservice` + `taint_toleration_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 117,044
- **raw 日志**：[results/1226_1322_tsm-v2-b112/raw/1226_1322_boutique-scheduling-149](../results/1226_1322_tsm-v2-b112/raw/1226_1322_boutique-scheduling-149/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (157/159 errors) show 'failed to get ads: rpc error: code = Unavailable ... dial tcp 10.68.87.140:9555: connect: connection refused' — 10.68.87.140:9555 is the adservice Service ClusterIP and its declared port, so the unreachable target is adservice. Its pod adservice-676bb5bd5c-gbh7w is 0/1 Pending with Node: <none> and no IP, so the Service has no ready endpoints. Pod sheet: PodScheduled False, Warning FailedScheduling: '0/4 nodes are available: 1 node(s) had untolerated taint {node-unhealthy: true}, 1 node(s) were unschedulable, 2 node(s) didn't match Pod's node affinity

### case-150

- **结论**：`app/checkoutservice` + `taint_toleration_mismatch` ｜ 标签 `app/checkoutservice` + `taint_toleration_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2 · steps 16 · tokens 168,663
- **raw 日志**：[results/1226_1324_tsm-v2-b114/raw/1226_1324_boutique-scheduling-150](../results/1226_1324_tsm-v2-b114/raw/1226_1324_boutique-scheduling-150/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error log shows 166/168 errors as 'failed to complete the order: rpc error: code = Unavailable ... dial tcp 10.68.52.106:5050: connect: connection refused' on POST /cart/checkout (checkoutservice gRPC port 5050). Pod listing shows the single outlier checkoutservice-59664766bc-xvrbg 0/1 Pending with Node: <none>; Service endpoints for checkoutservice are <none>. Pod detail Events: 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) had untolerated taint {node-unhealthy: true}, 1 node(s) were unschedulable, 2 node(s) didn't match Pod's node affinity/selector'; pod Node-Selector

### case-151

- **结论**：`app/emailservice` + `taint_toleration_mismatch` ｜ 标签 `app/emailservice` + `taint_toleration_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1364 · steps 23 · tokens 309,676
- **raw 日志**：[results/1226_1325_tsm-v2-b115/raw/1226_1325_boutique-scheduling-151](../results/1226_1325_tsm-v2-b115/raw/1226_1325_boutique-scheduling-151/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs show partial downstream call failures (~5% error ratio) while the whole namespace's pod listing has exactly one outlier: emailservice-5dc98cf79d-sjbdt is 0/1 Pending with no IP. Its pod detail shows 'PodScheduled False', 'Node-Selectors: app=target-node', tolerations only for node.kubernetes.io/not-ready and unreachable, and Events: 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) had untolerated taint {node-unhealthy: true}, 1 node(s) were unschedulable, 2 node(s) didn't match Pod's node affinity/selector'. Node side: only worker-01 carries the label app=target

### case-152

- **结论**：`app/paymentservice` + `taint_toleration_mismatch` ｜ 标签 `app/paymentservice` + `taint_toleration_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1875 · steps 17 · tokens 162,661
- **raw 日志**：[results/1226_1327_tsm-v2-b116/raw/1226_1327_boutique-scheduling-152](../results/1226_1327_tsm-v2-b116/raw/1226_1327_boutique-scheduling-152/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend 错误日志主导模式(127/163): 'failed to charge card ... dial tcp 10.68.205.178:50051: connect: connection refused',该地址端口与 paymentservice Service 的 ClusterIP 及声明端口 50051 逐字吻合;实测 CheckServiceConnectivity(paymentservice,50051)=Connection Failed,GetResources(endpoints,paymentservice) 显示 ENDPOINTS 为 <none>。pod 清单中唯一离群行为 paymentservice-67f996f49d-hfg6c(0/1 Pending, NODE <none>)。DescribeResource 显示 PodScheduled False,Events 记录 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) had untolerated taint {node-unhealthy: true}, 1 node(s) were unschedulable, 2 node(s) didn't match Pod's node affini

### case-153

- **结论**：`app/productcatalogservice` + `taint_toleration_mismatch` ｜ 标签 `app/productcatalogservice` + `taint_toleration_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 112,599
- **raw 日志**：[results/1226_1327_tsm-v2-b116/raw/1226_1327_boutique-scheduling-153](../results/1226_1327_tsm-v2-b116/raw/1226_1327_boutique-scheduling-153/)（ndjson / mcp.jsonl / meta）
- **摘要**：前端 frontend 错误日志 171/690 条为 'could not retrieve products: rpc error: code = Unavailable ... dial tcp 10.68.204.67:3550: connect: connection refused'，指向 productcatalogservice 不可达。pods 清单唯一离群行 productcatalogservice-dfd4c7b9b-5cmn8 为 0/1 Pending、Node: <none>、PodScheduled False。DescribeResource(pod) 的机制事件为 'FailedScheduling: 0/4 nodes are available: 1 node(s) had untolerated taint {node-unhealthy: true}, 1 node(s) were unschedulable, 2 node(s) didn't match Pod's node affinity/selector'，显式 taint 行优先于泛化 selector 行。配置面 GetAppYAML 显示 Deployment 设 nodeSelector: app=target-node，而 tolerations 仅覆盖 not-rea

### case-154

- **结论**：`app/recommendationservice` + `taint_toleration_mismatch` ｜ 标签 `app/recommendationservice` + `taint_toleration_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 142,999
- **raw 日志**：[results/1226_1328_tsm-v2-b117/raw/1226_1328_boutique-scheduling-154](../results/1226_1328_tsm-v2-b117/raw/1226_1328_boutique-scheduling-154/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend error logs (90/113 errors) show 'failed to get product recommendations' with 'rpc error: code = Unavailable ... dial tcp 10.68.162.21:8080: connect: connection refused' - that ClusterIP is the recommendationservice Service, whose endpoints object is '<none>'. Namespace pod listing has exactly one outlier: recommendationservice-68858794d6-pd6vc = 0/1 Pending, Node: <none>. Its own Events carry: 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) had untolerated taint {node-unhealthy: true}, 1 node(s) were unschedulable, 2 node(s) didn't match Pod's node affinity/selector'. The

### case-155

- **结论**：`app/redis-cart` + `taint_toleration_mismatch` ｜ 标签 `app/redis-cart` + `taint_toleration_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2 · steps 16 · tokens 203,714
- **raw 日志**：[results/1226_1329_tsm-v2-b118/raw/1226_1329_boutique-scheduling-155](../results/1226_1329_tsm-v2-b118/raw/1226_1329_boutique-scheduling-155/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side first: cartservice error logs (276/744) show 'It was not possible to connect to the redis server(s). ConnectTimeout' against redis-cart:6379, echoed by the entry service frontend ('could not retrieve cart: rpc error code = FailedPrecondition desc = Can't access cart storage ... serverEndpoint: redis-cart:6379'). The namespace pods listing has exactly one outlier row: redis-cart-6587955858-h82lp 0/1 Pending, NODE=<none>, while all other 10 boutique pods are 1/1 Running on worker-02. The pod's own Events give the mechanism: 'Warning FailedScheduling 0/4 nodes are available: 1 node(s

### case-156

- **结论**：`app/shippingservice` + `taint_toleration_mismatch` ｜ 标签 `app/shippingservice` + `taint_toleration_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 13 · tokens 134,372
- **raw 日志**：[results/1226_1330_tsm-v2-b119/raw/1226_1330_boutique-scheduling-156](../results/1226_1330_tsm-v2-b119/raw/1226_1330_boutique-scheduling-156/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs show 163/165 errors: 'failed to get shipping quote: rpc error: code = Unavailable desc = connection error: ... dial tcp 10.68.226.143:50051: connect: connection refused' on GET /cart. Pod inventory outlier: shippingservice-6d544fbbbc-vskx4 is 0/1 Pending while all other 10 boutique pods are 1/1 Running. Pod detail: PodScheduled False, Node <none>, Node-Selectors: kubernetes.io/hostname=worker-01, tolerations only node.kubernetes.io/not-ready and unreachable, and Events: 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) had untolerated taint {node-unhealthy: true}

### case-157

- **结论**：`app/adservice` + `taint_toleration_mismatch` ｜ 标签 `app/adservice` + `taint_toleration_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 13 · tokens 138,963
- **raw 日志**：[results/1226_1509_tsm-v2-fix2/raw/1226_1509_boutique-scheduling-157](../results/1226_1509_tsm-v2-fix2/raw/1226_1509_boutique-scheduling-157/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend (entry caller) error logs are dominated by 151/176 failures: "failed to get ads: rpc error: code = Unavailable desc = connection error: desc = transport: Error while dialing: dial tcp 10.68.88.124:9555: connect: connection refused" - the adservice ClusterIP on its declared grpc port 9555. Inventory outlier: adservice-6cbcf4f588-gdnlr is the only non-running pod (READY 0/1, STATUS Pending, NODE <none>). Pod detail mechanism event: Warning FailedScheduling - "0/4 nodes are available: 1 node(s) had untolerated taint {workload: gpu}, 1 node(s) were unschedulable, 2 node(s) didn't match Po

### case-158

- **结论**：`app/cartservice` + `taint_toleration_mismatch` ｜ 标签 `app/cartservice` + `taint_toleration_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 140,461
- **raw 日志**：[results/1226_1331_tsm-v2-b120/raw/1226_1331_boutique-scheduling-158](../results/1226_1331_tsm-v2-b120/raw/1226_1331_boutique-scheduling-158/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: frontend error logs show 231 failures 'could not retrieve cart / failed to add to cart: rpc error: code = Unavailable ... dial tcp 10.68.97.38:7070: connect: connection refused', and GetResources(endpoints, name=cartservice) returns '<none>'. Pods listing (-o wide) has exactly one outlier: cartservice-8b95d4bb-r7jtd 0/1 Pending, NODE=<none>, while all 10 peers are 1/1 Running. DescribeResource(pod) shows PodScheduled False, Node-Selectors: workload=high-performance, tolerations only for node.kubernetes.io/not-ready and unreachable, and the mechanism event 'Warning FailedSchedulin

### case-159

- **结论**：`app/currencyservice` + `taint_toleration_mismatch` ｜ 标签 `app/currencyservice` + `taint_toleration_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 158,230
- **raw 日志**：[results/1226_1331_tsm-v2-b120/raw/1226_1331_boutique-scheduling-159](../results/1226_1331_tsm-v2-b120/raw/1226_1331_boutique-scheduling-159/)（ndjson / mcp.jsonl / meta）
- **摘要**：Namespace boutique: currencyservice Deployment pod currencyservice-5d6cb67d5b-hc5jg is 0/1 Pending with Node: <none>, while all 10 other services are 1/1 Running. Complaint side: frontend GetErrorLogs shows 145/670 errors (21.6%) - 'could not retrieve currencies: rpc error: code = Unavailable ... dial tcp 10.68.81.69:7000: connect: connection refused'; the currencyservice Service exists (ClusterIP 10.68.81.69, port 7000, matching the dialed port) but its endpoints are <none>, so the refusal is a no-ready-backend symptom, not DNS/addressing. Pod DescribeResource carries the scheduling line: Fai

### case-160

- **结论**：`app/emailservice` + `taint_toleration_mismatch` ｜ 标签 `app/emailservice` + `taint_toleration_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1364 · steps 23 · tokens 291,719
- **raw 日志**：[results/1226_1334_tsm-v2-b122/raw/1226_1334_boutique-scheduling-160](../results/1226_1334_tsm-v2-b122/raw/1226_1334_boutique-scheduling-160/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side (frontend error logs) showed DNS 'no such host' for productcatalogservice/shippingservice, but both Services exist with bound endpoints and CheckServiceConnectivity succeeded on their Service ports (172.20.1.217:3550 open, 172.20.1.220:50051 open), so those are transient startup resolution noise. The pods inventory has exactly one outlier: emailservice-5694b49ccc-xrtj7 0/1 Pending, Node <none>, and its Service endpoints are '<none>' while all 10 peer pods are 1/1 Running; CheckServiceConnectivity(emailservice, 5000) returned 'Connection Failed'. The pod's own Events carry the mech

### case-161

- **结论**：`app/frontend` + `taint_toleration_mismatch` ｜ 标签 `app/frontend` + `taint_toleration_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 146,130
- **raw 日志**：[results/1226_1334_tsm-v2-b122/raw/1226_1334_boutique-scheduling-161](../results/1226_1334_tsm-v2-b122/raw/1226_1334_boutique-scheduling-161/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry service frontend has no serving pod: GetResources(pods, boutique, -o wide) shows the only outlier row is frontend-8585db7589-dbt2h 0/1 Pending with Node <none>, while the other 10 pods are Running 1/1; GetResources(deployments, app=frontend) shows frontend 0/1 AVAILABLE. DescribeResource(pod frontend-8585db7589-dbt2h) shows PodScheduled False, Node-Selectors workload=high-performance, and only the two default not-ready/unreachable tolerations (no toleration for the pool taint), with the mechanism event: 'Warning FailedScheduling: 0/4 nodes are available: 1 node(s) didn't match Pod's node

### case-162

- **结论**：`app/paymentservice` + `taint_toleration_mismatch` ｜ 标签 `app/paymentservice` + `taint_toleration_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 156,582
- **raw 日志**：[results/1226_1335_tsm-v2-b123/raw/1226_1335_boutique-scheduling-162](../results/1226_1335_tsm-v2-b123/raw/1226_1335_boutique-scheduling-162/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (167/169 errors) show the checkout path failing: 'failed to charge card: rpc error: code = Unavailable desc = ... dial tcp 10.68.108.102:50051: connect: connection refused', i.e. paymentservice (gRPC 50051) unreachable. paymentservice endpoints are '<none>' and the only outlier pod is paymentservice-84c59c8dff-rbvz9 (0/1 Pending, Node: <none>, PodScheduled False). Its mechanism event: 'Warning FailedScheduling 72s default-scheduler 0/4 nodes are available: 1 node(s) had untolerated taint {environment: production}, 1 node(s) were unschedulable, 2 node(s) didn't match Pod's n

### case-163

- **结论**：`app/recommendationservice` + `taint_toleration_mismatch` ｜ 标签 `app/recommendationservice` + `taint_toleration_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 135,284
- **raw 日志**：[results/1226_1335_tsm-v2-b123/raw/1226_1335_boutique-scheduling-163](../results/1226_1335_tsm-v2-b123/raw/1226_1335_boutique-scheduling-163/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (83/99 errors) show 'failed to get product recommendations' with 'dial tcp 10.68.109.192:8080: connect: connection refused' pointing at recommendationservice. Pods inventory has one outlier: recommendationservice-698cd8974f-6m4k9 0/1 Pending, and endpoints for recommendationservice are '<none>', which explains the connection refused. DescribeResource(pod) shows Node: <none>, PodScheduled False, and FailedScheduling: '0/4 nodes are available: 1 node(s) had untolerated taint {compute: high-demand}, 1 node(s) were unschedulable, 2 node(s) didn't match Pod's node affinity/selec

### case-164

- **结论**：`app/redis-cart` + `taint_toleration_mismatch` ｜ 标签 `app/redis-cart` + `taint_toleration_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3077 · steps 14 · tokens 146,602
- **raw 日志**：[results/1226_1336_tsm-v2-b124/raw/1226_1336_boutique-scheduling-164](../results/1226_1336_tsm-v2-b124/raw/1226_1336_boutique-scheduling-164/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (130/518 errors) show 78 'Can't access cart storage ... RedisConnectionException: UnableToConnect on redis-cart:6379' from cartservice plus 32 'lookup productcatalogservice ... no such host' cascades. Pod inventory has exactly one outlier: redis-cart-64ffd47f7f-h796g is 0/1 Pending with Node: <none>. Its pod Events carry the mechanism: 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) were unschedulable, 3 node(s) had untolerated taint {kubernetes.io/arch: amd64}'. Node surface: only master is Ready,SchedulingDisabled with its normal node.kubernetes.io/unschedula

