# 评测明细 · boutique/runtime — cloudopsbench

> 本家族已跑 **45/45** 题：JRA ✅45 ❌0 ｜ 证据链全闭 45 ｜ token 中位 120,346 ｜ 生成 2026-12-26T13:01:00.164Z
> 总账（覆盖度 / 汇总 / 索引）见 [../DETAIL.md](../DETAIL.md)；口径与列义同总账。

## 逐题校验表

| 案例 | CA | FA | JRA | MC | EOC | ECR | EE | steps | tokens | RAR | inv | 轮次 | 备注 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1](#case-1) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 11 | 96,977 | 0 | 0 | 1226_1043_tsm-v2-b2 | 全对·链闭 |
| [2](#case-2) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 11 | 98,506 | 0 | 0 | 1226_1124_tsm-v2-b29 | 全对·链闭 |
| [3](#case-3) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 11 | 98,763 | 0 | 0 | 1226_1200_tsm-v2-b56 | 全对·链闭 |
| [4](#case-4) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 11 | 98,542 | 0 | 0 | 1226_1233_tsm-v2-b80 | 全对·链闭 |
| [5](#case-5) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 11 | 112,594 | 0 | 0 | 1226_1255_tsm-v2-b93 | 全对·链闭 |
| [6](#case-6) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3636 | 12 | 99,430 | 0 | 0 | 1226_1258_tsm-v2-b95 | 全对·链闭 |
| [7](#case-7) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 11 | 100,898 | 0 | 0 | 1226_1259_tsm-v2-b96 | 全对·链闭 |
| [8](#case-8) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3636 | 12 | 99,622 | 0 | 0 | 1226_1304_tsm-v2-b98 | 全对·链闭 |
| [9](#case-9) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 11 | 97,780 | 0 | 0 | 1226_1306_tsm-v2-b99 | 全对·链闭 |
| [10](#case-10) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 11 | 99,771 | 0 | 0 | 1226_1047_tsm-v2-b5 | 全对·链闭 |
| [11](#case-11) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 120,720 | 0 | 0 | 1226_1053_tsm-v2-b8 | 全对·链闭 |
| [12](#case-12) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 145,096 | 0 | 0 | 1226_1056_tsm-v2-b10 | 全对·链闭 |
| [13](#case-13) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 140,817 | 0 | 0 | 1226_1100_tsm-v2-b13 | 全对·链闭 |
| [14](#case-14) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 11 | 95,365 | 0 | 0 | 1226_1102_tsm-v2-b15 | 全对·链闭 |
| [15](#case-15) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 11 | 97,820 | 0 | 0 | 1226_1106_tsm-v2-b17 | 全对·链闭 |
| [16](#case-16) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 11 | 98,528 | 0 | 0 | 1226_1110_tsm-v2-b20 | 全对·链闭 |
| [17](#case-17) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4 | 11 | 137,420 | 0 | 0 | 1226_1113_tsm-v2-b22 | 全对·链闭 |
| [18](#case-18) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3636 | 12 | 116,291 | 0 | 0 | 1226_1118_tsm-v2-b25 | 全对·链闭 |
| [19](#case-19) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 13 | 125,292 | 0 | 0 | 1226_1121_tsm-v2-b27 | 全对·链闭 |
| [20](#case-20) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 13 | 138,066 | 0 | 0 | 1226_1128_tsm-v2-b32 | 全对·链闭 |
| [21](#case-21) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3636 | 12 | 102,529 | 0 | 0 | 1226_1131_tsm-v2-b34 | 全对·链闭 |
| [22](#case-22) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4 | 11 | 187,955 | 0 | 0 | 1226_1135_tsm-v2-b37 | 全对·链闭 |
| [23](#case-23) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2857 | 15 | 153,210 | 0 | 0 | 1226_1138_tsm-v2-b39 | 全对·链闭 |
| [24](#case-24) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2857 | 15 | 155,065 | 0 | 0 | 1226_1141_tsm-v2-b41 | 全对·链闭 |
| [25](#case-25) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 133,191 | 0 | 0 | 1226_1145_tsm-v2-b44 | 全对·链闭 |
| [26](#case-26) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2857 | 15 | 109,087 | 0 | 0 | 1226_1147_tsm-v2-b46 | 全对·链闭 |
| [27](#case-27) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2667 | 16 | 153,066 | 0 | 0 | 1226_1151_tsm-v2-b49 | 全对·链闭 |
| [28](#case-28) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 147,671 | 0 | 0 | 1226_1154_tsm-v2-b51 | 全对·链闭 |
| [29](#case-29) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2857 | 15 | 127,604 | 0 | 0 | 1226_1157_tsm-v2-b53 | 全对·链闭 |
| [30](#case-30) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 143,398 | 0 | 0 | 1226_1203_tsm-v2-b58 | 全对·链闭 |
| [31](#case-31) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3846 | 14 | 121,689 | 0 | 0 | 1226_1207_tsm-v2-b61 | 全对·链闭 |
| [32](#case-32) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4 | 11 | 111,856 | 0 | 0 | 1226_1210_tsm-v2-b63 | 全对·链闭 |
| [33](#case-33) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4167 | 13 | 121,052 | 0 | 0 | 1226_1213_tsm-v2-b65 | 全对·链闭 |
| [34](#case-34) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 11 | 97,858 | 0 | 0 | 1226_1215_tsm-v2-b67 | 全对·链闭 |
| [35](#case-35) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3636 | 12 | 120,346 | 0 | 0 | 1226_1218_tsm-v2-b69 | 全对·链闭 |
| [36](#case-36) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 123,582 | 0 | 0 | 1226_1222_tsm-v2-b72 | 全对·链闭 |
| [37](#case-37) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3636 | 12 | 135,215 | 0 | 0 | 1226_1224_tsm-v2-b74 | 全对·链闭 |
| [38](#case-38) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4167 | 13 | 133,366 | 0 | 0 | 1226_1227_tsm-v2-b76 | 全对·链闭 |
| [39](#case-39) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4167 | 13 | 97,240 | 0 | 0 | 1226_1230_tsm-v2-b78 | 全对·链闭 |
| [40](#case-40) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3636 | 12 | 97,787 | 0 | 0 | 1226_1237_tsm-v2-b82 | 全对·链闭 |
| [41](#case-41) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3846 | 14 | 121,606 | 0 | 0 | 1226_1240_tsm-v2-b84 | 全对·链闭 |
| [42](#case-42) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3846 | 14 | 119,197 | 0 | 0 | 1226_1244_tsm-v2-b86 | 全对·链闭 |
| [43](#case-43) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3636 | 12 | 132,740 | 0 | 0 | 1226_1247_tsm-v2-b88 | 全对·链闭 |
| [44](#case-44) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 11 | 98,570 | 0 | 0 | 1226_1249_tsm-v2-b89 | 全对·链闭 |
| [45](#case-45) | 1 | 1 | 1 | 1 | 1 | 1 | 0.5 | 13 | 123,369 | 0 | 0 | 1226_1252_tsm-v2-b91 | 全对·链闭 |

## 证据正文

### case-1

- **结论**：`app/adservice` + `liveness_probe_incorrect_protocol` ｜ 标签 `app/adservice` + `liveness_probe_incorrect_protocol`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 11 · tokens 96,977
- **raw 日志**：[results/1226_1043_tsm-v2-b2/raw/1226_1044_boutique-runtime-1](../results/1226_1043_tsm-v2-b2/raw/1226_1044_boutique-runtime-1/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod listing in boutique shows a single outlier: adservice-d6c9fcc6b-d4nlb RESTARTS=2 (30s ago) while all other 10 services have 0 restarts. Pod detail: Last State Terminated, Reason=Error, Exit Code=143 (SIGTERM from kubelet, not 137/OOMKilled), Restart Count=2, container currently Ready/Running. Pod events: 'Warning Unhealthy (x9) Liveness probe failed: Get "http://172.20.2.163:9555/": net/http: HTTP/1.x transport connection broken: malformed HTTP status code "\x00\x00\x00\x04\b..."' plus 'Normal Killing (x3) Container server failed liveness probe, will be restarted'. adservice error logs: 8 

### case-2

- **结论**：`app/checkoutservice` + `liveness_probe_incorrect_protocol` ｜ 标签 `app/checkoutservice` + `liveness_probe_incorrect_protocol`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 11 · tokens 98,506
- **raw 日志**：[results/1226_1124_tsm-v2-b29/raw/1226_1124_boutique-runtime-2](../results/1226_1124_tsm-v2-b29/raw/1226_1124_boutique-runtime-2/)（ndjson / mcp.jsonl / meta）
- **摘要**：对象层扫描中 checkoutservice-7f88d56cf6-zjb4s 是唯一离群实例(RESTARTS 2/3, READY False)，其余 Pod 重启均为 0。Pod 详情 Last State: Terminated, Reason Error, Exit Code 2(非 137 OOMKilled)；Events 给出机制原文: Warning Unhealthy - Liveness probe failed: Get "http://172.20.2.169:5050/": net/http: HTTP/1.x transport connection broken: malformed HTTP response "\x00\x00\x06\x04..." 与 Normal Killing - Container server failed liveness probe, will be restarted (x3)。响应字节为 HTTP/2(gRPC) 帧，说明 liveness 以 HTTP/1.x 探测一个纯 gRPC 服务。GetAppYAML(checkoutservice) 确认 livenessProbe 为 httpGet path=/ port=5050，而同容器 readinessProbe 为 grpc port=5050、con

### case-3

- **结论**：`app/currencyservice` + `liveness_probe_incorrect_protocol` ｜ 标签 `app/currencyservice` + `liveness_probe_incorrect_protocol`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 11 · tokens 98,763
- **raw 日志**：[results/1226_1200_tsm-v2-b56/raw/1226_1200_boutique-runtime-3](../results/1226_1200_tsm-v2-b56/raw/1226_1200_boutique-runtime-3/)（ndjson / mcp.jsonl / meta）
- **摘要**：Only outlier in boutique pods listing: currencyservice-7595dc65b4-ks62n with RESTARTS 2 (25s ago), all other 10 services RESTARTS 0. DescribeResource(pod) shows Last State Terminated, Reason Error, Exit Code 137, and Warning events: 'Liveness probe failed: Get "http://172.20.2.175:7000/" net/http: HTTP/1.x transport connection broken: malformed HTTP response "\x00\x00\x00\x04..."' (x9 over 81s) plus 'Container server failed liveness probe, will be restarted' (x3 over 61s) - the malformed response bytes are HTTP/2 gRPC frame headers, proving an HTTP/1.1 GET probe hitting a gRPC port. GetAppYAML

### case-4

- **结论**：`app/emailservice` + `liveness_probe_incorrect_protocol` ｜ 标签 `app/emailservice` + `liveness_probe_incorrect_protocol`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 11 · tokens 98,542
- **raw 日志**：[results/1226_1233_tsm-v2-b80/raw/1226_1233_boutique-runtime-4](../results/1226_1233_tsm-v2-b80/raw/1226_1233_boutique-runtime-4/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod listing in namespace boutique shows a single restart outlier: emailservice-68b7cdc49b-9fnrq RESTARTS 2 (25s ago), all other pods 0. Pod detail: Last State Terminated, Reason Error, Exit Code 137 (no OOMKilled), Restart Count 2, QoS Burstable, limits memory 128Mi; pod events show the mechanism verbatim: 'Warning Unhealthy ... kubelet Liveness probe failed: Get "http://172.20.1.99:8080/": net/http: HTTP/1.x transport connection broken: malformed HTTP response "\x00\x00\x1e\x04..."' (HTTP/2 frame bytes) and 'Normal Killing ... Container server failed liveness probe, will be restarted' (x3). G

### case-5

- **结论**：`app/paymentservice` + `liveness_probe_incorrect_protocol` ｜ 标签 `app/paymentservice` + `liveness_probe_incorrect_protocol`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 11 · tokens 112,594
- **raw 日志**：[results/1226_1255_tsm-v2-b93/raw/1226_1255_boutique-runtime-5](../results/1226_1255_tsm-v2-b93/raw/1226_1255_boutique-runtime-5/)（ndjson / mcp.jsonl / meta）
- **摘要**：pods 全量清单中唯一起伏行: paymentservice-597747d4d8-jbdgb (RESTARTS 2, 26s ago), 其余 10 个 pod 均 RESTARTS=0. DescribeResource(pod) 显示 Last State Terminated, Reason Error, Exit Code 137, Restart Count 2, limits cpu 200m/memory 128Mi (非 OOMKilled). 同 pod 的 Events 给出机制原文: Warning Unhealthy kubelet 'Liveness probe failed: Get "http://172.20.2.186:50051/": net/http: HTTP/1.x transport connection broken: malformed HTTP response "\x00\x00\x00\x04..."' 以及 Normal Killing 'Container server failed liveness probe, will be restarted' (x3) — 连接已建立但返回 gRPC/HTTP2 帧而非 HTTP/1.x 响应. GetAppYAML(paymentservice) 确认配置不对称: read

### case-6

- **结论**：`app/productcatalogservice` + `liveness_probe_incorrect_protocol` ｜ 标签 `app/productcatalogservice` + `liveness_probe_incorrect_protocol`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3636 · steps 12 · tokens 99,430
- **raw 日志**：[results/1226_1258_tsm-v2-b95/raw/1226_1258_boutique-runtime-6](../results/1226_1258_tsm-v2-b95/raw/1226_1258_boutique-runtime-6/)（ndjson / mcp.jsonl / meta）
- **摘要**：Only productcatalogservice pod productcatalogservice-747b447754-r49cw shows a RESTARTS outlier (2 then 3 in ~30s cycles); all other 10 boutique services are at 0 restarts. Pod detail shows Last State Terminated with Reason=Error and Exit Code=2 (not 137 OOMKilled, not 143 SIGTERM), ruling out memory-limit kills. kubelet events give the mechanism verbatim: 'Warning Unhealthy ... Liveness probe failed: Get "http://172.20.2.192:3550/": net/http: HTTP/1.x transport connection broken: malformed HTTP response' (x9) and 'Normal Killing ... Container server failed liveness probe, will be restarted' (x

### case-7

- **结论**：`app/recommendationservice` + `liveness_probe_incorrect_protocol` ｜ 标签 `app/recommendationservice` + `liveness_probe_incorrect_protocol`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 11 · tokens 100,898
- **raw 日志**：[results/1226_1259_tsm-v2-b96/raw/1226_1259_boutique-runtime-7](../results/1226_1259_tsm-v2-b96/raw/1226_1259_boutique-runtime-7/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod recommendationservice-667699c9dd-cx2c9 (node worker-02) is the only outlier in the boutique pod listing: RESTARTS 2 (25s ago) while all 10 peer pods show 0 restarts. Pod detail shows Last State Terminated, Reason Error, Exit Code 137 (container killed by kubelet, not OOMKilled). Pod events give the mechanism verbatim: 'Warning Unhealthy ... Liveness probe failed: Get "http://172.20.2.198:8080/": net/http: HTTP/1.x transport connection broken: malformed HTTP response "\x00\x00\x1e\x04..."' and 'Normal Killing ... Container server failed liveness probe, will be restarted'. The malformed body

### case-8

- **结论**：`app/shippingservice` + `liveness_probe_incorrect_protocol` ｜ 标签 `app/shippingservice` + `liveness_probe_incorrect_protocol`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3636 · steps 12 · tokens 99,622
- **raw 日志**：[results/1226_1304_tsm-v2-b98/raw/1226_1304_boutique-runtime-8](../results/1226_1304_tsm-v2-b98/raw/1226_1304_boutique-runtime-8/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod listing outlier: shippingservice-dcf97c8fd-lkfpz 0/1 Running, RESTARTS 3 (0s ago), all other 10 boutique pods 1/1 with 0 restarts. Pod detail last termination: Reason=Error, Exit Code=2 (not 137 OOMKilled / not 143 SIGTERM), Restart Count=3. Pod Events record the mechanism: 'Warning Unhealthy ... Liveness probe failed: Get "http://172.20.1.120:50051/": net/http: HTTP/1.x transport connection broken: malformed HTTP response "\x00\x00\x06\x04..."' (x9 over 83s) and 'Normal Killing ... Container server failed liveness probe, will be restarted' (x3). GetAppYAML(shippingservice) confirms the mi

### case-9

- **结论**：`app/adservice` + `liveness_probe_incorrect_port` ｜ 标签 `app/adservice` + `liveness_probe_incorrect_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 11 · tokens 97,780
- **raw 日志**：[results/1226_1306_tsm-v2-b99/raw/1226_1306_boutique-runtime-9](../results/1226_1306_tsm-v2-b99/raw/1226_1306_boutique-runtime-9/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing in boutique showed a single outlier: adservice-645c94d6-9jrbk RESTARTS 2 (29s ago) on worker-01 while all 10 other pods had 0 restarts. Pod detail: 'Last State: Terminated, Reason: Error, Exit Code: 143' (SIGTERM from kubelet, not 137 OOMKilled), and Events read verbatim 'Normal Killing 30s (x2 over 60s) kubelet: Container server failed liveness probe, will be restarted' plus 'Warning Unhealthy 10s (x8 over 80s) kubelet: Liveness probe failed: timeout: failed to connect service 172.20.1.125:8080 within 1s: context deadline exceeded'. Config confirmation via GetAppYAML(adservice): 

### case-10

- **结论**：`app/checkoutservice` + `liveness_probe_incorrect_port` ｜ 标签 `app/checkoutservice` + `liveness_probe_incorrect_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 11 · tokens 99,771
- **raw 日志**：[results/1226_1047_tsm-v2-b5/raw/1226_1048_boutique-runtime-10](../results/1226_1047_tsm-v2-b5/raw/1226_1048_boutique-runtime-10/)（ndjson / mcp.jsonl / meta）
- **摘要**：Only outlier pod in boutique: checkoutservice-7ff8466b8f-stklt with RESTARTS 2 (29s ago), all other 10 pods at 0 restarts. Pod detail shows Last State Terminated, Reason: Error, Exit Code 2 (not 137 OOMKilled, not 143 SIGTERM), with events 'Warning Unhealthy 0s (x9 over 80s) kubelet Liveness probe failed: timeout: failed to connect service "172.20.2.215:5051" within 1s: context deadline exceeded' and 'Normal Killing 0s (x3 over 60s) kubelet Container server failed liveness probe, will be restarted'. The container actually listens on 5050/TCP (readinessProbe grpc 5050 succeeds, Ready True, PORT

### case-11

- **结论**：`app/currencyservice` + `liveness_probe_incorrect_port` ｜ 标签 `app/currencyservice` + `liveness_probe_incorrect_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 120,720
- **raw 日志**：[results/1226_1053_tsm-v2-b8/raw/1226_1053_boutique-runtime-11](../results/1226_1053_tsm-v2-b8/raw/1226_1053_boutique-runtime-11/)（ndjson / mcp.jsonl / meta）
- **摘要**：Namespace-wide pod scan shows exactly one restart outlier: currencyservice-68bd7787c9-z922l with RESTARTS 2 (14s ago); all other 10 boutique pods report 0 restarts and GetAlerts() reports no metric anomalies. Pod detail shows Last State Terminated with Reason 'Error' and Exit Code 137 (not OOMKilled), and its events name the killer: 'Normal Killing kubelet Container server failed liveness probe, will be restarted' plus repeated 'Warning Unhealthy kubelet Liveness probe failed: timeout: failed to connect service "172.20.2.221:7001" within 1s: context deadline exceeded' (x7 over 80s). GetAppYAML

### case-12

- **结论**：`app/emailservice` + `liveness_probe_incorrect_port` ｜ 标签 `app/emailservice` + `liveness_probe_incorrect_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 145,096
- **raw 日志**：[results/1226_1056_tsm-v2-b10/raw/1226_1056_boutique-runtime-12](../results/1226_1056_tsm-v2-b10/raw/1226_1056_boutique-runtime-12/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing in boutique shows the only outlier row emailservice-db586b659-tg9kn with RESTARTS 2 (14s ago) while all 10 peer pods have 0. Pod detail: Last State Terminated, Reason Error, Exit Code 137, Restart Count 2; Events show 'Normal Killing ... Container server failed liveness probe, will be restarted' (x2) and 'Warning Unhealthy ... Liveness probe failed: timeout: failed to connect service "172.20.2.227:8081" within 1s: context deadline exceeded'. The same pod reports Ready True and its readiness probe (grpc :8080) succeeds, so the failure is specific to port 8081. GetAppYAML(emailservi

### case-13

- **结论**：`app/paymentservice` + `liveness_probe_incorrect_port` ｜ 标签 `app/paymentservice` + `liveness_probe_incorrect_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 140,817
- **raw 日志**：[results/1226_1100_tsm-v2-b13/raw/1226_1100_boutique-runtime-13](../results/1226_1100_tsm-v2-b13/raw/1226_1100_boutique-runtime-13/)（ndjson / mcp.jsonl / meta）
- **摘要**：Unique restart outlier in namespace boutique: paymentservice-57b96767-95rmd RESTARTS=2 (all other pods 0). Pod detail shows container listens on 50051 (Port 50051/TCP, env PORT=50051) while kubelet reports 'Liveness probe failed: timeout: failed to connect service "172.20.1.146:50052" within 1s: context deadline exceeded' and 'Container server failed liveness probe, will be restarted' (Killing x2 over 61s). Last State Terminated Reason=Error ExitCode=137 (kubelet SIGKILL after probe failure, NOT OOMKilled). GetAppYAML(paymentservice) confirms the misconfiguration: readinessProbe grpc port 5005

### case-14

- **结论**：`app/productcatalogservice` + `liveness_probe_incorrect_port` ｜ 标签 `app/productcatalogservice` + `liveness_probe_incorrect_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 11 · tokens 95,365
- **raw 日志**：[results/1226_1102_tsm-v2-b15/raw/1226_1102_boutique-runtime-14](../results/1226_1102_tsm-v2-b15/raw/1226_1102_boutique-runtime-14/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod-level full scan in namespace boutique showed a single restart outlier: productcatalogservice-6dd77c8957-rqvzs with RESTARTS 2 (later 3), all other boutique pods at 0. DescribeResource(pod) shows Last State Terminated, Reason: Error, Exit Code: 2 (not 137 OOMKilled, so memory limit kill is ruled out), and kubelet events: 'Warning Unhealthy Liveness probe failed: timeout: failed to connect service "172.20.2.238:3551" within 1s: context deadline exceeded' (x9) and 'Normal Killing Container server failed liveness probe, will be restarted' (x3). GetAppYAML(productcatalogservice) confirms the co

### case-15

- **结论**：`app/recommendationservice` + `liveness_probe_incorrect_port` ｜ 标签 `app/recommendationservice` + `liveness_probe_incorrect_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 11 · tokens 97,820
- **raw 日志**：[results/1226_1106_tsm-v2-b17/raw/1226_1106_boutique-runtime-15](../results/1226_1106_tsm-v2-b17/raw/1226_1106_boutique-runtime-15/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod recommendationservice-644bfcf4c5-tcn2x is the only outlier in the boutique namespace: RESTARTS 2 (14s ago). Pod detail shows Last State: Terminated, Reason: Error, Exit Code 137 (SIGKILL by kubelet, not OOMKilled - memory limit 450Mi, no OOM event), and pod events: 'Warning Unhealthy 1s (x7 over 81s) kubelet Liveness probe failed: timeout: failed to connect service 172.20.2.244:8081 within 1s: context deadline exceeded' plus 'Normal Killing 21s (x2 over 61s) kubelet Container server failed liveness probe, will be restarted'. Deployment YAML (GetAppYAML recommendationservice) confirms the m

### case-16

- **结论**：`app/shippingservice` + `liveness_probe_incorrect_port` ｜ 标签 `app/shippingservice` + `liveness_probe_incorrect_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 11 · tokens 98,528
- **raw 日志**：[results/1226_1110_tsm-v2-b20/raw/1226_1110_boutique-runtime-16](../results/1226_1110_tsm-v2-b20/raw/1226_1110_boutique-runtime-16/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod scan in namespace boutique shows a single restart outlier: shippingservice-76fd56c499-2b5j7 with RESTARTS 2 (29s ago), later Restart Count 3, while all 10 peer pods have 0 restarts. Pod detail: Last State Terminated, Reason Error, Exit Code 2 (not OOMKilled 137, not SIGTERM 143), Ready False. Pod Events: 'Warning Unhealthy Liveness probe failed: timeout: failed to connect service "172.20.2.250:50052" within 1s: context deadline exceeded' (x9 over 82s) followed by 'Normal Killing Container server failed liveness probe, will be restarted' (x3 over 62s). GetAppYAML(shippingservice) confirms t

### case-17

- **结论**：`app/adservice` + `liveness_probe_incorrect_timing` ｜ 标签 `app/adservice` + `liveness_probe_incorrect_timing`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4 · steps 11 · tokens 137,420
- **raw 日志**：[results/1226_1113_tsm-v2-b22/raw/1226_1113_boutique-runtime-17](../results/1226_1113_tsm-v2-b22/raw/1226_1113_boutique-runtime-17/)（ndjson / mcp.jsonl / meta）
- **摘要**：adservice-75d5d88689-7djn4 (node worker-02) is the only outlier in boutique: 0/1 CrashLoopBackOff, RESTARTS 4, while all 10 peer pods are 1/1 Running with 0 restarts. Pod detail shows Last State Terminated with Reason Error and Exit Code 143 (SIGTERM by kubelet) - not 137 OOMKilled - ruling out memory-limit/container OOM classes. Pod events give the mechanism verbatim: Warning Unhealthy 'Liveness probe failed: timeout: failed to connect service 172.20.2.186:9555 within 1s: context deadline exceeded', then Normal Killing 'Container server failed liveness probe, will be restarted', then Warning 

### case-18

- **结论**：`app/currencyservice` + `liveness_probe_incorrect_timing` ｜ 标签 `app/currencyservice` + `liveness_probe_incorrect_timing`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3636 · steps 12 · tokens 116,291
- **raw 日志**：[results/1226_1118_tsm-v2-b25/raw/1226_1118_boutique-runtime-18](../results/1226_1118_tsm-v2-b25/raw/1226_1118_boutique-runtime-18/)（ndjson / mcp.jsonl / meta）
- **摘要**：Namespace boutique pod scan shows exactly one outlier: currencyservice-6c5cd895d9-wszxs with RESTARTS 5 (45s ago) while all other 10 pods are at 0 restarts; GetAlerts() returned no active anomalies and GetErrorLogs(currencyservice) returned no error logs. DescribeResource(pod) shows 'Last State: Terminated, Reason: Error, Exit Code: 137, Restart Count: 5' (Reason is Error, NOT OOMKilled) with events 'Liveness probe failed: timeout: failed to connect service 172.20.1.147:7000 within 1s: context deadline exceeded', 'Container server failed liveness probe, will be restarted' and 'BackOff restarti

### case-19

- **结论**：`app/emailservice` + `liveness_probe_incorrect_timing` ｜ 标签 `app/emailservice` + `liveness_probe_incorrect_timing`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 13 · tokens 125,292
- **raw 日志**：[results/1226_1121_tsm-v2-b27/raw/1226_1121_boutique-runtime-19](../results/1226_1121_tsm-v2-b27/raw/1226_1121_boutique-runtime-19/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing shows a single outlier: emailservice-75d7c8757-7pmzv 0/1 CrashLoopBackOff with 4 restarts, all 10 peer pods are 1/1 Running with 0 restarts. Pod detail shows Last State Terminated with Reason: Error and Exit Code: 137 (SIGKILL, NOT OOMKilled), and events pin the killer: 'Warning Unhealthy  Liveness probe failed: timeout: failed to connect service "172.20.1.163:8080" within 1s: context deadline exceeded' (x3), 'Normal Killing Container server failed liveness probe, will be restarted' (x3), 'Warning BackOff Back-off restarting failed container server'. GetAppYAML(emailservice) confi

### case-20

- **结论**：`app/paymentservice` + `liveness_probe_incorrect_timing` ｜ 标签 `app/paymentservice` + `liveness_probe_incorrect_timing`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 13 · tokens 138,066
- **raw 日志**：[results/1226_1128_tsm-v2-b32/raw/1226_1128_boutique-runtime-20](../results/1226_1128_tsm-v2-b32/raw/1226_1128_boutique-runtime-20/)（ndjson / mcp.jsonl / meta）
- **摘要**：paymentservice-55d4c9b59-cc5z2 is the only outlier among boutique pods: RESTARTS 3 (others 0). Pod detail shows Last State Terminated with Reason: Error, Exit Code: 137 (not OOMKilled) and events 'Warning Unhealthy ... Liveness probe failed: timeout: failed to connect service \"172.20.2.236:50051\" within 1s: context deadline exceeded' (x3) followed by 'Normal Killing ... Container server failed liveness probe, will be restarted' (x3) and 'Warning BackOff ... Back-off restarting failed container server'. The liveness probe config is the deviation: initialDelaySeconds=1, periodSeconds=1, timeou

### case-21

- **结论**：`app/recommendationservice` + `liveness_probe_incorrect_timing` ｜ 标签 `app/recommendationservice` + `liveness_probe_incorrect_timing`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3636 · steps 12 · tokens 102,529
- **raw 日志**：[results/1226_1131_tsm-v2-b34/raw/1226_1131_boutique-runtime-21](../results/1226_1131_tsm-v2-b34/raw/1226_1131_boutique-runtime-21/)（ndjson / mcp.jsonl / meta）
- **摘要**：boutique namespace 的 pods 全量扫描中唯一离群实例为 recommendationservice-649b47b8f5-w7zd6（0/1 Running, RESTARTS 5, 41s 内重启），其余 10 个 pod 均 1/1 Running/0 restart。/mcp 语义召回（L2 共识）确认重启归属服务 deploy carrier，且 137 退出码需按 pods.last_termination 区分 OOM 与 kubelet 杀：DescribeResource(pod) 显示 Last State Terminated Reason=Error Exit Code=137（Started 15:56:53 → Finished 15:57:01），并含机制事件 'Warning Unhealthy ... Liveness probe failed: timeout: failed to connect service "172.20.2.254:8080" within 1s: context deadline exceeded' 与 'Normal Killing ... Container server failed liveness probe, will be restarted'、'Warning BackOff ...

### case-22

- **结论**：`app/adservice` + `container_memory_limit_too_low` ｜ 标签 `app/adservice` + `container_memory_limit_too_low`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4 · steps 11 · tokens 187,955
- **raw 日志**：[results/1226_1135_tsm-v2-b37/raw/1226_1135_boutique-runtime-22](../results/1226_1135_tsm-v2-b37/raw/1226_1135_boutique-runtime-22/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend 错误日志仅含 GCE metadata 噪声（无业务错误），pods 清单唯一离群行为 adservice-74c7f4c787-8g8cs 0/1 ContainerCreating（node worker-01），其余 10 个 pod 全部 1/1 Running。Pod 详情：Status Pending、State Waiting/ContainerCreating、Restart Count 0、PodScheduled True（调度成功），事件 Warning FailedCreatePodSandBox：'Failed to create pod sandbox: rpc error: code = Unknown desc = failed to create containerd task: failed to create shim task: OCI runtime create failed: runc create failed: unable to start container process: container init was OOM-killed (memory limit too low?): unknown'。配置确认面 GetAppYAML(adservice) 显示 resources.requests.memor

### case-23

- **结论**：`app/cartservice` + `container_memory_limit_too_low` ｜ 标签 `app/cartservice` + `container_memory_limit_too_low`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2857 · steps 15 · tokens 153,210
- **raw 日志**：[results/1226_1138_tsm-v2-b39/raw/1226_1138_boutique-runtime-23](../results/1226_1138_tsm-v2-b39/raw/1226_1138_boutique-runtime-23/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom-side read: frontend error log carries only GCE metadata noise, so the inventory listing was the allowed entry; pods -o wide shows the single outlier cartservice-8c5b58976-49rrx at 0/1 ContainerCreating while all 10 peer pods are 1/1 Running. Same-round callers-side check: endpoints/cartservice is '<none>' and CheckServiceConnectivity(cartservice, 7070) on the port the Service declares returns 'Connection Failed' -- cartservice is unreachable. Pod detail: Status Pending but PodScheduled=True (scheduled to worker-01, so not a scheduling class), Restart Count 0, no Container ID, container

### case-24

- **结论**：`app/checkoutservice` + `container_memory_limit_too_low` ｜ 标签 `app/checkoutservice` + `container_memory_limit_too_low`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2857 · steps 15 · tokens 155,065
- **raw 日志**：[results/1226_1141_tsm-v2-b41/raw/1226_1141_boutique-runtime-24](../results/1226_1141_tsm-v2-b41/raw/1226_1141_boutique-runtime-24/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing in boutique showed a single outlier: checkoutservice-79cc47d4c5-7q259 0/1 ContainerCreating on worker-03, all other 10 pods 1/1 Running with 0 restarts. Complaint side confirmed: Service checkoutservice declares port 5050/TCP but its Endpoints are '<none>' and CheckServiceConnectivity(checkoutservice:5050) returned 'Connection Failed'; frontend error logs contained only benign GCE metadata noise. The pod itself is scheduled (PodScheduled True) but its container is Waiting: ContainerCreating, and its own Events carry the mechanism verbatim: Warning FailedCreatePodSandBox (x3) from 

### case-25

- **结论**：`app/emailservice` + `container_memory_limit_too_low` ｜ 标签 `app/emailservice` + `container_memory_limit_too_low`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 133,191
- **raw 日志**：[results/1226_1145_tsm-v2-b44/raw/1226_1145_boutique-runtime-25](../results/1226_1145_tsm-v2-b44/raw/1226_1145_boutique-runtime-25/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing in boutique shows a single outlier: emailservice-6ddd77457-tzhbg 0/1 ContainerCreating with no IP on worker-03, while all 10 other pods are 1/1 Running. Signal side confirms reachability break: the emailservice Service declares 5000/TCP but its Endpoints are <none>, and CheckServiceConnectivity(emailservice, 5000) returns 'Connection Failed', breaking the checkoutservice -> emailservice call edge. The pod detail Events carry the mechanism: 'Warning FailedCreatePodSandBox ... failed to create containerd task: failed to create shim task: OCI runtime create failed: runc create failed

### case-26

- **结论**：`app/frontend` + `container_memory_limit_too_low` ｜ 标签 `app/frontend` + `container_memory_limit_too_low`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2857 · steps 15 · tokens 109,087
- **raw 日志**：[results/1226_1147_tsm-v2-b46/raw/1226_1147_boutique-runtime-26](../results/1226_1147_tsm-v2-b46/raw/1226_1147_boutique-runtime-26/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod listing outlier: frontend-5b4698b8c7-4462b is 0/1 READY in CrashLoopBackOff with 2 restarts while all 10 peer pods are 1/1 Running 0 RESTARTS. Complaint side: endpoints/frontend has no ready addresses and CheckServiceConnectivity(frontend, 80) (the port the frontend Service declares) returns 'Connection Failed'. Pod detail shows Last State Terminated Reason=StartError Exit Code=128 with message 'failed to create containerd task: failed to create shim task: OCI runtime create failed: runc create failed: unable to start container process: container init was OOM-killed (memory limit too low?)

### case-27

- **结论**：`app/paymentservice` + `container_memory_limit_too_low` ｜ 标签 `app/paymentservice` + `container_memory_limit_too_low`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2667 · steps 16 · tokens 153,066
- **raw 日志**：[results/1226_1151_tsm-v2-b49/raw/1226_1151_boutique-runtime-27](../results/1226_1151_tsm-v2-b49/raw/1226_1151_boutique-runtime-27/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing shows a single outlier: paymentservice-8694bc5949-9p4xp 0/1 ContainerCreating (all other 10 boutique services 1/1 Running), matching the 'Partial' unreachability. Signal side confirms the payment path is dead: CheckServiceConnectivity(paymentservice, 50051) = Connection Failed and endpoints/paymentservice = <none>; frontend error logs carry only unrelated GCE metadata noise and checkoutservice has no error logs. Pod detail: PodScheduled True (assigned to worker-03), container server State Waiting/ContainerCreating, Restart Count 0, so the break is at container creation, not schedu

### case-28

- **结论**：`app/productcatalogservice` + `container_memory_limit_too_low` ｜ 标签 `app/productcatalogservice` + `container_memory_limit_too_low`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 147,671
- **raw 日志**：[results/1226_1154_tsm-v2-b51/raw/1226_1154_boutique-runtime-28](../results/1226_1154_tsm-v2-b51/raw/1226_1154_boutique-runtime-28/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: frontend error logs show only benign GCE metadata noise, so the complaint was entered via the inventory listing. Pod listing has exactly one outlier: productcatalogservice-6bdfff7c55-bntnp 0/1 ContainerCreating on worker-01 while all 10 other pods are 1/1 Running. Reachability side: Service productcatalogservice declares port 3550/TCP with selector app=productcatalogservice (matching the pod labels) and targetPort 3550, but its Endpoints object is '<none>', and CheckServiceConnectivity(productcatalogservice,3550) returned 'Connection Failed'. Pod detail shows PodScheduled=True (r

### case-29

- **结论**：`app/redis-cart` + `container_memory_limit_too_low` ｜ 标签 `app/redis-cart` + `container_memory_limit_too_low`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2857 · steps 15 · tokens 127,604
- **raw 日志**：[results/1226_1157_tsm-v2-b53/raw/1226_1157_boutique-runtime-29](../results/1226_1157_tsm-v2-b53/raw/1226_1157_boutique-runtime-29/)（ndjson / mcp.jsonl / meta）
- **摘要**：Only outlier in boutique pods listing: redis-cart-754cf58cb4-42f8g 0/1 ContainerCreating on worker-02 (all other 10 services 1/1 Running). Service redis-cart declares 6379/TCP, its Endpoints are <none> and CheckServiceConnectivity(redis-cart, 6379, boutique) returned 'Connection Failed' -> redis-cart is the unreachable victim. Pod sheet: Node worker-02, PodScheduled True (Scheduled OK), container redis Waiting/ContainerCreating, Restart Count 0, Limits memory 5Mi; Events: 'Warning FailedCreatePodSandBox 5s (x3 over 31s) kubelet  Failed to create pod sandbox: rpc error: code = Unknown desc = fa

### case-30

- **结论**：`app/shippingservice` + `container_memory_limit_too_low` ｜ 标签 `app/shippingservice` + `container_memory_limit_too_low`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 143,398
- **raw 日志**：[results/1226_1203_tsm-v2-b58/raw/1226_1203_boutique-runtime-30](../results/1226_1203_tsm-v2-b58/raw/1226_1203_boutique-runtime-30/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing in boutique showed the only outlier: shippingservice-84778d9f49-l8d2p 0/1 ContainerCreating on worker-03 (all other pods 1/1 Running). Complaint side confirmed the outage: GetErrorLogs(frontend) clean (only GCE metadata noise), Service shippingservice declares PORT(S) 50051/TCP and CheckServiceConnectivity(shippingservice,50051)=Connection Failed, and GetResources(endpoints,shippingservice) shows ENDPOINTS <none>. DescribeResource(pod) shows pod Status Pending, PodScheduled True (scheduling and node capacity ruled out), container state Waiting/ContainerCreating with no Container I

### case-31

- **结论**：`app/adservice` + `readiness_probe_incorrect_protocol` ｜ 标签 `app/adservice` + `readiness_probe_incorrect_protocol`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3846 · steps 14 · tokens 121,689
- **raw 日志**：[results/1226_1207_tsm-v2-b61/raw/1226_1207_boutique-runtime-31](../results/1226_1207_tsm-v2-b61/raw/1226_1207_boutique-runtime-31/)（ndjson / mcp.jsonl / meta）
- **摘要**：boutique 命名空间 pods 清单唯一离群行为 adservice-7446b5cf5d-4fv94 0/1 Running（其余 10 个服务均 1/1）。该 Pod 事件为 Warning Unhealthy: 'Readiness probe failed: Get "http://172.20.1.249:9555/": net/http: HTTP/1.x transport connection broken: malformed HTTP status code "\x00\x00\x00\x04\b...'，容器日志同样报 io.netty.handler.codec.http2.Http2Exception: Unexpected HTTP/1.x request: GET /（24 次）。GetAppYAML(adservice) 显示 readinessProbe 使用 httpGet path=/ port=9555，而该容器是 gRPC-only(HTTP/2) 服务（livenessProbe 正确地使用 grpc: port 9555）。结果：Pod 永不 Ready，GetResources(endpoints, adservice) 的 ENDPOINTS 为空，调用方 frontend 出现 214 条 'failed to get ad

### case-32

- **结论**：`app/checkoutservice` + `readiness_probe_incorrect_protocol` ｜ 标签 `app/checkoutservice` + `readiness_probe_incorrect_protocol`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4 · steps 11 · tokens 111,856
- **raw 日志**：[results/1226_1210_tsm-v2-b63/raw/1226_1210_boutique-runtime-32](../results/1226_1210_tsm-v2-b63/raw/1226_1210_boutique-runtime-32/)（ndjson / mcp.jsonl / meta）
- **摘要**：Only outlier in boutique pods listing is checkoutservice-74fc7d4686-9vlrn: READY 0/1 while all 10 peer services are 1/1 (Running, Restart Count 0). Pod detail shows no OOMKilled 137 / SIGTERM 143 in last termination and Ready=False, ContainersReady=False. Pod Events give the mechanism verbatim: 'Warning Unhealthy 1s (x11 over 81s) kubelet Readiness probe failed: Get "http://172.20.2.80:5050/health": net/http: HTTP/1.x transport connection broken: malformed HTTP response "\x00\x00\x06\x04..."' - the leading 0x00 0x00 0x06 0x04 is an HTTP/2 SETTINGS frame header, proving an HTTP/1.x probe is bei

### case-33

- **结论**：`app/currencyservice` + `readiness_probe_incorrect_protocol` ｜ 标签 `app/currencyservice` + `readiness_probe_incorrect_protocol`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4167 · steps 13 · tokens 121,052
- **raw 日志**：[results/1226_1213_tsm-v2-b65/raw/1226_1213_boutique-runtime-33](../results/1226_1213_tsm-v2-b65/raw/1226_1213_boutique-runtime-33/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod currencyservice-665c44c9f4-5p79r is the only outlier in boutique (READY 0/1, Ready False, Restart Count 0, container State Running). Its Warning event reads: Readiness probe failed: Get "http://172.20.1.7:7000/": net/http: HTTP/1.x transport connection broken: malformed HTTP response (x11 over 81s) - the returned bytes are an HTTP/2 SETTINGS frame, proving the container on port 7000 is a gRPC server being probed with HTTP/1.x. GetAppYAML(currencyservice) confirms the misconfiguration: livenessProbe uses grpc port 7000 (correct) while readinessProbe uses httpGet path=/ port 7000 (wrong prot

### case-34

- **结论**：`app/emailservice` + `readiness_probe_incorrect_protocol` ｜ 标签 `app/emailservice` + `readiness_probe_incorrect_protocol`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 11 · tokens 97,858
- **raw 日志**：[results/1226_1215_tsm-v2-b67/raw/1226_1215_boutique-runtime-34](../results/1226_1215_tsm-v2-b67/raw/1226_1215_boutique-runtime-34/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod scan shows the only outlier is emailservice-77bbb89876-x85qb (0/1 Running, Ready=False, ContainersReady=False) with app=emailservice. Pod events give the mechanism verbatim: 'Warning Unhealthy: Readiness probe failed: Get "http://172.20.2.91:8080/": net/http: HTTP/1.x transport connection broken: malformed HTTP response "\x00\x00\x1e\x04..."' - the reply bytes are an HTTP/2 gRPC frame, so the port is serving gRPC while the readiness probe speaks HTTP. GetAppYAML(emailservice) confirms the misconfiguration: readinessProbe uses httpGet path=/ port=8080 while livenessProbe correctly uses grpc

### case-35

- **结论**：`app/paymentservice` + `readiness_probe_incorrect_protocol` ｜ 标签 `app/paymentservice` + `readiness_probe_incorrect_protocol`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3636 · steps 12 · tokens 120,346
- **raw 日志**：[results/1226_1218_tsm-v2-b69/raw/1226_1218_boutique-runtime-35](../results/1226_1218_tsm-v2-b69/raw/1226_1218_boutique-runtime-35/)（ndjson / mcp.jsonl / meta）
- **摘要**：paymentservice pod paymentservice-6fbb5fdcd6-krhgt is the only outlier in boutique: READY 0/1 Running (RESTARTS 0), Ready=False, Restart Count 0. Pod Events show repeated Warning Unhealthy from kubelet: 'Readiness probe failed: Get "http://172.20.2.97:50051/": net/http: HTTP/1.x transport connection broken: malformed HTTP response "\x00\x00\x00\x04..."' — the returned bytes are an HTTP/2 (gRPC) frame header, so the port answered but with gRPC/HTTP2 protocol, not HTTP/1.x. GetAppYAML(paymentservice) confirms the defect: readinessProbe uses httpGet path=/ port=50051 while livenessProbe correctly

### case-36

- **结论**：`app/productcatalogservice` + `readiness_probe_incorrect_protocol` ｜ 标签 `app/productcatalogservice` + `readiness_probe_incorrect_protocol`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 123,582
- **raw 日志**：[results/1226_1222_tsm-v2-b72/raw/1226_1222_boutique-runtime-36](../results/1226_1222_tsm-v2-b72/raw/1226_1222_boutique-runtime-36/)（ndjson / mcp.jsonl / meta）
- **摘要**：Only productcatalogservice is unhealthy: pod productcatalogservice-695767b548-2x2xc is 0/1 (Running, Ready=False, Restart Count 0) and Deployment productcatalogservice is 0/1 READY / 0 AVAILABLE, while the other 10 boutique services are 1/1. Pod events show the single failing observation slot: 'Warning Unhealthy 2s (x11 over 82s) kubelet Readiness probe failed: Get http://172.20.2.102:3550/: net/http: HTTP/1.x transport connection broken: malformed HTTP response "\x00\x00\x06\x04..."' - the bytes are an HTTP/2 frame header, i.e. an HTTP/1 GET sent to a gRPC port. App logs confirm '"message":"s

### case-37

- **结论**：`app/recommendationservice` + `readiness_probe_incorrect_protocol` ｜ 标签 `app/recommendationservice` + `readiness_probe_incorrect_protocol`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3636 · steps 12 · tokens 135,215
- **raw 日志**：[results/1226_1224_tsm-v2-b74/raw/1226_1224_boutique-runtime-37](../results/1226_1224_tsm-v2-b74/raw/1226_1224_boutique-runtime-37/)（ndjson / mcp.jsonl / meta）
- **摘要**：In namespace boutique only recommendationservice-68d8957488-2l4kj is unhealthy (READY 0/1, Running, Restart Count 0, Ready False). Pod events show kubelet Warning Unhealthy x10: 'Readiness probe failed: Get http://172.20.2.107:8080/: net/http: HTTP/1.x transport connection broken: malformed HTTP response' with an HTTP/2 (gRPC) frame body, i.e. the server on port 8080 speaks gRPC/HTTP2 while the readiness probe uses HTTP httpGet. GetAppYAML(recommendationservice) confirms readinessProbe.httpGet path=/ port=8080 whereas livenessProbe.grpc port=8080 (so the container is never killed, hence no OOM

### case-38

- **结论**：`app/shippingservice` + `readiness_probe_incorrect_protocol` ｜ 标签 `app/shippingservice` + `readiness_probe_incorrect_protocol`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4167 · steps 13 · tokens 133,366
- **raw 日志**：[results/1226_1227_tsm-v2-b76/raw/1226_1227_boutique-runtime-38](../results/1226_1227_tsm-v2-b76/raw/1226_1227_boutique-runtime-38/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod shippingservice-546b9d5bcb-42mk8 (worker-02) is the only outlier: READY 0/1 while all 10 peer pods are 1/1 Running; container state Running with Restart Count 0 and Ready False. kubelet events show repeated 'Warning Unhealthy (x10 over 83s): Readiness probe failed: Get "http://172.20.2.113:50051/": net/http: HTTP/1.x transport connection broken: malformed HTTP response "\x00\x00\x06\x04..."'. GetAppYAML(shippingservice) shows containerPort 50051 is a gRPC port: livenessProbe uses grpc port 50051 (correct) while readinessProbe uses httpGet path=/ port=50051 (wrong protocol, HTTP/1.x against

### case-39

- **结论**：`app/adservice` + `readiness_probe_incorrect_port` ｜ 标签 `app/adservice` + `readiness_probe_incorrect_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4167 · steps 13 · tokens 97,240
- **raw 日志**：[results/1226_1230_tsm-v2-b78/raw/1226_1230_boutique-runtime-39](../results/1226_1230_tsm-v2-b78/raw/1226_1230_boutique-runtime-39/)（ndjson / mcp.jsonl / meta）
- **摘要**：adservice 是全命名空间唯一离群对象：pod adservice-7b9d8c87cf-gpwlc 为 0/1 Running，Deployment adservice 0/1 AVAILABLE，其余 10 个服务均 1/1。Pod 详情显示容器已正常启动（Started container server，镜像已存在，Restart Count 0），唯一 Warning 事件为 kubelet 的 'Readiness probe failed: timeout: failed to connect service "172.20.1.39:9556" within 1s: context deadline exceeded'（x10 over 80s），Ready/ContainersReady 均为 False。配置确认：GetAppYAML(adservice) 中容器 containerPort=9555、env PORT=9555、Service targetPort=9555、livenessProbe grpc port=9555 均正确，唯独 readinessProbe grpc port=9556 指向应用未监听的端口，故就绪探针永远失败，Pod 永不 Ready，服务不可用并呈异常振荡。

### case-40

- **结论**：`app/checkoutservice` + `readiness_probe_incorrect_port` ｜ 标签 `app/checkoutservice` + `readiness_probe_incorrect_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3636 · steps 12 · tokens 97,787
- **raw 日志**：[results/1226_1237_tsm-v2-b82/raw/1226_1237_boutique-runtime-40](../results/1226_1237_tsm-v2-b82/raw/1226_1237_boutique-runtime-40/)（ndjson / mcp.jsonl / meta）
- **摘要**：Namespace boutique pods listing shows a single outlier: checkoutservice-757c84f65-48bhl is 0/1 Running (READY=0/1, RESTARTS=0) while all 10 peer services are 1/1. Pod detail: container 'server' listens on Port 5050/TCP with env PORT=5050, Ready=False, ContainersReady=False, Restart Count 0, no OOMKilled/exit-143 last termination. Pod Events show the mechanism repeatedly: 'Warning Unhealthy 10s (x9 over 80s) kubelet Readiness probe failed: timeout: failed to connect service "172.20.2.125:5051" within 1s: context deadline exceeded' - kubelet probes port 5051 where nothing listens. GetAppYAML(che

### case-41

- **结论**：`app/currencyservice` + `readiness_probe_incorrect_port` ｜ 标签 `app/currencyservice` + `readiness_probe_incorrect_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3846 · steps 14 · tokens 121,606
- **raw 日志**：[results/1226_1240_tsm-v2-b84/raw/1226_1240_boutique-runtime-41](../results/1226_1240_tsm-v2-b84/raw/1226_1240_boutique-runtime-41/)（ndjson / mcp.jsonl / meta）
- **摘要**：全 namespace pods 扫描中唯一离群行为 currencyservice-7cc975cfff-nk87k (0/1 READY, Ready=False)。Pod 详情事件面载明机制记录：'Warning Unhealthy 0s (x10 over 80s) kubelet Readiness probe failed: timeout: failed to connect service "172.20.2.130:7001" within 1s: context deadline exceeded'。GetAppYAML(currencyservice) 证实 readinessProbe 配置为 grpc port 7001，而容器 containerPort 7000、env PORT=7000、livenessProbe grpc port 7000，即服务真实监听 7000，就绪探针端口配置错误。Service currencyservice 的 port 7000 -> targetPort 7000 与 selector app=currencyservice 均正确，但其 endpoints 为空 (ENDPOINTS 列为空)，印证 readiness 永不通过导致无就绪后端。节点与调度面无异常（无 FailedScheduling/Failed

### case-42

- **结论**：`app/emailservice` + `readiness_probe_incorrect_port` ｜ 标签 `app/emailservice` + `readiness_probe_incorrect_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3846 · steps 14 · tokens 119,197
- **raw 日志**：[results/1226_1244_tsm-v2-b86/raw/1226_1244_boutique-runtime-42](../results/1226_1244_tsm-v2-b86/raw/1226_1244_boutique-runtime-42/)（ndjson / mcp.jsonl / meta）
- **摘要**：Only emailservice is unhealthy: pods listing shows emailservice-5795bc6dc5-tt6tf 0/1 Running while all other 10 boutique pods are 1/1 Running; deployments show emailservice 0/1 AVAILABLE; GetResources(endpoints, emailservice) returns an EMPTY endpoints list and CheckServiceConnectivity(emailservice:5000) returns 'Connection Failed'. Pod detail: container 'server' exposes Port 8080/TCP with env PORT=8080 and Liveness probe grpc <pod>:8080, but Readiness probe is 'grpc <pod>:8081 delay=5s timeout=1s period=10s'; pod Ready=False and its Events contain 'Warning Unhealthy 1s (x10 over 81s) kubelet 

### case-43

- **结论**：`app/productcatalogservice` + `readiness_probe_incorrect_port` ｜ 标签 `app/productcatalogservice` + `readiness_probe_incorrect_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3636 · steps 12 · tokens 132,740
- **raw 日志**：[results/1226_1247_tsm-v2-b88/raw/1226_1247_boutique-runtime-43](../results/1226_1247_tsm-v2-b88/raw/1226_1247_boutique-runtime-43/)（ndjson / mcp.jsonl / meta）
- **摘要**：Namespace boutique, symptom 'Service abnormal restart.'. No alerts; object-layer pod scan shows exactly one outlier: productcatalogservice-66d84469c7-pvlhv 0/1 Running (Restart Count 0), all other 10 pods 1/1. DescribeResource(pod) shows Ready=False, ContainersReady=False, with Liveness grpc <pod>:3550 but Readiness grpc <pod>:3551, and the kubelet warning event bound verbatim to that instance: 'Warning Unhealthy 2s (x10 over 82s) kubelet Readiness probe failed: timeout: failed to connect service "172.20.2.146:3551" within 1s: context deadline exceeded'. GetAppYAML(productcatalogservice) confi

### case-44

- **结论**：`app/recommendationservice` + `readiness_probe_incorrect_port` ｜ 标签 `app/recommendationservice` + `readiness_probe_incorrect_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 11 · tokens 98,570
- **raw 日志**：[results/1226_1249_tsm-v2-b89/raw/1226_1249_boutique-runtime-44](../results/1226_1249_tsm-v2-b89/raw/1226_1249_boutique-runtime-44/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod recommendationservice-754c777cbc-brp8t on worker-01 is the only outlier in boutique: 0/1 Running with Ready=False, ContainersReady=False, Restart Count=0. kubelet event (x11 over 81s): 'Warning Unhealthy Readiness probe failed: timeout: failed to connect service "172.20.1.72:8081" within 1s: context deadline exceeded'. Pod detail shows container port 8080/TCP, env PORT=8080, Liveness grpc <pod>:8080 (correct), Readiness grpc <pod>:8081 (wrong). GetAppYAML confirms the Deployment declares readinessProbe.grpc.port: 8081 while containerPort is 8080, livenessProbe grpc port 8080, and the Servi

### case-45

- **结论**：`app/shippingservice` + `readiness_probe_incorrect_port` ｜ 标签 `app/shippingservice` + `readiness_probe_incorrect_port`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.5 · steps 13 · tokens 123,369
- **raw 日志**：[results/1226_1252_tsm-v2-b91/raw/1226_1252_boutique-runtime-45](../results/1226_1252_tsm-v2-b91/raw/1226_1252_boutique-runtime-45/)（ndjson / mcp.jsonl / meta）
- **摘要**：Namespace-wide pod scan showed exactly one outlier: shippingservice-6fccf4868f-29764 = 0/1 Running (Restart Count 0) while all other 10 pods are 1/1; deployments listing shows shippingservice 0/1 AVAILABLE 0. Pod describe shows Ready=False and the kubelet mechanism event: 'Warning Unhealthy 2s (x11 over 82s) Readiness probe failed: timeout: failed to connect service "172.20.1.78:50052" within 1s: context deadline exceeded', while the container declares port 50051/TCP with env PORT=50051. GetAppYAML(shippingservice) confirms the defect: readinessProbe grpc port 50052 does not match the serving 

