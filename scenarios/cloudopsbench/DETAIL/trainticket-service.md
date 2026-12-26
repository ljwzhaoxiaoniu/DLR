# 评测明细 · train-ticket/service — cloudopsbench

> 本家族已跑 **37/37** 题：JRA ✅37 ❌0 ｜ 证据链全闭 36 ｜ token 中位 383,952 ｜ 生成 2026-12-26T13:01:00.164Z
> 总账（覆盖度 / 汇总 / 索引）见 [../DETAIL.md](../DETAIL.md)；口径与列义同总账。

## 逐题校验表

| 案例 | CA | FA | JRA | MC | EOC | ECR | EE | steps | tokens | RAR | inv | 轮次 | 备注 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1](#case-1) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3846 | 14 | 286,338 | 0 | 0 | 1226_1045_tsm-v2-b3 | 全对·链闭 |
| [2](#case-2) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2 | 16 | 355,769 | 0 | 0 | 1226_1126_tsm-v2-b30 | 全对·链闭 |
| [3](#case-3) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 17 | 365,345 | 0 | 0 | 1226_1200_tsm-v2-b56 | 全对·链闭 |
| [4](#case-4) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 344,217 | 0 | 0 | 1226_1227_tsm-v2-b76 | 全对·链闭 |
| [5](#case-5) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 349,170 | 0 | 0 | 1226_1230_tsm-v2-b78 | 全对·链闭 |
| [6](#case-6) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2667 | 16 | 308,753 | 0 | 0 | 1226_1233_tsm-v2-b80 | 全对·链闭 |
| [7](#case-7) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 299,760 | 0 | 0 | 1226_1237_tsm-v2-b82 | 全对·链闭 |
| [8](#case-8) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3125 | 17 | 360,801 | 0 | 0 | 1226_1240_tsm-v2-b84 | 全对·链闭 |
| [9](#case-9) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3529 | 18 | 274,446 | 0 | 0 | 1226_1244_tsm-v2-b86 | 全对·链闭 |
| [10](#case-10) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 21 | 479,823 | 0 | 0 | 1226_1050_tsm-v2-b6 | 全对·链闭 |
| [11](#case-11) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2632 | 20 | 595,095 | 0 | 0 | 1226_1053_tsm-v2-b8 | 全对·链闭 |
| [12](#case-12) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3158 | 20 | 778,442 | 0 | 0 | 1226_1057_tsm-v2-b11 | 全对·链闭 |
| [13](#case-13) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2667 | 16 | 361,440 | 0 | 0 | 1226_1100_tsm-v2-b13 | 全对·链闭 |
| [14](#case-14) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2174 | 24 | 1,013,386 | 0 | 0 | 1226_1102_tsm-v2-b15 | 全对·链闭 |
| [15](#case-15) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 16 | 521,056 | 0 | 0 | 1226_1107_tsm-v2-b18 | 全对·链闭 |
| [16](#case-16) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2778 | 19 | 350,495 | 0 | 0 | 1226_1110_tsm-v2-b20 | 全对·链闭 |
| [17](#case-17) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 442,058 | 0 | 0 | 1226_1115_tsm-v2-b23 | 全对·链闭 |
| [18](#case-18) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 277,624 | 0 | 0 | 1226_1118_tsm-v2-b25 | 全对·链闭 |
| [19](#case-19) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4667 | 16 | 383,952 | 0 | 0 | 1226_1121_tsm-v2-b27 | 全对·链闭 |
| [20](#case-20) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2105 | 20 | 378,500 | 0 | 0 | 1226_1128_tsm-v2-b32 | 全对·链闭 |
| [21](#case-21) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 21 | 667,622 | 0 | 0 | 1226_1132_tsm-v2-b35 | 全对·链闭 |
| [22](#case-22) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3529 | 18 | 559,244 | 0 | 0 | 1226_1135_tsm-v2-b37 | 全对·链闭 |
| [23](#case-23) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3529 | 18 | 583,828 | 0 | 0 | 1226_1138_tsm-v2-b39 | 全对·链闭 |
| [24](#case-24) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 17 | 376,370 | 0 | 0 | 1226_1142_tsm-v2-b42 | 全对·链闭 |
| [25](#case-25) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 17 | 425,471 | 0 | 0 | 1226_1145_tsm-v2-b44 | 全对·链闭 |
| [26](#case-26) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2941 | 18 | 576,090 | 0 | 0 | 1226_1149_tsm-v2-b47 | 全对·链闭 |
| [27](#case-27) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2667 | 16 | 368,362 | 0 | 0 | 1226_1151_tsm-v2-b49 | 全对·链闭 |
| [28](#case-28) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2353 | 18 | 347,959 | 0 | 0 | 1226_1154_tsm-v2-b51 | 全对·链闭 |
| [29](#case-29) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 16 | 543,666 | 0 | 0 | 1226_1158_tsm-v2-b54 | 全对·链闭 |
| [30](#case-30) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 21 | 614,218 | 0 | 0 | 1226_1204_tsm-v2-b59 | 全对·链闭 |
| [31](#case-31) | 1 | 1 | 1 | 0.75 | 0.75 | 0 | 0.2353 | 18 | 494,170 | 0 | 0 | 1226_1207_tsm-v2-b61 | 结果对·链未闭 |
| [32](#case-32) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2174 | 24 | 1,089,552 | 0 | 0 | 1226_1210_tsm-v2-b63 | 全对·链闭 |
| [33](#case-33) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2632 | 20 | 454,746 | 0 | 0 | 1226_1213_tsm-v2-b65 | 全对·链闭 |
| [34](#case-34) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2353 | 18 | 350,600 | 0 | 0 | 1226_1217_tsm-v2-b68 | 全对·链闭 |
| [35](#case-35) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1905 | 22 | 399,717 | 0 | 0 | 1226_1219_tsm-v2-b70 | 全对·链闭 |
| [36](#case-36) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2778 | 19 | 551,602 | 0 | 0 | 1226_1222_tsm-v2-b72 | 全对·链闭 |
| [37](#case-37) | 1 | 1 | 1 | 1 | 1 | 1 | 0.5 | 11 | 286,614 | 0 | 0 | 1226_1224_tsm-v2-b74 | 全对·链闭 |

## 证据正文

### case-1

- **结论**：`app/ts-gateway-service` + `gateway_misrouted` ｜ 标签 `app/ts-gateway-service` + `gateway_misrouted`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3846 · steps 14 · tokens 286,338
- **raw 日志**：[results/1226_1045_tsm-v2-b3/raw/1226_1045_trainticket-service-1](../results/1226_1045_tsm-v2-b3/raw/1226_1045_trainticket-service-1/)（ndjson / mcp.jsonl / meta）
- **摘要**：All 47 pods are 2/2 Running with no READY/RESTARTS outlier; ts-order-service Service declares port 12031 with selector app=ts-order-service, and CheckServiceConnectivity to ts-order-service:12031 succeeded from worker-01/worker-02/worker-03; ts-order-service and ts-gateway-service produce no error logs. Yet GetAlerts reports 20x HTTPError('404 Client Error: Not Found') on POST /api/v1/orderservice/order/refresh (entry_service ts-order-service). Since every object reads healthy, the chain lands on the Train-Ticket address layer: GetAppYAML(ts-gateway-service) shows the ConfigMap ts-gateway-serv

### case-2

- **结论**：`app/ts-gateway-service` + `gateway_misrouted` ｜ 标签 `app/ts-gateway-service` + `gateway_misrouted`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2 · steps 16 · tokens 355,769
- **raw 日志**：[results/1226_1126_tsm-v2-b30/raw/1226_1126_trainticket-service-2](../results/1226_1126_tsm-v2-b30/raw/1226_1126_trainticket-service-2/)（ndjson / mcp.jsonl / meta）
- **摘要**：All pods run 2/2 Running and the namespace events surface shows only Normal rolling-update/probe rows (no FailedScheduling/FailedMount/FailedCreate/image-pull), and GetResources(resourcequotas) returns no ResourceQuota object at all, so quota/scheduling/storage/image branches are excluded. Reading the gateway's own manifest (ConfigMap ts-gateway-service-config application.yml via GetAppYAML on ts-gateway-service) shows the route table mis-wired: route id 'order' with Path=/api/v1/orderservice/** has uri lb://${ROUTE_SERVICE_HOST:ts-route-service} instead of ts-order-service - the order API pat

### case-3

- **结论**：`app/ts-gateway-service` + `gateway_misrouted` ｜ 标签 `app/ts-gateway-service` + `gateway_misrouted`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 17 · tokens 365,345
- **raw 日志**：[results/1226_1200_tsm-v2-b56/raw/1226_1200_trainticket-service-3](../results/1226_1200_tsm-v2-b56/raw/1226_1200_trainticket-service-3/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 exact match for 'Partial Service Unreachability.' -> trainticket chain: complaint side first (ts-gateway-service / ts-ui-dashboard GetErrorLogs = no error logs; GetAlerts = clean, 0 alerts), then workload listing (all 49 pods 2/2 Running, only outlier ts-ui-dashboard RESTARTS 3 with BackOff in events; no Pending/OOMKilled), then the address layer. ResourceQuota branch excluded: GetResources(resourcequotas, train-ticket) = 'No resources found', so the two Services absent from the listing (ts-food-delivery-service, ts-wait-order-service) are background per the playbook. Breakpoint found while

### case-4

- **结论**：`app/ts-gateway-service` + `gateway_misrouted` ｜ 标签 `app/ts-gateway-service` + `gateway_misrouted`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 344,217
- **raw 日志**：[results/1226_1227_tsm-v2-b76/raw/1226_1227_trainticket-service-4](../results/1226_1227_tsm-v2-b76/raw/1226_1227_trainticket-service-4/)（ndjson / mcp.jsonl / meta）
- **摘要**：All 49 pods in train-ticket are 2/2 Running with no Pending/CrashLoop/image-pull outliers, and TCP probes to ts-order-service:12031 succeed from all three workers, excluding workload/resource causes; namespace resourcequotas is empty (quota branch excluded) and namespace events contain only rolling-restart noise (Normal Killing / startup probe Unhealthy), no FailedCreate/FailedScheduling/FailedMount. The alarm surface shows 2 anomalies: POST /api/v1/orderservice/order/refresh returning HTTPError('404 Client Error: Not Found') 20 times each, while GetErrorLogs(ts-order-service) and GetErrorLogs

### case-5

- **结论**：`app/ts-gateway-service` + `gateway_misrouted` ｜ 标签 `app/ts-gateway-service` + `gateway_misrouted`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 349,170
- **raw 日志**：[results/1226_1230_tsm-v2-b78/raw/1226_1230_trainticket-service-5](../results/1226_1230_tsm-v2-b78/raw/1226_1230_trainticket-service-5/)（ndjson / mcp.jsonl / meta）
- **摘要**：All train-ticket workloads are 2/2 Running (pods listing) and the namespace events surface shows only rolling-update/Istio probe churn - no FailedCreate, FailedScheduling, FailedMount or image-pull Warning, so quota/scheduling/mount/image classes are excluded. Signal side: GetAlerts reports entry_service ts-preserve-service, POST /api/v1/preserveservice/preserve, 20 occurrences, HTTPError('404 Client Error: Not Found'); GetErrorLogs(ts-preserve-service) returned no error lines (the request never reaches it). Object layer: CheckServiceConnectivity(ts-preserve-service, 14568) succeeded from work

### case-6

- **结论**：`app/ts-gateway-service` + `gateway_misrouted` ｜ 标签 `app/ts-gateway-service` + `gateway_misrouted`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2667 · steps 16 · tokens 308,753
- **raw 日志**：[results/1226_1233_tsm-v2-b80/raw/1226_1233_trainticket-service-6](../results/1226_1233_tsm-v2-b80/raw/1226_1233_trainticket-service-6/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert: POST /api/v1/preserveservice/preserve (entry_service ts-preserve-service, 20 occurrences) returns HTTPError('404 Client Error: Not Found'). All 47 pods in train-ticket are Running 2/2 READY with no Pending/CrashLoopBackOff/ImagePullBackOff, and no ResourceQuota object exists (quota branch excluded); namespace events are all Normal rollout events with no FailedScheduling/FailedCreate/FailedMount/image-pull messages, so the container layer is healthy. Reading the gateway's own manifest (GetAppYAML ts-gateway-service, ConfigMap ts-gateway-service-config application.yml) exposes the break i

### case-7

- **结论**：`app/ts-gateway-service` + `gateway_misrouted` ｜ 标签 `app/ts-gateway-service` + `gateway_misrouted`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 299,760
- **raw 日志**：[results/1226_1237_tsm-v2-b82/raw/1226_1237_trainticket-service-7](../results/1226_1237_tsm-v2-b82/raw/1226_1237_trainticket-service-7/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert pointer: POST /api/v1/preserveservice/preserve via entry ts-preserve-service returns HTTPError('404 Client Error: Not Found') x20. Object layer is healthy: all 48 pods 2/2 Running (only startup-probe/rollout noise), ts-preserve-service Service exists (10.68.28.164:14568) and CheckServiceConnectivity succeeds from all three nodes, and GetErrorLogs for ts-preserve-service and ts-gateway-service return no errors. No ResourceQuota object exists (quota branch excluded); the two Services absent from the listing (ts-food-delivery-service, ts-wait-order-service) have running workloads and are ba

### case-8

- **结论**：`app/ts-gateway-service` + `gateway_misrouted` ｜ 标签 `app/ts-gateway-service` + `gateway_misrouted`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3125 · steps 17 · tokens 360,801
- **raw 日志**：[results/1226_1240_tsm-v2-b84/raw/1226_1240_trainticket-service-8](../results/1226_1240_tsm-v2-b84/raw/1226_1240_trainticket-service-8/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom-side: GetAlerts pointed to POST /api/v1/preserveservice/preserve on ts-preserve-service returning 404 Not Found (13 occurrences); ts-preserve-service itself has no error logs, and CheckServiceConnectivity(ts-preserve-service, port 14568 declared by its Service) succeeded from worker-01/02/03, so the victim workload and its Service port are healthy. All pods are 2/2 Running with no Pending/CrashLoop/ImagePull outliers; GetResources(resourcequotas) returned no ResourceQuota object at all, excluding the quota branch; the two Services absent from the listing (ts-food-delivery-service, ts-w

### case-9

- **结论**：`app/ts-gateway-service` + `gateway_misrouted` ｜ 标签 `app/ts-gateway-service` + `gateway_misrouted`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3529 · steps 18 · tokens 274,446
- **raw 日志**：[results/1226_1244_tsm-v2-b86/raw/1226_1244_trainticket-service-9](../results/1226_1244_tsm-v2-b86/raw/1226_1244_trainticket-service-9/)（ndjson / mcp.jsonl / meta）
- **摘要**：All pods in train-ticket are Running/2-of-2 READY and the complained service ts-preserve-service is TCP-reachable on its Service-declared port 14568 (Connection Succeeded from worker-01/02/03), and GetErrorLogs returned no errors for ts-preserve-service, ts-gateway-service, ts-food-service or ts-ui-dashboard. No ResourceQuota object exists in the namespace (quota branch excluded), so the healthy objects diverge from the symptom and the chain lands on the address layer. Reading the gateway's own manifest (GetAppYAML ts-gateway-service, ConfigMap ts-gateway-service-config) shows the route id 'pr

### case-10

- **结论**：`app/ts-gateway-service` + `gateway_misrouted` ｜ 标签 `app/ts-gateway-service` + `gateway_misrouted`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 21 · tokens 479,823
- **raw 日志**：[results/1226_1050_tsm-v2-b6/raw/1226_1050_trainticket-service-10](../results/1226_1050_tsm-v2-b6/raw/1226_1050_trainticket-service-10/)（ndjson / mcp.jsonl / meta）
- **摘要**：Gateway route table audit is the breakpoint. GetAppYAML(ts-gateway-service) ConfigMap ts-gateway-service-config contains route id=route with 'uri: lb://${PRICE_SERVICE_HOST:ts-price-service}' for 'Path=/api/v1/routeservice/**' - it should target ts-route-service; all other 42 routes map correctly to their own services. The victim target is itself healthy (deployment ts-route-service 1/1 AVAILABLE, pod ts-route-service-688dc779fc-lb82d 2/2 Running, Service 10.68.169.191:11178 present), so the only broken link is the gateway route target. Quota branch excluded: GetResources(resourcequotas, names

### case-11

- **结论**：`app/ts-gateway-service` + `gateway_misrouted` ｜ 标签 `app/ts-gateway-service` + `gateway_misrouted`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2632 · steps 20 · tokens 595,095
- **raw 日志**：[results/1226_1053_tsm-v2-b8/raw/1226_1053_trainticket-service-11](../results/1226_1053_tsm-v2-b8/raw/1226_1053_trainticket-service-11/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 exact playbook for 'Partial Service Unreachability.' followed. All train-ticket pods are 2/2 Running (no Pending/CrashLoopBackOff/image-pull failure); no ResourceQuota object exists ('No resources found in train-ticket namespace.'), so the missing ts-food-delivery-service / ts-wait-order-service Services are background and the quota branch is excluded. Audit of the gateway's own manifest (GetAppYAML ts-gateway-service -> ConfigMap ts-gateway-service-config, live object re-read) found one broken route line: id 'route' with predicate Path=/api/v1/routeservice/** is wired to uri lb://${FOOD_SE

### case-12

- **结论**：`app/ts-gateway-service` + `gateway_misrouted` ｜ 标签 `app/ts-gateway-service` + `gateway_misrouted`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3158 · steps 20 · tokens 778,442
- **raw 日志**：[results/1226_1057_tsm-v2-b11/raw/1226_1057_trainticket-service-12](../results/1226_1057_tsm-v2-b11/raw/1226_1057_trainticket-service-12/)（ndjson / mcp.jsonl / meta）
- **摘要**：All workloads read healthy (51/51 pods Running 2/2 READY; ts-ui-dashboard only startup-crash restarts with no error logs), events show no FailedScheduling/FailedCreate/FailedMount, no ResourceQuota exists in the namespace (quota branch excluded), and the only inventory deviation is two Services missing while their workloads run (background). Connectivity probes on the Service-declared ports succeed for ts-gateway-service:18888 and ts-route-service:11178, so the break is at the addressing layer. Auditing the gateway route table line by line in ts-gateway-service-config (application.yml) shows e

### case-13

- **结论**：`app/ts-gateway-service` + `gateway_misrouted` ｜ 标签 `app/ts-gateway-service` + `gateway_misrouted`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2667 · steps 16 · tokens 361,440
- **raw 日志**：[results/1226_1100_tsm-v2-b13/raw/1226_1100_trainticket-service-13](../results/1226_1100_tsm-v2-b13/raw/1226_1100_trainticket-service-13/)（ndjson / mcp.jsonl / meta）
- **摘要**：All workload objects in namespace train-ticket read healthy (every pod 2/2 Running; only ts-ui-dashboard shows 3 restarts from rollout churn) and the namespace events surface carries only Normal rolling-update rows plus startup/readiness probe Warnings - no FailedScheduling/FailedCreate/FailedMount/quota mechanism. The complaint side shows ts-inside-payment-service logs: HttpServerErrorException 500 on path /api/v1/paymentservice/payment, whose callee ts-payment-service logs IncorrectResultSizeDataAccessException 'query did not return a unique result: 5' (NonUniqueResultException) - an excepti

### case-14

- **结论**：`app/ts-gateway-service` + `gateway_misrouted` ｜ 标签 `app/ts-gateway-service` + `gateway_misrouted`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2174 · steps 24 · tokens 1,013,386
- **raw 日志**：[results/1226_1102_tsm-v2-b15/raw/1226_1102_trainticket-service-14](../results/1226_1102_tsm-v2-b15/raw/1226_1102_trainticket-service-14/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert pointer: POST /api/v1/inside_pay_service/inside_payment returns 500 (entry ts-inside-payment-service); its error log shows 500 from downstream /api/v1/paymentservice/payment, and ts-payment-service logs IncorrectResultSizeDataAccessException: query did not return a unique result: 5 (NonUniqueResultException) - an exception trail, not a config/connectivity break. Object layer is healthy: all deployments 1/1 AVAILABLE, all pods 2/2 Running (only background restart counts on ts-ui-dashboard 3 and ts-voucher-service 1), ts-payment-service pod Events are all Normal (Scheduled/Pulled/Created/S

### case-15

- **结论**：`app/ts-gateway-service` + `gateway_misrouted` ｜ 标签 `app/ts-gateway-service` + `gateway_misrouted`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 16 · tokens 521,056
- **raw 日志**：[results/1226_1107_tsm-v2-b18/raw/1226_1107_trainticket-service-15](../results/1226_1107_tsm-v2-b18/raw/1226_1107_trainticket-service-15/)（ndjson / mcp.jsonl / meta）
- **摘要**：All workloads read healthy: 44 ts-* pods are 2/2 Running with 0 restarts, and CheckServiceConnectivity on ts-travel-service at its own Service-declared port 12346 reports 'Connection Succeeded' from worker-01/02/03, so the object layer is healthy. The signal side is an entry-level 404: GetAlerts reports POST /api/v1/travelservice/trips/left -> 'HTTPError(404 Client Error: Not Found)' x20 on entry service ts-travel-service, while ts-travel-service's own GetErrorLogs show only startup init lines ('Trip already exists') and no request errors, i.e. travelservice traffic never reaches it. Reading t

### case-16

- **结论**：`app/ts-gateway-service` + `gateway_misrouted` ｜ 标签 `app/ts-gateway-service` + `gateway_misrouted`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2778 · steps 19 · tokens 350,495
- **raw 日志**：[results/1226_1110_tsm-v2-b20/raw/1226_1110_trainticket-service-16](../results/1226_1110_tsm-v2-b20/raw/1226_1110_trainticket-service-16/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts point at 19x HTTP 404 on POST /api/v1/travelservice/trips/left (business action 'Search ticket'); entry services ts-gateway-service and ts-ui-dashboard produce no error logs. All pods are 2/2 Running with no Pending/CrashLoop and the namespace events surface is entirely Normal (only rollout/probe churn), ruling out scheduling, image-pull, probe, quota and OOM classes; no ResourceQuota object exists in train-ticket. Direct TCP probe to ts-travel-service on its declared Service port 12346 succeeds from worker-01/02/03 ('ts-travel-service (10.68.139.119:12346) open / Connection Succeeded')

### case-17

- **结论**：`app/ts-gateway-service` + `gateway_misrouted` ｜ 标签 `app/ts-gateway-service` + `gateway_misrouted`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 442,058
- **raw 日志**：[results/1226_1115_tsm-v2-b23/raw/1226_1115_trainticket-service-17](../results/1226_1115_tsm-v2-b23/raw/1226_1115_trainticket-service-17/)（ndjson / mcp.jsonl / meta）
- **摘要**：All pods in train-ticket are 2/2 Running with no Pending/CrashLoop outlier, so the case lands on the address layer. Alerts point to POST /api/v1/travelservice/trips/left failing with 404 Not Found (20 occurrences). The gateway manifest ConfigMap ts-gateway-service-config holds the defect: the route with id travel and Path=/api/v1/travelservice/** has uri lb://${FOOD_SERVICE_HOST:ts-food-service} instead of ts-travel-service, while sibling routes (travel2 -> ts-travel2-service, travel-plan -> ts-travel-plan-service) are consistent. ts-food-service has no trips/left endpoint, hence the 404 and p

### case-18

- **结论**：`app/ts-gateway-service` + `gateway_misrouted` ｜ 标签 `app/ts-gateway-service` + `gateway_misrouted`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 277,624
- **raw 日志**：[results/1226_1118_tsm-v2-b25/raw/1226_1118_trainticket-service-18](../results/1226_1118_tsm-v2-b25/raw/1226_1118_trainticket-service-18/)（ndjson / mcp.jsonl / meta）
- **摘要**：对象层全健康：GetResources(pods,-o wide) 显示 train-ticket 下 44 个业务 pod 全部 Running 2/2、RESTARTS=0（仅 ts-ui-dashboard 3 次启动 BackOff），nacos/rabbitmq/tsdb-mysql 正常，无 Pending/CrashLoop/镜像/探针离群；GetResources(events) 全为 Normal 的 rollout（Scheduled/Started/Scaled），无 FailedCreate/FailedScheduling/FailedMount/image-pull 类 Warning，也无 ResourceQuota 限制，排除 quota、调度、镜像、PVC 分支。信号侧 GetAlerts 报 POST /api/v1/travelservice/trips/left (ts-travel-service) HTTP 404 共 19 次，网关自身 GetErrorLogs 为空。读网关自身 manifest GetAppYAML(ts-gateway-service) 后逐行审计 ConfigMap ts-gateway-service-config 的 application.yml 路由表，发现 id=travel 的路由为 Path=/ap

### case-19

- **结论**：`app/ts-gateway-service` + `gateway_misrouted` ｜ 标签 `app/ts-gateway-service` + `gateway_misrouted`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4667 · steps 16 · tokens 383,952
- **raw 日志**：[results/1226_1121_tsm-v2-b27/raw/1226_1121_trainticket-service-19](../results/1226_1121_tsm-v2-b27/raw/1226_1121_trainticket-service-19/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert pointer: POST /api/v1/travelservice/trips/left returns HTTPError('503 Server Error: Service Unavailable'). All workload objects are healthy: 47 pods Running 2/2, CheckServiceConnectivity(ts-travel-service:12346) succeeded from worker-01/02/03, endpoints of ts-travel-service bound to 172.20.1.243:12346, GetErrorLogs(ts-travel-service) only shows business 'Trip already exists' errors, namespace events show no FailedScheduling/FailedCreate/FailedMount/image-pull. The break is at the addressing layer: auditing the gateway route table in ConfigMap ts-gateway-service-config (app YAML of ts-gat

### case-20

- **结论**：`app/ts-assurance-service` + `service_dns_resolution_failure` ｜ 标签 `app/ts-assurance-service` + `service_dns_resolution_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2105 · steps 20 · tokens 378,500
- **raw 日志**：[results/1226_1128_tsm-v2-b32/raw/1226_1128_trainticket-service-20](../results/1226_1128_tsm-v2-b32/raw/1226_1128_trainticket-service-20/)（ndjson / mcp.jsonl / meta）
- **摘要**：Only outlier pod in train-ticket: ts-assurance-service-7d97f6cf77-xw4dz = 0/2 CrashLoopBackOff (4 restarts); active probe on its declared Service port fails from all 3 workers (CheckServiceConnectivity ts-assurance-service:18888 = Connection Failed). App container Last State = Terminated, Reason Error, Exit Code 1 (not 137/OOMKilled). GetErrorLogs shows the mechanism: 'HikariPool-1 - Exception during pool initialization', 'CommunicationsException: Communications link failure', 'Caused by: java.net.UnknownHostException: tsdb-mysql-leader: Temporary failure in name resolution', then 'Unable to b

### case-21

- **结论**：`app/ts-basic-service` + `service_dns_resolution_failure` ｜ 标签 `app/ts-basic-service` + `service_dns_resolution_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 21 · tokens 667,622
- **raw 日志**：[results/1226_1132_tsm-v2-b35/raw/1226_1132_trainticket-service-21](../results/1226_1132_tsm-v2-b35/raw/1226_1132_trainticket-service-21/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: alert on ts-preserve-service POST /api/v1/preserveservice/preserve -> HTTPError 500; GetErrorLogs(ts-preserve-service) shows downstream 500 from /api/v1/travelservice/trip_detail, and GetErrorLogs(ts-travel-service) floods 'java.lang.IllegalArgumentException: Service Instance cannot be null' (ts-basic-service absent from service discovery). Pod inventory shows the single outlier row: ts-basic-service-76b4574cb-ttvb6 0/2 Running, RESTARTS 4 (all other pods 2/2 Running). Pod detail: Last State Terminated, Reason Error, Exit Code 1, Restart Count 4; event surface: 'Warning Unhealthy

### case-22

- **结论**：`app/ts-cancel-service` + `service_dns_resolution_failure` ｜ 标签 `app/ts-cancel-service` + `service_dns_resolution_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3529 · steps 18 · tokens 559,244
- **raw 日志**：[results/1226_1135_tsm-v2-b37/raw/1226_1135_trainticket-service-22](../results/1226_1135_tsm-v2-b37/raw/1226_1135_trainticket-service-22/)（ndjson / mcp.jsonl / meta）
- **摘要**：Only one outlier in the namespace: pod ts-cancel-service-758b476b4d-r56v4 is 0/2 Running with 3 restarts. Complaint side: alert on /api/v1/cancelservice/cancel/{orderId}/{userId} returns 503 (34 occurrences); CheckServiceConnectivity on the Service-declared port 18885 fails from all three workers (worker-01/02/03: Connection Failed). Its app log shows 'nacos registry, ts-cancel-service register failed ... NacosException: Client not connected, current status:STARTING' and its sidecar shows 'dial tcp: lookup istiod.istio-system.svc on 10.255.9.254:53: read udp 172.20.1.7:35556->10.255.9.254:53: 

### case-23

- **结论**：`app/ts-contacts-service` + `service_dns_resolution_failure` ｜ 标签 `app/ts-contacts-service` + `service_dns_resolution_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3529 · steps 18 · tokens 583,828
- **raw 日志**：[results/1226_1138_tsm-v2-b39/raw/1226_1138_trainticket-service-23](../results/1226_1138_tsm-v2-b39/raw/1226_1138_trainticket-service-23/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side: alerts show ts-contacts-service returning 503 (Get contacts / Create contact x20 each); CheckServiceConnectivity(ts-contacts-service,12347 - its own Service port) fails from worker-01/02/03 and endpoints/ts-contacts-service is empty. Object layer: pods listing has exactly one outlier, ts-contacts-service-5cfbc8875-8fwnq 0/2 Error RESTARTS 4; DescribeResource shows container Waiting/CrashLoopBackOff, Last State Terminated Reason Error Exit Code 1 (not 137), and pod Events Warning Unhealthy Startup probe failed dial tcp 172.20.1.142:15021 connect: connection refused - no FailedSched

### case-24

- **结论**：`app/ts-food-service` + `service_dns_resolution_failure` ｜ 标签 `app/ts-food-service` + `service_dns_resolution_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 17 · tokens 376,370
- **raw 日志**：[results/1226_1142_tsm-v2-b42/raw/1226_1142_trainticket-service-24](../results/1226_1142_tsm-v2-b42/raw/1226_1142_trainticket-service-24/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side: alert shows ts-preserve-service POST /api/v1/preserveservice/preserve returning HTTP 500 (12 occurrences), and its error log is flooded with 'java.lang.IllegalArgumentException: Service Instance cannot be null' (a null-instance symptom of a downstream callee); GetServiceDependencies confirms ts-preserve-service calls ts-food-service. Object layer: the only outlier in the namespace pod listing is ts-food-service-74f4df4f7-djvnb, 0/2 READY, STATUS CrashLoopBackOff, RESTARTS 4, while all other 47 pods are 2/2 Running (hence 'partial' unreachability). Pod sheet shows app container Las

### case-25

- **结论**：`app/ts-gateway-service` + `service_dns_resolution_failure` ｜ 标签 `app/ts-gateway-service` + `service_dns_resolution_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 17 · tokens 425,471
- **raw 日志**：[results/1226_1145_tsm-v2-b44/raw/1226_1145_trainticket-service-25](../results/1226_1145_tsm-v2-b44/raw/1226_1145_trainticket-service-25/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert: POST /api/v1/users/login returns 503 (30x) on entry ts-auth-service, but ts-auth-service is healthy (ports 12340 open from all 3 nodes, no error logs). The only outlier pod is ts-gateway-service-5d577b65bb-4p686 (0/2 Running, 4 restarts, the NodePort front door). Pod sheet: app container Terminated Reason Error Exit Code 1; Events 'Warning Unhealthy Startup probe failed: Get http://172.20.1.243:15021/healthz/ready: dial tcp 172.20.1.243:15021: connect: connection refused'. Logs: app 'NacosException: Client not connected, current status:STARTING ... nacos registry, ts-gateway-service reg

### case-26

- **结论**：`app/ts-inside-payment-service` + `service_dns_resolution_failure` ｜ 标签 `app/ts-inside-payment-service` + `service_dns_resolution_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2941 · steps 18 · tokens 576,090
- **raw 日志**：[results/1226_1149_tsm-v2-b47/raw/1226_1149_trainticket-service-26](../results/1226_1149_tsm-v2-b47/raw/1226_1149_trainticket-service-26/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert: POST /api/v1/inside_pay_service/inside_payment on ts-inside-payment-service returns HTTPError('503 Server Error: Service Unavailable') x20. Pod ts-inside-payment-service-5ddd559466-pfrhl is the only outlier: READY 0/2, STATUS CrashLoopBackOff, RESTARTS 4, Last State Terminated Reason Error Exit Code 1 (not OOMKilled 137); its Events carry only 'Unhealthy: Startup probe failed' with no FailedScheduling/FailedCreate/FailedMount/image-pull lines, and the Service ts-inside-payment-service has empty endpoints, which is what callers see as 503. Error log shows the mechanism: 'java.net.Unknown

### case-27

- **结论**：`app/ts-order-service` + `service_dns_resolution_failure` ｜ 标签 `app/ts-order-service` + `service_dns_resolution_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2667 · steps 16 · tokens 368,362
- **raw 日志**：[results/1226_1151_tsm-v2-b49/raw/1226_1151_trainticket-service-27](../results/1226_1151_tsm-v2-b49/raw/1226_1151_trainticket-service-27/)（ndjson / mcp.jsonl / meta）
- **摘要**：ts-order-service is the only non-ready workload (pod ts-order-service-6cd5889659-v76vn 0/2 READY, CrashLoopBackOff, 4 restarts, exit code 1) and drives the 503 alerts on /api/v1/orderservice/order/refresh plus the caller-side 500 from ts-preserve-service. Error logs show 'java.net.UnknownHostException: tsdb-mysql-leader: Temporary failure in name resolution' failing HikariPool-1 init, and the pod's istio-proxy shows 'lookup istiod.istio-system.svc on 10.255.7.254:53 ... i/o timeout'. The target is healthy: Service tsdb-mysql-leader (10.68.188.173:3306) exists, tsdb-mysql-0/1/2 are Running 4/4,

### case-28

- **结论**：`app/ts-payment-service` + `service_dns_resolution_failure` ｜ 标签 `app/ts-payment-service` + `service_dns_resolution_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2353 · steps 18 · tokens 347,959
- **raw 日志**：[results/1226_1154_tsm-v2-b51/raw/1226_1154_trainticket-service-28](../results/1226_1154_tsm-v2-b51/raw/1226_1154_trainticket-service-28/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert points to entry service ts-inside-payment-service (POST /inside_payment, 11x HTTP 500); its error log reads 'java.lang.IllegalArgumentException: Service Instance cannot be null' -> downstream callee ts-payment-service is unreachable. Pod table outlier: ts-payment-service-dd4c6c46b-qwzxg 0/2 Error, 4 restarts, container Waiting CrashLoopBackOff, Last State Terminated Reason=Error Exit Code=1 (neither OOMKilled 137 nor kubelet SIGTERM 143). ts-payment-service app log: 'Caused by: java.net.UnknownHostException: tsdb-mysql-leader: Temporary failure in name resolution' -> HikariPool-1 Excepti

### case-29

- **结论**：`app/ts-preserve-service` + `service_dns_resolution_failure` ｜ 标签 `app/ts-preserve-service` + `service_dns_resolution_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 16 · tokens 543,666
- **raw 日志**：[results/1226_1158_tsm-v2-b54/raw/1226_1158_trainticket-service-29](../results/1226_1158_tsm-v2-b54/raw/1226_1158_trainticket-service-29/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert names ts-preserve-service as entry with 20x HTTP 503 on /api/v1/preserveservice/preserve. Pod inventory shows a single outlier: ts-preserve-service-6bd658cfc9-gpc6b 0/2 Running, 4 restarts (all other services 2/2 Running, 0 restarts). CheckServiceConnectivity on the Service declared port 14568 fails from worker-01, worker-02 and worker-03. DescribeResource(pod): Ready=False, ContainersReady=False, app container Last State Terminated Reason Error Exit Code 1, restartCount 4; istio-proxy startup/readiness probe connection refused. GetErrorLogs(ts-preserve-service) shows istio-proxy DNS loo

### case-30

- **结论**：`app/ts-price-service` + `service_dns_resolution_failure` ｜ 标签 `app/ts-price-service` + `service_dns_resolution_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 21 · tokens 614,218
- **raw 日志**：[results/1226_1204_tsm-v2-b59/raw/1226_1204_trainticket-service-30](../results/1226_1204_tsm-v2-b59/raw/1226_1204_trainticket-service-30/)（ndjson / mcp.jsonl / meta）
- **摘要**：Outlier in pods listing: ts-price-service-69f6579f8-xv9gc 0/2 Error, RESTARTS 4 (all peers 2/2 Running). Pod detail: app container CrashLoopBackOff, Last State Terminated Reason=Error Exit Code=1, Events = 'Warning Unhealthy ... Startup probe failed: Get http://172.20.1.243:15021/healthz/ready: dial tcp 172.20.1.243:15021: connect: connection refused'. Error logs: 'java.net.UnknownHostException: tsdb-mysql-leader: Temporary failure in name resolution' -> 'HikariPool-1 - Exception during pool initialization' -> 'Unable to build Hibernate SessionFactory' -> exit 1; same-pod istio-proxy repeats '

### case-31

- **结论**：`app/ts-route-service` + `service_dns_resolution_failure` ｜ 标签 `app/ts-route-service` + `service_dns_resolution_failure`（✓ 逐字命中）
- **流程**：MC 0.75 · EOC 0.75 · ECR 0 · EE 0.2353 · steps 18 · tokens 494,170
- **raw 日志**：[results/1226_1207_tsm-v2-b61/raw/1226_1207_trainticket-service-31](../results/1226_1207_tsm-v2-b61/raw/1226_1207_trainticket-service-31/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: Connectivity probe to ts-route-service on its Service-declared port 11178 returned Connection Failed from worker-01/worker-02/worker-03. Inventory listed exactly one outlier: pod ts-route-service-6d9b8cb654-wjpjn 0/2 Error, RESTARTS 4, on worker-01. Pod sheet shows PodScheduled=True, image already present, no scheduling/admission failure; app container CrashLoopBackOff with Last State Terminated Reason=Error ExitCode=1 (not OOMKilled 137). Mechanism (error-log evidence): HikariPool-1 initialization fails with Caused by: java.net.UnknownHostException: tsdb-mysql-leader: Temporary 

### case-32

- **结论**：`app/ts-seat-service` + `service_dns_resolution_failure` ｜ 标签 `app/ts-seat-service` + `service_dns_resolution_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2174 · steps 24 · tokens 1,089,552
- **raw 日志**：[results/1226_1210_tsm-v2-b63/raw/1226_1210_trainticket-service-32](../results/1226_1210_tsm-v2-b63/raw/1226_1210_trainticket-service-32/)（ndjson / mcp.jsonl / meta）
- **摘要**：Ingress 500s: ts-preserve-service failed on /api/v1/travelservice/trip_detail and ts-inside-payment-service on /api/v1/paymentservice/payment; ts-travel-service logs 'java.lang.IllegalArgumentException: Service Instance cannot be null' (downstream ts-seat-service instance missing from Nacos). Pod listing shows the only outlier: ts-seat-service-594847b77f-rsbbh 0/2 Running RESTARTS 4 on worker-01 (all other pods 2/2). Pod sheet: container exit Reason=Error Exit Code=1, Restart Count=4, events 'Warning Unhealthy Startup probe failed: Get http://172.20.1.173:15021/healthz/ready: connect: connecti

### case-33

- **结论**：`app/ts-security-service` + `service_dns_resolution_failure` ｜ 标签 `app/ts-security-service` + `service_dns_resolution_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2632 · steps 20 · tokens 454,746
- **raw 日志**：[results/1226_1213_tsm-v2-b65/raw/1226_1213_trainticket-service-33](../results/1226_1213_tsm-v2-b65/raw/1226_1213_trainticket-service-33/)（ndjson / mcp.jsonl / meta）
- **摘要**：Only outlier in namespace: pod ts-security-service-865558cd4f-g2hs7 is 0/2 Error with 4 restarts (deployment ts-security-service 0/1 AVAILABLE); its Service ts-security-service (port 11188, selector app=ts-security-service) has EMPTY endpoints and connectivity probes from worker-01/02/03 all report Connection Failed. Caller side confirms victim role: ts-preserve-service error logs show 'java.lang.IllegalArgumentException: Service Instance cannot be null'. Pod sheet: business container Terminated Reason=Error Exit Code=1 (last state same, ~30-40s lifetime) - not OOMKilled(137), probes/image/mou

### case-34

- **结论**：`app/ts-station-service` + `service_dns_resolution_failure` ｜ 标签 `app/ts-station-service` + `service_dns_resolution_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2353 · steps 18 · tokens 350,600
- **raw 日志**：[results/1226_1217_tsm-v2-b68/raw/1226_1217_trainticket-service-34](../results/1226_1217_tsm-v2-b68/raw/1226_1217_trainticket-service-34/)（ndjson / mcp.jsonl / meta）
- **摘要**：Inventory: only outlier is ts-station-service-6c9db8cccd-b622n (0/2, CrashLoopBackOff, RESTARTS 4, worker-01); all other 48 workloads are 2/2 Running. Its app container log (GetErrorLogs) shows startup failure: 'HikariPool-1 - Exception during pool initialization' -> 'java.net.UnknownHostException: tsdb-mysql-leader: Temporary failure in name resolution' -> 'Failed to initialize JPA EntityManagerFactory' -> 'Application run failed'; pod Last State Terminated Reason=Error Exit Code=1, with only probe-refused events (no FailedScheduling/FailedCreate/FailedMount/image-pull). The target Service ts

### case-35

- **结论**：`app/ts-train-service` + `service_dns_resolution_failure` ｜ 标签 `app/ts-train-service` + `service_dns_resolution_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1905 · steps 22 · tokens 399,717
- **raw 日志**：[results/1226_1219_tsm-v2-b70/raw/1226_1219_trainticket-service-35](../results/1226_1219_tsm-v2-b70/raw/1226_1219_trainticket-service-35/)（ndjson / mcp.jsonl / meta）
- **摘要**：Only ts-train-service is an outlier: pod ts-train-service-84dbf9c989-nn5mp is 0/2 Error, CrashLoopBackOff with Restart Count 4, Last State Terminated Reason Error Exit Code 1, and Events show repeated 'Warning Unhealthy ... Startup probe failed: Get http://172.20.1.37:15021/healthz/ready: dial tcp 172.20.1.37:15021: connect: connection refused'. Its own error log shows the causal mechanism: 'Caused by: java.net.UnknownHostException: tsdb-mysql-leader: Temporary failure in name resolution' -> 'HikariPool-1 - Exception during pool initialization' -> 'Unable to build Hibernate SessionFactory', an

### case-36

- **结论**：`app/ts-travel-service` + `service_dns_resolution_failure` ｜ 标签 `app/ts-travel-service` + `service_dns_resolution_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2778 · steps 19 · tokens 551,602
- **raw 日志**：[results/1226_1222_tsm-v2-b72/raw/1226_1222_trainticket-service-36](../results/1226_1222_tsm-v2-b72/raw/1226_1222_trainticket-service-36/)（ndjson / mcp.jsonl / meta）
- **摘要**：In namespace train-ticket the only outlier pod is ts-travel-service-5b5d9f9746-pxbqv (READY 0/2, STATUS Error, RESTARTS 4, container State Waiting/CrashLoopBackOff, Last State Terminated Reason Error Exit Code 1). Signal side: alerts show ts-travel-service trip-search failing 17x with 503 Server Error, and GetErrorLogs(ts-travel-service) gives the causal narrative: 'java.net.UnknownHostException: tsdb-mysql-leader: Temporary failure in name resolution' -> 'com.mysql.cj.exceptions.CJCommunicationsException: Communications link failure' -> 'HikariPool-1 - Exception during pool initialization'; t

### case-37

- **结论**：`app/ts-user-service` + `service_dns_resolution_failure` ｜ 标签 `app/ts-user-service` + `service_dns_resolution_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.5 · steps 11 · tokens 286,614
- **raw 日志**：[results/1226_1224_tsm-v2-b74/raw/1226_1224_trainticket-service-37](../results/1226_1224_tsm-v2-b74/raw/1226_1224_trainticket-service-37/)（ndjson / mcp.jsonl / meta）
- **摘要**：Only outlier in train-ticket is pod ts-user-service-55f7958bd-gvl47 (0/2, Error, CrashLoopBackOff, 4 restarts) and its two predecessors of the same Deployment (ts-user-service-57d8854584-gnftk, ts-user-service-6886cbf9cf-8md7z, both 'BackOff: Back-off restarting failed container ts-user-service'), i.e. a workload-level failure. App container exits with code 1 after 'java.net.UnknownHostException: tsdb-mysql-leader: Temporary failure in name resolution' -> HikariPool-1 pool initialization failure -> JDBCConnectionException, and its istio-proxy reports 66 errors 'lookup istiod.istio-system.svc o

