# 评测明细 · boutique/admission — cloudopsbench

> 本家族已跑 **58/58** 题：JRA ✅58 ❌0 ｜ 证据链全闭 57 ｜ token 中位 141,857 ｜ 生成 2026-12-26T13:01:00.164Z
> 总账（覆盖度 / 汇总 / 索引）见 [../DETAIL.md](../DETAIL.md)；口径与列义同总账。

## 逐题校验表

| 案例 | CA | FA | JRA | MC | EOC | ECR | EE | steps | tokens | RAR | inv | 轮次 | 备注 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1](#case-1) | 1 | 1 | 1 | 1 | 1 | 1 | 0.5333 | 16 | 132,162 | 0 | 0 | 1226_1043_tsm-v2-b2 | 全对·链闭 |
| [2](#case-2) | 1 | 1 | 1 | 1 | 1 | 1 | 0.5 | 15 | 154,310 | 0 | 0 | 1226_1124_tsm-v2-b29 | 全对·链闭 |
| [3](#case-3) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4615 | 14 | 136,393 | 0 | 0 | 1226_1159_tsm-v2-b55 | 全对·链闭 |
| [4](#case-4) | 1 | 1 | 1 | 1 | 1 | 1 | 0.5333 | 16 | 138,943 | 0 | 0 | 1226_1232_tsm-v2-b79 | 全对·链闭 |
| [5](#case-5) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 134,062 | 0 | 0 | 1226_1306_tsm-v2-b99 | 全对·链闭 |
| [6](#case-6) | 1 | 1 | 1 | 1 | 1 | 1 | 0.5 | 17 | 144,364 | 0 | 0 | 1226_1322_tsm-v2-b112 | 全对·链闭 |
| [7](#case-7) | 1 | 1 | 1 | 1 | 1 | 1 | 0.5 | 15 | 154,360 | 0 | 0 | 1226_1323_tsm-v2-b113 | 全对·链闭 |
| [8](#case-8) | 1 | 1 | 1 | 1 | 1 | 1 | 0.5 | 15 | 113,017 | 0 | 0 | 1226_1324_tsm-v2-b114 | 全对·链闭 |
| [9](#case-9) | 1 | 1 | 1 | 1 | 1 | 1 | 0.6154 | 14 | 147,159 | 0 | 0 | 1226_1325_tsm-v2-b115 | 全对·链闭 |
| [10](#case-10) | 1 | 1 | 1 | 1 | 1 | 1 | 0.5 | 19 | 218,519 | 0 | 0 | 1226_1047_tsm-v2-b5 | 全对·链闭 |
| [11](#case-11) | 1 | 1 | 1 | 1 | 1 | 1 | 0.5556 | 19 | 135,632 | 0 | 0 | 1226_1051_tsm-v2-b7 | 全对·链闭 |
| [12](#case-12) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3846 | 14 | 108,186 | 0 | 0 | 1226_1056_tsm-v2-b10 | 全对·链闭 |
| [13](#case-13) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4 | 16 | 151,711 | 0 | 0 | 1226_1059_tsm-v2-b12 | 全对·链闭 |
| [14](#case-14) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4286 | 15 | 155,980 | 0 | 0 | 1226_1101_tsm-v2-b14 | 全对·链闭 |
| [15](#case-15) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4667 | 16 | 115,121 | 0 | 0 | 1226_1106_tsm-v2-b17 | 全对·链闭 |
| [16](#case-16) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 153,504 | 0 | 0 | 1226_1109_tsm-v2-b19 | 全对·链闭 |
| [17](#case-17) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4 | 16 | 128,780 | 0 | 0 | 1226_1113_tsm-v2-b22 | 全对·链闭 |
| [18](#case-18) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4444 | 19 | 140,160 | 0 | 0 | 1226_1116_tsm-v2-b24 | 全对·链闭 |
| [19](#case-19) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4375 | 17 | 160,454 | 0 | 0 | 1226_1119_tsm-v2-b26 | 全对·链闭 |
| [20](#case-20) | 1 | 1 | 1 | 1 | 1 | 1 | 0.5 | 15 | 146,190 | 0 | 0 | 1226_1127_tsm-v2-b31 | 全对·链闭 |
| [21](#case-21) | 1 | 1 | 1 | 0.75 | 0.25 | 0 | 0.3333 | 16 | 154,143 | 0 | 0 | 1226_1131_tsm-v2-b34 | 结果对·链未闭 |
| [22](#case-22) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4286 | 15 | 157,299 | 0 | 0 | 1226_1134_tsm-v2-b36 | 全对·链闭 |
| [23](#case-23) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3889 | 19 | 150,741 | 0 | 0 | 1226_1137_tsm-v2-b38 | 全对·链闭 |
| [24](#case-24) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4375 | 17 | 140,458 | 0 | 0 | 1226_1141_tsm-v2-b41 | 全对·链闭 |
| [25](#case-25) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4 | 16 | 111,725 | 0 | 0 | 1226_1144_tsm-v2-b43 | 全对·链闭 |
| [26](#case-26) | 1 | 1 | 1 | 1 | 0.5 | 1 | 0.4118 | 18 | 163,128 | 0 | 0 | 1226_1147_tsm-v2-b46 | 全对·链闭 |
| [27](#case-27) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4167 | 13 | 119,158 | 0 | 0 | 1226_1150_tsm-v2-b48 | 全对·链闭 |
| [28](#case-28) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3846 | 14 | 155,067 | 0 | 0 | 1226_1153_tsm-v2-b50 | 全对·链闭 |
| [29](#case-29) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3846 | 14 | 131,224 | 0 | 0 | 1226_1157_tsm-v2-b53 | 全对·链闭 |
| [30](#case-30) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4 | 16 | 136,529 | 0 | 0 | 1226_1203_tsm-v2-b58 | 全对·链闭 |
| [31](#case-31) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4286 | 15 | 120,692 | 0 | 0 | 1226_1206_tsm-v2-b60 | 全对·链闭 |
| [32](#case-32) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 131,682 | 0 | 0 | 1226_1209_tsm-v2-b62 | 全对·链闭 |
| [33](#case-33) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3846 | 14 | 131,992 | 0 | 0 | 1226_1211_tsm-v2-b64 | 全对·链闭 |
| [34](#case-34) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3846 | 14 | 137,301 | 0 | 0 | 1226_1215_tsm-v2-b67 | 全对·链闭 |
| [35](#case-35) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4444 | 19 | 154,650 | 0 | 0 | 1226_1218_tsm-v2-b69 | 全对·链闭 |
| [36](#case-36) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4615 | 14 | 151,536 | 0 | 0 | 1226_1220_tsm-v2-b71 | 全对·链闭 |
| [37](#case-37) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 109,285 | 0 | 0 | 1226_1223_tsm-v2-b73 | 全对·链闭 |
| [38](#case-38) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4667 | 16 | 127,519 | 0 | 0 | 1226_1226_tsm-v2-b75 | 全对·链闭 |
| [39](#case-39) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4286 | 15 | 153,449 | 0 | 0 | 1226_1228_tsm-v2-b77 | 全对·链闭 |
| [40](#case-40) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4 | 16 | 182,268 | 0 | 0 | 1226_1235_tsm-v2-b81 | 全对·链闭 |
| [41](#case-41) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3846 | 14 | 136,997 | 0 | 0 | 1226_1239_tsm-v2-b83 | 全对·链闭 |
| [42](#case-42) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4 | 16 | 145,598 | 0 | 0 | 1226_1242_tsm-v2-b85 | 全对·链闭 |
| [43](#case-43) | 1 | 1 | 1 | 1 | 0.75 | 1 | 0.3571 | 15 | 114,725 | 0 | 0 | 1226_1245_tsm-v2-b87 | 全对·链闭 |
| [44](#case-44) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4 | 16 | 130,479 | 0 | 0 | 1226_1249_tsm-v2-b89 | 全对·链闭 |
| [45](#case-45) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4167 | 13 | 129,700 | 0 | 0 | 1226_1252_tsm-v2-b91 | 全对·链闭 |
| [46](#case-46) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4286 | 15 | 152,221 | 0 | 0 | 1226_1253_tsm-v2-b92 | 全对·链闭 |
| [47](#case-47) | 1 | 1 | 1 | 1 | 0.3333 | 1 | 0.4286 | 15 | 60,769 | 0 | 0 | 1226_1256_tsm-v2-b94 | 全对·链闭 |
| [48](#case-48) | 1 | 1 | 1 | 1 | 1 | 1 | 0.225 | 41 | 222,524 | 0 | 0 | 1226_1259_tsm-v2-b96 | 全对·链闭 |
| [49](#case-49) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4286 | 15 | 120,957 | 0 | 0 | 1226_1303_tsm-v2-b97 | 全对·链闭 |
| [50](#case-50) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4118 | 18 | 157,402 | 0 | 0 | 1226_1307_tsm-v2-b100 | 全对·链闭 |
| [51](#case-51) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4615 | 14 | 136,976 | 0 | 0 | 1226_1310_tsm-v2-b102 | 全对·链闭 |
| [52](#case-52) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4615 | 14 | 154,188 | 0 | 0 | 1226_1311_tsm-v2-b103 | 全对·链闭 |
| [53](#case-53) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4 | 16 | 141,857 | 0 | 0 | 1226_1312_tsm-v2-b104 | 全对·链闭 |
| [54](#case-54) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4615 | 14 | 132,875 | 0 | 0 | 1226_1314_tsm-v2-b106 | 全对·链闭 |
| [55](#case-55) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4706 | 18 | 241,482 | 0 | 0 | 1226_1315_tsm-v2-b107 | 全对·链闭 |
| [56](#case-56) | 1 | 1 | 1 | 1 | 1 | 1 | 0.5385 | 14 | 170,802 | 0 | 0 | 1226_1317_tsm-v2-b108 | 全对·链闭 |
| [57](#case-57) | 1 | 1 | 1 | 1 | 1 | 1 | 0.5714 | 15 | 171,722 | 0 | 0 | 1226_1318_tsm-v2-b109 | 全对·链闭 |
| [58](#case-58) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4667 | 16 | 170,923 | 0 | 0 | 1226_1319_tsm-v2-b110 | 全对·链闭 |

## 证据正文

### case-1

- **结论**：`app/adservice` + `missing_service_account` ｜ 标签 `app/adservice` + `missing_service_account`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.5333 · steps 16 · tokens 132,162
- **raw 日志**：[results/1226_1043_tsm-v2-b2/raw/1226_1043_boutique-admission-1](../results/1226_1043_tsm-v2-b2/raw/1226_1043_boutique-admission-1/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: frontend error logs show 126/128 errors as 'failed to get ads: rpc error: code = Unavailable desc = connection error: desc = "transport: Error while dialing: dial tcp 10.68.76.205:9555: connect: connection refused"'. Outlier report over the pods listing: 10 of 11 boutique services are 1/1 Running with 0 RESTARTS, but adservice has NO pod at all; GetResources(pods, label_selector=app=adservice) returns 'No matching pods found', deployment adservice reads 0/1 AVAILABLE with UP-TO-DATE 0, endpoints adservice is '<none>', and CheckServiceConnectivity(adservice, 9555) on the Service-d

### case-2

- **结论**：`app/cartservice` + `missing_service_account` ｜ 标签 `app/cartservice` + `missing_service_account`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.5 · steps 15 · tokens 154,310
- **raw 日志**：[results/1226_1124_tsm-v2-b29/raw/1226_1124_boutique-admission-2](../results/1226_1124_tsm-v2-b29/raw/1226_1124_boutique-admission-2/)（ndjson / mcp.jsonl / meta）
- **摘要**：boutique namespace pods listing shows 10 healthy pods (1/1 Running, 0 restarts) with cartservice entirely absent. Complaint side: GetErrorLogs(frontend) reports 163 errors 'could not retrieve cart: rpc error: code = Unavailable desc = connection error: transport: Error while dialing: dial tcp 10.68.11.33:7070: connect: connection refused' plus 26 'failed to add to cart' and 8 checkout 'cart failure' errors - and 10.68.11.33:7070 is exactly the Service cartservice's own declared ClusterIP:port. GetResources(endpoints) shows 'cartservice <none>' while every other service has endpoints. Workload 

### case-3

- **结论**：`app/checkoutservice` + `missing_service_account` ｜ 标签 `app/checkoutservice` + `missing_service_account`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4615 · steps 14 · tokens 136,393
- **raw 日志**：[results/1226_1159_tsm-v2-b55/raw/1226_1159_boutique-admission-3](../results/1226_1159_tsm-v2-b55/raw/1226_1159_boutique-admission-3/)（ndjson / mcp.jsonl / meta）
- **摘要**：boutique 命名空间中 ingress 侧调用链断裂：frontend 错误日志 11 次报 POST /cart/checkout -> 'failed to complete the order: rpc error: code = Unavailable desc = connection error: desc = transport: Error while dialing: dial tcp 10.68.11.40:5050: connect: connection refused'，10.68.11.40:5050 正是 checkoutservice Service 的 ClusterIP 与声明端口（ClusterIP 10.68.11.40, port 5050/TCP targetPort 5050），其 endpoints 为 <none>。pods 清单显示其余 10 个服务 pod 全部 1/1 Running、RESTARTS=0，唯 checkoutservice 无任何 pod，Deployment checkoutservice 为 0/1 UP-TO-DATE 0 AVAILABLE 0。namespace 事件面唯一 Warning 为 'FailedCreate replicaset/checkoutservice-d4d5bb7d8

### case-4

- **结论**：`app/currencyservice` + `missing_service_account` ｜ 标签 `app/currencyservice` + `missing_service_account`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.5333 · steps 16 · tokens 138,943
- **raw 日志**：[results/1226_1232_tsm-v2-b79/raw/1226_1232_boutique-admission-4](../results/1226_1232_tsm-v2-b79/raw/1226_1232_boutique-admission-4/)（ndjson / mcp.jsonl / meta）
- **摘要**：首轮 pods 清单 10 个 Pod 全部 Running 但无 currencyservice 的 Pod；deployments 清单 currencyservice 0/1 (UP-TO-DATE 0, AVAILABLE 0) 为唯一离群行。症状侧 frontend 错误日志 218 条错误中 202 条 (ratio 0.1915) 为 could not retrieve currencies: rpc error: code = Unavailable ... dial tcp 10.68.161.153:7000: connect: connection refused。按 Service 自身声明核对：currencyservice Service 存在，ClusterIP 10.68.161.153、PORT 7000/TCP（与报错地址端口逐字一致），但 endpoints 为 <none>；GetResources(pods, label_selector=app=currencyservice) 返回 No matching pods found，即 Pod 从未被创建。namespace events 中的阻塞性 Warning 精确绑到该 ReplicaSet：'Warning FailedCreate replicaset/currencyserv

### case-5

- **结论**：`app/emailservice` + `missing_service_account` ｜ 标签 `app/emailservice` + `missing_service_account`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 134,062
- **raw 日志**：[results/1226_1306_tsm-v2-b99/raw/1226_1306_boutique-admission-5](../results/1226_1306_tsm-v2-b99/raw/1226_1306_boutique-admission-5/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom 'Service Availability Disruption.' in boutique. Pods listing shows every service Running (1/1, RESTARTS 0) except emailservice, which has NO pod at all; deployment emailservice reports 0/1 READY / 0 UP-TO-DATE. Signal side first: Service emailservice declares port 5000/TCP (ClusterIP 10.68.1.25) but its Endpoints are '<none>', and caller checkoutservice error logs repeat 'failed to send order confirmation ... rpc error: code = Unavailable desc = connection error: desc = "transport: Error while dialing: dial tcp 10.68.1.25:5000: connect: connection refused"' (10/34 log lines, ratio 0.29

### case-6

- **结论**：`app/frontend` + `missing_service_account` ｜ 标签 `app/frontend` + `missing_service_account`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.5 · steps 17 · tokens 144,364
- **raw 日志**：[results/1226_1322_tsm-v2-b112/raw/1226_1322_boutique-admission-6](../results/1226_1322_tsm-v2-b112/raw/1226_1322_boutique-admission-6/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend is the only service with no running pod: GetResources(pods,-o wide) lists 10 Running pods but none with app=frontend, and deployments shows 'frontend 0/1 0 0' (UP-TO-DATE 0 - ReplicaSet never created a pod). Complaint-side probe confirms the symptom: CheckServiceConnectivity(frontend, port 80 declared by its Service) = Connection Failed and endpoints/frontend = <none>. The namespace events surface carries the mechanism row: 'Warning FailedCreate replicaset/frontend-fbbd6d5f5 Error creating: pods "frontend-fbbd6d5f5-" is forbidden: error looking up service account boutique/frontend-mis

### case-7

- **结论**：`app/paymentservice` + `missing_service_account` ｜ 标签 `app/paymentservice` + `missing_service_account`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.5 · steps 15 · tokens 154,360
- **raw 日志**：[results/1226_1323_tsm-v2-b113/raw/1226_1323_boutique-admission-7](../results/1226_1323_tsm-v2-b113/raw/1226_1323_boutique-admission-7/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry caller frontend error log shows 'failed to charge card ... dial tcp 10.68.31.183:50051: connect: connection refused' pointing at paymentservice. Service paymentservice exists with ClusterIP 10.68.31.183 and port 50051/TCP (matches the log exactly), but endpoints/paymentservice is '<none>'. Deployment paymentservice reports 0/1 READY, 0 UP-TO-DATE, 0 AVAILABLE and GetResources(pods, label_selector=app=paymentservice) returns no pods. Namespace events carry the mechanism: 'Warning FailedCreate replicaset/paymentservice-f8f957d54 Error creating: pods "paymentservice-f8f957d54-" is forbidden

### case-8

- **结论**：`app/productcatalogservice` + `missing_service_account` ｜ 标签 `app/productcatalogservice` + `missing_service_account`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.5 · steps 15 · tokens 113,017
- **raw 日志**：[results/1226_1324_tsm-v2-b114/raw/1226_1324_boutique-admission-8](../results/1226_1324_tsm-v2-b114/raw/1226_1324_boutique-admission-8/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs show 171 errors with the dominant pattern 'could not retrieve product: rpc error: code = Unavailable desc = connection error: transport: Error while dialing: dial tcp 10.68.103.92:3550: connect: connection refused' (91x, plus 46x 'could not retrieve products' and 32x 'failed to connect to all addresses ... ipv4:10.68.103.92:3550 ... Connection refused'). 10.68.103.92:3550 is productcatalogservice's Service (ClusterIP 10.68.103.92, port 3550/TCP) whose Endpoints are '<none>'. The boutique pods listing shows 10 workloads Running but NO productcatalogservice pod exists; GetRes

### case-9

- **结论**：`app/recommendationservice` + `missing_service_account` ｜ 标签 `app/recommendationservice` + `missing_service_account`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.6154 · steps 14 · tokens 147,159
- **raw 日志**：[results/1226_1325_tsm-v2-b115/raw/1226_1325_boutique-admission-9](../results/1226_1325_tsm-v2-b115/raw/1226_1325_boutique-admission-9/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs dominated by 118/130 errors: "failed to get product recommendations" with rpc error Unavailable 'dial tcp 10.68.170.142:8080: connect: connection refused'; 10.68.170.142:8080 is the ClusterIP/port declared by Service recommendationservice, whose endpoints are <none>. Workload state: Deployment recommendationservice 0/1 available, 0 up-to-date, ReplicaFailure=True reason=FailedCreate, NewReplicaSet recommendationservice-7595cbfcbd (0/1 replicas created), and no pods exist for app=recommendationservice at all. Namespace events bind the mechanism verbatim: Warning FailedCreate

### case-10

- **结论**：`app/redis-cart` + `missing_service_account` ｜ 标签 `app/redis-cart` + `missing_service_account`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.5 · steps 19 · tokens 218,519
- **raw 日志**：[results/1226_1047_tsm-v2-b5/raw/1226_1047_boutique-admission-10](../results/1226_1047_tsm-v2-b5/raw/1226_1047_boutique-admission-10/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (Enter) show 84/402 errors (20.9%), dominated by 57+7 cart patterns: 'Can't access cart storage ... RedisConnectionException ... It was not possible to connect to the redis server(s). ConnectTimeout ... serverEndpoint: redis-cart:6379' plus 4 checkout failures on the same edge; GetServiceDependencies(frontend) confirms frontend -> cartservice -> redis-cart. redis-cart Service exists (ClusterIP 10.68.210.215, 6379/TCP) but its endpoints are '<none>' and CheckServiceConnectivity(redis-cart,6379) returned 'Connection Failed'. Workload outlier 1: redis-cart Deployment is 0/1 AV

### case-11

- **结论**：`app/shippingservice` + `missing_service_account` ｜ 标签 `app/shippingservice` + `missing_service_account`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.5556 · steps 19 · tokens 135,632
- **raw 日志**：[results/1226_1051_tsm-v2-b7/raw/1226_1051_boutique-admission-11](../results/1226_1051_tsm-v2-b7/raw/1226_1051_boutique-admission-11/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend error logs show the dominant failure: 52x 'failed to get shipping quote: rpc error: code = Unavailable ... dial tcp 10.68.246.211:50051: connect: connection refused' plus 9x checkout failures with 'shipping quote failure'; 10.68.246.211:50051 is exactly shippingservice's Service ClusterIP/port, so the port is not guessed. CheckServiceConnectivity(shippingservice:50051) = Connection Failed and endpoints/shippingservice = <none>. Workload scan shows all 10 other boutique pods 1/1 Running with 0 restarts, but no pod exists for app=shippingservice: deployment shippingservice is 0/1 UP-TO-

### case-12

- **结论**：`namespace/boutique` + `namespace_cpu_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_cpu_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3846 · steps 14 · tokens 108,186
- **raw 日志**：[results/1226_1056_tsm-v2-b10/raw/1226_1056_boutique-admission-12](../results/1226_1056_tsm-v2-b10/raw/1226_1056_boutique-admission-12/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (entry caller) show 126x 'failed to get ads: rpc error: code = Unavailable ... dial tcp 10.68.139.87:9555: connect: connection refused'; that IP:port is exactly adservice's Service (ClusterIP 10.68.139.87, port 9555/TCP), so the failing callee is adservice. adservice has no pods ('No matching pods found for selector app=adservice'), deployment adservice is 0/1 READY with UP-TO-DATE 0 (replicas desired 1, event 'Scaled up replica set adservice-b7d6498c7 to 1'), and Service endpoints are '<none>' -> no serving backend. Namespace events give the mechanism: Warning FailedCreate

### case-13

- **结论**：`namespace/boutique` + `namespace_cpu_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_cpu_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4 · steps 16 · tokens 151,711
- **raw 日志**：[results/1226_1059_tsm-v2-b12/raw/1226_1059_boutique-admission-13](../results/1226_1059_tsm-v2-b12/raw/1226_1059_boutique-admission-13/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs show 152x 'could not retrieve cart: ... dial tcp 10.68.54.225:7070: connect: connection refused' plus 'failed to add to cart' and checkout 'failed to get user cart' — the failing target is cartservice. Service cartservice (ClusterIP 10.68.54.225, port 7070) exists but its endpoints are '<none>' and GetResources(pods, label_selector=app=cartservice) returns no pods; deployment cartservice is 0/1 with UP-TO-DATE 0 (desired replicas 1), so the pods were never created. Namespace events repeatedly show 'Warning FailedCreate replicaset/cartservice-8cbf5b9d4: Error creating: pods 

### case-14

- **结论**：`namespace/boutique` + `namespace_cpu_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_cpu_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4286 · steps 15 · tokens 155,980
- **raw 日志**：[results/1226_1101_tsm-v2-b14/raw/1226_1101_boutique-admission-14](../results/1226_1101_tsm-v2-b14/raw/1226_1101_boutique-admission-14/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend error logs (17x) fail at POST /cart/checkout with 'rpc error: code = Unavailable ... dial tcp 10.68.168.63:5050: connect: connection refused', the address/port of the checkoutservice Service (ClusterIP 10.68.168.63, port 5050 -> targetPort 5050, selector app=checkoutservice matches the Deployment, so addressing is healthy). GetResources(endpoints, checkoutservice) shows ENDPOINTS <none> and the namespace pods listing contains no checkoutservice pod at all; the Deployment reports 0/1 ready, UP-TO-DATE 0 with condition ReplicaFailure=True Reason=FailedCreate and NewReplicaSet 0/1 replic

### case-15

- **结论**：`namespace/boutique` + `namespace_cpu_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_cpu_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4667 · steps 16 · tokens 115,121
- **raw 日志**：[results/1226_1106_tsm-v2-b17/raw/1226_1106_boutique-admission-15](../results/1226_1106_tsm-v2-b17/raw/1226_1106_boutique-admission-15/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (207 errors) are dominated by 'could not retrieve currencies: rpc error: code = Unavailable desc = connection error: desc = "transport: Error while dialing: dial tcp 10.68.22.190:7000: connect: connection refused"' plus checkout-path currency conversion failures - 10.68.22.190:7000 is currencyservice's ClusterIP and declared Service port; CheckServiceConnectivity(currencyservice,7000,boutique) = Connection Failed. Workload side: GetResources(pods, label_selector=app=currencyservice) returns no pods, GetResources(endpoints, name=currencyservice) = <none>, deployment currency

### case-16

- **结论**：`namespace/boutique` + `namespace_cpu_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_cpu_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 153,504
- **raw 日志**：[results/1226_1109_tsm-v2-b19/raw/1226_1109_boutique-admission-16](../results/1226_1109_tsm-v2-b19/raw/1226_1109_boutique-admission-16/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: frontend error logs carry only GCE-metadata noise (no downstream call errors), and the boutique pods listing shows all 10 running pods healthy (Running 1/1, RESTARTS 0) except that emailservice has NO pod at all. Object layer: deployment emailservice shows READY 0/1, UP-TO-DATE 0, AVAILABLE 0 while all 10 other deployments are 1/1 - pods were never created. Victim signal: CheckServiceConnectivity(emailservice, 5000) on the port its own Service spec declares (port 5000 -> targetPort 8080) returns 'Connection Failed'; GetResources(pods, label_selector=app=emailservice) returns 'No 

### case-17

- **结论**：`namespace/boutique` + `namespace_cpu_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_cpu_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4 · steps 16 · tokens 128,780
- **raw 日志**：[results/1226_1113_tsm-v2-b22/raw/1226_1113_boutique-admission-17](../results/1226_1113_tsm-v2-b22/raw/1226_1113_boutique-admission-17/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend is the only workload with no running instance: GetResources(deployments) shows frontend READY 0/1, UP-TO-DATE 0, AVAILABLE 0, and GetResources(pods, label_selector=app=frontend) returns no matching pods, while all 10 other boutique services are 1/1 Running with 0 RESTARTS. Endpoints confirm the caller-visible symptom: frontend and frontend-external show '<none>' while every other Service is bound to a pod IP. The mechanism event is repeated in the namespace events surface: 'Warning FailedCreate replicaset/frontend-64bcd9854d  Error creating: pods frontend-64bcd9854d-xxxx is forbidden:

### case-18

- **结论**：`namespace/boutique` + `namespace_cpu_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_cpu_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4444 · steps 19 · tokens 140,160
- **raw 日志**：[results/1226_1116_tsm-v2-b24/raw/1226_1116_boutique-admission-18](../results/1226_1116_tsm-v2-b24/raw/1226_1116_boutique-admission-18/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side (entry caller frontend) error log: 'failed to charge card ... rpc error: code = Unavailable ... dial tcp 10.68.128.36:50051: connect: connection refused' (14 occurrences) — 10.68.128.36:50051 is exactly the ClusterIP and declared port of Service paymentservice. Workload layer: pods listing in boutique shows 10 Running pods with NO paymentservice pod; GetResources(deployments, app=paymentservice) -> 0/1 READY, UP-TO-DATE 0, AVAILABLE 0; GetResources(pods, app=paymentservice) -> no matching pods; GetResources(endpoints, name=paymentservice) -> ENDPOINTS <none>, so the ClusterIP has n

### case-19

- **结论**：`namespace/boutique` + `namespace_cpu_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_cpu_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4375 · steps 17 · tokens 160,454
- **raw 日志**：[results/1226_1119_tsm-v2-b26/raw/1226_1119_boutique-admission-19](../results/1226_1119_tsm-v2-b26/raw/1226_1119_boutique-admission-19/)（ndjson / mcp.jsonl / meta）
- **摘要**：Complaint side: frontend error logs show 102+ occurrences of 'could not retrieve product: rpc error: code = Unavailable ... dial tcp 10.68.239.222:3550: connect: connection refused' (10.68.239.222 is productcatalogservice's ClusterIP, 3550 its declared Service port). Object layer: Service productcatalogservice exists with correct selector app=productcatalogservice and port 3550->3550, but ENDPOINTS = <none>; there are zero pods with label app=productcatalogservice; Deployment productcatalogservice reads '0/1 READY, 0 UP-TO-DATE, 1 desired | 0 updated | 0 total | 0 available' with condition Rep

### case-20

- **结论**：`namespace/boutique` + `namespace_cpu_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_cpu_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.5 · steps 15 · tokens 146,190
- **raw 日志**：[results/1226_1127_tsm-v2-b31/raw/1226_1127_boutique-admission-20](../results/1226_1127_tsm-v2-b31/raw/1226_1127_boutique-admission-20/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend error logs (71/485 lines) show cartservice failing with 'Can't access cart storage ... UnableToConnect on redis-cart:6379'. The pods inventory has 10 Running pods but no redis-cart pod; Deployment redis-cart is '1 desired | 0 updated | 0 total | 0 available' with condition ReplicaFailure=True FailedCreate, and Service endpoints redis-cart = <none>. Namespace events bind the mechanism verbatim: 'Warning FailedCreate replicaset/redis-cart-869b6f5f6d  Error creating: pods "redis-cart-869b6f5f6d-6l64d" is forbidden: exceeded quota: cpu-quota, requested: requests.cpu=1, used: requests.cpu=

### case-21

- **结论**：`namespace/boutique` + `namespace_cpu_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_cpu_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 0.75 · EOC 0.25 · ECR 0 · EE 0.3333 · steps 16 · tokens 154,143
- **raw 日志**：[results/1226_1131_tsm-v2-b34/raw/1226_1131_boutique-admission-21](../results/1226_1131_tsm-v2-b34/raw/1226_1131_boutique-admission-21/)（ndjson / mcp.jsonl / meta）
- **摘要**：Namespace boutique CPU quota exhausted. frontend error logs show the failing edge: 57x "failed to get shipping quote: rpc error: code = Unavailable ... dial tcp 10.68.237.216:50051: connect: connection refused". That IP/port is exactly Service shippingservice (ClusterIP 10.68.237.216, port grpc 50051/TCP), but endpoints/shippingservice is <none> and GetResources(pods, label_selector=app=shippingservice) returns no matching pods, while all other 10 boutique pods are Running 1/1 with 0 restarts. shippingservice's own error log is clean (leaf service, no downstream). Namespace events expose the m

### case-22

- **结论**：`namespace/boutique` + `namespace_memory_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_memory_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4286 · steps 15 · tokens 157,299
- **raw 日志**：[results/1226_1134_tsm-v2-b36/raw/1226_1134_boutique-admission-22](../results/1226_1134_tsm-v2-b36/raw/1226_1134_boutique-admission-22/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry caller frontend GetErrorLogs shows 105 identical errors: 'failed to get ads: rpc error: code = Unavailable desc = connection error: transport: Error while dialing: dial tcp 10.68.248.19:9555: connect: connection refused' on GET / — the adservice ClusterIP:9555 (port verified in the Service spec). Inventory scan: all 10 boutique pods are 1/1 Running with 0 restarts, but adservice has NO pod at all ('No matching pods found for selector app=adservice'); deployment/adservice is 0/1 desired, UP-TO-DATE 0, AVAILABLE 0, condition ReplicaFailure=True reason FailedCreate, NewReplicaSet adservice-

### case-23

- **结论**：`namespace/boutique` + `namespace_memory_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_memory_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3889 · steps 19 · tokens 150,741
- **raw 日志**：[results/1226_1137_tsm-v2-b38/raw/1226_1137_boutique-admission-23](../results/1226_1137_tsm-v2-b38/raw/1226_1137_boutique-admission-23/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side: frontend error logs (198 errors, 21.7%) show 163+21+12 failures all dialing a single downstream: 'rpc error: code = Unavailable desc = connection error: dial tcp 10.68.118.132:7070: connect: connection refused' (could not retrieve cart / failed to add to cart / cart failure during checkout). Victim side: Service cartservice exists (ClusterIP 10.68.118.132, port 7070/TCP) but GetResources(endpoints, cartservice) = <none> and CheckServiceConnectivity(cartservice, 7070) = Connection Failed. Object layer: pods inventory shows 10 healthy services (1/1 Running, 0 RESTARTS) but NO cartse

### case-24

- **结论**：`namespace/boutique` + `namespace_memory_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_memory_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4375 · steps 17 · tokens 140,458
- **raw 日志**：[results/1226_1141_tsm-v2-b41/raw/1226_1141_boutique-admission-24](../results/1226_1141_tsm-v2-b41/raw/1226_1141_boutique-admission-24/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend (entry caller) error logs show the failing edge to checkoutservice: 'failed to complete the order: rpc error: code = Unavailable ... dial tcp 10.68.232.185:5050: connect: connection refused'. The checkoutservice Service exists (ClusterIP 10.68.232.185, 5050/TCP, selector app=checkoutservice matches the template), but endpoints/checkoutservice is '<none>'. A namespace-wide pods scan shows every other boutique pod Running 1/1 with 0 RESTARTS while NO pod with app=checkoutservice exists at all; the Deployment reports READY 0/1, UP-TO-DATE 0, AVAILABLE 0 and condition ReplicaFailure=True 

### case-25

- **结论**：`namespace/boutique` + `namespace_memory_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_memory_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4 · steps 16 · tokens 111,725
- **raw 日志**：[results/1226_1144_tsm-v2-b43/raw/1226_1144_boutique-admission-25](../results/1226_1144_tsm-v2-b43/raw/1226_1144_boutique-admission-25/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: frontend error logs (183/193 errors) show 'could not retrieve currencies: rpc error: code = Unavailable ... dial tcp 10.68.182.150:7000: connect: connection refused', and checkoutservice shows 'failed to convert currency: ... 10.68.182.150:7000 connect: connection refused' — the break is on currencyservice (port 7000), whose ClusterIP 10.68.182.150:7000 matches the failing address; CheckServiceConnectivity(currencyservice, 7000) returned Connection Failed. Object layer: the pods listing shows 10 services Running but NO currencyservice pod at all (GetResources(pods, label_selector

### case-26

- **结论**：`namespace/boutique` + `namespace_memory_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_memory_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.5 · ECR 1 · EE 0.4118 · steps 18 · tokens 163,128
- **raw 日志**：[results/1226_1147_tsm-v2-b46/raw/1226_1147_boutique-admission-26](../results/1226_1147_tsm-v2-b46/raw/1226_1147_boutique-admission-26/)（ndjson / mcp.jsonl / meta）
- **摘要**：Namespace-scoped memory quota exhausted. Caller checkoutservice logged 12 errors: 'failed to send order confirmation ... rpc error: code = Unavailable ... dial tcp 10.68.161.240:5000: connect: connection refused' — 10.68.161.240:5000 is the emailservice ClusterIP and its Service-declared port. Pods listing for the namespace has no emailservice pod at all (10 pods for 11 services); GetResources(pods, label_selector=app=emailservice) returned no matching pods; endpoints/emailservice = <none>; CheckServiceConnectivity(emailservice,5000) = Connection Failed; Deployment emailservice is 0/1 READY, U

### case-27

- **结论**：`namespace/boutique` + `namespace_memory_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_memory_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4167 · steps 13 · tokens 119,158
- **raw 日志**：[results/1226_1150_tsm-v2-b48/raw/1226_1150_boutique-admission-27](../results/1226_1150_tsm-v2-b48/raw/1226_1150_boutique-admission-27/)（ndjson / mcp.jsonl / meta）
- **摘要**：All 10 non-frontend pods are 1/1 Running with 0 restarts, but the frontend pod is entirely absent; frontend Service endpoints are '<none>' while every other service has a ready address, matching 'Partial Service Unreachability'. frontend Deployment is 0/1 (UP-TO-DATE 0), so its pod was never created. The namespace events carry the mechanism: replicaset/frontend-78fdd6f7d6 Warning FailedCreate: pods "frontend-78fdd6f7d6-mvqsk" is forbidden: exceeded quota: memory-request-quota, requested: requests.memory=300Mi, used: requests.memory=3000Mi, limited: requests.memory=3Gi. Closure: the ResourceQuo

### case-28

- **结论**：`namespace/boutique` + `namespace_memory_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_memory_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3846 · steps 14 · tokens 155,067
- **raw 日志**：[results/1226_1153_tsm-v2-b50/raw/1226_1153_boutique-admission-28](../results/1226_1153_tsm-v2-b50/raw/1226_1153_boutique-admission-28/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: frontend error logs show 12x 'failed to complete the order: rpc error: code = Internal desc = failed to charge card: could not charge the card: rpc error: code = Unavailable desc = connection error: ... dial tcp 10.68.64.227:50051: connect: connection refused', and the endpoints listing shows 'paymentservice  <none>' while every other boutique Service has ready addresses (paymentservice ClusterIP 10.68.64.227, port 50051/TCP). Workload state pruned by the anchor: GetResources(pods, label_selector=app=paymentservice) returns no matching pods at all, and deployment paymentservice i

### case-29

- **结论**：`namespace/boutique` + `namespace_memory_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_memory_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3846 · steps 14 · tokens 131,224
- **raw 日志**：[results/1226_1157_tsm-v2-b53/raw/1226_1157_boutique-admission-29](../results/1226_1157_tsm-v2-b53/raw/1226_1157_boutique-admission-29/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: frontend error logs show 99x 'could not retrieve product: rpc error: code = Unavailable ... dial tcp 10.68.163.223:3550: connect: connection refused', i.e. the productcatalogservice Service (declared ClusterIP 10.68.163.223, port 3550) is unreachable. Anchor-pruned workload scan: pods listing shows 10 pods for the other services all 1/1 Running with 0 restarts, but NO pod exists for productcatalogservice; deployment productcatalogservice READY 0/1, UP-TO-DATE 0, AVAILABLE 0; endpoints/productcatalogservice = <none>. Namespace events surface binds the mechanism verbatim: 'Warning 

### case-30

- **结论**：`namespace/boutique` + `namespace_memory_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_memory_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4 · steps 16 · tokens 136,529
- **raw 日志**：[results/1226_1203_tsm-v2-b58/raw/1226_1203_boutique-admission-30](../results/1226_1203_tsm-v2-b58/raw/1226_1203_boutique-admission-30/)（ndjson / mcp.jsonl / meta）
- **摘要**：Complaint side: frontend error logs (103 occurrences) show 'failed to get product recommendations' with 'rpc error: code = Unavailable ... dial tcp 10.68.104.223:8080: connect: connection refused', targeting recommendationservice's declared Service port (ClusterIP 10.68.104.223, grpc 8080/TCP). Object layer: endpoints/recommendationservice is '<none>' and GetResources(pods, label_selector=app=recommendationservice) returns 'No matching pods found' - the pod was never created; deployment recommendationservice is 0/1 with ReplicaFailure True/Reason FailedCreate and 'NewReplicaSet: recommendation

### case-31

- **结论**：`namespace/boutique` + `namespace_memory_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_memory_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4286 · steps 15 · tokens 120,692
- **raw 日志**：[results/1226_1206_tsm-v2-b60/raw/1226_1206_boutique-admission-31](../results/1226_1206_tsm-v2-b60/raw/1226_1206_boutique-admission-31/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (87/408, 21.3%) show 'could not retrieve cart' / 'failed to add to cart' with 'UnableToConnect on redis-cart:6379/Interactive ... state: Connecting' (cartservice -> redis-cart, port 6379 as declared by the Service). Object layer (app=redis-cart): pods listing returns 'No matching pods found'; deployment redis-cart is READY 0/1, UP-TO-DATE 0, AVAILABLE 0, condition 'ReplicaFailure True FailedCreate', NewReplicaSet redis-cart-5858bb886 (0/1 replicas created). Service redis-cart ClusterIP 10.68.205.158 6379/TCP exists but endpoints = <none>, so the Service/DNS/port definition 

### case-32

- **结论**：`namespace/boutique` + `namespace_memory_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_memory_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 131,682
- **raw 日志**：[results/1226_1209_tsm-v2-b62/raw/1226_1209_boutique-admission-32](../results/1226_1209_tsm-v2-b62/raw/1226_1209_boutique-admission-32/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: frontend error log shows 52x "failed to get shipping quote: rpc error: code = Unavailable ... dial tcp 10.68.123.226:50051: connect: connection refused" plus 11x checkout failures, and 10.68.123.226:50051 matches shippingservice's own Service ClusterIP/port from the services listing. Object layer: pods listing shows all other 10 boutique pods 1/1 Running with 0 restarts, but no shippingservice pod exists (label_selector app=shippingservice returns nothing), endpoints/shippingservice = <none>, and deployment shippingservice is 0/1 with 0 UP-TO-DATE (pods were never created). Mecha

### case-33

- **结论**：`namespace/boutique` + `namespace_pod_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_pod_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3846 · steps 14 · tokens 131,992
- **raw 日志**：[results/1226_1211_tsm-v2-b64/raw/1226_1211_boutique-admission-33](../results/1226_1211_tsm-v2-b64/raw/1226_1211_boutique-admission-33/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: frontend error logs show 115 occurrences of 'failed to get ads: rpc error: code = Unavailable desc = connection error: transport: Error while dialing: dial tcp 10.68.203.112:9555: connect: connection refused' (error ratio 0.1214), pointing at adservice. Workload surface: namespace pods listing has no adservice pod at all (all other 10 workloads 1/1 Running, 0 restarts); GetResources(pods, label_selector=app=adservice) returns no matching pods; deployments shows 'adservice 0/1, UP-TO-DATE 0, AVAILABLE 0'. Reachability surface: services/adservice exists with ClusterIP 10.68.203.112

### case-34

- **结论**：`namespace/boutique` + `namespace_pod_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_pod_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3846 · steps 14 · tokens 137,301
- **raw 日志**：[results/1226_1215_tsm-v2-b67/raw/1226_1215_boutique-admission-34](../results/1226_1215_tsm-v2-b67/raw/1226_1215_boutique-admission-34/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend (entry caller) error logs: 192/857 errors, dominant pattern (160x) 'could not retrieve cart: rpc error: code = Unavailable desc = connection error: transport: Error while dialing: dial tcp 10.68.65.162:7070: connect: connection refused', plus 'failed to add to cart' (19x) and checkout 'cart failure: failed to get user cart during checkout' (11x) - all on the cartservice ClusterIP:7070. Deployment cartservice is 0/1 with UP-TO-DATE 0 and GetResources(pods, label_selector=app=cartservice) returns 'No matching pods found', so no cartservice pod was ever created; Service cartservice exist

### case-35

- **结论**：`namespace/boutique` + `namespace_pod_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_pod_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4444 · steps 19 · tokens 154,650
- **raw 日志**：[results/1226_1218_tsm-v2-b69/raw/1226_1218_boutique-admission-35](../results/1226_1218_tsm-v2-b69/raw/1226_1218_boutique-admission-35/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend error log (entry caller) shows 16x 'failed to complete the order: rpc error: code = Unavailable ... dial tcp 10.68.173.107:5050: connect: connection refused' on POST /cart/checkout; 10.68.173.107:5050 is exactly the checkoutservice Service ClusterIP/port. Service checkoutservice exists (ClusterIP 10.68.173.107, 5050/TCP) but its ENDPOINTS are '<none>' and a TCP probe to the declared port 5050 returns 'Connection Failed'. Workload surface: deployments shows checkoutservice 0/1 UP-TO-DATE 0 AVAILABLE 0 and GetResources(pods, label_selector=app=checkoutservice) returns no pods - the pod 

### case-36

- **结论**：`namespace/boutique` + `namespace_pod_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_pod_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4615 · steps 14 · tokens 151,536
- **raw 日志**：[results/1226_1220_tsm-v2-b71/raw/1226_1221_boutique-admission-36](../results/1226_1220_tsm-v2-b71/raw/1226_1221_boutique-admission-36/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend (entry caller) error logs: 190x 'could not retrieve currencies: rpc error: code = Unavailable ... dial tcp 10.68.179.223:7000: connect: connection refused' - connection refused on the currencyservice ClusterIP. Service currencyservice exists with declared port 7000/TCP (matches the dialled port, so no port-mapping fault) but its endpoints list is '<none>' and CheckServiceConnectivity(currencyservice,7000) returned 'Connection Failed'. GetResources(pods, label_selector=app=currencyservice) found no pods, and deployment currencyservice is 0/1 READY with 0 UP-TO-DATE and 0 AVAILABLE, i.e

### case-37

- **结论**：`namespace/boutique` + `namespace_pod_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_pod_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 109,285
- **raw 日志**：[results/1226_1223_tsm-v2-b73/raw/1226_1223_boutique-admission-37](../results/1226_1223_tsm-v2-b73/raw/1226_1223_boutique-admission-37/)（ndjson / mcp.jsonl / meta）
- **摘要**：Namespace boutique is blocked at the pod-creation admission surface by a full ResourceQuota. Pods listing shows all 10 pods Running/Ready with 0 restarts, but emailservice has NO pod at all; the deployments listing shows the outlier row 'emailservice 0/3 0 0' (UP-TO-DATE 0 = desired 3 replicas, zero pods ever created). The mechanism event is repeated in the namespace events: 'Warning FailedCreate replicaset/emailservice-c86b9b8f6 Error creating: pods "emailservice-c86b9b8f6-vcr4t" is forbidden: exceeded quota: pod-count-quota, requested: pods=1, used: pods=10, limited: pods=10'. The quota obje

### case-38

- **结论**：`namespace/boutique` + `namespace_pod_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_pod_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4667 · steps 16 · tokens 127,519
- **raw 日志**：[results/1226_1226_tsm-v2-b75/raw/1226_1226_boutique-admission-38](../results/1226_1226_tsm-v2-b75/raw/1226_1226_boutique-admission-38/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: entry service frontend is unreachable - CheckServiceConnectivity(frontend, 80, the port its Service spec declares) returns 'Connection Failed' and GetResources(endpoints, name=frontend) shows ENDPOINTS '<none>'; GetErrorLogs(frontend) has no lines and GetAlerts() shows no anomaly because the victim never got a container. Workload layer: the namespace pods listing has exactly 10 pods, all 1/1 Running with 0 RESTARTS, and NO frontend pod at all; GetResources(deployments) shows 'frontend 0/1, 0 UP-TO-DATE, 0 AVAILABLE' while the other 10 deployments are 1/1 - UP-TO-DATE 0 means the 

### case-39

- **结论**：`namespace/boutique` + `namespace_pod_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_pod_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4286 · steps 15 · tokens 153,449
- **raw 日志**：[results/1226_1228_tsm-v2-b77/raw/1226_1228_boutique-admission-39](../results/1226_1228_tsm-v2-b77/raw/1226_1228_boutique-admission-39/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing in boutique shows 10 pods all 1/1 Running with 0 restarts, but paymentservice has no pod at all. Complaint side: frontend error logs (15 occurrences) report 'failed to complete the order: rpc error: code = Internal desc = failed to charge card: ... rpc error: code = Unavailable desc = connection error: transport: Error while dialing: dial tcp 10.68.72.148:50051: connect: connection refused'; 10.68.72.148:50051 is exactly paymentservice's Service ClusterIP and declared port (services listing: paymentservice 10.68.72.148 50051/TCP). Object layer (anchored by app=paymentservice): dep

### case-40

- **结论**：`namespace/boutique` + `namespace_pod_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_pod_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4 · steps 16 · tokens 182,268
- **raw 日志**：[results/1226_1235_tsm-v2-b81/raw/1226_1235_boutique-admission-40](../results/1226_1235_tsm-v2-b81/raw/1226_1235_boutique-admission-40/)（ndjson / mcp.jsonl / meta）
- **摘要**：boutique pods listing shows 10/11 services running healthy (1/1 Running, 0 restarts) but NO pod for productcatalogservice; signal side: frontend GetErrorLogs 188/921 errors with 'could not retrieve product: rpc error: code = Unavailable ... dial tcp 10.68.143.225:3550: connect: connection refused' - that IP:port is exactly productcatalogservice's Service ClusterIP:3550 as declared in its Service spec, and GetResources(endpoints, productcatalogservice) = <none> (no ready backend). Workload layer: deployment productcatalogservice 0/1, UP-TO-DATE 0, AVAILABLE 0, label query 'app=productcatalogser

### case-41

- **结论**：`namespace/boutique` + `namespace_pod_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_pod_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3846 · steps 14 · tokens 136,997
- **raw 日志**：[results/1226_1239_tsm-v2-b83/raw/1226_1239_boutique-admission-41](../results/1226_1239_tsm-v2-b83/raw/1226_1239_boutique-admission-41/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: frontend error logs (131 occurrences, 13.9% of errors, largest cluster) report 'failed to get product recommendations' with 'rpc error: code = Unavailable ... dial tcp 10.68.188.125:8080: connect: connection refused'; 10.68.188.125:8080 is exactly the ClusterIP and declared grpc port (8080/TCP) of the recommendationservice Service, not a guessed port. Workload side (pruned by app label): deployment recommendationservice is READY 0/1, UP-TO-DATE 0, AVAILABLE 0; GetResources(pods, label_selector=app=recommendationservice) returns 'No matching pods found'; endpoints/recommendationse

### case-42

- **结论**：`namespace/boutique` + `namespace_pod_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_pod_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4 · steps 16 · tokens 145,598
- **raw 日志**：[results/1226_1242_tsm-v2-b85/raw/1226_1242_boutique-admission-42](../results/1226_1242_tsm-v2-b85/raw/1226_1242_boutique-admission-42/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry caller frontend GetErrorLogs shows 99/480 errors (20.6%), dominant pattern: 'could not retrieve cart ... Can't access cart storage ... RedisConnectionException: It was not possible to connect to the redis server(s). ConnectTimeout ... serverEndpoint: redis-cart:6379'. Dependency chain frontend -> cartservice -> redis-cart. Object layer: pods listing has 10 Running pods but none for redis-cart; GetResources(pods, app=redis-cart) = No matching pods found; Deployment redis-cart is 0/1 with UP-TO-DATE 0 / AVAILABLE 0; Service redis-cart exists (ClusterIP, 6379/TCP) with correct selector app=

### case-43

- **结论**：`namespace/boutique` + `namespace_pod_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_pod_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.75 · ECR 1 · EE 0.3571 · steps 15 · tokens 114,725
- **raw 日志**：[results/1226_1245_tsm-v2-b87/raw/1226_1246_boutique-admission-43](../results/1226_1245_tsm-v2-b87/raw/1226_1246_boutique-admission-43/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend (entry service) error logs show 'failed to get shipping quote' / 'shipping quote failure' with 'rpc error: code = Unavailable ... dial tcp 10.68.141.164:50051: connect: connection refused' (50 + 12 occurrences on /cart and /cart/checkout). The dial target matches Service shippingservice exactly (ClusterIP 10.68.141.164, declared port 50051), so addressing/port mapping is correct. reachability: endpoints/shippingservice = <none>, Deployment shippingservice READY 0/1 with UP-TO-DATE 0 AVAILABLE 0, and GetResources(pods, label_selector=app=shippingservice) returns no matching pods at all

### case-44

- **结论**：`namespace/boutique` + `namespace_service_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_service_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4 · steps 16 · tokens 130,479
- **raw 日志**：[results/1226_1249_tsm-v2-b89/raw/1226_1249_boutique-admission-44](../results/1226_1249_tsm-v2-b89/raw/1226_1249_boutique-admission-44/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error log shows 114/116 errors as: failed to get ads: rpc error: code = Unavailable desc = connection error: transport: Error while dialing: dial tcp: lookup adservice on 169.254.20.10:53: no such host (victim target = adservice). Service/Endpoints objects for adservice do not exist at all (NotFound: services "adservice" not found; endpoints "adservice" not found), while the adservice pod is healthy (adservice-64ddc5c766-qhppv 1/1 Running, RESTARTS 0, events all Normal) and GetAppYAML(adservice) shows the Deployment expects a ClusterIP Service on port 9555. Namespace quota closes the 

### case-45

- **结论**：`namespace/boutique` + `namespace_service_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_service_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4167 · steps 13 · tokens 129,700
- **raw 日志**：[results/1226_1252_tsm-v2-b91/raw/1226_1252_boutique-admission-45](../results/1226_1252_tsm-v2-b91/raw/1226_1252_boutique-admission-45/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side: frontend error logs (205/943 errors) show 164x 'could not retrieve cart: rpc error: code = Unavailable desc = connection error: desc = transport: Error while dialing: dial tcp: lookup cartservice on 169.254.20.10:53: no such host', plus 31x 'failed to add to cart' and 7x checkout 'cart failure: failed to get user cart during checkout' — all pointing at cartservice name resolution. Object layer: cartservice pod is healthy (cartservice-79b49f5555-278xc 1/1 Running 0 restarts, image already present), but GetResources(services, name=cartservice) returns 'Error from server (NotFound): 

### case-46

- **结论**：`namespace/boutique` + `namespace_service_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_service_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4286 · steps 15 · tokens 152,221
- **raw 日志**：[results/1226_1253_tsm-v2-b92/raw/1226_1253_boutique-admission-46](../results/1226_1253_tsm-v2-b92/raw/1226_1253_boutique-admission-46/)（ndjson / mcp.jsonl / meta）
- **摘要**：Complaint side first: frontend error log shows 7x 'rpc error: code = Unavailable ... dial tcp: lookup checkoutservice on 169.254.20.10:53: no such host' on /cart/checkout. Workload of the named target is healthy: deployment checkoutservice 1/1 AVAILABLE, pod checkoutservice-8445f8b6cb-k8lss 1/1 Running, RESTARTS 0 (rules out zero-replica / probe / image / restart classes). The real break is that the Service object itself was never created: GetResources(services, name=checkoutservice) -> NotFound: services 'checkoutservice' not found, and endpoints checkoutservice -> NotFound; the services list

### case-47

- **结论**：`namespace/boutique` + `namespace_service_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_service_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.3333 · ECR 1 · EE 0.4286 · steps 15 · tokens 60,769
- **raw 日志**：[results/1226_1256_tsm-v2-b94/raw/1226_1256_boutique-admission-47](../results/1226_1256_tsm-v2-b94/raw/1226_1256_boutique-admission-47/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend error logs are dominated by 182 occurrences of 'could not retrieve currencies: rpc error: code = Unavailable ... dial tcp: lookup currencyservice on 169.254.20.10:53: no such host'. The object layer is healthy: all 11 boutique pods are 1/1 Running with 0 RESTARTS and deployment/currencyservice is 1/1 AVAILABLE. The break is in the addressing layer: GetResources(services) lists only 11 Services and currencyservice is absent; DescribeResource(service, currencyservice) returns 'services "currencyservice" not found'; GetResources(endpoints, currencyservice) returns not found; CheckService

### case-48

- **结论**：`namespace/boutique` + `namespace_service_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_service_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.225 · steps 41 · tokens 222,524
- **raw 日志**：[results/1226_1259_tsm-v2-b96/raw/1226_1259_boutique-admission-48](../results/1226_1259_tsm-v2-b96/raw/1226_1259_boutique-admission-48/)（ndjson / mcp.jsonl / meta）
- **摘要**：Root cause is namespace-level Service quota exhaustion. checkoutservice logs show 7/25 lines with 'rpc error: code = Unavailable desc = connection error: desc = "transport: Error while dialing: dial tcp: lookup emailservice on 169.254.20.10:53: no such host"'. A direct probe CheckServiceConnectivity(emailservice,5000) returns Connection Failed, and GetResources(services, name=emailservice) returns 'Error from server (NotFound): services "emailservice" not found' with endpoints likewise absent. GetAppYAML(emailservice) shows the manifest does declare a Service emailservice (grpc port 5000 -> ta

### case-49

- **结论**：`namespace/boutique` + `namespace_service_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_service_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4286 · steps 15 · tokens 120,957
- **raw 日志**：[results/1226_1303_tsm-v2-b97/raw/1226_1303_boutique-admission-49](../results/1226_1303_tsm-v2-b97/raw/1226_1303_boutique-admission-49/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend service-name lookups fail while sibling services work: CheckServiceConnectivity(frontend,80) returned 'Connection Failed' whereas CheckServiceConnectivity(currencyservice,7000) returned 'currencyservice (172.20.2.48:7000) open / Connection Succeeded' (partial unreachability confirmed by probe). Workload layer is healthy: all 11 boutique pods are '1/1 Running' with RESTARTS 0, including frontend-657dd795f-pqlnn, so no scheduling/crash/probe/image branch applies. The break is at the address layer: GetResources(services, boutique) lists only 10 Services (adservice, cartservice, checkouts

### case-50

- **结论**：`namespace/boutique` + `namespace_service_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_service_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4118 · steps 18 · tokens 157,402
- **raw 日志**：[results/1226_1307_tsm-v2-b100/raw/1226_1307_boutique-admission-50](../results/1226_1307_tsm-v2-b100/raw/1226_1307_boutique-admission-50/)（ndjson / mcp.jsonl / meta）
- **摘要**：All 11 boutique pods are Running 1/1 with 0 restarts and no metric alerts, so the workload layer is healthy. The entry caller frontend logs 13x 'failed to charge card ... rpc error: code = Unavailable ... transport: Error while dialing: dial tcp: lookup paymentservice on 169.254.20.10:53: no such host' on POST /cart/checkout; checkoutservice has no error logs. The failing call target paymentservice has NO Service object: GetResources(services, label_selector=app=paymentservice) returns no match, the namespace services listing contains 11 services (adservice, cartservice, checkoutservice, curre

### case-51

- **结论**：`namespace/boutique` + `namespace_service_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_service_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4615 · steps 14 · tokens 136,976
- **raw 日志**：[results/1226_1310_tsm-v2-b102/raw/1226_1310_boutique-admission-51](../results/1226_1310_tsm-v2-b102/raw/1226_1310_boutique-admission-51/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (193/915 errors = 21%) show all failures are DNS lookups of one name: "dial tcp: lookup productcatalogservice on 169.254.20.10:53: no such host" (111x), same on / and /cart (47x), plus "DNS resolution failed for productcatalogservice:3550: ... Domain name not found" (33x). All 11 pods are 1/1 Running with 0 restarts, including productcatalogservice-ddb46fc86-qh6pr, so the workload is healthy. The reachability surface is the breakpoint: GetResources(services, name=productcatalogservice) returns 'Error from server (NotFound): services "productcatalogservice" not found' - it i

### case-52

- **结论**：`namespace/boutique` + `namespace_service_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_service_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4615 · steps 14 · tokens 154,188
- **raw 日志**：[results/1226_1311_tsm-v2-b103/raw/1226_1311_boutique-admission-52](../results/1226_1311_tsm-v2-b103/raw/1226_1311_boutique-admission-52/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (122/139 errors, 12.2%) show 'rpc error: code = Unavailable ... dial tcp: lookup recommendationservice on 169.254.20.10:53: no such host' on /cart and / (failed to get product recommendations). Object layer: recommendationservice pod is healthy (recommendationservice-7bf5b7d9b8-9rbdb 1/1 Running, 0 restarts) but the Service object itself is absent - GetResources(services, name=recommendationservice) -> 'services recommendationservice not found' and endpoints also not found; the services listing holds only 11 Services (adservice, cartservice, checkoutservice, currencyservice

### case-53

- **结论**：`namespace/boutique` + `namespace_service_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_service_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4 · steps 16 · tokens 141,857
- **raw 日志**：[results/1226_1312_tsm-v2-b104/raw/1226_1312_boutique-admission-53](../results/1226_1312_tsm-v2-b104/raw/1226_1312_boutique-admission-53/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs show 94 errors, 65 of them 'could not retrieve cart ... UnableToConnect on redis-cart:6379 ... state: Connecting ... serverEndpoint: redis-cart:6379' plus cart-add and checkout failures, localizing the break to the cartservice -> redis-cart:6379 edge. All 11 pods are 1/1 Running with 0 restarts including redis-cart-6f966d9cc9-nprxl, so the workload is healthy. The services listing has 11 Services but NO redis-cart Service, and GetResources(services/endpoints, name=redis-cart) both return 'Error from server (NotFound): services "redis-cart" not found' - the Service object wa

### case-54

- **结论**：`namespace/boutique` + `namespace_service_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_service_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4615 · steps 14 · tokens 132,875
- **raw 日志**：[results/1226_1314_tsm-v2-b106/raw/1226_1314_boutique-admission-54](../results/1226_1314_tsm-v2-b106/raw/1226_1314_boutique-admission-54/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (68/84 errors) show 'failed to get shipping quote: rpc error: code = Unavailable desc = connection error: ... dial tcp: lookup shippingservice on 169.254.20.10:53: no such host' on /cart and /cart/checkout, naming shippingservice as the unreachable target. The workload itself is healthy: pod shippingservice-7ff54bf6b6-hbbzk is 1/1 Running with 0 RESTARTS and deployment shippingservice is 1/1 AVAILABLE, yet GetResources(services) lists only 11 Services (adservice, cartservice, checkoutservice, currencyservice, emailservice, frontend, frontend-external, paymentservice, produc

### case-55

- **结论**：`namespace/boutique` + `namespace_storage_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_storage_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4706 · steps 18 · tokens 241,482
- **raw 日志**：[results/1226_1315_tsm-v2-b107/raw/1226_1316_boutique-admission-55](../results/1226_1315_tsm-v2-b107/raw/1226_1316_boutique-admission-55/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptoms surface at the entry caller: frontend error logs (116/501 errors, 23.15% ratio) are dominated by 'could not retrieve cart: rpc error: code = FailedPrecondition desc = Can't access cart storage. StackExchange.Redis.RedisConnectionException: ... UnableToConnect on redis-cart:6379 ... clientName: cartservice-7c5f46fc47-h5x98'. Connectivity probe on the port the Service itself declares (redis-cart 6379/TCP) fails from worker-01/02/03, and endpoints/redis-cart is '<none>'. Pods listing shows one outlier: redis-cart-5858bb886-w6b9q 0/1 Pending with Node <none>, all other 10 services 1/1 Run

### case-56

- **结论**：`namespace/boutique` + `namespace_storage_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_storage_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.5385 · steps 14 · tokens 170,802
- **raw 日志**：[results/1226_1317_tsm-v2-b108/raw/1226_1317_boutique-admission-56](../results/1226_1317_tsm-v2-b108/raw/1226_1317_boutique-admission-56/)（ndjson / mcp.jsonl / meta）
- **摘要**：Complaint side: frontend GetErrorLogs shows 119/528 errors, dominant pattern 'could not retrieve cart: rpc error: code = FailedPrecondition desc = Can't access cart storage ... It was not possible to connect to the redis server(s). ConnectTimeout, serverEndpoint: redis-cart:6379'. Pods listing shows a single outlier: redis-cart-5858bb886-mtcdp 0/1 Pending with Node <none>, while all 10 other pods are 1/1 Running with 0 restarts. The pod's own sheet gives the scheduling blocker verbatim: 'Warning FailedScheduling 0/4 nodes are available: persistentvolumeclaim "redis-cart-pvc" not found'. GetRes

### case-57

- **结论**：`namespace/boutique` + `namespace_storage_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_storage_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.5714 · steps 15 · tokens 171,722
- **raw 日志**：[results/1226_1318_tsm-v2-b109/raw/1226_1318_boutique-admission-57](../results/1226_1318_tsm-v2-b109/raw/1226_1318_boutique-admission-57/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend error logs (115/506 errors) show 'could not retrieve cart ... RedisConnectionException: It was not possible to connect to the redis server(s). ConnectTimeout ... serverEndpoint: redis-cart:6379'. Pod listing shows the single outlier redis-cart-5858bb886-dvpvz as 0/1 Pending with Node: <none>; endpoints redis-cart = <none>. Pod detail Events: Warning FailedScheduling '0/4 nodes are available: persistentvolumeclaim "redis-cart-pvc" not found'. GetResources(pvc, boutique) returns no PVCs, while the redis-cart Deployment volume references claimName redis-cart-pvc (5Gi request) and PV redi

### case-58

- **结论**：`namespace/boutique` + `namespace_storage_quota_exceeded` ｜ 标签 `namespace/boutique` + `namespace_storage_quota_exceeded`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4667 · steps 16 · tokens 170,923
- **raw 日志**：[results/1226_1319_tsm-v2-b110/raw/1226_1320_boutique-admission-58](../results/1226_1319_tsm-v2-b110/raw/1226_1320_boutique-admission-58/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error log (entry caller) shows 58x cart failures: could not retrieve cart, FailedPrecondition "Can't access cart storage", StackExchange.Redis.RedisConnectionException ConnectTimeout to serverEndpoint: redis-cart:6379. Pod inventory shows the single outlier redis-cart-5858bb886-pzpdk 0/1 Pending with Node <none>; its own Events carry the mechanism line: Warning FailedScheduling 0/4 nodes are available: persistentvolumeclaim "redis-cart-pvc" not found (no taint/cordon/selector/capacity blocker). redis-cart manifest (GetAppYAML) mounts volume redis-data from claimName redis-cart-pvc and

