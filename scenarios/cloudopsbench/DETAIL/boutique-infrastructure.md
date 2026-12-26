# 评测明细 · boutique/infrastructure — cloudopsbench

> 本家族已跑 **40/40** 题：JRA ✅40 ❌0 ｜ 证据链全闭 35 ｜ token 中位 172,252 ｜ 生成 2026-12-26T13:01:00.164Z
> 总账（覆盖度 / 汇总 / 索引）见 [../DETAIL.md](../DETAIL.md)；口径与列义同总账。

## 逐题校验表

| 案例 | CA | FA | JRA | MC | EOC | ECR | EE | steps | tokens | RAR | inv | 轮次 | 备注 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1](#case-1) | 1 | 1 | 1 | 1 | 0.6667 | 1 | 0.4545 | 12 | 112,953 | 0 | 0 | 1226_1045_tsm-v2-b3 | 全对·链闭 |
| [2](#case-2) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3846 | 14 | 157,867 | 0 | 0 | 1226_1126_tsm-v2-b30 | 全对·链闭 |
| [3](#case-3) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3846 | 14 | 147,862 | 0 | 0 | 1226_1200_tsm-v2-b56 | 全对·链闭 |
| [4](#case-4) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2857 | 15 | 148,105 | 0 | 0 | 1226_1233_tsm-v2-b80 | 全对·链闭 |
| [5](#case-5) | 1 | 1 | 1 | 1 | 0.6667 | 1 | 0.3571 | 15 | 149,183 | 0 | 0 | 1226_1240_tsm-v2-b84 | 全对·链闭 |
| [6](#case-6) | 1 | 1 | 1 | 1 | 0.6667 | 1 | 0.4167 | 13 | 144,054 | 0 | 0 | 1226_1244_tsm-v2-b86 | 全对·链闭 |
| [7](#case-7) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4167 | 13 | 121,830 | 0 | 0 | 1226_1247_tsm-v2-b88 | 全对·链闭 |
| [8](#case-8) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 168,359 | 0 | 0 | 1226_1250_tsm-v2-b90 | 全对·链闭 |
| [9](#case-9) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4167 | 13 | 137,841 | 0 | 0 | 1226_1252_tsm-v2-b91 | 全对·链闭 |
| [10](#case-10) | 1 | 1 | 1 | 0.6667 | 0 | 0 | 0.3333 | 13 | 167,525 | 0 | 0 | 1226_1050_tsm-v2-b6 | 结果对·链未闭 |
| [11](#case-11) | 1 | 1 | 1 | 1 | 1 | 1 | 0.35 | 21 | 247,188 | 0 | 0 | 1226_1053_tsm-v2-b8 | 全对·链闭 |
| [12](#case-12) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4286 | 22 | 238,218 | 0 | 0 | 1226_1056_tsm-v2-b10 | 全对·链闭 |
| [13](#case-13) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3182 | 23 | 233,681 | 0 | 0 | 1226_1100_tsm-v2-b13 | 全对·链闭 |
| [14](#case-14) | 1 | 1 | 1 | 1 | 0.6667 | 1 | 0.2632 | 20 | 247,772 | 0 | 0 | 1226_1102_tsm-v2-b15 | 全对·链闭 |
| [15](#case-15) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3684 | 20 | 148,262 | 0 | 0 | 1226_1107_tsm-v2-b18 | 全对·链闭 |
| [16](#case-16) | 1 | 1 | 1 | 1 | 1 | 1 | 0.35 | 21 | 170,383 | 0 | 0 | 1226_1110_tsm-v2-b20 | 全对·链闭 |
| [17](#case-17) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3889 | 19 | 230,779 | 0 | 0 | 1226_1113_tsm-v2-b22 | 全对·链闭 |
| [18](#case-18) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3684 | 20 | 143,146 | 0 | 0 | 1226_1118_tsm-v2-b25 | 全对·链闭 |
| [19](#case-19) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2 | 16 | 178,308 | 0 | 0 | 1226_1121_tsm-v2-b27 | 全对·链闭 |
| [20](#case-20) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1875 | 17 | 165,026 | 0 | 0 | 1226_1128_tsm-v2-b32 | 全对·链闭 |
| [21](#case-21) | 1 | 1 | 1 | 0.6667 | 0.3333 | 0 | 0.1538 | 14 | 137,655 | 0 | 0 | 1226_1131_tsm-v2-b34 | 结果对·链未闭 |
| [22](#case-22) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 139,039 | 0 | 0 | 1226_1135_tsm-v2-b37 | 全对·链闭 |
| [23](#case-23) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1765 | 18 | 195,145 | 0 | 0 | 1226_1138_tsm-v2-b39 | 全对·链闭 |
| [24](#case-24) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1765 | 18 | 178,101 | 0 | 0 | 1226_1142_tsm-v2-b42 | 全对·链闭 |
| [25](#case-25) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 183,577 | 0 | 0 | 1226_1145_tsm-v2-b44 | 全对·链闭 |
| [26](#case-26) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 183,635 | 0 | 0 | 1226_1147_tsm-v2-b46 | 全对·链闭 |
| [27](#case-27) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2 | 16 | 182,666 | 0 | 0 | 1226_1151_tsm-v2-b49 | 全对·链闭 |
| [28](#case-28) | 1 | 1 | 1 | 0.6667 | 0.3333 | 0 | 0.1538 | 14 | 171,017 | 0 | 0 | 1226_1154_tsm-v2-b51 | 结果对·链未闭 |
| [29](#case-29) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 161,214 | 0 | 0 | 1226_1158_tsm-v2-b54 | 全对·链闭 |
| [30](#case-30) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 17 | 216,055 | 0 | 0 | 1226_1203_tsm-v2-b58 | 全对·链闭 |
| [31](#case-31) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2778 | 19 | 195,867 | 0 | 0 | 1226_1207_tsm-v2-b61 | 全对·链闭 |
| [32](#case-32) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2667 | 16 | 167,873 | 0 | 0 | 1226_1210_tsm-v2-b63 | 全对·链闭 |
| [33](#case-33) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2632 | 20 | 205,121 | 0 | 0 | 1226_1213_tsm-v2-b65 | 全对·链闭 |
| [34](#case-34) | 1 | 1 | 1 | 0.6667 | 0.3333 | 0 | 0.1 | 21 | 191,573 | 0 | 0 | 1226_1215_tsm-v2-b67 | 结果对·链未闭 |
| [35](#case-35) | 1 | 1 | 1 | 0.6667 | 0 | 0 | 0.1875 | 17 | 186,160 | 0 | 0 | 1226_1219_tsm-v2-b70 | 结果对·链未闭 |
| [36](#case-36) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 21 | 189,703 | 0 | 0 | 1226_1222_tsm-v2-b72 | 全对·链闭 |
| [37](#case-37) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 170,368 | 0 | 0 | 1226_1224_tsm-v2-b74 | 全对·链闭 |
| [38](#case-38) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 172,252 | 0 | 0 | 1226_1227_tsm-v2-b76 | 全对·链闭 |
| [39](#case-39) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2632 | 20 | 277,819 | 0 | 0 | 1226_1230_tsm-v2-b78 | 全对·链闭 |
| [40](#case-40) | 1 | 1 | 1 | 1 | 1 | 1 | 0.15 | 21 | 262,556 | 0 | 0 | 1226_1237_tsm-v2-b82 | 全对·链闭 |

## 证据正文

### case-1

- **结论**：`node/worker-01` + `containerd_unavailable` ｜ 标签 `node/worker-01` + `containerd_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.6667 · ECR 1 · EE 0.4545 · steps 12 · tokens 112,953
- **raw 日志**：[results/1226_1045_tsm-v2-b3/raw/1226_1045_boutique-infrastructure-1](../results/1226_1045_tsm-v2-b3/raw/1226_1045_boutique-infrastructure-1/)（ndjson / mcp.jsonl / meta）
- **摘要**：All outlier pods (adservice, cartservice, emailservice, productcatalogservice, shippingservice: 0/2 READY, STATUS Init:0/1, no podIP) are scheduled on worker-01, which hosts no running pods, while every pod on worker-02 is 2/2 Running. The pod sheet shows the pod was Scheduled but hit 'Warning FailedCreatePodSandBox: Failed to create pod sandbox: rpc error: code = Unavailable desc = connection error: desc = "transport: Error while dialing: dial unix /run/containerd/containerd.sock: connect: no such file or directory"', repeated in the namespace events surface on pod/emailservice-7dc7d85bcb-b5h

### case-2

- **结论**：`node/worker-02` + `containerd_unavailable` ｜ 标签 `node/worker-02` + `containerd_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3846 · steps 14 · tokens 157,867
- **raw 日志**：[results/1226_1126_tsm-v2-b30/raw/1226_1126_boutique-infrastructure-2](../results/1226_1126_tsm-v2-b30/raw/1226_1126_boutique-infrastructure-2/)（ndjson / mcp.jsonl / meta）
- **摘要**：节点 worker-02 的 containerd 运行时已停止，导致该节点上 6 个 boutique 服务 pod 全部无法启动、服务可达性中断。证据链：(1) pods -o wide 全量扫描：worker-01 上 5 个 pod 均 2/2 Running，而 worker-02 上 6 个 pod（checkoutservice、currencyservice、emailservice、recommendationservice、redis-cart、shippingservice）全部 0/2 Init:0/1，故障范围精确落在单节点。(2) DescribeResource(pod/checkoutservice-dbcdcb5fb-4t69w)：PodScheduled=True、Initialized=False，Init 容器 istio-validation 停在 PodInitializing，Events 机制行逐字为 'Warning FailedCreatePodSandBox: Failed to create pod sandbox: rpc error: code = Unavailable desc = connection error: desc = "transport: Error while dialing: dial unix /

### case-3

- **结论**：`node/worker-01` + `containerd_unavailable` ｜ 标签 `node/worker-01` + `containerd_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3846 · steps 14 · tokens 147,862
- **raw 日志**：[results/1226_1200_tsm-v2-b56/raw/1226_1200_boutique-infrastructure-3](../results/1226_1200_tsm-v2-b56/raw/1226_1200_boutique-infrastructure-3/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side: frontend (entry caller) error log shows 'container "server" in pod "frontend-6778bd7b8b-gxx44" is waiting to start: PodInitializing'; GetAlerts() reports no metric anomalies. Pods listing shows the outlier is node-scoped: every pod placed on worker-01 is stuck Init:0/1 (frontend, paymentservice, productcatalogservice, redis-cart, shippingservice) while all 6 pods on worker-02 are 2/2 Running. Pod detail (frontend) shows PodScheduled=True but 'Warning FailedCreatePodSandBox kubelet: Failed to create pod sandbox: rpc error: code = Unavailable desc = connection error: desc = transpor

### case-4

- **结论**：`node/worker-02` + `containerd_unavailable` ｜ 标签 `node/worker-02` + `containerd_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2857 · steps 15 · tokens 148,105
- **raw 日志**：[results/1226_1233_tsm-v2-b80/raw/1226_1233_boutique-infrastructure-4](../results/1226_1233_tsm-v2-b80/raw/1226_1233_boutique-infrastructure-4/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs show 221 errors (22.5%) dominated by gRPC 'code = Unavailable desc = no healthy upstream' for could not retrieve product (107), could not retrieve currencies (80) and failed to complete the order (32). Pod listing shows a clean node split: all 5 pods on worker-01 are 2/2 Running, while every pod on worker-02 (checkoutservice, currencyservice, paymentservice, productcatalogservice, recommendationservice, shippingservice) is 0/2 Init:0/1 with no IP. Pod events for those pods: 'Warning FailedCreatePodSandBox: Failed to create pod sandbox: rpc error: code = Unavailable desc = c

### case-5

- **结论**：`node/worker-01` + `containerd_unavailable` ｜ 标签 `node/worker-01` + `containerd_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.6667 · ECR 1 · EE 0.3571 · steps 15 · tokens 149,183
- **raw 日志**：[results/1226_1240_tsm-v2-b84/raw/1226_1240_boutique-infrastructure-5](../results/1226_1240_tsm-v2-b84/raw/1226_1240_boutique-infrastructure-5/)（ndjson / mcp.jsonl / meta）
- **摘要**：5 of 11 boutique pods (adservice, frontend, paymentservice, redis-cart, shippingservice) are stuck in Init:0/1 with no pod IP, and all of them are scheduled on node worker-01, while every Running pod is on worker-02 — a node-partitioned 'partial unreachability'. frontend error log: 'container "server" in pod "frontend-6778bd7b8b-nc9c9" is waiting to start: PodInitializing'. Pod event: Warning FailedCreatePodSandBox 'rpc error: code = Unavailable desc = connection error: desc = "transport: Error while dialing: dial unix /run/containerd/containerd.sock: connect: no such file or directory"'; node

### case-6

- **结论**：`node/worker-02` + `containerd_unavailable` ｜ 标签 `node/worker-02` + `containerd_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.6667 · ECR 1 · EE 0.4167 · steps 13 · tokens 144,054
- **raw 日志**：[results/1226_1244_tsm-v2-b86/raw/1226_1244_boutique-infrastructure-6](../results/1226_1244_tsm-v2-b86/raw/1226_1244_boutique-infrastructure-6/)（ndjson / mcp.jsonl / meta）
- **摘要**：Complaint side: frontend GetErrorLogs shows 192/865 errors (22.2%) with 'rpc error: code = Unavailable desc = no healthy upstream' for products/currencies/checkout. Workload side: 6 pods (checkoutservice, currencyservice, emailservice, productcatalogservice, recommendationservice, shippingservice) are 0/2 Init:0/1 with no Pod IP, ALL assigned to node worker-02, while all 5 healthy 2/2 Running pods sit on worker-01. Mechanism event: kubelet on worker-02 emits Warning FailedCreatePodSandBox 'Failed to create pod sandbox: rpc error: code = Unavailable desc = connection error: dial unix /run/conta

### case-7

- **结论**：`node/worker-01` + `containerd_unavailable` ｜ 标签 `node/worker-01` + `containerd_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4167 · steps 13 · tokens 121,830
- **raw 日志**：[results/1226_1247_tsm-v2-b88/raw/1226_1247_boutique-infrastructure-7](../results/1226_1247_tsm-v2-b88/raw/1226_1247_boutique-infrastructure-7/)（ndjson / mcp.jsonl / meta）
- **摘要**：worker-01 node-level runtime failure: containerd.service is dead. All 5 pods scheduled on worker-01 (adservice, currencyservice, productcatalogservice, recommendationservice, redis-cart) are stuck at Init:0/1 with no pod IP while worker-02 pods are 2/2 Running. Pod event: 'Warning FailedCreatePodSandBox: Failed to create pod sandbox: rpc error: code = Unavailable desc = connection error: desc = "transport: Error while dialing: dial unix /run/containerd/containerd.sock: connect: no such file or directory"' (PodScheduled=True, so not a scheduling fault). Namespace event surface repeats FailedCre

### case-8

- **结论**：`node/worker-02` + `containerd_unavailable` ｜ 标签 `node/worker-02` + `containerd_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 168,359
- **raw 日志**：[results/1226_1250_tsm-v2-b90/raw/1226_1250_boutique-infrastructure-8](../results/1226_1250_tsm-v2-b90/raw/1226_1250_boutique-infrastructure-8/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs show 'rpc error: code = Unavailable desc = no healthy upstream' for product/currencies/order (102/83/24 hits). Pod listing shows all 6 boutique pods on worker-02 (adservice, cartservice, checkoutservice, currencyservice, productcatalogservice, shippingservice) stuck at Init:0/1 with no IP while all worker-01 pods are 2/2 Running. Pod detail for productcatalogservice-6fb89f98f8-dwvxj: PodScheduled=True but Warning FailedCreatePodSandBox: 'Failed to create pod sandbox: rpc error: code = Unavailable desc = connection error: desc = transport: Error while dialing: dial unix /run

### case-9

- **结论**：`node/worker-01` + `containerd_unavailable` ｜ 标签 `node/worker-01` + `containerd_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4167 · steps 13 · tokens 137,841
- **raw 日志**：[results/1226_1252_tsm-v2-b91/raw/1226_1252_boutique-infrastructure-9](../results/1226_1252_tsm-v2-b91/raw/1226_1252_boutique-infrastructure-9/)（ndjson / mcp.jsonl / meta）
- **摘要**：All boutique pods scheduled on worker-01 (adservice, currencyservice, emailservice, productcatalogservice, redis-cart, shippingservice) are stuck 0/1 ContainerCreating with no pod IP, while worker-02 pods run 1/1 Running. The pod Events and the namespace events both show the same mechanism on every worker-01 pod: Warning FailedCreatePodSandBox: 'Failed to create pod sandbox: rpc error: code = Unavailable desc = connection error: desc = "transport: Error while dialing: dial unix /run/containerd/containerd.sock: connect: no such file or directory"', with PodScheduled=True (no FailedScheduling, n

### case-10

- **结论**：`node/worker-02` + `containerd_unavailable` ｜ 标签 `node/worker-02` + `containerd_unavailable`（✓ 逐字命中）
- **流程**：MC 0.6667 · EOC 0 · ECR 0 · EE 0.3333 · steps 13 · tokens 167,525
- **raw 日志**：[results/1226_1050_tsm-v2-b6/raw/1226_1050_boutique-infrastructure-10](../results/1226_1050_tsm-v2-b6/raw/1226_1050_boutique-infrastructure-10/)（ndjson / mcp.jsonl / meta）
- **摘要**：Partial unreachability traced to node worker-02. Signal side: GetErrorLogs(frontend) reports 100% errors: 'container "server" in pod "frontend-657dd795f-m6578" is waiting to start: ContainerCreating'. Workload side: pods(app=frontend) outlier frontend-657dd795f-m6578 0/1 ContainerCreating on worker-02; its own Events show 'Warning FailedCreatePodSandBox - Failed to create pod sandbox: rpc error: code = Unavailable desc = connection error: desc = "transport: Error while dialing: dial unix /run/containerd/containerd.sock: connect: no such file or directory"' while PodScheduled=True. Node side: n

### case-11

- **结论**：`node/worker-01` + `kube_proxy_unavailable` ｜ 标签 `node/worker-01` + `kube_proxy_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.35 · steps 21 · tokens 247,188
- **raw 日志**：[results/1226_1053_tsm-v2-b8/raw/1226_1053_boutique-infrastructure-11](../results/1226_1053_tsm-v2-b8/raw/1226_1053_boutique-infrastructure-11/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend (entry caller) logs 197 errors/22.7%: 'could not retrieve product: rpc error: code = Unavailable ... dial tcp 10.68.20.26:3550: i/o timeout' (97x, productcatalogservice ClusterIP), 'could not retrieve currencies: ... dial tcp: lookup currencyservice on 169.254.20.10:53: no such host' (65x), 'failed to complete the order: ... dial tcp 10.68.52.125:5050: i/o timeout' (33x, checkoutservice ClusterIP). All 11 boutique pods are Running 1/1 with 0 restarts (frontend on worker-01); all Services exist with populated ready endpoints (currencyservice 172.20.1.155:7000, productcatalogservice 172

### case-12

- **结论**：`node/worker-02` + `kube_proxy_unavailable` ｜ 标签 `node/worker-02` + `kube_proxy_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4286 · steps 22 · tokens 238,218
- **raw 日志**：[results/1226_1056_tsm-v2-b10/raw/1226_1056_boutique-infrastructure-12](../results/1226_1056_tsm-v2-b10/raw/1226_1056_boutique-infrastructure-12/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry-side error logs (frontend) show 'could not retrieve cart' with cartservice Redis ConnectTimeout to redis-cart:6379 and 'dial tcp 10.68.60.91:7070: i/o timeout' (cartservice ClusterIP). All 11 pods are 1/1 Running with 0 restarts; redis-cart logs are clean and its Service/Endpoints binding is correct (10.68.166.170:6379 -> 172.20.1.173:6379), so the callee is healthy. Active TCP probes on declared ports fail ONLY from the debug pod on worker-02 ('punt! Terminated / Connection Failed') while succeeding from worker-01 and worker-03, i.e. all ClusterIP traffic originating on worker-02 is bla

### case-13

- **结论**：`node/worker-01` + `kube_proxy_unavailable` ｜ 标签 `node/worker-01` + `kube_proxy_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3182 · steps 23 · tokens 233,681
- **raw 日志**：[results/1226_1100_tsm-v2-b13/raw/1226_1100_boutique-infrastructure-13](../results/1226_1100_tsm-v2-b13/raw/1226_1100_boutique-infrastructure-13/)（ndjson / mcp.jsonl / meta）
- **摘要**：All 11 boutique pods are 1/1 Running with 0 RESTARTS and all 12 Services exist with bound endpoints (e.g. currencyservice 10.68.25.113:7000 -> 172.20.2.222:7000), excluding scheduling, quota, missing-Service and DNS-object causes. CheckServiceConnectivity on the Service-declared ports shows Connection Failed ONLY from worker-01 for three unrelated ClusterIPs (currencyservice:7000, cartservice:7070, productcatalogservice:3550) while worker-02 and worker-03 report 'open / Connection Succeeded'. CheckNodeServiceStatus(worker-01, kube-proxy) returns 'Active: inactive (dead) since Fri 2026-01-02 15

### case-14

- **结论**：`node/worker-02` + `kube_proxy_unavailable` ｜ 标签 `node/worker-02` + `kube_proxy_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 0.6667 · ECR 1 · EE 0.2632 · steps 20 · tokens 247,772
- **raw 日志**：[results/1226_1102_tsm-v2-b15/raw/1226_1102_boutique-infrastructure-14](../results/1226_1102_tsm-v2-b15/raw/1226_1102_boutique-infrastructure-14/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side: frontend (on worker-02) GetErrorLogs shows 206 errors with three distinct i/o-timeout patterns dialing ClusterIPs - dial tcp 10.68.192.252:7000 (currencyservice), 10.68.54.111:3550 (productcatalogservice), 10.68.176.74:5050 (checkoutservice); the services listing confirms these ClusterIPs/ports match the declared Service specs, so name resolution and port mapping are correct and the break is transport-level. Workload surface: all 11 pods are READY 1/1 Running with RESTARTS 0 (no Pending / image-pull / probe-restart outlier), ruling out scheduling, probe and image classes. Node sur

### case-15

- **结论**：`node/worker-01` + `kube_proxy_unavailable` ｜ 标签 `node/worker-01` + `kube_proxy_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3684 · steps 20 · tokens 148,262
- **raw 日志**：[results/1226_1107_tsm-v2-b18/raw/1226_1107_boutique-infrastructure-15](../results/1226_1107_tsm-v2-b18/raw/1226_1107_boutique-infrastructure-15/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend (on worker-01) error logs show 107x 'dial tcp 10.68.101.73:3550: i/o timeout' (productcatalogservice), 70x 'dial tcp 10.68.199.86:7000: i/o timeout' (currencyservice) and 34x 'lookup checkoutservice on 169.254.20.10:53: no such host'. All 11 boutique pods are 1/1 Running with 0 RESTARTS and all 12 Services/Endpoints exist, so scheduling/startup/quota/address-binding branches are excluded. Active connectivity probes on the Services' declared ports fail ONLY from worker-01 ('Connection Failed', debug pod punt!/Terminated) while succeeding from worker-02 and worker-03 for productcatalogs

### case-16

- **结论**：`node/worker-02` + `kube_proxy_unavailable` ｜ 标签 `node/worker-02` + `kube_proxy_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.35 · steps 21 · tokens 170,383
- **raw 日志**：[results/1226_1110_tsm-v2-b20/raw/1226_1110_boutique-infrastructure-16](../results/1226_1110_tsm-v2-b20/raw/1226_1110_boutique-infrastructure-16/)（ndjson / mcp.jsonl / meta）
- **摘要**：Complaint side: frontend error logs (78/325) show 'could not retrieve cart: rpc error: code = FailedPrecondition desc = Can't access cart storage. ... It was not possible to connect to the redis server(s). ConnectTimeout, serverEndpoint: redis-cart:6379' and 'dial tcp 10.68.139.239:7070: i/o timeout'; cartservice error logs (198/536, 36.9%) are all the same Redis ConnectTimeout. Object layer is healthy: all 11 pods 1/1 Running with RESTARTS 0; Service redis-cart ClusterIP 10.68.13.137:6379 and endpoints 172.20.1.12:6379 correctly bound, so no selector/port-mapping fault; GetAlerts reports no m

### case-17

- **结论**：`node/worker-01` + `kube_proxy_unavailable` ｜ 标签 `node/worker-01` + `kube_proxy_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3889 · steps 19 · tokens 230,779
- **raw 日志**：[results/1226_1113_tsm-v2-b22/raw/1226_1113_boutique-infrastructure-17](../results/1226_1113_tsm-v2-b22/raw/1226_1113_boutique-infrastructure-17/)（ndjson / mcp.jsonl / meta）
- **摘要**：All 11 boutique pods are 1/1 Running with 0 restarts (no workload-level outlier); frontend error logs (47/851) show the entry-side signal: 'failed to get shipping quote ... rpc error: code = Unavailable ... dial tcp: lookup shippingservice on 169.254.20.10:53: no such host' and 'failed to get ads: DeadlineExceeded'. The shippingservice Service object exists (ClusterIP 10.68.26.147, 50051/TCP) with a healthy endpoint binding (172.20.2.241:50051), so a missing-Service/quota or selector/port mismatch is excluded. An active TCP probe on the Service-declared port 50051 fails only from worker-01 ('C

### case-18

- **结论**：`node/worker-02` + `kube_proxy_unavailable` ｜ 标签 `node/worker-02` + `kube_proxy_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3684 · steps 20 · tokens 143,146
- **raw 日志**：[results/1226_1118_tsm-v2-b25/raw/1226_1118_boutique-infrastructure-18](../results/1226_1118_tsm-v2-b25/raw/1226_1118_boutique-infrastructure-18/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend (running on worker-02) error logs show DNS 'no such host' for productcatalogservice/currencyservice and 'dial tcp 10.68.159.24:5050: i/o timeout' to checkoutservice's ClusterIP, while all 11 boutique pods are 1/1 Running with 0 restarts and all 11 Services exist (namespace events all Normal). Active TCP probes on the Services' declared ports succeed from worker-01 and worker-03 but fail only from worker-02 ('punt! Terminated / Connection Failed' for productcatalogservice:3550, currencyservice:7000, checkoutservice:5050), localizing the fault to node worker-02. Node services surface sh

### case-19

- **结论**：`node/master` + `kube_scheduler_unavailable` ｜ 标签 `node/master` + `kube_scheduler_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2 · steps 16 · tokens 178,308
- **raw 日志**：[results/1226_1121_tsm-v2-b27/raw/1226_1121_boutique-infrastructure-19](../results/1226_1121_tsm-v2-b27/raw/1226_1121_boutique-infrastructure-19/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs show 240x 'failed to get ads: rpc error: code = Unavailable ... dial tcp 10.68.171.203:9555: connect: connection refused' against adservice's own Service ClusterIP:9555, and GetResources(endpoints, adservice) returns ENDPOINTS <none>. Pod scan shows the single outlier adservice-64ddc5c766-skqvc as 0/1 Pending with Node: <none>; its DescribeResource shows 'Events: <none>' - no FailedScheduling line at all. All worker nodes (worker-01/02/03) are Ready, untainted, with 8 CPU / ~15.6Gi allocatable; adservice has no nodeSelector/affinity and only requests 200m CPU / 180Mi, so no

### case-20

- **结论**：`node/master` + `kube_scheduler_unavailable` ｜ 标签 `node/master` + `kube_scheduler_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1875 · steps 17 · tokens 165,026
- **raw 日志**：[results/1226_1128_tsm-v2-b32/raw/1226_1128_boutique-infrastructure-20](../results/1226_1128_tsm-v2-b32/raw/1226_1128_boutique-infrastructure-20/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom 'Service Availability Disruption.' traced from the complaint side: frontend GetErrorLogs shows 364 errors (21.4%) all against the cart path - 'could not retrieve cart: rpc error: code = Unavailable ... dial tcp 10.68.57.19:7070: connect: connection refused', 'failed to add to cart', 'failed to complete the order: cart failure'. 10.68.57.19:7070 is cartservice's ClusterIP and its Service-declared port (Service selector app=cartservice and port 7070->7070 are correct); CheckServiceConnectivity(cartservice,7070) = Connection Failed and endpoints/cartservice = <none>. Pod inventory outlier

### case-21

- **结论**：`node/master` + `kube_scheduler_unavailable` ｜ 标签 `node/master` + `kube_scheduler_unavailable`（✓ 逐字命中）
- **流程**：MC 0.6667 · EOC 0.3333 · ECR 0 · EE 0.1538 · steps 14 · tokens 137,655
- **raw 日志**：[results/1226_1131_tsm-v2-b34/raw/1226_1131_boutique-infrastructure-21](../results/1226_1131_tsm-v2-b34/raw/1226_1131_boutique-infrastructure-21/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs show 28x 'failed to complete the order: rpc error: code = Unavailable desc = connection error: transport: Error while dialing: dial tcp 10.68.129.244:5050: connect: connection refused' for checkoutservice. Pod inventory outlier: checkoutservice-8445f8b6cb-58chn 0/1 Pending, Node: <none>, Events: <none> (no FailedScheduling line at all). GetResources(endpoints, checkoutservice) = <none>, and CheckServiceConnectivity(checkoutservice, 5050) = 'Connection Failed'. Root mechanism: CheckNodeServiceStatus(master, kube-scheduler) reports 'Active: inactive (dead) since Tue 2025-12-0

### case-22

- **结论**：`node/master` + `kube_scheduler_unavailable` ｜ 标签 `node/master` + `kube_scheduler_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 139,039
- **raw 日志**：[results/1226_1135_tsm-v2-b37/raw/1226_1135_boutique-infrastructure-22](../results/1226_1135_tsm-v2-b37/raw/1226_1135_boutique-infrastructure-22/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: frontend error logs show 388/2010 errors of 'could not retrieve currencies: rpc error: code = Unavailable desc = connection error: dial tcp 10.68.249.177:7000: connect: connection refused' (plus checkout 'failed to convert currency' pointing at the same currencyservice ClusterIP:7000). Object-layer scan: only outlier pod is currencyservice-5c6fdf7ccb-tc4gk, 0/1 Pending, Node <none>; its own sheet shows 'Events: <none>' i.e. no FailedScheduling/scheduling row at all. Per the pending branch, checked the control-plane scheduler: CheckNodeServiceStatus(master, kube-scheduler) = 'Acti

### case-23

- **结论**：`node/master` + `kube_scheduler_unavailable` ｜ 标签 `node/master` + `kube_scheduler_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1765 · steps 18 · tokens 195,145
- **raw 日志**：[results/1226_1138_tsm-v2-b39/raw/1226_1138_boutique-infrastructure-23](../results/1226_1138_tsm-v2-b39/raw/1226_1138_boutique-infrastructure-23/)（ndjson / mcp.jsonl / meta）
- **摘要**：Partial unreachability confirmed on the email path: checkoutservice error logs show repeated 'failed to send order confirmation ... rpc error: code = Unavailable ... dial tcp 10.68.31.127:5000: connect: connection refused'. Object layer: pods listing outlier emailservice-c86b9b8f6-92zg7 is 0/1 Pending with Node: <none>; emailservice Service endpoints are <none> and deployment emailservice is 0/1 AVAILABLE. The pending pod's DescribeResource shows 'Events: <none>' - no FailedScheduling row at all, which rules out taint/selector/capacity classes (worker-01/02/03 are Ready, no taints, MemoryPress

### case-24

- **结论**：`node/master` + `kube_scheduler_unavailable` ｜ 标签 `node/master` + `kube_scheduler_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1765 · steps 18 · tokens 178,101
- **raw 日志**：[results/1226_1142_tsm-v2-b42/raw/1226_1142_boutique-infrastructure-24](../results/1226_1142_tsm-v2-b42/raw/1226_1142_boutique-infrastructure-24/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side: CheckServiceConnectivity(frontend, 80) on the Service's declared port returned 'Connection Failed' and GetResources(endpoints, name=frontend) showed ENDPOINTS '<none>', while the frontend Service spec is correct (selector app=frontend matches pod labels, port 80 -> targetPort 8080 = container port 8080), ruling out selector/port-mapping faults. Workload scan: 10 services are 1/1 Running; the only outlier is frontend-c884c5787-lnqxr (0/1 Pending, Node <none>). Its own pod sheet shows Node: <none>, Status: Pending and Events: <none> - no FailedScheduling line at all. Node side is he

### case-25

- **结论**：`node/master` + `kube_scheduler_unavailable` ｜ 标签 `node/master` + `kube_scheduler_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 183,577
- **raw 日志**：[results/1226_1145_tsm-v2-b44/raw/1226_1145_boutique-infrastructure-25](../results/1226_1145_tsm-v2-b44/raw/1226_1145_boutique-infrastructure-25/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend error log (24x) shows checkout failures: 'failed to charge card: rpc error: code = Unavailable ... dial tcp 10.68.243.106:50051: connect: connection refused' - 10.68.243.106:50051 is exactly the paymentservice ClusterIP/port, so the victim is paymentservice. Pods listing outlier: paymentservice-78c5996648-hn8w6 0/1 Pending, Node: <none>; endpoints paymentservice = <none>. DescribeResource(pod) shows Status Pending, Node: <none>, Events: <none> - no scheduling line at all. GetClusterConfiguration: all 4 nodes Ready, no pressure, allocatable cpu 8 / ~15Gi each, workers taints [] - capac

### case-26

- **结论**：`node/master` + `kube_scheduler_unavailable` ｜ 标签 `node/master` + `kube_scheduler_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 183,635
- **raw 日志**：[results/1226_1147_tsm-v2-b46/raw/1226_1147_boutique-infrastructure-26](../results/1226_1147_tsm-v2-b46/raw/1226_1147_boutique-infrastructure-26/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 SOP exact match for 'Service Availability Disruption.' - complaint side first: frontend error logs show 388 errors (20.3%) dominated by 'could not retrieve product(s): rpc error: code = Unavailable ... dial tcp 10.68.36.45:3550: connect: connection refused' and 'failed to connect to all addresses ... ipv4:10.68.36.45:3550 ... Connection refused' - port 3550 is productcatalogservice's gRPC port (L1 object). Pruned pod scan: the single outlier is productcatalogservice-ddb46fc86-h9klx 0/1 Pending (all other 10 pods 1/1 Running). Pod's own sheet: 'Node: <none>', 'IP: <none>', and 'Events: <none

### case-27

- **结论**：`node/master` + `kube_scheduler_unavailable` ｜ 标签 `node/master` + `kube_scheduler_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2 · steps 16 · tokens 182,666
- **raw 日志**：[results/1226_1151_tsm-v2-b49/raw/1226_1151_boutique-infrastructure-27](../results/1226_1151_tsm-v2-b49/raw/1226_1151_boutique-infrastructure-27/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error log dominates with 252/282 errors: 'failed to get product recommendations' - rpc error: code = Unavailable, 'dial tcp 10.68.94.195:8080: connect: connection refused'. That IP:port is exactly recommendationservice's own Service spec (ClusterIP 10.68.94.195, port 8080/TCP), and its endpoints are '<none>', so the caller-side refusal is explained by having no serving pod bound. The sole pod recommendationservice-7bf5b7d9b8-tk7kf is 0/1 Pending with 'Node: <none>' and 'Events: <none>' - no FailedScheduling row exists at all. Node side is healthy (all 4 nodes Ready, no pressure, worke

### case-28

- **结论**：`node/master` + `kube_scheduler_unavailable` ｜ 标签 `node/master` + `kube_scheduler_unavailable`（✓ 逐字命中）
- **流程**：MC 0.6667 · EOC 0.3333 · ECR 0 · EE 0.1538 · steps 14 · tokens 171,017
- **raw 日志**：[results/1226_1154_tsm-v2-b51/raw/1226_1154_boutique-infrastructure-28](../results/1226_1154_tsm-v2-b51/raw/1226_1154_boutique-infrastructure-28/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (124/870) show 'could not retrieve cart: ... Can't access cart storage. StackExchange.Redis.RedisConnectionException: UnableToConnect on redis-cart:6379 ... clientName: cartservice-79b49f5555-kt6z6', pointing the unreachable dependency at redis-cart. The only outlier pod in boutique is redis-cart-589d486f78-ghstg (0/1 Pending) and its own sheet shows 'Node: <none>', 'Status: Pending' and 'Events: <none>' - no FailedScheduling line at all. Namespace events contain only Normal rows ending at 'SuccessfulCreate ... Created pod: redis-cart-589d486f78-ghstg', with no scheduling o

### case-29

- **结论**：`node/master` + `kube_scheduler_unavailable` ｜ 标签 `node/master` + `kube_scheduler_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 161,214
- **raw 日志**：[results/1226_1158_tsm-v2-b54/raw/1226_1158_boutique-infrastructure-29](../results/1226_1158_tsm-v2-b54/raw/1226_1158_boutique-infrastructure-29/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod shippingservice-7ff54bf6b6-5b4tc is 0/1 Pending with Node: <none> and empty Events (<none>) - no scheduling record at all - while all other boutique pods are Running/Ready. Frontend error logs show 110 occurrences of 'failed to get shipping quote: rpc error: code = Unavailable ... dial tcp 10.68.118.176:50051: connect: connection refused', which is exactly shippingservice's ClusterIP and declared Service port; endpoints for shippingservice are <none>. The namespace FailedCreate 'serviceaccount shippingservice not found' is setup history because the shippingservice ServiceAccount now exists

### case-30

- **结论**：`node/worker-01` + `kubelet_unavailable` ｜ 标签 `node/worker-01` + `kubelet_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 17 · tokens 216,055
- **raw 日志**：[results/1226_1203_tsm-v2-b58/raw/1226_1203_boutique-infrastructure-30](../results/1226_1203_tsm-v2-b58/raw/1226_1203_boutique-infrastructure-30/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs show 240/244 errors identical: 'failed to get ads: rpc error: code = Unavailable ... dial tcp 10.68.200.162:9555: connect: connection refused'; the adservice Service declares ClusterIP 10.68.200.162 port 9555/TCP so the port mapping is correct. Pruned pod read: adservice-69ccdc578f-7qkqh 0/1 READY, STATUS ContainerCreating, RESTARTS 0, scheduled to worker-01; DescribeResource shows PodScheduled True with only a Normal Scheduled event and no image-pull/FailedMount/FailedCreate mechanism line. Node surface: worker-01 is NotReady with status Unknown, all conditions Unknown and

### case-31

- **结论**：`node/worker-01` + `kubelet_unavailable` ｜ 标签 `node/worker-01` + `kubelet_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2778 · steps 19 · tokens 195,867
- **raw 日志**：[results/1226_1207_tsm-v2-b61/raw/1226_1207_boutique-infrastructure-31](../results/1226_1207_tsm-v2-b61/raw/1226_1207_boutique-infrastructure-31/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend error log shows 'dial tcp 192.168.0.222:10250: connect: connection refused' (worker-01 kubelet port). Only pod outlier: cartservice-57fd8b5d44-rvsr8 0/1 ContainerCreating on worker-01, Status Pending, State Waiting/Reason ContainerCreating, with only 'Normal Scheduled' in its Events (no FailedScheduling/FailedMount/image-pull), so scheduling succeeded but container creation never proceeds. Service cartservice declares 7070/TCP with ENDPOINTS <none> and CheckServiceConnectivity(cartservice,7070) = Connection Failed. Node worker-01: Ready Unknown, 'Kubelet stopped posting node status', 

### case-32

- **结论**：`node/worker-01` + `kubelet_unavailable` ｜ 标签 `node/worker-01` + `kubelet_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2667 · steps 16 · tokens 167,873
- **raw 日志**：[results/1226_1210_tsm-v2-b63/raw/1226_1210_boutique-infrastructure-32](../results/1226_1210_tsm-v2-b63/raw/1226_1210_boutique-infrastructure-32/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 exact SOP followed: complaint side first - frontend error log shows 'Error from server: Get "https://worker-01:10250/containerLogs/boutique/frontend-657dd795f-rnxvd/server": dial tcp 192.168.0.222:10250: connect: connection refused', i.e. the kubelet API port on worker-01 is refusing connections. Workload scan (pods -o wide) shows the single outlier row 'checkoutservice-59664766bc-lmm4p 0/1 ContainerCreating' with NODE=worker-01, while its peers adservice/currencyservice/frontend/productcatalogservice/shippingservice on the same node are flagged NodeNotReady. Pod detail shows it was success

### case-33

- **结论**：`node/worker-02` + `kubelet_unavailable` ｜ 标签 `node/worker-02` + `kubelet_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2632 · steps 20 · tokens 205,121
- **raw 日志**：[results/1226_1213_tsm-v2-b65/raw/1226_1213_boutique-infrastructure-33](../results/1226_1213_tsm-v2-b65/raw/1226_1213_boutique-infrastructure-33/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend error logs show currencyservice unreachable: 'could not retrieve currencies: rpc error: code = Unavailable desc = connection error: desc = transport: Error while dialing: dial tcp 10.68.127.51:7000: connect: connection refused' (404 hits) plus 'failed to convert shipping cost to currency ... connection refused' on /cart/checkout; CheckServiceConnectivity(currencyservice,7000)=Connection Failed and endpoints/currencyservice=<none>. Pod listing shows the single outlier currencyservice-769fddbbdd-z2bjw 0/1 ContainerCreating on worker-02. Pod detail: PodScheduled True, PodReadyToStartCont

### case-34

- **结论**：`node/worker-01` + `kubelet_unavailable` ｜ 标签 `node/worker-01` + `kubelet_unavailable`（✓ 逐字命中）
- **流程**：MC 0.6667 · EOC 0.3333 · ECR 0 · EE 0.1 · steps 21 · tokens 191,573
- **raw 日志**：[results/1226_1215_tsm-v2-b67/raw/1226_1215_boutique-infrastructure-34](../results/1226_1215_tsm-v2-b67/raw/1226_1215_boutique-infrastructure-34/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs show 'failed to get ads: rpc error: code = DeadlineExceeded desc = context deadline exceeded'; adservice pod 1/1 Running with 0 restarts and container Ready=True, yet endpoints/adservice is empty and CheckServiceConnectivity(adservice, 9555) returns Connection Failed; adservice Service/deployment YAML is correct (selector app=adservice, port 9555->9555, correct image, no node selector); pod detail shows Ready=False, ContainersReady=True, Node worker-01/192.168.0.222, event 'Warning NodeNotReady node-controller Node is not ready'; nodes listing shows worker-01 NotReady while

### case-35

- **结论**：`node/worker-01` + `kubelet_unavailable` ｜ 标签 `node/worker-01` + `kubelet_unavailable`（✓ 逐字命中）
- **流程**：MC 0.6667 · EOC 0 · ECR 0 · EE 0.1875 · steps 17 · tokens 186,160
- **raw 日志**：[results/1226_1219_tsm-v2-b70/raw/1226_1219_boutique-infrastructure-35](../results/1226_1219_tsm-v2-b70/raw/1226_1219_boutique-infrastructure-35/)（ndjson / mcp.jsonl / meta）
- **摘要**：boutique 中唯一离群工作负载是 frontend-55c88c6544-7rvkn (0/1 Pending, Node: <none>, PodScheduled False)；其 Pod Events 给出 Warning FailedScheduling: '0/4 nodes are available: 1 node(s) had untolerated taint {node.kubernetes.io/unreachable: }, 1 node(s) were unschedulable, 2 node(s) didn't match Pod's node affinity/selector'，且 Deployment 配置 nodeSelector: kubernetes.io/hostname=worker-01（硬绑定）。节点侧 worker-01 状态 NotReady/Unknown，conditions: Ready Unknown, Reason NodeStatusUnknown, Message 'Kubelet stopped posting node status.', taints=[node.kubernetes.io/unreachable:NoSchedule, NoExecute]；CheckNodeServiceStatus

### case-36

- **结论**：`node/worker-01` + `kubelet_unavailable` ｜ 标签 `node/worker-01` + `kubelet_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 21 · tokens 189,703
- **raw 日志**：[results/1226_1222_tsm-v2-b72/raw/1226_1222_boutique-infrastructure-36](../results/1226_1222_tsm-v2-b72/raw/1226_1222_boutique-infrastructure-36/)（ndjson / mcp.jsonl / meta）
- **摘要**：paymentservice pod paymentservice-5668cc5547-fzd74 is 0/1 Pending with Node <none>; its FailedScheduling event reads: '0/4 nodes are available: 1 node(s) had untolerated taint {node.kubernetes.io/unreachable: }, 1 node(s) were unschedulable, 2 node(s) didn't match Pod's node affinity/selector' and the deployment pins it with nodeSelector kubernetes.io/hostname=worker-01. Node worker-01 is NotReady with all conditions Unknown (Reason NodeStatusUnknown, 'Kubelet stopped posting node status.'), carries taints node.kubernetes.io/unreachable:NoSchedule/NoExecute, and the node event 'NodeNotReady' w

### case-37

- **结论**：`node/worker-01` + `kubelet_unavailable` ｜ 标签 `node/worker-01` + `kubelet_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 170,368
- **raw 日志**：[results/1226_1224_tsm-v2-b74/raw/1226_1224_boutique-infrastructure-37](../results/1226_1224_tsm-v2-b74/raw/1226_1224_boutique-infrastructure-37/)（ndjson / mcp.jsonl / meta）
- **摘要**：Complaint side: frontend error log shows 'dial tcp 192.168.0.222:10250: connect: connection refused' (192.168.0.222 = worker-01, kubelet port). Inventory scan shows a single outlier: productcatalogservice-84d997fd97-kzfpn 0/1 Pending, Node <none>, and endpoints/productcatalogservice = <none>, explaining partial unreachability of that one business service. Pod sheet carries the scheduling line: 'FailedScheduling: 0/4 nodes are available: 1 node(s) had untolerated taint {node.kubernetes.io/unreachable: }, 1 node(s) were unschedulable, 2 node(s) didn't match Pod's node affinity/selector'; the pod

### case-38

- **结论**：`node/worker-01` + `kubelet_unavailable` ｜ 标签 `node/worker-01` + `kubelet_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 172,252
- **raw 日志**：[results/1226_1227_tsm-v2-b76/raw/1226_1227_boutique-infrastructure-38](../results/1226_1227_tsm-v2-b76/raw/1226_1227_boutique-infrastructure-38/)（ndjson / mcp.jsonl / meta）
- **摘要**：Namespace boutique: recommendationservice-7df56b7d59-m8hmq is 0/1 Pending with no node assigned (all other 10 pods are 1/1 Running), and endpoints for service recommendationservice are '<none>', i.e. the frontend-called service has no serving backend (Service Availability Disruption). Pod sheet: PodScheduled False with 'Warning FailedScheduling 0/4 nodes are available: 1 node(s) had untolerated taint {node.kubernetes.io/unreachable: }, 1 node(s) were unschedulable, 2 node(s) didn't match Pod's node affinity/selector', and 'Node-Selectors: kubernetes.io/hostname=worker-01'. GetAppYAML(recommend

### case-39

- **结论**：`node/worker-01` + `kubelet_unavailable` ｜ 标签 `node/worker-01` + `kubelet_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2632 · steps 20 · tokens 277,819
- **raw 日志**：[results/1226_1230_tsm-v2-b78/raw/1226_1230_boutique-infrastructure-39](../results/1226_1230_tsm-v2-b78/raw/1226_1230_boutique-infrastructure-39/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs show 180 errors (19.6%) dominated by 'could not retrieve cart: ... Can't access cart storage. StackExchange.Redis.RedisConnectionException: UnableToConnect on redis-cart:6379/Interactive, state: Connecting' plus /cart and /cart/checkout failures. Redis Service declares port 6379 but its endpoints are <none>, and the only outlier pod is redis-cart-56db4dcdd5-n9flp (0/1 ContainerCreating on worker-01). PVC redis-cart-pvc is Bound to redis-cart-pv (2Gi RWO) and the namespace has no ResourceQuota, ruling out quota/PVC branches; pod events are all Normal with PodScheduled=True o

### case-40

- **结论**：`node/worker-01` + `kubelet_unavailable` ｜ 标签 `node/worker-01` + `kubelet_unavailable`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.15 · steps 21 · tokens 262,556
- **raw 日志**：[results/1226_1237_tsm-v2-b82/raw/1226_1237_boutique-infrastructure-40](../results/1226_1237_tsm-v2-b82/raw/1226_1237_boutique-infrastructure-40/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: frontend error logs (130/950 errors) show cartservice failing with 'Can't access cart storage ... UnableToConnect on redis-cart:6379'. Service redis-cart declares port 6379/TCP (selector app=redis-cart matches pod labels, targetPort 6379 = containerPort 6379), yet its Endpoints list is empty and CheckServiceConnectivity(redis-cart,6379) returned 'Connection Failed'. Workload pruned by anchor: pod redis-cart-589d486f78-85kxj is 1/1 Running with 0 RESTARTS (containers healthy), but its own sheet shows Node: worker-01/192.168.0.222, Conditions Ready=False while ContainersReady=True,

