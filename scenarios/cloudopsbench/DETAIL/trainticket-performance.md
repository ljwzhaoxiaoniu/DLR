# 评测明细 · train-ticket/performance — cloudopsbench

> 本家族已跑 **47/47** 题：JRA ✅46 ❌1 ｜ 证据链全闭 46 ｜ token 中位 283,104 ｜ 生成 2026-12-26T13:01:00.164Z
> 总账（覆盖度 / 汇总 / 索引）见 [../DETAIL.md](../DETAIL.md)；口径与列义同总账。

## 逐题校验表

| 案例 | CA | FA | JRA | MC | EOC | ECR | EE | steps | tokens | RAR | inv | 轮次 | 备注 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1](#case-1) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 208,537 | 0 | 0 | 1226_1043_tsm-v2-b2 | 全对·链闭 |
| [2](#case-2) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 16 | 185,416 | 0 | 0 | 1226_1124_tsm-v2-b29 | 全对·链闭 |
| [3](#case-3) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1429 | 15 | 266,315 | 0 | 0 | 1226_1200_tsm-v2-b56 | 全对·链闭 |
| [4](#case-4) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1667 | 13 | 286,611 | 0 | 0 | 1226_1232_tsm-v2-b79 | 全对·链闭 |
| [5](#case-5) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 202,375 | 0 | 0 | 1226_1259_tsm-v2-b96 | 全对·链闭 |
| [6](#case-6) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2941 | 18 | 303,956 | 0 | 0 | 1226_1304_tsm-v2-b98 | 全对·链闭 |
| [7](#case-7) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4 | 16 | 301,333 | 0 | 0 | 1226_1306_tsm-v2-b99 | 全对·链闭 |
| [8](#case-8) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2857 | 15 | 326,171 | 0 | 0 | 1226_1309_tsm-v2-b101 | 全对·链闭 |
| [9](#case-9) | 1 | 1 | 1 | 1 | 1 | 1 | 0.375 | 17 | 325,943 | 0 | 0 | 1226_1310_tsm-v2-b102 | 全对·链闭 |
| [10](#case-10) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2 | 16 | 342,585 | 0 | 0 | 1226_1047_tsm-v2-b5 | 全对·链闭 |
| [11](#case-11) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 297,753 | 0 | 0 | 1226_1053_tsm-v2-b8 | 全对·链闭 |
| [12](#case-12) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3125 | 17 | 202,378 | 0 | 0 | 1226_1056_tsm-v2-b10 | 全对·链闭 |
| [13](#case-13) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 17 | 209,184 | 0 | 0 | 1226_1059_tsm-v2-b12 | 全对·链闭 |
| [14](#case-14) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2941 | 18 | 324,665 | 0 | 0 | 1226_1102_tsm-v2-b15 | 全对·链闭 |
| [15](#case-15) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4118 | 18 | 445,323 | 0 | 0 | 1226_1106_tsm-v2-b17 | 全对·链闭 |
| [16](#case-16) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 157,964 | 0 | 0 | 1226_1110_tsm-v2-b20 | 全对·链闭 |
| [17](#case-17) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2353 | 18 | 255,469 | 0 | 0 | 1226_1113_tsm-v2-b22 | 全对·链闭 |
| [18](#case-18) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 17 | 244,814 | 0 | 0 | 1226_1116_tsm-v2-b24 | 全对·链闭 |
| [19](#case-19) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2667 | 16 | 310,983 | 0 | 0 | 1226_1121_tsm-v2-b27 | 全对·链闭 |
| [20](#case-20) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2667 | 16 | 206,848 | 0 | 0 | 1226_1128_tsm-v2-b32 | 全对·链闭 |
| [21](#case-21) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 235,371 | 0 | 0 | 1226_1131_tsm-v2-b34 | 全对·链闭 |
| [22](#case-22) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 224,133 | 0 | 0 | 1226_1134_tsm-v2-b36 | 全对·链闭 |
| [23](#case-23) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4706 | 18 | 203,956 | 0 | 0 | 1226_1138_tsm-v2-b39 | 全对·链闭 |
| [24](#case-24) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1875 | 17 | 251,130 | 0 | 0 | 1226_1141_tsm-v2-b41 | 全对·链闭 |
| [25](#case-25) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1818 | 12 | 168,457 | 0 | 0 | 1226_1145_tsm-v2-b44 | 全对·链闭 |
| [26](#case-26) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2353 | 18 | 340,309 | 0 | 0 | 1226_1147_tsm-v2-b46 | 全对·链闭 |
| [27](#case-27) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2353 | 18 | 290,327 | 0 | 0 | 1226_1150_tsm-v2-b48 | 全对·链闭 |
| [28](#case-28) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2 | 16 | 313,642 | 0 | 0 | 1226_1154_tsm-v2-b51 | 全对·链闭 |
| [29](#case-29) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1818 | 12 | 188,634 | 0 | 0 | 1226_1157_tsm-v2-b53 | 全对·链闭 |
| [30](#case-30) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2857 | 15 | 316,915 | 0 | 0 | 1226_1203_tsm-v2-b58 | 全对·链闭 |
| [31](#case-31) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1538 | 14 | 220,193 | 0 | 0 | 1226_1206_tsm-v2-b60 | 全对·链闭 |
| [32](#case-32) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2941 | 18 | 311,067 | 0 | 0 | 1226_1210_tsm-v2-b63 | 全对·链闭 |
| [33](#case-33) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1818 | 12 | 207,213 | 0 | 0 | 1226_1213_tsm-v2-b65 | 全对·链闭 |
| [34](#case-34) | 0 | 0 | 0 | 0.5 | 0.5 | 0 | 0.0857 | 36 | 730,622 | 0 | 0 | 1226_1215_tsm-v2-b67 | 未命中 |
| [35](#case-35) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4286 | 15 | 299,852 | 0 | 0 | 1226_1218_tsm-v2-b69 | 全对·链闭 |
| [36](#case-36) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 204,981 | 0 | 0 | 1226_1220_tsm-v2-b71 | 全对·链闭 |
| [37](#case-37) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 313,414 | 0 | 0 | 1226_1223_tsm-v2-b73 | 全对·链闭 |
| [38](#case-38) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2667 | 16 | 375,548 | 0 | 0 | 1226_1226_tsm-v2-b75 | 全对·链闭 |
| [39](#case-39) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1176 | 18 | 283,104 | 0 | 0 | 1226_1228_tsm-v2-b77 | 全对·链闭 |
| [40](#case-40) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1429 | 15 | 238,122 | 0 | 0 | 1226_1235_tsm-v2-b81 | 全对·链闭 |
| [41](#case-41) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1875 | 17 | 355,461 | 0 | 0 | 1226_1239_tsm-v2-b83 | 全对·链闭 |
| [42](#case-42) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1538 | 14 | 218,153 | 0 | 0 | 1226_1242_tsm-v2-b85 | 全对·链闭 |
| [43](#case-43) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2667 | 16 | 222,031 | 0 | 0 | 1226_1245_tsm-v2-b87 | 全对·链闭 |
| [44](#case-44) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2778 | 19 | 517,929 | 0 | 0 | 1226_1249_tsm-v2-b89 | 全对·链闭 |
| [45](#case-45) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 16 | 466,793 | 0 | 0 | 1226_1252_tsm-v2-b91 | 全对·链闭 |
| [46](#case-46) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 13 | 346,171 | 0 | 0 | 1226_1255_tsm-v2-b93 | 全对·链闭 |
| [47](#case-47) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2 | 16 | 248,980 | 0 | 0 | 1226_1256_tsm-v2-b94 | 全对·链闭 |

## 证据正文

### case-1

- **结论**：`app/ts-basic-service` + `pod_network_delay` ｜ 标签 `app/ts-basic-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 208,537
- **raw 日志**：[results/1226_1043_tsm-v2-b2/raw/1226_1044_trainticket-performance-1](../results/1226_1043_tsm-v2-b2/raw/1226_1044_trainticket-performance-1/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts show ts-basic-service with a dual-moving latency row: p50 36.38ms -> 7327.59ms (+20039.9%) and p90 49.17ms -> 9465.52ms (+19149.8%), throughput 1.60 -> 0.42 req/s. ts-preserve-service (p50 177ms -> 19677ms, p90 238ms -> 27935ms) is on the same call path but the dependency graph shows ts-preserve-service CALLS ts-basic-service, so the downstream ts-basic-service is the source and the upstream rows are accumulated wait; ts-travel-service (p90 91ms -> 8909ms, also an upstream caller of ts-basic-service) and ts-gateway-service / ts-ui-dashboard (p90-only) are ripples. ts-basic-service's own

### case-2

- **结论**：`app/ts-contacts-service` + `pod_network_delay` ｜ 标签 `app/ts-contacts-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 16 · tokens 185,416
- **raw 日志**：[results/1226_1124_tsm-v2-b29/raw/1226_1124_trainticket-performance-2](../results/1226_1124_tsm-v2-b29/raw/1226_1124_trainticket-performance-2/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts: ts-contacts-service LATENCY_DEGRADATION with BOTH p50 (7.52ms -> 4750ms) and p90 (9.56ms -> 8875ms, +92734%) moving plus THROUGHPUT_DROP (-66.1%); ts-preserve-service p50 202.40ms -> 7500ms / p90 406.58ms -> 9500ms is its upstream caller; ts-gateway-service and ts-ui-dashboard moved p90 only (ripples). Call path ts-gateway-service -> ts-preserve-service -> ts-contacts-service is a single chain, so the downstream end (ts-contacts-service) is the epicenter; it is a leaf node ('[Downstream (Calls)]: (Leaf Node - No downstream calls)') so downstream server-side is clean. No cpu_cfs/memory 

### case-3

- **结论**：`app/ts-food-service` + `pod_network_delay` ｜ 标签 `app/ts-food-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1429 · steps 15 · tokens 266,315
- **raw 日志**：[results/1226_1200_tsm-v2-b56/raw/1226_1200_trainticket-performance-3](../results/1226_1200_tsm-v2-b56/raw/1226_1200_trainticket-performance-3/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts show LATENCY_DEGRADATION on 4 services: ts-food-service (p50 17.70ms->7500ms, p90 23.86ms->9500ms, both moving) and ts-preserve-service (p50 218.62ms->7500ms, p90 432.01ms->9500ms, both moving), plus p90-only ripples on ts-gateway-service and ts-ui-dashboard. GetServiceDependencies shows ts-preserve-service CALLS ts-food-service, so on that call path the downstream ts-food-service is the source and the upstream row is its accumulated wait. ts-food-service's own latency row moves p50 and p90 together by a fixed ~7.5s amount; its downstreams (ts-travel-service, ts-station-food-service, ts

### case-4

- **结论**：`app/ts-gateway-service` + `pod_network_delay` ｜ 标签 `app/ts-gateway-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1667 · steps 13 · tokens 286,611
- **raw 日志**：[results/1226_1232_tsm-v2-b79/raw/1226_1232_trainticket-performance-4](../results/1226_1232_tsm-v2-b79/raw/1226_1232_trainticket-performance-4/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts first: 21 alerts, all 39 services report TRAFFIC_ANOMALY [Network Drop] (-40%~-70% pps) and THROUGHPUT_DROP (-63%~-78% RPS), but only two rows carry LATENCY_DEGRADATION with BOTH p50 and p90 moving: ts-gateway-service (p50 27.03ms -> 1928.57ms +7035.6%, p90 204.84ms -> 8000.00ms, peak 55500ms) and ts-ui-dashboard (p50 29.71ms -> 1928.57ms, p90 206.64ms -> 8000.00ms). GetServiceDependencies(ts-gateway-service) shows Upstream = ts-ui-dashboard, so the two rows sit on ONE call path, the downstream one (gateway) being the source; the identical current p50 (1928.57ms) proves ui-dashboard's d

### case-5

- **结论**：`app/ts-inside-payment-service` + `pod_network_delay` ｜ 标签 `app/ts-inside-payment-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 202,375
- **raw 日志**：[results/1226_1259_tsm-v2-b96/raw/1226_1259_trainticket-performance-5](../results/1226_1259_tsm-v2-b96/raw/1226_1259_trainticket-performance-5/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert surface (15:27:44~15:29:34) shows 16 anomalies. By row shape, only ts-inside-payment-service carries a dual-moving latency row: p50 22.93ms -> 7166.67ms (+31154.5%) and p90 64.29ms -> 20333.33ms (+31529.5%), marking it the epicenter, with THROUGHPUT_DROP -74.4% (1.48 -> 0.38 req/s). ts-cancel-service (p90 150.77ms -> 21666.67ms), ts-gateway-service (p90 219.03ms -> 8655.17ms) and ts-ui-dashboard (p90 221.34ms -> 9750.00ms) are p90-only ripples: the dependency graph confirms they are upstream callers of ts-inside-payment-service, so their rows are accumulated wait on the callee. Downstrea

### case-6

- **结论**：`app/ts-order-service` + `pod_network_delay` ｜ 标签 `app/ts-order-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2941 · steps 18 · tokens 303,956
- **raw 日志**：[results/1226_1304_tsm-v2-b98/raw/1226_1304_trainticket-performance-6](../results/1226_1304_tsm-v2-b98/raw/1226_1304_trainticket-performance-6/)（ndjson / mcp.jsonl / meta）
- **摘要**：GetAlerts shows a whole-system Network Drop sweep plus four dual-moving latency rows. Row shape + call graph close the epicenter on ts-order-service: it is a leaf (GetServiceDependencies: no downstream) and every other dual-moving row (ts-seat-service, ts-security-service, ts-preserve-service) is its upstream caller, so the downstream one is the source. ts-order-service p50 9.44ms -> 3881.58ms (+41016%), p90 43.56ms -> 17600ms (+40305%), the steepest escalation; callers inherit the same additive delay (ts-seat-service p50 17.65ms -> 3906.25ms, ts-security-service p50 39.11ms -> 3750ms), i.e. a

### case-7

- **结论**：`app/ts-payment-service` + `pod_network_delay` ｜ 标签 `app/ts-payment-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4 · steps 16 · tokens 301,333
- **raw 日志**：[results/1226_1306_tsm-v2-b99/raw/1226_1306_trainticket-performance-7](../results/1226_1306_tsm-v2-b99/raw/1226_1306_trainticket-performance-7/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts at 16:01-16:02 name three entities: ts-payment-service (LATENCY_DEGRADATION with BOTH p50 and p90 moving: p50 16.96ms -> 5000.00ms and p90 23.79ms -> 9000.00ms), ts-inside-payment-service (p90-only 89.68ms -> 8488.44ms, a partial-traffic ripple) and ts-order-service (bare RESOURCE_SATURATION cpu_cfs 'Val: 0.073s (Throttled)' with no latency row of its own, hence collateral noise). Row shape picks the epicenter: only ts-payment-service has a dual-moving row. Call graph closes it: ts-inside-payment-service calls ts-payment-service on the same path, and the downstream one is the source; Ge

### case-8

- **结论**：`app/ts-preserve-service` + `pod_network_delay` ｜ 标签 `app/ts-preserve-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2857 · steps 15 · tokens 326,171
- **raw 日志**：[results/1226_1309_tsm-v2-b101/raw/1226_1309_trainticket-performance-8](../results/1226_1309_tsm-v2-b101/raw/1226_1309_trainticket-performance-8/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 playbook 'Service quality degradation.' (exact) applied: alerts-first. GetAlerts shows 3 LATENCY_DEGRADATION rows in 16:17:47~16:19:42: ts-ui-dashboard p90 only 305.62ms->5487.50ms (+1695.5%) and ts-gateway-service p90 only 306.25ms->5537.50ms (+1708.2%) are p90-only ripples, while ts-preserve-service is the only dual-moving row (p50 376.71ms->7500.00ms +1890.9%, p90 562.50ms->9750.00ms +1633.3%, peak 24750ms) -> epicenter by row shape. Call graph GetServiceDependencies confirms ts-gateway-service calls ts-preserve-service, so the upstream row is accumulated wait on the callee. Delay shape 

### case-9

- **结论**：`app/ts-price-service` + `pod_network_delay` ｜ 标签 `app/ts-price-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.375 · steps 17 · tokens 325,943
- **raw 日志**：[results/1226_1310_tsm-v2-b102/raw/1226_1310_trainticket-performance-9](../results/1226_1310_tsm-v2-b102/raw/1226_1310_trainticket-performance-9/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 exact section 'Service quality degradation.' led with GetAlerts: 6 LATENCY_DEGRADATION alerts, ZERO RESOURCE_SATURATION rows. Row shapes: ts-price-service p50 5.95ms -> 2436.17ms and p90 9.19ms -> 4476.74ms (+48618.5%, steepest dual-moving row, measured baselines), ts-basic-service p50 38.70 -> 3750.00ms / p90 49.67 -> 4750.00ms, ts-preserve-service p50 389.83 -> 7500.00ms / p90 660.00 -> 9500.00ms; ts-gateway-service, ts-travel-service and ts-ui-dashboard are p90-only ripples. GetServiceDependencies shows the dual-moving rows sit on ONE call path ts-preserve-service -> ts-basic-service -> 

### case-10

- **结论**：`app/ts-route-service` + `pod_network_delay` ｜ 标签 `app/ts-route-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2 · steps 16 · tokens 342,585
- **raw 日志**：[results/1226_1047_tsm-v2-b5/raw/1226_1048_trainticket-performance-10](../results/1226_1047_tsm-v2-b5/raw/1226_1048_trainticket-performance-10/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts-first walk (L3 exact playbook). GetAlerts shows 18 anomalies with no RESOURCE_SATURATION rows anywhere; only three services carry dual-moving latency rows (p50 AND p90 both moved): ts-basic-service (p50 38.29ms -> 18974.36ms, p90 48.92ms -> 27794.87ms), ts-preserve-service (p50 411.66ms -> 21875.00ms, p90 789.06ms -> 46800.00ms) and ts-route-service (p50 7.55ms -> 8026.32ms, p90 9.60ms -> 21000.00ms, +218729.8%, the steepest p90 escalation); ts-gateway-service, ts-travel-service and ts-ui-dashboard move only p90 (partial-traffic ripples), all other services show only throughput/traffic 

### case-11

- **结论**：`app/ts-seat-service` + `pod_network_delay` ｜ 标签 `app/ts-seat-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 297,753
- **raw 日志**：[results/1226_1053_tsm-v2-b8/raw/1226_1053_trainticket-performance-11](../results/1226_1053_tsm-v2-b8/raw/1226_1053_trainticket-performance-11/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 exact 'Service quality degradation.' -> alerts first. Alerts (17:07:52-17:09:42) show two p50+p90 dual-moving latency rows on one call path (L1 relation ts-gateway-service -> ts-preserve-service -> ts-seat-service): ts-preserve-service p50 463.24->8416.67ms +1716.9%, p90 1337.5->22545.46ms +1585.6%; ts-seat-service p50 19.72->3065.48ms +15445.4%, p90 66.4->4613.10ms +6847.4% plus THROUGHPUT_DROP -81.0%. Per the playbook the downstream of the pair is the source, and ts-seat-service also has the steepest p90 escalation -> epicenter. ts-travel-service, ts-gateway-service, ts-ui-dashboard are p

### case-12

- **结论**：`app/ts-security-service` + `pod_network_delay` ｜ 标签 `app/ts-security-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3125 · steps 17 · tokens 202,378
- **raw 日志**：[results/1226_1056_tsm-v2-b10/raw/1226_1056_trainticket-performance-12](../results/1226_1056_tsm-v2-b10/raw/1226_1056_trainticket-performance-12/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 'Service quality degradation.' exact match -> alerts first. GetAlerts: ts-security-service LATENCY p50 100.00ms->7027.09ms (+6927.1%) and p90 425.00->9405.42ms (+2113.0%) — a dual-moving (p50+p90) row with the steepest escalation; ts-preserve-service also dual-moving (p50 482.64->7443.18ms, +1442.2%; p90 1350.00->9488.64ms, +602.9%); ts-gateway-service and ts-ui-dashboard move p90 only (ripples); ts-order-service only shows a bare RESOURCE_SATURATION cpu_cfs 'Val: 0.122s (Throttled)' with no latency row of its own (collateral noise). GetServiceDependencies shows ts-preserve-service -> ts-se

### case-13

- **结论**：`app/ts-station-service` + `pod_network_delay` ｜ 标签 `app/ts-station-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 17 · tokens 209,184
- **raw 日志**：[results/1226_1059_tsm-v2-b12/raw/1226_1059_trainticket-performance-13](../results/1226_1059_tsm-v2-b12/raw/1226_1059_trainticket-performance-13/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts-first walk per L3 exact section. GetAlerts shows no saturation rows, only LATENCY_DEGRADATION/THROUGHPUT_DROP. Dual-moving (p50+p90) rows: ts-preserve-service (p50 448.86->19615.38ms, p90 1350->27923.08ms), ts-basic-service (p50 39.29->7500ms, p90 60->9500ms), ts-station-service (p50 3.31->2477.27ms +74810%, p90 6.64->4492.19ms +67553%); ts-travel-service, ts-gateway-service and ts-ui-dashboard are p90-only ripples (entry-UI zero-baseline ripple). GetServiceDependencies places all three dual-moving rows on ONE call path ts-preserve-service -> ts-basic-service -> ts-station-service, and 

### case-14

- **结论**：`app/ts-train-service` + `pod_network_delay` ｜ 标签 `app/ts-train-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2941 · steps 18 · tokens 324,665
- **raw 日志**：[results/1226_1102_tsm-v2-b15/raw/1226_1102_trainticket-performance-14](../results/1226_1102_tsm-v2-b15/raw/1226_1102_trainticket-performance-14/)（ndjson / mcp.jsonl / meta）
- **摘要**：GetAlerts 显示 7 条告警：ts-train-service 的延迟行 p50 6.71ms->2453.12ms (+36478%)、p90 9.67ms->4483.33ms (+46258%) 二者同时上行且 p90 抬升最陡；调用图上 ts-preserve-service -> ts-basic-service -> ts-train-service 同在一条路径，且 ts-train-service 是叶子（No downstream calls），按'同路径下游者为源'规则 epicenter 归 ts-train-service，ts-basic (p50 39.42->3723.96ms) 与 ts-preserve (p50 500->7500ms) 的延迟是其累积等待。ts-gateway/ts-travel/ts-ui-dashboard 仅 p90 上行属涟漪（入口 UI 为 p90-only 零基线型，不作收口）；ts-order-service 仅有裸 RESOURCE_SATURATION [cpu_cfs] 且无自有 latency 行，属 collateral noise。pods 清单 NODE 列显示双动行散布在不同节点（ts-train=worker-01、ts-basic=worker-03、ts-preserve=worker

### case-15

- **结论**：`app/ts-travel-service` + `pod_network_delay` ｜ 标签 `app/ts-travel-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4118 · steps 18 · tokens 445,323
- **raw 日志**：[results/1226_1106_tsm-v2-b17/raw/1226_1106_trainticket-performance-15](../results/1226_1106_tsm-v2-b17/raw/1226_1106_trainticket-performance-15/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert window 18:14:37~18:16:27 shows 7 LATENCY_DEGRADATION/RESOURCE_SATURATION alerts. Epicenter picked by row shape: ts-travel-service is dual-moving with the steepest escalation (p50 7.50ms->2252.04ms +29927.2%, peak 5119.05ms; p90 189.01ms->8913.17ms +4615.7%). The only other dual-moving row, ts-preserve-service (p50 458.47->7565.79ms, p90 1627.27->9723.68ms), sits on the same call path: GetServiceDependencies(ts-preserve-service) lists ts-travel-service as a downstream callee, and preserve's p90 (9723ms) is essentially travel's p90 (8913ms) plus ~800ms of own time => accumulated wait, so t

### case-16

- **结论**：`app/ts-user-service` + `pod_network_delay` ｜ 标签 `app/ts-user-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 157,964
- **raw 日志**：[results/1226_1110_tsm-v2-b20/raw/1226_1110_trainticket-performance-16](../results/1226_1110_tsm-v2-b20/raw/1226_1110_trainticket-performance-16/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts (window 20:30:12~20:32:02) show LATENCY_DEGRADATION with dual-moving rows on ts-user-service (p50 7.44ms->2500ms, p90 9.58ms->4500ms), ts-cancel-service (p50 82.31->2819.77ms, p90 235.94->4563.95ms) and ts-preserve-service (p50 625->3750ms, p90 2125->4750ms). GetServiceDependencies shows both ts-cancel-service and ts-preserve-service call ts-user-service, so per the downstream-is-source rule the epicenter is ts-user-service; ts-gateway-service and ts-ui-dashboard rows are p90-only ripples, and the sole RESOURCE_SATURATION row (cpu_cfs Val: 0.175s Throttled on ts-order-service) rides on 

### case-17

- **结论**：`app/ts-assurance-service` + `pod_network_delay` ｜ 标签 `app/ts-assurance-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2353 · steps 18 · tokens 255,469
- **raw 日志**：[results/1226_1113_tsm-v2-b22/raw/1226_1113_trainticket-performance-17](../results/1226_1113_tsm-v2-b22/raw/1226_1113_trainticket-performance-17/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts-first walk (L3 exact section for 'Service quality degradation.'). GetAlerts shows two anomalies: ts-assurance-service LATENCY_DEGRADATION (p90latency Normal=7.86ms -> Current=2112.50ms, +26762.9%, Peak=2167.35ms) and ts-order-service RESOURCE_SATURATION [cpu_cfs] Val 0.255s (Throttled) with no latency row of its own. GetServiceDependencies(ts-assurance-service) returns 'Leaf Node - No downstream calls', so its ~2.1s added delay cannot be accumulated wait on a callee (downstream server-side is clean by construction) and there is no saturation row on it - the L3 branch for a service's own

### case-18

- **结论**：`app/ts-basic-service` + `pod_network_delay` ｜ 标签 `app/ts-basic-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 17 · tokens 244,814
- **raw 日志**：[results/1226_1116_tsm-v2-b24/raw/1226_1116_trainticket-performance-18](../results/1226_1116_tsm-v2-b24/raw/1226_1116_trainticket-performance-18/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts (read first, per the metric-surface playbook) name ts-basic-service with a dual-moving latency row: 'LATENCY_DEGRADATION [Slow Response] | p50latency: Normal=38.94ms -> Current=6806.17ms (+17377.7%) | p90latency: Normal=52.50ms -> Current=9361.24ms (+17730.9%)' plus 'THROUGHPUT_DROP [RPS] | Normal=1.33req/s -> Current=0.61req/s (-54.1%)'. Dependency graph shows ts-preserve-service and ts-travel-service both call ts-basic-service, so the upstream rows (ts-preserve-service p50 857->20000ms, p90 3846->28000ms; ts-travel-service p90-only 343->8943ms) are accumulated wait / ripple on this ca

### case-19

- **结论**：`app/ts-cancel-service` + `pod_network_delay` ｜ 标签 `app/ts-cancel-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2667 · steps 16 · tokens 310,983
- **raw 日志**：[results/1226_1121_tsm-v2-b27/raw/1226_1121_trainticket-performance-19](../results/1226_1121_tsm-v2-b27/raw/1226_1121_trainticket-performance-19/)（ndjson / mcp.jsonl / meta）
- **摘要**：GetAlerts shows ts-cancel-service as the only dual-moving latency row and steepest p90 escalation: p50 81.78ms -> 2740.39ms (+3250.9%), p90 240.83ms -> 7433.33ms (+2986.5%); every other alert is a p90-only ripple (ts-gateway-service p90 1096.15 -> 2976.80ms, ts-ui-dashboard p90 990.00 -> 2922.92ms, ts-inside-payment-service p90 302.27 -> 1306.82ms) or a bare saturation row with no own latency (ts-order-service RESOURCE_SATURATION [cpu_cfs] Val: 0.306s (Throttled) = collateral noise). Callers gateway/ui-dashboard see the same ~+1.9s added delay, and GetErrorLogs(ts-cancel-service) returned 'No 

### case-20

- **结论**：`app/ts-contacts-service` + `pod_network_delay` ｜ 标签 `app/ts-contacts-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2667 · steps 16 · tokens 206,848
- **raw 日志**：[results/1226_1128_tsm-v2-b32/raw/1226_1128_trainticket-performance-20](../results/1226_1128_tsm-v2-b32/raw/1226_1128_trainticket-performance-20/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 exact section 'Service quality degradation.' led with alerts: GetAlerts shows ts-contacts-service LATENCY_DEGRADATION with BOTH p50 (7.57ms -> 4930.56ms, +65011%) and p90 (9.65ms -> 8977.02ms, +92950%) moving, the steepest p90 escalation of all rows; ts-preserve-service is the only other dual-moving row (p50 1219.98 -> 7500ms, p90 3236 -> 9500ms) and L1 state_model_query confirms the call edge ts-preserve-service -> ts-contacts-service, so per L3 the downstream service is the source and the upstream row is its accumulated wait. ts-gateway-service and ts-ui-dashboard move p90 only (partial-t

### case-21

- **结论**：`app/ts-food-service` + `pod_network_delay` ｜ 标签 `app/ts-food-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 235,371
- **raw 日志**：[results/1226_1131_tsm-v2-b34/raw/1226_1131_trainticket-performance-21](../results/1226_1131_tsm-v2-b34/raw/1226_1131_trainticket-performance-21/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts name a latency-degradation case in window 21:53:44~21:55:34. Two dual-moving rows (p50 and p90 both move) sit on one call path: ts-preserve-service -> ts-food-service (GetServiceDependencies), so the downstream one is the source: epicenter = ts-food-service, with p50 17.50ms -> 7500.00ms (+42757.1%) and p90 23.50ms -> 9500.00ms (+40325.5%); upstream ts-preserve-service moved p50 1206.09ms -> 7916.67ms, i.e. the caller sees the same added delay (~+7s). ts-gateway-service and ts-ui-dashboard are p90-only ripples; ts-order-service shows only a bare RESOURCE_SATURATION [cpu_cfs] Val: 0.445s

### case-22

- **结论**：`app/ts-gateway-service` + `pod_network_delay` ｜ 标签 `app/ts-gateway-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 224,133
- **raw 日志**：[results/1226_1134_tsm-v2-b36/raw/1226_1134_trainticket-performance-22](../results/1226_1134_tsm-v2-b36/raw/1226_1134_trainticket-performance-22/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 exact playbook for 'Service quality degradation.' = alerts first. GetAlerts returned 21 alerts, ALL of type TRAFFIC_ANOMALY [Network Drop] / THROUGHPUT_DROP [RPS] across every train-ticket service, with NO latency rows -> whole-system network-drop sweep branch; the single LATENCY_MISSING on ts-payment-service is a collection hole ('Metrics dropped to zero/NaN after injection') and was not used as an anchor. GetServiceDependencies proved browser -> ts-ui-dashboard -> ts-gateway-service -> all 38 backend services, so ts-gateway-service is the single point every request flows through (system t

### case-23

- **结论**：`app/ts-inside-payment-service` + `pod_network_delay` ｜ 标签 `app/ts-inside-payment-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4706 · steps 18 · tokens 203,956
- **raw 日志**：[results/1226_1138_tsm-v2-b39/raw/1226_1138_trainticket-performance-23](../results/1226_1138_tsm-v2-b39/raw/1226_1138_trainticket-performance-23/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 SOP 'Service quality degradation.' matched exactly (alerts first). GetAlerts showed 9 anomalies in window 10:56:33~10:59:08. Only two rows moved BOTH p50 and p90: ts-inside-payment-service (p50latency 42.42ms -> 13725.49ms (+32253.1%), p90latency 196.00ms -> 26745.10ms (+13545.5%), plus THROUGHPUT_DROP RPS 1.01 -> 0.29 (-71.0%)) and ts-cancel-service (p50 84.66 -> 296.88ms, p90 487.50 -> 24500.00ms). GetServiceDependencies placed them on ONE call path: ts-cancel-service -> ts-inside-payment-service, so per L3 the DOWNSTREAM row is the source: epicenter = ts-inside-payment-service; ts-cancel

### case-24

- **结论**：`app/ts-order-service` + `pod_network_delay` ｜ 标签 `app/ts-order-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1875 · steps 17 · tokens 251,130
- **raw 日志**：[results/1226_1141_tsm-v2-b41/raw/1226_1141_trainticket-performance-24](../results/1226_1141_tsm-v2-b41/raw/1226_1141_trainticket-performance-24/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 exact match on 'Service quality degradation.' (alerts first). GetAlerts returned 19 alerts: a near-namespace-wide TRAFFIC_ANOMALY [Network Drop] (inbound/outbound pps -40% to -70%, e.g. ts-ui-dashboard -66.6%, ts-gateway-service -69.2%) plus THROUGHPUT_DROP [RPS] -58% to -71%, which is the reported quality degradation. Among the latency rows, ts-order-service is the epicenter by row shape: LATENCY_DEGRADATION with BOTH p50 and p90 moving - p50 134.03ms -> 4637.29ms (+3359.9%, peak 60000ms) and p90 1999.56ms -> 19476.20ms (+874.0%, peak 252000ms) - the steepest p90 escalation of any measured

### case-25

- **结论**：`app/ts-payment-service` + `pod_network_delay` ｜ 标签 `app/ts-payment-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1818 · steps 12 · tokens 168,457
- **raw 日志**：[results/1226_1145_tsm-v2-b44/raw/1226_1145_trainticket-performance-25](../results/1226_1145_tsm-v2-b44/raw/1226_1145_trainticket-performance-25/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts-first per L3: GetAlerts returned three same-window anomalies. ts-payment-service carried a DUAL-MOVING latency row (p50 16.12ms -> 6477.27ms, +40069.1%; p90 23.25ms -> 9295.45ms, +39880.5%) plus success rate drop 100% -> 81.7%, marking it the epicenter of a fixed-magnitude added delay across all of its traffic. ts-inside-payment-service showed a p90-ONLY row (518.75ms -> 7625ms) and GetServiceDependencies(ts-payment-service) confirms ts-inside-payment-service -> ts-payment-service is a call edge (downstream one is the source), so its row is the accumulated wait on the callee. ts-payment

### case-26

- **结论**：`app/ts-preserve-service` + `pod_network_delay` ｜ 标签 `app/ts-preserve-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2353 · steps 18 · tokens 340,309
- **raw 日志**：[results/1226_1147_tsm-v2-b46/raw/1226_1147_trainticket-performance-26](../results/1226_1147_tsm-v2-b46/raw/1226_1147_trainticket-performance-26/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts first: ts-preserve-service is the only dual-moving latency row (p50 3571.43ms -> 8453.99ms, +136.7%; p90 10500ms -> 23627.85ms, +125.0%), which per the row-shape rule marks it as the epicenter; ts-basic-service (p90 49.15ms -> 1145.55ms) and ts-food-service (p90 23.50ms -> 1750.00ms) are p90-only partial-traffic ripples, and ts-order-service's bare 'RESOURCE_SATURATION [cpu_cfs] Val: 0.519s (Throttled)' plus ts-assurance-service's 0.01-core cpu row are non-epicenter collateral noise with no latency of their own. Call graph: ts-preserve-service calls ts-basic, ts-food, ts-order, ts-assur

### case-27

- **结论**：`app/ts-price-service` + `pod_network_delay` ｜ 标签 `app/ts-price-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2353 · steps 18 · tokens 290,327
- **raw 日志**：[results/1226_1150_tsm-v2-b48/raw/1226_1150_trainticket-performance-27](../results/1226_1150_tsm-v2-b48/raw/1226_1150_trainticket-performance-27/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts (12:02:47~12:04:42) show ts-price-service with the steepest dual-moving latency row: p50 7.50ms->3216.46ms (+42786.2%), p90 9.62ms->4643.29ms (+48187.2%); ts-basic-service is dual-moving too (p50 39.75->3750ms, p90 69.29->4750ms) but the dependency graph (GetServiceDependencies) places it upstream of ts-price-service (ts-preserve-service -> ts-basic-service -> ts-price-service), and ts-price-service is a leaf node with no downstream calls, so the downstream leaf is the source and the upstream rows are accumulated callee wait; ts-travel-service is p90-only (+132.8%) = ripple, ts-preserve

### case-28

- **结论**：`app/ts-route-service` + `pod_network_delay` ｜ 标签 `app/ts-route-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2 · steps 16 · tokens 313,642
- **raw 日志**：[results/1226_1154_tsm-v2-b51/raw/1226_1154_trainticket-performance-28](../results/1226_1154_tsm-v2-b51/raw/1226_1154_trainticket-performance-28/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts (12:19-12:21) show LATENCY_DEGRADATION on a single call path ts-travel-service -> ts-basic-service -> ts-route-service. ts-route-service is the leaf (no downstream calls) and its row is dual-moving with the steepest p90 escalation: p50 7.66ms -> 8224.79ms (+107329%) and p90 9.78ms -> 21100.00ms (+215624%). ts-basic-service (its direct caller) shows the accumulated wait (p50 40.22ms -> 18501.83ms, p90 72ms -> 27700.37ms) and ts-travel-service only moves p90 (3000ms -> 25075ms), i.e. a ripple. ts-order-service's cpu_cfs saturation (0.479s Throttled) has no latency row of its own, so it is

### case-29

- **结论**：`app/ts-seat-service` + `pod_network_delay` ｜ 标签 `app/ts-seat-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1818 · steps 12 · tokens 188,634
- **raw 日志**：[results/1226_1157_tsm-v2-b53/raw/1226_1157_trainticket-performance-29](../results/1226_1157_tsm-v2-b53/raw/1226_1157_trainticket-performance-29/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts on the metric surface: ts-seat-service is the only dual-moving row (p50 222.24ms->3409.09ms +1434%, p90 1689.06ms->4727.27ms +179.9%), with a near-constant added delay of ~3.1s on both percentiles, plus TRAFFIC_ANOMALY [Network Surge] (Inbound 14.36->28.51pps +98.5%, Outbound 13.58->25.81pps +90.1%) and THROUGHPUT_DROP RPS 1.03->0.32req/s (-69.2%). GetServiceDependencies(ts-seat-service) proves ts-preserve-service and ts-travel-service CALL it, so the two single-percentile ripple rows (preserve p50-only 5187.50->11111.11ms; travel p90-only 2221.43->8972.22ms) are accumulated wait on the

### case-30

- **结论**：`app/ts-security-service` + `pod_network_delay` ｜ 标签 `app/ts-security-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2857 · steps 15 · tokens 316,915
- **raw 日志**：[results/1226_1203_tsm-v2-b58/raw/1226_1203_trainticket-performance-30](../results/1226_1203_tsm-v2-b58/raw/1226_1203_trainticket-performance-30/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 exact case 'Service quality degradation.' -> alerts first. GetAlerts (window 12:52:59~12:54:54) returns 5 alerts with NO latency row: ts-security-service carries the only real deviation - TRAFFIC_ANOMALY [Network Surge] Inbound 5.06pps -> 12.71pps (+151.4%), Outbound 5.37pps -> 13.41pps (+149.9%) - plus a sub-core RESOURCE_SATURATION [cpu core] 0.01 -> 0.02 cores (+74.9%); ts-order-service shows only a bare chronic cpu_cfs 'Val: 0.732s (Throttled)' with no movement; ts-inside-payment-service / ts-payment-service / ts-user-service rows are sub-core percentages (sub-noise). Per the playbook f

### case-31

- **结论**：`app/ts-station-service` + `pod_network_delay` ｜ 标签 `app/ts-station-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1538 · steps 14 · tokens 220,193
- **raw 日志**：[results/1226_1206_tsm-v2-b60/raw/1226_1206_trainticket-performance-31](../results/1226_1206_tsm-v2-b60/raw/1226_1206_trainticket-performance-31/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 exact playbook ('alerts first') drove the walk. GetAlerts shows two dual-moving (p50+p90) latency rows: ts-station-service p50 3.86ms -> 3105.56ms (+80417.4%), p90 8.56ms -> 4618.16ms (+53875.7%) and ts-basic-service p50 38.75ms -> 7500ms, p90 49.75ms -> 9500ms. GetServiceDependencies proves they lie on one call path: ts-basic-service -> ts-station-service, with ts-station-service as a leaf node (upstream: ts-gateway-service, ts-basic-service; downstream: none). Per the playbook, on a single call path the downstream row is the source, so ts-station-service is the epicenter and ts-basic-serv

### case-32

- **结论**：`app/ts-train-service` + `pod_network_delay` ｜ 标签 `app/ts-train-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2941 · steps 18 · tokens 311,067
- **raw 日志**：[results/1226_1210_tsm-v2-b63/raw/1226_1210_trainticket-performance-32](../results/1226_1210_tsm-v2-b63/raw/1226_1210_trainticket-performance-32/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts name the case on the metric surface: only two LATENCY_DEGRADATION rows exist and both are dual-moving (p50+p90) - ts-basic-service p50 38.33ms->3750ms / p90 49ms->4750ms, and ts-train-service p50 7.38ms->2425ms / p90 9.48ms->4472ms. GetServiceDependencies proves they sit on one call path: ts-basic-service calls ts-train-service, and ts-train-service is a leaf node with NO downstream calls, so the downstream one is the source (ts-basic-service's row is accumulated wait on its callee; downstream server-side is clean by construction). The delay is a constant added amount on ts-train-servic

### case-33

- **结论**：`app/ts-travel-service` + `pod_network_delay` ｜ 标签 `app/ts-travel-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1818 · steps 12 · tokens 207,213
- **raw 日志**：[results/1226_1213_tsm-v2-b65/raw/1226_1213_trainticket-performance-33](../results/1226_1213_tsm-v2-b65/raw/1226_1213_trainticket-performance-33/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts (13:43:10~13:45:05) show exactly one dual-moving latency row: ts-travel-service 'LATENCY_DEGRADATION [Slow Response] | p50latency: Normal=46.88ms -> Current=2416.67ms (+5055.6%) Peak=5500.00ms | p90latency: Normal=2791.67ms -> Current=8944.44ms (+220.4%) Peak=9100.00ms' plus 'TRAFFIC_ANOMALY [Network Surge] Inbound 6.75pps -> 13.99pps (+107.2%) / Outbound 6.66pps -> 13.60pps (+104.0%)'; the other two alerts are noise (ts-order-service bare 'RESOURCE_SATURATION [cpu_cfs] | Val: 0.859s (Throttled)' with no latency of its own; ts-security-service 'RESOURCE_SATURATION [cpu core] 0.01 -> 0.0

### case-34

- **结论**：`node/worker-02` + `node_network_delay` ｜ 标签 `app/ts-user-service` + `pod_network_delay`（✗ 与标签不符）
- **流程**：MC 0.5 · EOC 0.5 · ECR 0 · EE 0.0857 · steps 36 · tokens 730,622
- **raw 日志**：[results/1226_1215_tsm-v2-b67/raw/1226_1215_trainticket-performance-34](../results/1226_1215_tsm-v2-b67/raw/1226_1215_trainticket-performance-34/)（ndjson / mcp.jsonl / meta）
- **摘要**：Object layer is entirely healthy (all pods 2/2 Running, RESTARTS 0; worker-02 Ready, NetworkUnavailable False, kubelet/kube-proxy/containerd all active; TCP probes from worker-01/02/03 to ts-order-service:12031, ts-auth-service:12340, ts-gateway-service:18888, ts-preserve-service:14568 all 'open / Connection Succeeded'; namespace events contain only rollout churn, no FailedCreate/FailedMount/image-pull mechanism). The anomaly lives purely on the latency surface: GetAlerts shows ts-ui-dashboard p90latency Normal=0.00ms -> Current=194400.00ms (Peak 273840.30ms) and ts-auth-service p50/p90 'Metri

### case-35

- **结论**：`app/ts-basic-service` + `pod_network_delay` ｜ 标签 `app/ts-basic-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4286 · steps 15 · tokens 299,852
- **raw 日志**：[results/1226_1218_tsm-v2-b69/raw/1226_1218_trainticket-performance-35](../results/1226_1218_tsm-v2-b69/raw/1226_1218_trainticket-performance-35/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert-first per L3 exact playbook. GetAlerts shows a single window (22:28:53~22:31:28) where ts-basic-service is the only row moving BOTH percentiles (p50 38.97ms->6833.33ms, p90 53.89ms->9366.67ms, steepest p90 escalation +17281%); ts-preserve-service is also dual-moving (p50 990.67->19696.97ms, p90 4117.02->27939.39ms) but GetServiceDependencies places ts-basic-service downstream of ts-preserve-service (ts-preserve-service calls ts-basic-service), so per the call-path rule the downstream row is the source and the upstream row is accumulated wait. ts-gateway-service / ts-travel-service / ts-u

### case-36

- **结论**：`app/ts-contacts-service` + `pod_network_delay` ｜ 标签 `app/ts-contacts-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 204,981
- **raw 日志**：[results/1226_1220_tsm-v2-b71/raw/1226_1221_trainticket-performance-36](../results/1226_1220_tsm-v2-b71/raw/1226_1221_trainticket-performance-36/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts (window 22:43:05~22:45:40) name ts-contacts-service as the only dual-moving latency row: LATENCY_DEGRADATION [Slow Response] p50latency 18.85ms -> 7500.00ms (+39683.6%, Peak 153333ms) AND p90latency 92.28ms -> 10000.00ms (+10736.8%, Peak 270666ms) - a fixed ~7.5s added delay across all its traffic. Callers carry the same accumulated wait as p90-only ripples: ts-gateway-service p90 707.69ms -> 9333.33ms (+1218.8%), ts-ui-dashboard p90 670.00ms -> 9071.43ms (+1253.9%), ts-preserve-service p90 2468.38ms -> 9500.00ms (+284.9%). A system-wide TRAFFIC_ANOMALY [Network Drop] / THROUGHPUT_DROP 

### case-37

- **结论**：`app/ts-food-service` + `pod_network_delay` ｜ 标签 `app/ts-food-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 313,414
- **raw 日志**：[results/1226_1223_tsm-v2-b73/raw/1226_1223_trainticket-performance-37](../results/1226_1223_tsm-v2-b73/raw/1226_1223_trainticket-performance-37/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 exact playbook 'Service quality degradation.' mandated alerts-first. GetAlerts showed ts-food-service carrying the only dual-moving latency row: p50 18.41ms -> 6829.27ms (+36997.4%, peak 7500ms) and p90 28.75ms -> 9365.85ms (+32476.9%, peak 9500ms), the steepest p90 escalation, marking it the epicenter. ts-preserve-service's p50-only rise (1812.50ms -> 7316.64ms) is its accumulated wait on the callee, closed by the call edge ts-preserve-service -> ts-food-service (GetServiceDependencies); ts-gateway-service (+413.2%) and ts-ui-dashboard (+449.4%) are p90-only entry-side ripples; ts-order-se

### case-38

- **结论**：`app/ts-inside-payment-service` + `pod_network_delay` ｜ 标签 `app/ts-inside-payment-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2667 · steps 16 · tokens 375,548
- **raw 日志**：[results/1226_1226_tsm-v2-b75/raw/1226_1226_trainticket-performance-38](../results/1226_1226_tsm-v2-b75/raw/1226_1226_trainticket-performance-38/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts-first per L3: GetAlerts returned two anomalies. ts-inside-payment-service carries the dual-moving latency row - LATENCY_DEGRADATION [Slow Response] p50 363.23ms -> 8333.33ms (+2194.2%), Peak 9166.67ms, p90 6184.73ms -> 22000.00ms (+255.7%), Peak 25000.00ms - plus TRAFFIC_ANOMALY [Inbound SURGE] Normal=23.35pps -> Current=55.80pps (+139.0%) consistent with in-flight/retry pileup, marking it as the epicenter. ts-order-service shows only a bare RESOURCE_SATURATION [cpu_cfs] Val: 0.435s (Throttled) with no latency row of its own (L3: collateral noise, not anchor). GetServiceDependencies(ts-

### case-39

- **结论**：`app/ts-order-service` + `pod_network_delay` ｜ 标签 `app/ts-order-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1176 · steps 18 · tokens 283,104
- **raw 日志**：[results/1226_1228_tsm-v2-b77/raw/1226_1228_trainticket-performance-39](../results/1226_1228_tsm-v2-b77/raw/1226_1228_trainticket-performance-39/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 playbook for 'Service quality degradation.' (exact) mandates alerts-first. GetAlerts returned 17 ABNORMAL services: a system-wide TRAFFIC_ANOMALY [Network Drop] sweep plus 7 LATENCY_DEGRADATION rows. Ranking by row shape: ts-order-service (deploy ts-order-service-dd54d5df9-rwxh8, 2/2 Running, RESTARTS 0, node worker-03) is the only latency row that is a LEAF in the call graph - GetServiceDependencies shows no confirmed downstream calls - yet its own latency moved on both percentiles: p50latency Normal=308.38ms -> Current=9843.75ms (+3092.1%), p90latency Normal=2060.99ms -> Current=25875.00m

### case-40

- **结论**：`app/ts-payment-service` + `pod_network_delay` ｜ 标签 `app/ts-payment-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1429 · steps 15 · tokens 238,122
- **raw 日志**：[results/1226_1235_tsm-v2-b81/raw/1226_1235_trainticket-performance-40](../results/1226_1235_tsm-v2-b81/raw/1226_1235_trainticket-performance-40/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts-first: GetAlerts shows 3 anomalies — ts-payment-service LATENCY_DEGRADATION with BOTH p50 (16.70ms->4464.29ms, +26638.7%) and p90 (40.96ms->8722.22ms, +21194.5%) moving; ts-inside-payment-service LATENCY_DEGRADATION (p50 300.48->6048.39ms, p90 822.19->9209.68ms) plus ERROR_SPIKE (success 100%->67.6%); ts-order-service bare RESOURCE_SATURATION [cpu_cfs] Val: 0.560s (Throttled) with NO latency row of its own (collateral noise per playbook). GetServiceDependencies: ts-inside-payment-service calls ts-payment-service, and ts-payment-service is a leaf with no downstream — on the same call pat

### case-41

- **结论**：`app/ts-preserve-service` + `pod_network_delay` ｜ 标签 `app/ts-preserve-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1875 · steps 17 · tokens 355,461
- **raw 日志**：[results/1226_1239_tsm-v2-b83/raw/1226_1239_trainticket-performance-41](../results/1226_1239_tsm-v2-b83/raw/1226_1239_trainticket-performance-41/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts (00:07:48~00:09:38) show ts-preserve-service LATENCY_DEGRADATION p90latency Normal=8983.07ms -> Current=22000.00ms (+144.9%, Peak=26000.00ms), and its caller ts-ui-dashboard (entry UI, browser->ts-ui-dashboard->ts-gateway->ts-preserve-service) p90 2732.14ms -> 5958.33ms (+118.1%) which is the UI ripple/accumulated wait. The only other alert is ts-order-service RESOURCE_SATURATION [cpu_cfs] Val: 0.375s (Throttled) with NO latency row of its own -> collateral noise, not the epicenter. All downstream services of ts-preserve-service are clean (no latency alerts). Object layer fully healthy 

### case-42

- **结论**：`app/ts-route-service` + `pod_network_delay` ｜ 标签 `app/ts-route-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1538 · steps 14 · tokens 218,153
- **raw 日志**：[results/1226_1242_tsm-v2-b85/raw/1226_1242_trainticket-performance-42](../results/1226_1242_tsm-v2-b85/raw/1226_1242_trainticket-performance-42/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 playbook was an exact match (alerts first). GetAlerts over 00:36:15~00:38:05 shows dual-moving (p50+p90) LATENCY_DEGRADATION rows on ts-route-service (p50 7.50ms->8103.45ms +107946%, p90 9.50ms->22000.00ms +231478.9% - steepest escalation), ts-basic-service (p50 40ms->16571ms, p90 72.69ms->27314ms) and ts-preserve-service (+276%/+111% only). ts-travel-service moved p90 only = partial-traffic ripple. GetServiceDependencies closes the call graph: ts-basic-service -> ts-route-service and ts-route-service is a LEAF (no downstream calls); two moving rows on one call path mean the downstream one 

### case-43

- **结论**：`app/ts-seat-service` + `pod_network_delay` ｜ 标签 `app/ts-seat-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2667 · steps 16 · tokens 222,031
- **raw 日志**：[results/1226_1245_tsm-v2-b87/raw/1226_1246_trainticket-performance-43](../results/1226_1245_tsm-v2-b87/raw/1226_1246_trainticket-performance-43/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 exact playbook (alerts first) applied: GetAlerts shows ts-seat-service as the only dual-moving latency row (LATENCY_DEGRADATION p50 189.50ms -> 3341.67ms, +1663.4%, Peak 3522.73ms) carrying a fixed ~3.15s constant delay plus TRAFFIC_ANOMALY [Network Surge] Inbound 10.52->28.20pps (+168.1%) / Outbound 10.97->24.51pps (+123.4%); ts-travel-service is p90-only (904.72 -> 8951.22ms, +889.4%) i.e. a ripple, and the call graph closes it (ts-travel-service -> ts-seat-service, so the downstream one is the source). ts-order-service has only a bare RESOURCE_SATURATION [cpu_cfs] 0.509s (Throttled) + TH

### case-44

- **结论**：`app/ts-station-service` + `pod_network_delay` ｜ 标签 `app/ts-station-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2778 · steps 19 · tokens 517,929
- **raw 日志**：[results/1226_1249_tsm-v2-b89/raw/1226_1249_trainticket-performance-44](../results/1226_1249_tsm-v2-b89/raw/1226_1249_trainticket-performance-44/)（ndjson / mcp.jsonl / meta）
- **摘要**：Metric-surface-only latency incident with a clean object layer. GetAlerts: ts-station-service LATENCY_DEGRADATION p50 6.99ms -> 2500.00ms (+35691.0%) and p90 26.79ms -> 4500.00ms (+16694.8%, steepest dual-moving escalation); ts-basic-service p50 121.72->7607.14ms / p90 495.02->9925.22ms; ts-preserve-service p50 2011.08->20000.00ms (capped). ts-order-service carries only a bare RESOURCE_SATURATION [cpu_cfs] Val: 0.502s (Throttled) with no latency row of its own -> collateral noise, not an epicenter. Call graph closes it: GetServiceDependencies shows one path ts-preserve-service -> ts-basic-serv

### case-45

- **结论**：`app/ts-train-service` + `pod_network_delay` ｜ 标签 `app/ts-train-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 16 · tokens 466,793
- **raw 日志**：[results/1226_1252_tsm-v2-b91/raw/1226_1252_trainticket-performance-45](../results/1226_1252_tsm-v2-b91/raw/1226_1252_trainticket-performance-45/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 SOP for 'Service quality degradation.' is an exact match and mandates alerts-first. GetAlerts shows three latency rows: ts-train-service p50 8.35ms->2500.00ms (+29843.7%) and p90 411.79ms->4500.00ms (+992.8%) (both measured baselines, steepest p90 escalation), ts-basic-service p50 317.41ms->3709.68ms, and ts-preserve-service zeroed-baseline New Spike (p50 7500ms / p90 9700ms). GetServiceDependencies shows ts-train-service is a leaf (Downstream empty) called by ts-basic-service, and ts-preserve-service calls ts-basic-service which calls ts-train-service; per the call-path rule the downstream

### case-46

- **结论**：`app/ts-travel-service` + `pod_network_delay` ｜ 标签 `app/ts-travel-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 13 · tokens 346,171
- **raw 日志**：[results/1226_1255_tsm-v2-b93/raw/1226_1255_trainticket-performance-46](../results/1226_1255_tsm-v2-b93/raw/1226_1255_trainticket-performance-46/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts surface (L3 'alerts first'): only ts-travel-service carries a latency row — 'LATENCY_DEGRADATION [Slow Response] | p90latency: Normal=9.45ms -> Current=2121.88ms (+22357.3%) | Peak=2181.07ms', i.e. a fixed ~2.1s added delay with no accompanying saturation row on that service. All four downstream callees in its call graph (ts-basic-service, ts-route-service, ts-train-service, ts-seat-service) have NO latency rows, so there is no dual-moving pair on the call path and the epicenter is ts-travel-service itself. Caller rows are pure ripples: ts-ui-dashboard 'ERROR_SPIKE [Success Rate Drop] |

### case-47

- **结论**：`app/ts-user-service` + `pod_network_delay` ｜ 标签 `app/ts-user-service` + `pod_network_delay`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2 · steps 16 · tokens 248,980
- **raw 日志**：[results/1226_1256_tsm-v2-b94/raw/1226_1256_trainticket-performance-47](../results/1226_1256_tsm-v2-b94/raw/1226_1256_trainticket-performance-47/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts show exactly two dual-moving LATENCY_DEGRADATION rows: ts-preserve-service (p50 0.00->4833.33ms, p90 0.00->8981.48ms) and ts-user-service (p50 0.00->2460.53ms, p90 0.00->4486.11ms). GetServiceDependencies shows a direct call edge ts-preserve-service -> ts-user-service, so per the call-graph rule the downstream row (ts-user-service) is the source and the upstream ts-preserve row is its accumulated wait on the callee. ts-user-service carries no saturation row of its own; its downstream ts-auth-service has no own latency row (only sub-core cpu noise 0.02->0.05 cores); its logs show no erro

