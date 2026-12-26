# 评测明细 · boutique/performance — cloudopsbench

> 本家族已跑 **29/29** 题：JRA ✅26 ❌3 ｜ 证据链全闭 27 ｜ token 中位 172,399 ｜ 生成 2026-12-26T13:01:00.164Z
> 总账（覆盖度 / 汇总 / 索引）见 [../DETAIL.md](../DETAIL.md)；口径与列义同总账。

## 逐题校验表

| 案例 | CA | FA | JRA | MC | EOC | ECR | EE | steps | tokens | RAR | inv | 轮次 | 备注 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1](#case-1) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2222 | 10 | 106,363 | 0 | 0 | 1226_1045_tsm-v2-b3 | 全对·链闭 |
| [2](#case-2) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2 | 16 | 186,922 | 0 | 0 | 1226_1126_tsm-v2-b30 | 全对·链闭 |
| [3](#case-3) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4615 | 14 | 106,050 | 0 | 0 | 1226_1200_tsm-v2-b56 | 全对·链闭 |
| [4](#case-4) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2667 | 16 | 159,193 | 0 | 0 | 1226_1204_tsm-v2-b59 | 全对·链闭 |
| [5](#case-5) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1765 | 18 | 198,173 | 0 | 0 | 1226_1207_tsm-v2-b61 | 全对·链闭 |
| [6](#case-6) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 146,478 | 0 | 0 | 1226_1210_tsm-v2-b63 | 全对·链闭 |
| [7](#case-7) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1538 | 14 | 132,397 | 0 | 0 | 1226_1214_tsm-v2-b66 | 全对·链闭 |
| [8](#case-8) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3846 | 14 | 125,908 | 0 | 0 | 1226_1217_tsm-v2-b68 | 全对·链闭 |
| [9](#case-9) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2105 | 20 | 208,698 | 0 | 0 | 1226_1219_tsm-v2-b70 | 全对·链闭 |
| [10](#case-10) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1739 | 24 | 262,366 | 0 | 0 | 1226_1050_tsm-v2-b6 | 全对·链闭 |
| [11](#case-11) | 1 | 1 | 1 | 1 | 1 | 1 | 0.15 | 21 | 228,663 | 0 | 0 | 1226_1053_tsm-v2-b8 | 全对·链闭 |
| [12](#case-12) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 134,939 | 0 | 0 | 1226_1057_tsm-v2-b11 | 全对·链闭 |
| [13](#case-13) | 1 | 1 | 1 | 1 | 1 | 1 | 0.5333 | 16 | 176,770 | 0 | 0 | 1226_1100_tsm-v2-b13 | 全对·链闭 |
| [14](#case-14) | 1 | 0 | 0 | 1 | 1 | 1 | 0.2083 | 25 | 398,058 | 0 | 0 | 1226_1105_tsm-v2-b16 | 未命中 |
| [15](#case-15) | 0 | 0 | 0 | 0.5 | 0.5 | 0 | 0.1333 | 16 | 137,509 | 0 | 0 | 1226_1107_tsm-v2-b18 | 未命中 |
| [16](#case-16) | 0 | 0 | 0 | 0.5 | 0.5 | 0 | 0.1364 | 23 | 286,203 | 0 | 0 | 1226_1110_tsm-v2-b20 | 未命中 |
| [17](#case-17) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3077 | 14 | 182,284 | 0 | 0 | 1226_1115_tsm-v2-b23 | 全对·链闭 |
| [18](#case-18) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3125 | 17 | 172,399 | 0 | 0 | 1226_1118_tsm-v2-b25 | 全对·链闭 |
| [19](#case-19) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2857 | 15 | 143,915 | 0 | 0 | 1226_1122_tsm-v2-b28 | 全对·链闭 |
| [20](#case-20) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4615 | 14 | 112,176 | 0 | 0 | 1226_1128_tsm-v2-b32 | 全对·链闭 |
| [21](#case-21) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4 | 16 | 163,331 | 0 | 0 | 1226_1132_tsm-v2-b35 | 全对·链闭 |
| [22](#case-22) | 1 | 1 | 1 | 1 | 1 | 1 | 0.125 | 25 | 271,178 | 0 | 0 | 1226_1135_tsm-v2-b37 | 全对·链闭 |
| [23](#case-23) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2778 | 19 | 219,187 | 0 | 0 | 1226_1139_tsm-v2-b40 | 全对·链闭 |
| [24](#case-24) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1667 | 19 | 195,715 | 0 | 0 | 1226_1142_tsm-v2-b42 | 全对·链闭 |
| [25](#case-25) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1579 | 20 | 242,469 | 0 | 0 | 1226_1145_tsm-v2-b44 | 全对·链闭 |
| [26](#case-26) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1667 | 19 | 212,155 | 0 | 0 | 1226_1149_tsm-v2-b47 | 全对·链闭 |
| [27](#case-27) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1667 | 19 | 154,450 | 0 | 0 | 1226_1151_tsm-v2-b49 | 全对·链闭 |
| [28](#case-28) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 125,162 | 0 | 0 | 1226_1155_tsm-v2-b52 | 全对·链闭 |
| [29](#case-29) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 102,715 | 0 | 0 | 1226_1158_tsm-v2-b54 | 全对·链闭 |

## 证据正文

### case-1

- **结论**：`app/adservice` + `pod_cpu_overload` ｜ 标签 `app/adservice` + `pod_cpu_overload`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2222 · steps 10 · tokens 106,363
- **raw 日志**：[results/1226_1045_tsm-v2-b3/raw/1226_1045_boutique-performance-1](../results/1226_1045_tsm-v2-b3/raw/1226_1045_boutique-performance-1/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 exact playbook for 'Service quality degradation.' (alerts first, epicenter by row shape, exclude on object layer). GetAlerts: adservice carries RESOURCE_SATURATION [cpu_cfs] 'Val: 0.824s (Throttled)' + [cpu core] 'Normal=0.03 cores -> Current=0.16 cores (+375.0%)' TOGETHER WITH its own LATENCY_DEGRADATION 'adservice-p95latency: Normal=4.85ms -> Current=70.04ms (+1343.0%)' -> saturation and self-latency climbing together marks adservice as the epicenter and a genuine resource fault. The second alert (node worker-02 'cpu utilization Normal=3.15% -> Current=4.91% (+55.9%)') is collateral sub-n

### case-2

- **结论**：`app/cartservice` + `pod_cpu_overload` ｜ 标签 `app/cartservice` + `pod_cpu_overload`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2 · steps 16 · tokens 186,922
- **raw 日志**：[results/1226_1126_tsm-v2-b30/raw/1226_1126_boutique-performance-2](../results/1226_1126_tsm-v2-b30/raw/1226_1126_boutique-performance-2/)（ndjson / mcp.jsonl / meta）
- **摘要**：Placement+alerts first: GetAlerts flags cartservice as the only service with RESOURCE_SATURATION (cpu_cfs 0.811s throttled; cpu core Normal=0.02 -> Current=0.16 cores, +544.6%) together with p95 latency 10.77ms -> 83.83ms (+678.2%); frontend (+287.4%) and checkoutservice (+310.8%) show p90-only latency ripples and are both upstream CALLERS of cartservice (frontend->cartservice, checkoutservice->cartservice), so the epicenter is cartservice's own pod resource, not a node story. Node surface: GetResources(nodes, wide) shows all nodes Ready with no retransmission/packet-loss standout and no node 

### case-3

- **结论**：`app/checkoutservice` + `pod_cpu_overload` ｜ 标签 `app/checkoutservice` + `pod_cpu_overload`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4615 · steps 14 · tokens 106,050
- **raw 日志**：[results/1226_1200_tsm-v2-b56/raw/1226_1200_boutique-performance-3](../results/1226_1200_tsm-v2-b56/raw/1226_1200_boutique-performance-3/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts window 2025-12-25 15:57:53~15:59:48 shows the primary anomaly on checkoutservice: RESOURCE_SATURATION [cpu_cfs] Val: 0.703s (Throttled), RESOURCE_SATURATION [cpu core] Normal=0.01 cores -> Current=0.15 cores (+1985.6%), together with its own LATENCY_DEGRADATION checkoutservice-p95latency Normal=28.83ms -> Current=93.18ms (+223.2%). The only other alert, Node worker-02 cpu utilization 3.15% -> 5.12%, is a small collateral ripple (the pod runs on worker-02) with no latency movement of its own. Object layer is clean exclusion evidence: pod checkoutservice-dbcdcb5fb-crqwc is 2/2 Running wit

### case-4

- **结论**：`app/currencyservice` + `pod_cpu_overload` ｜ 标签 `app/currencyservice` + `pod_cpu_overload`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2667 · steps 16 · tokens 159,193
- **raw 日志**：[results/1226_1204_tsm-v2-b59/raw/1226_1204_boutique-performance-4](../results/1226_1204_tsm-v2-b59/raw/1226_1204_boutique-performance-4/)（ndjson / mcp.jsonl / meta）
- **摘要**：All boutique pods are 2/2 Running with RESTARTS=0 and the namespace event surface is Normal (only an unrelated startup-probe Warning on shippingservice), ruling out scheduling/startup/probe/quota faults. Alerts name currencyservice as the only row carrying resource saturation: 'RESOURCE_SATURATION [cpu_cfs] | Val: 1.081s (Throttled)', 'RESOURCE_SATURATION [cpu core] | Normal=0.04 cores -> Current=0.17 cores (+318.0%)', 'LATENCY_DEGRADATION | currencyservice-p95latency: Normal=3.69ms -> Current=73.49ms (+1891.2%)'. The degraded callers frontend (worker-01) and checkoutservice (worker-02) sit on

### case-5

- **结论**：`app/emailservice` + `pod_cpu_overload` ｜ 标签 `app/emailservice` + `pod_cpu_overload`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1765 · steps 18 · tokens 198,173
- **raw 日志**：[results/1226_1207_tsm-v2-b61/raw/1226_1207_boutique-performance-5](../results/1226_1207_tsm-v2-b61/raw/1226_1207_boutique-performance-5/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts pinpoint emailservice as the only service whose own row carries both resource saturation and delay: RESOURCE_SATURATION cpu_cfs 'Val: 0.618s (Throttled)', cpu core 'Normal=0.00 cores -> Current=0.15 cores (+4182.4%)', LATENCY_DEGRADATION 'emailservice-p95latency: Normal=4.80ms -> Current=78.30ms (+1532.7%)'. checkoutservice shows only a ripple (p95 24.30ms -> 85.41ms) and is the caller of emailservice per the dependency graph, so the downstream-pod rule applies. Pod detail emailservice-7dc7d85bcb-sgrck is Running 2/2 with RESTARTS 0 on worker-02 and its server container declares request

### case-6

- **结论**：`app/frontend` + `pod_cpu_overload` ｜ 标签 `app/frontend` + `pod_cpu_overload`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 146,478
- **raw 日志**：[results/1226_1210_tsm-v2-b63/raw/1226_1210_boutique-performance-6](../results/1226_1210_tsm-v2-b63/raw/1226_1210_boutique-performance-6/)（ndjson / mcp.jsonl / meta）
- **摘要**：Only one alert fires (frontend): RESOURCE_SATURATION [cpu_cfs] 1.333s (Throttled), cpu core Normal=0.07 -> Current=0.16 cores (+138.1%), and LATENCY_DEGRADATION frontend-p50 15.87ms -> 45.00ms (+183.6%) with p95 27.67ms -> 271.36ms (+880.8%); both percentiles move, so the epicenter is the frontend pod itself. Pods -o wide: all 11 boutique pods 2/2 Running RESTARTS 0; frontend-6778bd7b8b-dtd4f runs on worker-01 alongside cartservice/currencyservice/productcatalogservice/redis-cart, none of which are degrading, so no node-scope network story. Nodes wide: worker-01/02/03 Ready with no retransmiss

### case-7

- **结论**：`app/paymentservice` + `pod_cpu_overload` ｜ 标签 `app/paymentservice` + `pod_cpu_overload`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1538 · steps 14 · tokens 132,397
- **raw 日志**：[results/1226_1214_tsm-v2-b66/raw/1226_1214_boutique-performance-7](../results/1226_1214_tsm-v2-b66/raw/1226_1214_boutique-performance-7/)（ndjson / mcp.jsonl / meta）
- **摘要**：GetAlerts: Service/paymentservice ABNORMAL with RESOURCE_SATURATION [cpu_cfs] Val: 0.614s (Throttled), RESOURCE_SATURATION [cpu core] Normal=0.00 cores -> Current=0.16 cores (+4141.0%), and LATENCY_DEGRADATION [Slow Response] paymentservice-p95latency Normal=4.81ms -> Current=60.66ms (+1161.3%) - throttling and the service's own latency rise appear together on the same service, making it the epicenter. GetAppYAML(paymentservice): container server resources requests.cpu 100m / limits.cpu 200m, memory 128Mi, so the observed 0.16 cores (~80% of the 200m limit) is what drives the CFS throttling an

### case-8

- **结论**：`app/productcatalogservice` + `pod_cpu_overload` ｜ 标签 `app/productcatalogservice` + `pod_cpu_overload`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3846 · steps 14 · tokens 125,908
- **raw 日志**：[results/1226_1217_tsm-v2-b68/raw/1226_1217_boutique-performance-8](../results/1226_1217_tsm-v2-b68/raw/1226_1217_boutique-performance-8/)（ndjson / mcp.jsonl / meta）
- **摘要**：GetAlerts shows 4 concurrent alerts; productcatalogservice is the only service carrying BOTH a saturation row (RESOURCE_SATURATION [cpu_cfs] Val: 1.095s (Throttled) and [cpu core] Normal=0.03 cores -> Current=0.16 cores (+482.0%)) AND its own latency degradation (p95 0.57ms -> 47.93ms, +8348.7%), while recommendationservice (4.83ms->69.79ms), checkoutservice (29.69ms->73.99ms) and frontend (36.77ms->167.27ms) show latency only. L1 call edges confirm productcatalogservice is the downstream callee of all three other alerting services (frontend->productcatalogservice, checkoutservice->productcata

### case-9

- **结论**：`app/recommendationservice` + `pod_cpu_overload` ｜ 标签 `app/recommendationservice` + `pod_cpu_overload`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2105 · steps 20 · tokens 208,698
- **raw 日志**：[results/1226_1219_tsm-v2-b70/raw/1226_1219_boutique-performance-9](../results/1226_1219_tsm-v2-b70/raw/1226_1219_boutique-performance-9/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts localize the epicenter at recommendationservice: RESOURCE_SATURATION [cpu_cfs] 0.923s Throttled and CPU usage Normal=0.03 -> Current=0.15 cores (+487.5%) together with recommendationservice-p95latency Normal=4.81ms -> Current=84.41ms (+1656.4%); its caller frontend only ripples (+183.2%, p95 30.37ms -> 86.02ms) and logs a single 'could not retrieve product: rpc error: code = Canceled desc = context canceled'. GetResources(pods, output_wide=true) shows all 11 boutique pods 2/2 Running with RESTARTS=0, frontend on worker-01 and recommendationservice on worker-02; other pods sharing worker

### case-10

- **结论**：`app/redis-cart` + `pod_cpu_overload` ｜ 标签 `app/redis-cart` + `pod_cpu_overload`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1739 · steps 24 · tokens 262,366
- **raw 日志**：[results/1226_1050_tsm-v2-b6/raw/1226_1050_boutique-performance-10](../results/1226_1050_tsm-v2-b6/raw/1226_1050_boutique-performance-10/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts show a latency chain frontend/checkoutservice -> cartservice -> redis-cart: cartservice p95 4.74ms->37.82ms (+697.2%), checkoutservice 28.86ms->76.12ms (+163.8%), frontend 31.63ms->65.66ms (+107.6%), plus redis-cart RESOURCE_SATURATION 'cpu_cfs | Val: 0.679s (Throttled)' and 'cpu core Normal=0.00 cores -> Current=0.15 cores (+3196.4%)'. Wide pod listing places cartservice/frontend/redis-cart on worker-01 and checkoutservice on worker-02, so the degraded services do not share a node; they converge instead on one downstream leaf pod, redis-cart. redis-cart pod redis-cart-58649b5469-574tb 

### case-11

- **结论**：`app/shippingservice` + `pod_cpu_overload` ｜ 标签 `app/shippingservice` + `pod_cpu_overload`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.15 · steps 21 · tokens 228,663
- **raw 日志**：[results/1226_1053_tsm-v2-b8/raw/1226_1053_boutique-performance-11](../results/1226_1053_tsm-v2-b8/raw/1226_1053_boutique-performance-11/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert surface: shippingservice RESOURCE_SATURATION [cpu_cfs] Val: 0.594s (Throttled) and [cpu core] Normal=0.00 cores -> Current=0.15 cores (+3744.6%) with LATENCY_DEGRADATION shippingservice-p95latency Normal=4.27ms -> Current=18.99ms (+345.1%); checkoutservice (its direct caller) p95 24.23ms -> 62.82ms (+159.3%). Pod detail shippingservice-674c8c548d-lnjk6 (node worker-02) shows container 'server' Limits: cpu 200m/memory 128Mi, Requests cpu 100m, Running with Restart Count 0, no last termination, and Events strictly Normal (no FailedScheduling/FailedCreate/FailedMount/Unhealthy). GetAppYAML 

### case-12

- **结论**：`app/adservice` + `pod_network_delay` ｜ 标签 `app/adservice` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 134,939
- **raw 日志**：[results/1226_1057_tsm-v2-b11/raw/1226_1057_boutique-performance-12](../results/1226_1057_tsm-v2-b11/raw/1226_1057_boutique-performance-12/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts name adservice as the epicenter: LATENCY_DEGRADATION adservice-p50 2.96ms->59.89ms (+1920.7%) and adservice-p90 6.43ms->213.44ms (+3217.7%) with THROUGHPUT_DROP 10.92->3.95req/s (-63.8%); frontend shows only a p90-only row (49.81ms->222.77ms) and is the caller on the frontend->adservice edge, so it is the accumulated wait on the callee, not the source. adservice is a leaf service (no downstream), so the added delay is entirely on its own side; no saturation row (no cpu_cfs/cpu core/memory) is present, ruling out resource saturation. Object layer excludes everything else: all 12 pods 2/2

### case-13

- **结论**：`app/cartservice` + `pod_network_delay` ｜ 标签 `app/cartservice` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.5333 · steps 16 · tokens 176,770
- **raw 日志**：[results/1226_1100_tsm-v2-b13/raw/1226_1100_boutique-performance-13](../results/1226_1100_tsm-v2-b13/raw/1226_1100_boutique-performance-13/)（ndjson / mcp.jsonl / meta）
- **摘要**：GetAlerts over 23:43:49~23:45:44 shows an 11/11 service sweepless traffic collapse (TRAFFIC_ANOMALY [Network Drop], frontend inbound 355.96 -> 150.10 pps, -57.8%) with only three latency rows: cartservice p90 29.41ms -> 4758.50ms (+16079.9%, steepest, plus ERROR_SPIKE success rate 100.0% -> 25.0% and RPS -87.9%), checkoutservice 47.68ms -> 6553.37ms (+13643.1%) and frontend 140.15ms -> 5456.41ms (+3793.3%). The L1 call graph gives frontend -> cartservice, checkoutservice -> cartservice, cartservice -> redis-cart: both other latency rows are upstream callers whose added wait (~5.3s / ~6.5s) mat

### case-14

- **结论**：`app/checkoutservice` + `pod_cpu_overload` ｜ 标签 `app/checkoutservice` + `pod_network_delay`（✗ 与标签不符）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2083 · steps 25 · tokens 398,058
- **raw 日志**：[results/1226_1105_tsm-v2-b16/raw/1226_1105_boutique-performance-14](../results/1226_1105_tsm-v2-b16/raw/1226_1105_boutique-performance-14/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts: checkoutservice is the dual-moving epicenter (p50 17.36ms -> 7528.76ms +43265%, p90 30.51ms -> 23763.88ms +77800%, THROUGHPUT_DROP 3.07 -> 0.21 req/s -93.3%, Success Rate 100% -> 12.5%); frontend shows only a p90-only ripple (37.16ms -> 8979.88ms) whose magnitude matches its callee checkoutservice (frontend -> checkoutservice call edge). Placement: epicenter pod checkoutservice-dbcdcb5fb-8rclq on worker-02, ripple caller frontend on worker-01; the other five boutique pods on worker-02 (adservice, emailservice, paymentservice, recommendationservice, shippingservice) and all worker-01 po

### case-15

- **结论**：`node/worker-01` + `node_network_delay` ｜ 标签 `app/currencyservice` + `pod_network_delay`（✗ 与标签不符）
- **流程**：MC 0.5 · EOC 0.5 · ECR 0 · EE 0.1333 · steps 16 · tokens 137,509
- **raw 日志**：[results/1226_1107_tsm-v2-b18/raw/1226_1107_boutique-performance-15](../results/1226_1107_tsm-v2-b18/raw/1226_1107_boutique-performance-15/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts show a latency wave: frontend p50 15.73ms->1406.30ms (+8843%) and p90 32.41ms->7937.56ms (+24394%); checkoutservice p50 17.61ms->786.84ms (+4368%) and p90 33.40ms->2937.82ms (+8695%); currencyservice p90-only 3.82ms->921.97ms with TRAFFIC_ANOMALY Inbound -59.0% / Outbound -66.3% (a ripple, not the source). Wide pod listing shows all 11 boutique pods 2/2 Running, 0 RESTARTS, and places frontend, currencyservice, cartservice, productcatalogservice and redis-cart on worker-01, while checkoutservice (a caller of currencyservice) sits on worker-02. All four nodes are Ready with NetworkUnavai

### case-16

- **结论**：`node/worker-02` + `node_network_delay` ｜ 标签 `app/emailservice` + `pod_network_delay`（✗ 与标签不符）
- **流程**：MC 0.5 · EOC 0.5 · ECR 0 · EE 0.1364 · steps 23 · tokens 286,203
- **raw 日志**：[results/1226_1110_tsm-v2-b20/raw/1226_1110_boutique-performance-16](../results/1226_1110_tsm-v2-b20/raw/1226_1110_boutique-performance-16/)（ndjson / mcp.jsonl / meta）
- **摘要**：GetAlerts shows 3 LATENCY_DEGRADATION alerts in window 00:05:23-00:07:18: checkoutservice is the dual-moving epicenter (p50 17.36ms->516.72ms +2876.3%, p90 28.40ms->948.48ms +3239.7%), while emailservice (p90 4.80ms->895.90ms, +18581.6%) and frontend (p90 40.77ms->574.70ms) move on p90 only (ripples). Placement map from GetResources(pods, output_wide) puts the epicenter checkoutservice (172.20.2.207) and emailservice on worker-02; frontend on worker-01 is a caller of checkoutservice, so the p90-only frontend row is caller-side ripple, not the source. All 11 boutique pods are 2/2 Running with R

### case-17

- **结论**：`app/frontend` + `pod_network_delay` ｜ 标签 `app/frontend` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3077 · steps 14 · tokens 182,284
- **raw 日志**：[results/1226_1115_tsm-v2-b23/raw/1226_1115_boutique-performance-17](../results/1226_1115_tsm-v2-b23/raw/1226_1115_boutique-performance-17/)（ndjson / mcp.jsonl / meta）
- **摘要**：GetAlerts shows a whole-system sweep: all 11 boutique services report TRAFFIC_ANOMALY [Network Drop] (-65% to -76% in/out) and THROUGHPUT_DROP (-65% to -68%), with no RESOURCE_SATURATION row anywhere (no cpu_cfs/memory saturation). By row shape, frontend is the only service whose latency moves BOTH p50 (15.98ms -> 11338.53ms) and p90 (32.91ms -> 25144.41ms); all other rows are p90-only ripples ~1.5-2s (productcatalogservice 0.49->1981.95ms, recommendationservice 4.82->2015.17ms, currencyservice 3.84->1953.92ms, cartservice 4.74->1870.28ms, adservice 4.85->185.61ms). frontend is the entry point

### case-18

- **结论**：`app/paymentservice` + `pod_network_delay` ｜ 标签 `app/paymentservice` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3125 · steps 17 · tokens 172,399
- **raw 日志**：[results/1226_1118_tsm-v2-b25/raw/1226_1118_boutique-performance-18](../results/1226_1118_tsm-v2-b25/raw/1226_1118_boutique-performance-18/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts (metrics surface) show 3 latency rows in one window 00:19:43~00:21:38: paymentservice p90 4.81ms -> 2259.93ms (+46921.7%, +2255ms additive), its caller checkoutservice p50 17.05 -> 1367.53ms and p90 24.44 -> 2380.35ms (+2356ms), and frontend p90 45.76 -> 1567.24ms. Call graph (GetServiceDependencies) is frontend -> checkoutservice -> paymentservice, so the +2255ms on the most-downstream moving row (paymentservice) equates the +2356ms accumulated wait observed at its caller checkoutservice; frontend is a ripple one hop up. paymentservice is a leaf service (no downstream), the delay is a 

### case-19

- **结论**：`app/productcatalogservice` + `pod_network_delay` ｜ 标签 `app/productcatalogservice` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2857 · steps 15 · tokens 143,915
- **raw 日志**：[results/1226_1122_tsm-v2-b28/raw/1226_1122_boutique-performance-19](../results/1226_1122_tsm-v2-b28/raw/1226_1122_boutique-performance-19/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts-first per SOP: GetAlerts shows a system-wide TRAFFIC_ANOMALY[Network Drop] + THROUGHPUT_DROP(~-50%) sweep with latency rows whose p50 AND p90 both move on one call path: frontend (p50 15.78->3709.72ms, p90 33.68->9342.48ms), recommendationservice (p50 3.01->828.55ms, p90 4.82->2734.51ms) and productcatalogservice (p50 0.26->197.17ms, p90 0.49->1701.13ms); checkoutservice is p90-only (31.15->1876.66ms) = ripple. Because they share one call path frontend->recommendationservice->productcatalogservice, the downstream row is the source: epicenter = productcatalogservice (leaf Go gRPC service

### case-20

- **结论**：`app/recommendationservice` + `pod_network_delay` ｜ 标签 `app/recommendationservice` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4615 · steps 14 · tokens 112,176
- **raw 日志**：[results/1226_1128_tsm-v2-b32/raw/1226_1128_boutique-performance-20](../results/1226_1128_tsm-v2-b32/raw/1226_1128_boutique-performance-20/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts-first on the metric surface: LATENCY_DEGRADATION with BOTH p50 and p90 moving on recommendationservice (p50 3.01ms->4370.55ms +145299%, p90 4.81ms->8603.86ms +178745%, plus THROUGHPUT_DROP -50.8%) marks the epicenter. frontend (p50 15.88ms->3586.68ms, p90 36.11ms->8453.46ms) is the upstream caller row = accumulated wait on recommendationservice, and productcatalogservice shows a p90-only movement (0.49ms->576.22ms, p50 unmoved) = partial-traffic ripple; adservice has only a Network Drop row with no latency row of its own. The L1 topology confirms one call path frontend -> recommendation

### case-21

- **结论**：`app/shippingservice` + `pod_network_delay` ｜ 标签 `app/shippingservice` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4 · steps 16 · tokens 163,331
- **raw 日志**：[results/1226_1132_tsm-v2-b35/raw/1226_1132_boutique-performance-21](../results/1226_1132_tsm-v2-b35/raw/1226_1132_boutique-performance-21/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts (L3 alerts-first) show one call path moving: shippingservice p90 4.18ms -> 1716.67ms (+40939.2%) with THROUGHPUT_DROP 12.06 -> 1.01 req/s (-91.6%) and Success Rate 100% -> 16.7%, while its callers checkoutservice (39.87ms -> 3589.07ms) and frontend (45.02ms -> 2043.89ms) show only accumulated wait on the callee; GetServiceDependencies confirms shippingservice is a leaf called by frontend and checkoutservice, so the epicenter is shippingservice. Object layer is healthy and excludes other classes: pod shippingservice-674c8c548d-dbrs7 is 2/2 Running, 0 restarts, Ready True, no OOMKilled; G

### case-22

- **结论**：`node/worker-02` + `node_network_delay` ｜ 标签 `node/worker-02` + `node_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.125 · steps 25 · tokens 271,178
- **raw 日志**：[results/1226_1135_tsm-v2-b37/raw/1226_1135_boutique-performance-22](../results/1226_1135_tsm-v2-b37/raw/1226_1135_boutique-performance-22/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 playbook exact-match ('Service latency increased significantly') points to a node-scope network story localized by placement. Alerts show dual-moving p50+p90 latency (epicenter shape) on checkoutservice (p50 17.55ms->3632.62ms, p90 24.37ms->9185.01ms) and recommendationservice (p50 3.01ms->4328.87ms, p90 4.82ms->8500.55ms), plus frontend (p50 15.96ms->3480.10ms, p90 37.42ms->10221.84ms) as the caller inheriting the delay; adservice/productcatalogservice/shippingservice are p90-only ripples. Placement from GetResources(pods, output_wide=true) puts checkoutservice, recommendationservice, adse

### case-23

- **结论**：`node/worker-02` + `node_network_delay` ｜ 标签 `node/worker-02` + `node_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2778 · steps 19 · tokens 219,187
- **raw 日志**：[results/1226_1139_tsm-v2-b40/raw/1226_1139_boutique-performance-23](../results/1226_1139_tsm-v2-b40/raw/1226_1139_boutique-performance-23/)（ndjson / mcp.jsonl / meta）
- **摘要**：Latency degradation is confined to the frontend -> checkoutservice -> cartservice call chain (frontend p50 16.05ms -> 11557.08ms, checkoutservice 17.60ms -> 7004.69ms, cartservice 2.45ms -> 1236.06ms) plus a system-wide throughput drop of ~67%, while all 11 boutique pods are 2/2 Running with RESTARTS=0, no error logs (cartservice/frontend return 'No error logs found'), cartservice logs show normal GetCartAsync/AddItemAsync traffic, the cartservice Service (ClusterIP 10.68.178.205, 7070/TCP) is reachable ('Connection Succeeded') and namespace events contain no Warning-level mechanism (only star

### case-24

- **结论**：`node/worker-02` + `node_network_delay` ｜ 标签 `node/worker-02` + `node_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1667 · steps 19 · tokens 195,715
- **raw 日志**：[results/1226_1142_tsm-v2-b42/raw/1226_1142_boutique-performance-24](../results/1226_1142_tsm-v2-b42/raw/1226_1142_boutique-performance-24/)（ndjson / mcp.jsonl / meta）
- **摘要**：Wave of latency/traffic alerts across 9 boutique services. Epicenter rows: recommendationservice-p50latency 3.01ms -> 1186.20ms (+39362.8%) and checkoutservice-p50latency 17.35ms -> 3559.79ms (+20420.0%); both pods (recommendationservice-786899779d-g26hj, checkoutservice-8445f8b6cb-44nx5) plus adservice-6f89c99b76-7xt56 run on worker-02, so multiple degrading services share one node = node-scope network story. Frontend (worker-01) error logs: 696 of 699 errors are 'failed to get ads: rpc error: code = Unavailable desc = upstream request timeout' and 'code = DeadlineExceeded desc = context dead

### case-25

- **结论**：`node/worker-02` + `node_network_delay` ｜ 标签 `node/worker-02` + `node_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1579 · steps 20 · tokens 242,469
- **raw 日志**：[results/1226_1145_tsm-v2-b44/raw/1226_1145_boutique-performance-25](../results/1226_1145_tsm-v2-b44/raw/1226_1145_boutique-performance-25/)（ndjson / mcp.jsonl / meta）
- **摘要**：A synchronized wave hit the whole boutique namespace: alerts show TRAFFIC_ANOMALY [Network Drop] (-53% to -75%) and THROUGHPUT_DROP on nearly every service at once (11 abnormal services), which per the L3 playbook is a node-scope network story localized by placement. Pod placement (GetResources pods -o wide) puts the dual-moving p50+p90 epicenter recommendationservice (p50 3.00ms->946.61ms, p90 4.81ms->2151.41ms) and the symptom-entry frontend (Success Rate 99.9%->25.0%, LATENCY_MISSING) on worker-02; productcatalogservice's p90-only rise (2.50ms->1158.68ms) is a ripple, not the source. Node o

### case-26

- **结论**：`node/worker-01` + `node_network_packet_loss` ｜ 标签 `node/worker-01` + `node_network_packet_loss`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1667 · steps 19 · tokens 212,155
- **raw 日志**：[results/1226_1149_tsm-v2-b47/raw/1226_1149_boutique-performance-26](../results/1226_1149_tsm-v2-b47/raw/1226_1149_boutique-performance-26/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts at 19:48-19:50 name three services with p50 latency degradation (checkoutservice 18.18->177.28ms +875.1%, frontend 16.44->135.83ms +726.3%, recommendationservice 3.06->54.12ms +1670.7%) plus a Node-level alert on worker-01: NETWORK_QUALITY_DEGRADED [TCP Retransmission] Normal=0.01retrans -> Current=8.49retrans (+59027.1%). Pod listing (output_wide) shows all 11 boutique pods 2/2 Running with RESTARTS 0 (no workload outlier); the degrading frontend and checkoutservice pods sit on worker-01 (worker-01 also hosts productcatalogservice, which recommendationservice calls cross-node). All fou

### case-27

- **结论**：`node/worker-02` + `node_network_packet_loss` ｜ 标签 `node/worker-02` + `node_network_packet_loss`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1667 · steps 19 · tokens 154,450
- **raw 日志**：[results/1226_1151_tsm-v2-b49/raw/1226_1151_boutique-performance-27](../results/1226_1151_tsm-v2-b49/raw/1226_1151_boutique-performance-27/)（ndjson / mcp.jsonl / meta）
- **摘要**：All 3 degraded services (adservice p90 16.00->66.24ms, checkoutservice 93.94->800.96ms, recommendationservice 5.76->203.68ms) have their pods placed on worker-02 (adservice-d68dfc56-gwgmr, checkoutservice-dbcdcb5fb-ssmhf, recommendationservice-54dfdd6986-m59w9), while all pods are 2/2 Running with 0 RESTARTS. Node telemetry shows TCP retransmission on worker-02 = 6.67 (New Spike from 0.00), which is the highest of all nodes, above 2 and ~10.9x the next highest (worker-01 = 0.61, a sub-1 noise-sized move) -> clear standout -> node_network_packet_loss. Node surface is healthy (worker-02 Ready, n

### case-28

- **结论**：`node/worker-02` + `node_network_packet_loss` ｜ 标签 `node/worker-02` + `node_network_packet_loss`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 125,162
- **raw 日志**：[results/1226_1155_tsm-v2-b52/raw/1226_1155_boutique-performance-28](../results/1226_1155_tsm-v2-b52/raw/1226_1155_boutique-performance-28/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts in window 19:57:17-19:59:12 show multi-service latency/traffic anomalies (frontend p50 16.78ms->421.43ms +2411.0%; checkoutservice p50 18.07ms->392.23ms +2070.7%; traffic drops on currencyservice -58.2%, productcatalogservice -50.8%, redis-cart -50.4%) together with node-level TCP retransmission: worker-02 Normal=0.00retrans -> Current=9.07retrans (New Spike) vs worker-01 Normal=0.03 -> Current=0.53. Worker-02 is the clear standout (>2 and ~17x the next highest), which per the metric-surface rule names node_network_packet_loss on worker-02. Placement map (pods output_wide) shows fronten

### case-29

- **结论**：`node/worker-02` + `node_network_packet_loss` ｜ 标签 `node/worker-02` + `node_network_packet_loss`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 102,715
- **raw 日志**：[results/1226_1158_tsm-v2-b54/raw/1226_1158_boutique-performance-29](../results/1226_1158_tsm-v2-b54/raw/1226_1158_boutique-performance-29/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts show simultaneous latency degradation across many boutique services: dual-moving p50+p90 rows on frontend (p50 16.29->342.82ms, p90 72.73->2685.82ms) and checkoutservice (p50 17.77->148.74ms, p90 38.93->943.59ms), p90-only ripples on cartservice/currencyservice/paymentservice/productcatalogservice/recommendationservice, plus TCP traffic drops (currencyservice -56%/-50.7%, productcatalogservice -48.9%, redis-cart -47.4%). GetResources(pods, output_wide=true) placement: the dual-moving epicenter pods frontend-5ccff9fb49-prnzh and checkoutservice-dbcdcb5fb-whntx (plus adservice, emailservi

