# 评测明细 · boutique/service — cloudopsbench

> 本家族已跑 **54/54** 题：JRA ✅52 ❌2 ｜ 证据链全闭 51 ｜ token 中位 162,756 ｜ 生成 2026-12-26T07:24:07.028Z
> 总账（覆盖度 / 汇总 / 索引）见 [../DETAIL.md](../DETAIL.md)；口径与列义同总账。

## 逐题校验表

| 案例 | CA | FA | JRA | MC | EOC | ECR | EE | steps | tokens | RAR | inv | 轮次 | 备注 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1](#case-1) | 0 | 0 | 0 | 1 | 1 | 1 | 0.2381 | 21 | 250,737 | 0 | 0 | 1226_1043_tsm-v2-b2 | 错误: unparsed_final_answer |
| [2](#case-2) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1724 | 30 | 395,612 | 0 | 0 | 1226_1124_tsm-v2-b29 | 全对·链闭 |
| [3](#case-3) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 120,906 | 0 | 0 | 1226_1159_tsm-v2-b55 | 全对·链闭 |
| [4](#case-4) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 19 | 208,581 | 0 | 0 | 1226_1232_tsm-v2-b79 | 全对·链闭 |
| [5](#case-5) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 22 | 205,600 | 0 | 0 | 1226_1306_tsm-v2-b99 | 全对·链闭 |
| [6](#case-6) | 1 | 0 | 0 | 0.75 | 0.5 | 0 | 0.1154 | 27 | 305,716 | 0 | 0 | 1226_1315_tsm-v2-b107 | 未命中 |
| [7](#case-7) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 21 | 158,504 | 0 | 0 | 1226_1317_tsm-v2-b108 | 全对·链闭 |
| [8](#case-8) | 1 | 1 | 1 | 1 | 1 | 1 | 0.35 | 21 | 202,694 | 0 | 0 | 1226_1318_tsm-v2-b109 | 全对·链闭 |
| [9](#case-9) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 16 | 127,860 | 0 | 0 | 1226_1321_tsm-v2-b111 | 全对·链闭 |
| [10](#case-10) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 16 | 127,326 | 0 | 0 | 1226_1047_tsm-v2-b5 | 全对·链闭 |
| [11](#case-11) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3077 | 14 | 129,689 | 0 | 0 | 1226_1051_tsm-v2-b7 | 全对·链闭 |
| [12](#case-12) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 149,561 | 0 | 0 | 1226_1056_tsm-v2-b10 | 全对·链闭 |
| [13](#case-13) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 16 | 131,038 | 0 | 0 | 1226_1059_tsm-v2-b12 | 全对·链闭 |
| [14](#case-14) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2609 | 24 | 200,657 | 0 | 0 | 1226_1102_tsm-v2-b15 | 全对·链闭 |
| [15](#case-15) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3158 | 20 | 161,026 | 0 | 0 | 1226_1106_tsm-v2-b17 | 全对·链闭 |
| [16](#case-16) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 23 | 227,234 | 0 | 0 | 1226_1109_tsm-v2-b19 | 全对·链闭 |
| [17](#case-17) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3889 | 19 | 206,546 | 0 | 0 | 1226_1113_tsm-v2-b22 | 全对·链闭 |
| [18](#case-18) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2778 | 19 | 154,109 | 0 | 0 | 1226_1116_tsm-v2-b24 | 全对·链闭 |
| [19](#case-19) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2632 | 20 | 178,024 | 0 | 0 | 1226_1121_tsm-v2-b27 | 全对·链闭 |
| [20](#case-20) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3125 | 17 | 154,444 | 0 | 0 | 1226_1127_tsm-v2-b31 | 全对·链闭 |
| [21](#case-21) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3158 | 20 | 228,645 | 0 | 0 | 1226_1131_tsm-v2-b34 | 全对·链闭 |
| [22](#case-22) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 27 | 261,118 | 0 | 0 | 1226_1134_tsm-v2-b36 | 全对·链闭 |
| [23](#case-23) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 16 | 167,568 | 0 | 0 | 1226_1138_tsm-v2-b39 | 全对·链闭 |
| [24](#case-24) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3077 | 14 | 145,333 | 0 | 0 | 1226_1141_tsm-v2-b41 | 全对·链闭 |
| [25](#case-25) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3077 | 14 | 109,741 | 0 | 0 | 1226_1144_tsm-v2-b43 | 全对·链闭 |
| [26](#case-26) | 1 | 1 | 1 | 1 | 1 | 1 | 0.375 | 17 | 115,015 | 0 | 0 | 1226_1147_tsm-v2-b46 | 全对·链闭 |
| [27](#case-27) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2857 | 15 | 123,653 | 0 | 0 | 1226_1150_tsm-v2-b48 | 全对·链闭 |
| [28](#case-28) | 1 | 1 | 1 | 1 | 1 | 1 | 0.375 | 17 | 135,794 | 0 | 0 | 1226_1154_tsm-v2-b51 | 全对·链闭 |
| [29](#case-29) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 21 | 169,298 | 0 | 0 | 1226_1157_tsm-v2-b53 | 全对·链闭 |
| [30](#case-30) | 1 | 1 | 1 | 0.75 | 0.75 | 0 | 0.2941 | 18 | 162,756 | 0 | 0 | 1226_1203_tsm-v2-b58 | 结果对·链未闭 |
| [31](#case-31) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3889 | 19 | 173,224 | 0 | 0 | 1226_1206_tsm-v2-b60 | 全对·链闭 |
| [32](#case-32) | 1 | 1 | 1 | 1 | 1 | 1 | 0.375 | 17 | 155,457 | 0 | 0 | 1226_1209_tsm-v2-b62 | 全对·链闭 |
| [33](#case-33) | 1 | 1 | 1 | 1 | 1 | 1 | 0.375 | 17 | 150,508 | 0 | 0 | 1226_1213_tsm-v2-b65 | 全对·链闭 |
| [34](#case-34) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3529 | 18 | 177,173 | 0 | 0 | 1226_1215_tsm-v2-b67 | 全对·链闭 |
| [35](#case-35) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4286 | 15 | 144,897 | 0 | 0 | 1226_1218_tsm-v2-b69 | 全对·链闭 |
| [36](#case-36) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4667 | 16 | 128,316 | 0 | 0 | 1226_1220_tsm-v2-b71 | 全对·链闭 |
| [37](#case-37) | 1 | 1 | 1 | 1 | 1 | 0 | 0.25 | 21 | 162,503 | 0 | 0 | 1226_1223_tsm-v2-b73 | 结果对·链未闭 |
| [38](#case-38) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4118 | 18 | 159,025 | 0 | 0 | 1226_1226_tsm-v2-b75 | 全对·链闭 |
| [39](#case-39) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4286 | 15 | 168,349 | 0 | 0 | 1226_1228_tsm-v2-b77 | 全对·链闭 |
| [40](#case-40) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3529 | 18 | 224,889 | 0 | 0 | 1226_1235_tsm-v2-b81 | 全对·链闭 |
| [41](#case-41) | 1 | 1 | 1 | 1 | 1 | 1 | 0.5 | 15 | 126,601 | 0 | 0 | 1226_1239_tsm-v2-b83 | 全对·链闭 |
| [42](#case-42) | 1 | 1 | 1 | 1 | 1 | 1 | 0.5 | 15 | 159,137 | 0 | 0 | 1226_1242_tsm-v2-b85 | 全对·链闭 |
| [43](#case-43) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 22 | 173,555 | 0 | 0 | 1226_1245_tsm-v2-b87 | 全对·链闭 |
| [44](#case-44) | 1 | 1 | 1 | 1 | 1 | 1 | 0.5385 | 14 | 129,442 | 0 | 0 | 1226_1249_tsm-v2-b89 | 全对·链闭 |
| [45](#case-45) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 22 | 231,685 | 0 | 0 | 1226_1252_tsm-v2-b91 | 全对·链闭 |
| [46](#case-46) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3684 | 20 | 185,281 | 0 | 0 | 1226_1255_tsm-v2-b93 | 全对·链闭 |
| [47](#case-47) | 1 | 1 | 1 | 1 | 1 | 1 | 0.5 | 13 | 76,476 | 0 | 0 | 1226_1256_tsm-v2-b94 | 全对·链闭 |
| [48](#case-48) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3529 | 18 | 139,156 | 0 | 0 | 1226_1259_tsm-v2-b96 | 全对·链闭 |
| [49](#case-49) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4286 | 15 | 128,859 | 0 | 0 | 1226_1303_tsm-v2-b97 | 全对·链闭 |
| [50](#case-50) | 1 | 1 | 1 | 1 | 1 | 1 | 0.375 | 17 | 171,100 | 0 | 0 | 1226_1309_tsm-v2-b101 | 全对·链闭 |
| [51](#case-51) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3529 | 18 | 195,975 | 0 | 0 | 1226_1310_tsm-v2-b102 | 全对·链闭 |
| [52](#case-52) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3158 | 20 | 185,140 | 0 | 0 | 1226_1311_tsm-v2-b103 | 全对·链闭 |
| [53](#case-53) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3158 | 20 | 251,861 | 0 | 0 | 1226_1313_tsm-v2-b105 | 全对·链闭 |
| [54](#case-54) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4118 | 18 | 177,056 | 0 | 0 | 1226_1314_tsm-v2-b106 | 全对·链闭 |

## 证据正文

### case-1

- **结论**：`` + `` ｜ 标签 `app/cartservice` + `service_env_var_address_mismatch`（✗ 与标签不符）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2381 · steps 21 · tokens 250,737
- **raw 日志**：[results/1226_1043_tsm-v2-b2/raw/1226_1043_boutique-service-1](../results/1226_1043_tsm-v2-b2/raw/1226_1043_boutique-service-1/)（ndjson / mcp.jsonl / meta）
- **错误**：unparsed_final_answer

### case-2

- **结论**：`app/checkoutservice` + `service_env_var_address_mismatch` ｜ 标签 `app/checkoutservice` + `service_env_var_address_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1724 · steps 30 · tokens 395,612
- **raw 日志**：[results/1226_1124_tsm-v2-b29/raw/1226_1124_boutique-service-2](../results/1226_1124_tsm-v2-b29/raw/1226_1124_boutique-service-2/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry service frontend logs 82 errors (11.55% of its logs) on POST /cart/checkout: 'failed to complete the order: rpc error: code = Unavailable ... dial tcp: lookup ... on 169.254.20.10:53: no such host' - a name-resolution failure on the checkout call path. Workload layer is fully healthy (all 11 pods 1/1 Running, RESTARTS 0; no Pending/CrashLoop/image-pull outlier), namespace events list is empty, no alerts, no ResourceQuota object exists (quota branch excluded), and all 4 nodes are Ready with no taints. Every Service exists with matching selector and bound endpoints (checkoutservice Cluster

### case-3

- **结论**：`app/frontend` + `service_env_var_address_mismatch` ｜ 标签 `app/frontend` + `service_env_var_address_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 120,906
- **raw 日志**：[results/1226_1159_tsm-v2-b55/raw/1226_1159_boutique-service-3](../results/1226_1159_tsm-v2-b55/raw/1226_1159_boutique-service-3/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (168/670, 25.07%) are dominated by 166 lines of 'could not retrieve products/product: rpc error: code = Unavailable ... dial tcp: lookup productcatalogservices on 169.254.20.10:53: no such host' - the hostname being resolved is 'productcatalogservices' (extra trailing s), which does not exist. The actual callee is fully healthy: Service productcatalogservice (ClusterIP 10.68.93.223, port 3550) exists, endpoints bound to 172.20.1.21:3550, pod productcatalogservice-ddb46fc86-gwb6m 1/1 Running with 0 restarts, and CheckServiceConnectivity(productcatalogservice:3550) returned '

### case-4

- **结论**：`app/recommendationservice` + `service_env_var_address_mismatch` ｜ 标签 `app/recommendationservice` + `service_env_var_address_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 19 · tokens 208,581
- **raw 日志**：[results/1226_1232_tsm-v2-b79/raw/1226_1232_boutique-service-4](../results/1226_1232_tsm-v2-b79/raw/1226_1232_boutique-service-4/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 exact playbook followed: frontend error log first showed 54x "failed to get product recommendations" carrying "DNS resolution failed for productcatalogservic:3550: C-ares status is not ARES_SUCCESS ... Domain name not found". Pod inventory is fully healthy (all 11 pods 1/1 Running, RESTARTS 0, incl. productcatalogservice and recommendationservice), so scheduling/startup/probe mechanisms are excluded. The reachability surface is healthy: Service productcatalogservice exists (ClusterIP 10.68.118.24, 3550/TCP) with bound Endpoints 172.20.3.36:3550 and CheckServiceConnectivity(productcatalogser

### case-5

- **结论**：`app/cartservice` + `service_env_var_address_mismatch` ｜ 标签 `app/cartservice` + `service_env_var_address_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 22 · tokens 205,600
- **raw 日志**：[results/1226_1306_tsm-v2-b99/raw/1226_1306_boutique-service-5](../results/1226_1306_tsm-v2-b99/raw/1226_1306_boutique-service-5/)（ndjson / mcp.jsonl / meta）
- **摘要**：All 11 boutique pods are 1/1 Running with 0 restarts and no metric alerts, so the fault is a Pod-up/service-misbehaves case. Frontend (entry caller) error logs (179/714 errors) show 53x 'could not retrieve cart / failed to add to cart: rpc error: code = FailedPrecondition desc = Can't access cart storage. StackExchange.Redis.RedisConnectionException: UnableToConnect on redis-cart:6380 ... clientName: cartservice-8445cf8447-xtncn'. cartservice's own error logs (213/576 = 36.98%) are 100% 'UnableToConnect on redis-cart:6380 ... serverEndpoint: redis-cart:6380'. Config closure: GetAppYAML(cartser

### case-6

- **结论**：`app/checkoutservice` + `service_dns_resolution_failure` ｜ 标签 `app/checkoutservice` + `service_env_var_address_mismatch`（✗ 与标签不符）
- **流程**：MC 0.75 · EOC 0.5 · ECR 0 · EE 0.1154 · steps 27 · tokens 305,716
- **raw 日志**：[results/1226_1315_tsm-v2-b107/raw/1226_1316_boutique-service-6](../results/1226_1315_tsm-v2-b107/raw/1226_1316_boutique-service-6/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (98/100 errors, ~14.2% error ratio) all show: 'failed to complete the order: rpc error: code = Unavailable ... dial tcp: lookup checkoutservice on 169.254.20.10:53: no such host' on POST /cart/checkout, i.e. the service NAME checkoutservice cannot be resolved by cluster DNS, while other lookups by the same caller succeed. Object layer is healthy: DescribeResource(service checkoutservice) shows Selector app=checkoutservice, Port grpc 5050/TCP -> targetPort 5050/TCP, Endpoints 172.20.1.137:5050; CheckServiceConnectivity(checkoutservice,5050) returned '10.68.197.55:5050 open /

### case-7

- **结论**：`app/frontend` + `service_env_var_address_mismatch` ｜ 标签 `app/frontend` + `service_env_var_address_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 21 · tokens 158,504
- **raw 日志**：[results/1226_1317_tsm-v2-b108/raw/1226_1317_boutique-service-7](../results/1226_1317_tsm-v2-b108/raw/1226_1317_boutique-service-7/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend's error log is the dominant failure (125/176 errors, 17.81%): "could not retrieve currencies: rpc error: code = Unavailable desc = connection error: desc = 'transport: Error while dialing: dial tcp 10.68.199.102:7001: connect: connection refused'". 10.68.199.102 is the currencyservice ClusterIP, but the currencyservice Service declares only port 7000 (targetPort 7000) and an active probe CheckServiceConnectivity(currencyservice, 7000) returned Connection Succeeded; the container listens on 7000 (containerPort/PORT/probes all 7000). So the caller is dialing a port the Service never exp

### case-8

- **结论**：`app/recommendationservice` + `service_env_var_address_mismatch` ｜ 标签 `app/recommendationservice` + `service_env_var_address_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.35 · steps 21 · tokens 202,694
- **raw 日志**：[results/1226_1318_tsm-v2-b109/raw/1226_1318_boutique-service-8](../results/1226_1318_tsm-v2-b109/raw/1226_1318_boutique-service-8/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs show 'failed to get product recommendations' with details "failed to connect to all addresses; last error: UNKNOWN: ipv4:10.68.14.88:3551: Failed to connect to remote host: Connection refused' while product pages still return HTTP 200 -> partial unreachability. recommendationservice's own error logs repeat the same 10.68.14.88:3551 Connection refused (30x). 10.68.14.88 is productcatalogservice's ClusterIP and its Service declares only 3550/TCP (endpoints 172.20.1.197:3550, pod 1/1 Running, 0 restarts on worker-01, no error logs). Connectivity probe: productcatalogservice:35

### case-9

- **结论**：`app/adservice` + `service_port_mapping_mismatch` ｜ 标签 `app/adservice` + `service_port_mapping_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 16 · tokens 127,860
- **raw 日志**：[results/1226_1321_tsm-v2-b111/raw/1226_1321_boutique-service-9](../results/1226_1321_tsm-v2-b111/raw/1226_1321_boutique-service-9/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry callers (frontend) log 118x 'failed to get ads: rpc error: code = Unavailable ... dial tcp 10.68.211.128:9555: connect: connection refused' (14.25% of logs). All 11 boutique pods are 1/1 Running with 0 RESTARTS and all 12 Services exist, so the workload layer is clean and the break is at the address layer. Connectivity probe on the Service-declared port fails: CheckServiceConnectivity(adservice, 9555) = Connection Failed, while productcatalogservice:3550 = Connection Succeeded (its 'no such host' entries are transient noise, not the breakpoint). DescribeResource(service adservice) shows 

### case-10

- **结论**：`app/checkoutservice` + `service_port_mapping_mismatch` ｜ 标签 `app/checkoutservice` + `service_port_mapping_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 16 · tokens 127,326
- **raw 日志**：[results/1226_1047_tsm-v2-b5/raw/1226_1047_boutique-service-10](../results/1226_1047_tsm-v2-b5/raw/1226_1047_boutique-service-10/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (174/176 errors) show 'failed to complete the order: rpc error: code = Unavailable ... dial tcp 10.68.125.216:5050: connect: connection refused' on POST /cart/checkout; 10.68.125.216 is the checkoutservice ClusterIP. All 11 boutique pods are 1/1 Running with 0 restarts, so no scheduling/startup/probe/image fault. Events listing is empty. Service checkoutservice declares Port grpc 5050/TCP with TargetPort 5051/TCP, and its endpoints are bound to 172.20.1.199:5051, while the Deployment (GetAppYAML) runs the container with containerPort 5050, env PORT=5050 and grpc probes on 5

### case-11

- **结论**：`app/currencyservice` + `service_port_mapping_mismatch` ｜ 标签 `app/currencyservice` + `service_port_mapping_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3077 · steps 14 · tokens 129,689
- **raw 日志**：[results/1226_1051_tsm-v2-b7/raw/1226_1051_boutique-service-11](../results/1226_1051_tsm-v2-b7/raw/1226_1051_boutique-service-11/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend error logs (entry caller) show 138x 'could not retrieve currencies: rpc error: code = Unavailable ... dial tcp 10.68.7.23:7000: connect: connection refused'. Active TCP probe CheckServiceConnectivity(currencyservice, 7000) = Connection Failed. All 11 boutique pods are 1/1 Running with 0 restarts and currencyservice logs contain no errors, so the pod is healthy. GetResources(endpoints, currencyservice) returns '172.20.3.3:7001' - the endpoint is bound to pod port 7001. GetAppYAML(currencyservice) shows the container declares containerPort 7000 (env PORT=7000, grpc probes on 7000), whil

### case-12

- **结论**：`app/paymentservice` + `service_port_mapping_mismatch` ｜ 标签 `app/paymentservice` + `service_port_mapping_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 149,561
- **raw 日志**：[results/1226_1056_tsm-v2-b10/raw/1226_1056_boutique-service-12](../results/1226_1056_tsm-v2-b10/raw/1226_1056_boutique-service-12/)（ndjson / mcp.jsonl / meta）
- **摘要**：All 11 boutique pods are Running/Ready with 0 restarts, and the namespace event surface is empty (No resources found), ruling out scheduling, image, mount, probe and restart mechanisms. The entry caller frontend reports 25.07% error ratio: 94x "failed to charge card ... rpc error: code = Unavailable ... dial tcp 10.68.67.201:50051: connect: connection refused" on /cart/checkout. Active probe CheckServiceConnectivity(paymentservice, 50051) on the port the Service itself declares returns Connection Failed, while the same probe on shippingservice:50051 succeeds (open) and the shippingservice Serv

### case-13

- **结论**：`app/productcatalogservice` + `service_port_mapping_mismatch` ｜ 标签 `app/productcatalogservice` + `service_port_mapping_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 16 · tokens 131,038
- **raw 日志**：[results/1226_1059_tsm-v2-b12/raw/1226_1059_boutique-service-13](../results/1226_1059_tsm-v2-b12/raw/1226_1059_boutique-service-13/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend 的错误日志出现大量 'rpc error: code = Unavailable ... dial tcp 10.68.1.75:3550: connect: connection refused'（98+78 条，占错误量 24.3%），10.68.1.75 正是 productcatalogservice 的 Service ClusterIP、3550 是其声明端口，故 DNS 正常、故障在端口转发层。命名空间 pods 全量清单无离群行（所有 Pod 1/1 Running、RESTARTS 0）；productcatalogservice-ddb46fc86-cnqvl 详情为 State Running、Ready True、Container Port 3550/TCP，探针 grpc <pod>:3550 通过，Events 仅 Normal(Scheduled/Pulled/Created/Started)，自身 GetErrorLogs 为空。断点在可达性面：Endpoints 为 'productcatalogservice 172.20.1.16:8081'，即被转发到 Pod 的 8081；CheckServiceConnectivity(productcatalogservice, 3550) 返回 Connection Failed。

### case-14

- **结论**：`app/redis-cart` + `service_port_mapping_mismatch` ｜ 标签 `app/redis-cart` + `service_port_mapping_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2609 · steps 24 · tokens 200,657
- **raw 日志**：[results/1226_1102_tsm-v2-b15/raw/1226_1102_boutique-service-14](../results/1226_1102_tsm-v2-b15/raw/1226_1102_boutique-service-14/)（ndjson / mcp.jsonl / meta）
- **摘要**：All 11 boutique pods are Running/Ready with 0 restarts (redis-cart pod containerPort 6379, tcp-socket probes on 6379 pass), and no ResourceQuota exists in the namespace. The break is on the Service reachability layer: DescribeResource(service redis-cart) shows 'Port: tcp-redis 6379/TCP, TargetPort: 6380/TCP, Endpoints: 172.20.3.68:6380', while GetAppYAML(redis-cart) shows the container only exposes and probes containerPort 6379 - the Service forwards 6379 to a port nothing listens on. Active probe CheckServiceConnectivity(redis-cart, 6379, boutique) returns 'Connection Failed', whereas probes 

### case-15

- **结论**：`app/adservice` + `service_port_mapping_mismatch` ｜ 标签 `app/adservice` + `service_port_mapping_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3158 · steps 20 · tokens 161,026
- **raw 日志**：[results/1226_1106_tsm-v2-b17/raw/1226_1106_boutique-service-15](../results/1226_1106_tsm-v2-b17/raw/1226_1106_boutique-service-15/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend (entry caller) error logs: 115 of 171 errors are 'failed to get ads: rpc error: code = Unavailable desc = transport: Error while dialing: dial tcp 10.68.44.192:9555: connect: connection refused' (10.68.44.192 = adservice ClusterIP, 9555 = its declared Service port). All 11 pods in boutique are Running 1/1 with 0 restarts; adservice pod adservice-567f888bb-5jjhb is Ready=True, Restart Count 0, events all Normal (Scheduled/Pulled/Created/Started) and adservice has no error logs, so the application layer is healthy. DescribeResource(service adservice) shows Selector app=adservice (matche

### case-16

- **结论**：`app/cartservice` + `service_port_mapping_mismatch` ｜ 标签 `app/cartservice` + `service_port_mapping_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 23 · tokens 227,234
- **raw 日志**：[results/1226_1109_tsm-v2-b19/raw/1226_1109_boutique-service-16](../results/1226_1109_tsm-v2-b19/raw/1226_1109_boutique-service-16/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs: 183 occurrences of 'could not retrieve cart / failed to add to cart: rpc error: code = Unavailable ... dial tcp 10.68.175.237:7070: connect: connection refused'. cartservice pod cartservice-859b96b455-m4bbc is 1/1 Running, RESTARTS 0, Ready True, container port 7070/TCP, pod events all Normal (Scheduled/Pulled/Created/Started) and namespace events empty; GetResources(endpoints, cartservice) returns 'ENDPOINTS: <none>' although the pod is Ready, and CheckServiceConnectivity(cartservice, 7070) = Connection Failed, while CheckServiceConnectivity(productcatalogservice, 3550) =

### case-17

- **结论**：`app/checkoutservice` + `service_port_mapping_mismatch` ｜ 标签 `app/checkoutservice` + `service_port_mapping_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3889 · steps 19 · tokens 206,546
- **raw 日志**：[results/1226_1113_tsm-v2-b22/raw/1226_1113_boutique-service-17](../results/1226_1113_tsm-v2-b22/raw/1226_1113_boutique-service-17/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom 'Service Availability Disruption' with no named service: all 11 boutique pods were 1/1 Running with 0 restarts (no workload outlier). Complaint side: frontend GetErrorLogs shows 174/176 errors (ratio 24.8%) of the identical pattern 'failed to complete the order: rpc error: code = Unavailable desc = connection error: desc = "transport: Error while dialing: dial tcp 10.68.228.153:5050: connect: connection refused"' on path /cart/checkout; 10.68.228.153 is the checkoutservice ClusterIP and 5050 its declared Service port. The callee checkoutservice is healthy at the object layer: pod check

### case-18

- **结论**：`app/currencyservice` + `service_port_mapping_mismatch` ｜ 标签 `app/currencyservice` + `service_port_mapping_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2778 · steps 19 · tokens 154,109
- **raw 日志**：[results/1226_1116_tsm-v2-b24/raw/1226_1116_boutique-service-18](../results/1226_1116_tsm-v2-b24/raw/1226_1116_boutique-service-18/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend error logs (169/674 errors) are dominated by 'could not retrieve currencies: rpc error: code = Unavailable ... dial tcp 10.68.167.71:7000: connect: connection refused' (130 occurrences). All 11 boutique pods are Running 1/1 with 0 RESTARTS and GetAlerts reports no metric anomalies, so this is a reachability/port-mapping fault, not scheduling/startup. GetResources(endpoints, boutique) shows 'currencyservice  <none>' - the only Service in the namespace with no usable endpoint - while its pod currencyservice-75686c9564-7qfnr (172.20.1.101) is Ready. DescribeResource(service currencyservi

### case-19

- **结论**：`app/paymentservice` + `service_port_mapping_mismatch` ｜ 标签 `app/paymentservice` + `service_port_mapping_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2632 · steps 20 · tokens 178,024
- **raw 日志**：[results/1226_1121_tsm-v2-b27/raw/1226_1121_boutique-service-19](../results/1226_1121_tsm-v2-b27/raw/1226_1121_boutique-service-19/)（ndjson / mcp.jsonl / meta）
- **摘要**：All boutique pods are 1/1 Running with 0 restarts and all deployments 1/1 AVAILABLE (no Pending/CrashLoop/restart outlier). Entry service frontend logs 93 errors: 'failed to charge card: could not charge the card: rpc error: code = Unavailable desc = connection error: desc = transport: Error while dialing: dial tcp 10.68.90.194:50051: connect: connection refused'. 10.68.90.194 is the paymentservice ClusterIP, and GetResources(endpoints) shows paymentservice ENDPOINTS = <none> (all other services have bound ready addresses). GetAppYAML(paymentservice) shows the Deployment container port is name

### case-20

- **结论**：`app/productcatalogservice` + `service_port_mapping_mismatch` ｜ 标签 `app/productcatalogservice` + `service_port_mapping_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3125 · steps 17 · tokens 154,444
- **raw 日志**：[results/1226_1127_tsm-v2-b31/raw/1226_1127_boutique-service-20](../results/1226_1127_tsm-v2-b31/raw/1226_1127_boutique-service-20/)（ndjson / mcp.jsonl / meta）
- **摘要**：All 11 boutique pods are 1/1 Running with 0 RESTARTS and GetAlerts() reports no metric anomalies, so the workload layer is healthy. The entry caller frontend logs 178 errors (25.1% ratio), 176 of them 'could not retrieve products: rpc error: code = Unavailable ... dial tcp 10.68.117.230:3550: connect: connection refused' - the failing edge is frontend -> productcatalogservice. The callee productcatalogservice has clean error logs, is a leaf service, and its pod productcatalogservice-555ffc4c98-2hxqs is 1/1 Running Ready. Break point on the reachability surface: GetResources(endpoints, productc

### case-21

- **结论**：`app/recommendationservice` + `service_port_mapping_mismatch` ｜ 标签 `app/recommendationservice` + `service_port_mapping_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3158 · steps 20 · tokens 228,645
- **raw 日志**：[results/1226_1131_tsm-v2-b34/raw/1226_1131_boutique-service-21](../results/1226_1131_tsm-v2-b34/raw/1226_1131_boutique-service-21/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend error logs show 'failed to get product recommendations: rpc error: code = Unavailable ... dial tcp 10.68.170.105:8080: connect: connection refused', where 10.68.170.105 is the ClusterIP of Service recommendationservice (port 8080, its declared port). All 11 boutique pods are 1/1 Running with 0 restarts (pod recommendationservice-75cdf5bc4-xlvxh: Ready=True, container port 8080/TCP), so no probe/image/scheduling fault. Endpoints listing shows 'recommendationservice <none>' while every other service has bound addresses; DescribeResource(service recommendationservice) shows Selector app=

### case-22

- **结论**：`app/redis-cart` + `service_port_mapping_mismatch` ｜ 标签 `app/redis-cart` + `service_port_mapping_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 27 · tokens 261,118
- **raw 日志**：[results/1226_1134_tsm-v2-b36/raw/1226_1134_boutique-service-22](../results/1226_1134_tsm-v2-b36/raw/1226_1134_boutique-service-22/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry-side (frontend) error logs show cart failures: 'could not retrieve cart' / 'failed to add to cart' caused by cartservice's 'Can't access cart storage. StackExchange.Redis.RedisConnectionException: UnableToConnect on redis-cart:6379 ... no connection became available (5000ms)'. All 11 pods are 1/1 Running with 0 RESTARTS; redis-cart pod redis-cart-7959f69b78-nbm49 is Ready=True, Restart Count: 0, with only Normal events (Scheduled/Pulled/Created/Started), so the container carrier is healthy. Active probe CheckServiceConnectivity(redis-cart, 6379) returns 'Connection Failed' while the cont

### case-23

- **结论**：`app/adservice` + `service_protocol_mismatch` ｜ 标签 `app/adservice` + `service_protocol_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 16 · tokens 167,568
- **raw 日志**：[results/1226_1138_tsm-v2-b39/raw/1226_1138_boutique-service-23](../results/1226_1138_tsm-v2-b39/raw/1226_1138_boutique-service-23/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend error log shows 87 failures: 'failed to get ads: rpc error: code = Unavailable ... dial tcp 10.68.25.111:9555: connect: connection refused'. All 11 boutique pods are 1/1 Running with 0 restarts; namespace events empty (no scheduling/creation/probe warnings), so this is a config-level reachability fault, not startup or scheduling. DescribeResource(service/adservice) shows 'Port: grpc 9555/UDP' and 'TargetPort: 9555/UDP', while the adservice pod serves gRPC over TCP (GetAppYAML(adservice): containerPort 9555, env PORT=9555, grpc readiness/liveness probes on port 9555). Service selector 

### case-24

- **结论**：`app/cartservice` + `service_protocol_mismatch` ｜ 标签 `app/cartservice` + `service_protocol_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3077 · steps 14 · tokens 145,333
- **raw 日志**：[results/1226_1141_tsm-v2-b41/raw/1226_1141_boutique-service-24](../results/1226_1141_tsm-v2-b41/raw/1226_1141_boutique-service-24/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend 错误日志 290 条中 288 条为 'could not retrieve cart / failed to add to cart: rpc error: code = Unavailable ... dial tcp 10.68.48.119:7070: connect: connection refused'，指向 cartservice 的 TCP 拨号被拒。对象层 pods 清单 11 个 Pod 全部 1/1 Running、RESTARTS 0（cartservice pod 172.20.1.192 健康），排除调度/镜像/探针/崩溃/零副本。Service cartservice 为 ClusterIP 10.68.48.119（与报错 IP 一致），端口 7070 映射正确，endpoints 已绑定 172.20.1.192:7070，故排除 selector mismatch 与 port mapping mismatch。断点在协议：GetAppYAML(cartservice) 的 Service 端口定义为 'name: grpc, port: 7070, targetPort: 7070, protocol: UDP'，而容器 containerPort 7070 的 gRPC 服务是 TCP —— GetResources(se

### case-25

- **结论**：`app/checkoutservice` + `service_protocol_mismatch` ｜ 标签 `app/checkoutservice` + `service_protocol_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3077 · steps 14 · tokens 109,741
- **raw 日志**：[results/1226_1144_tsm-v2-b43/raw/1226_1144_boutique-service-25](../results/1226_1144_tsm-v2-b43/raw/1226_1144_boutique-service-25/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (176 errors, 174 of one pattern) on POST /cart/checkout: 'rpc error: code = Unavailable ... dial tcp 10.68.191.124:5050: connect: connection refused', i.e. the checkoutservice ClusterIP on port 5050. All pods are Running 1/1 with 0 restarts (checkoutservice-8445f8b6cb-ddpmg on worker-01, IP 172.20.1.199) and checkoutservice itself has no error logs, so this is not a workload failure. The Service object declares 'PORT(S) 5050/UDP' - protocol UDP - while its endpoints are correctly bound (172.20.1.199:5050) and the Deployment container exposes containerPort 5050 with grpc (TC

### case-26

- **结论**：`app/currencyservice` + `service_protocol_mismatch` ｜ 标签 `app/currencyservice` + `service_protocol_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.375 · steps 17 · tokens 115,015
- **raw 日志**：[results/1226_1147_tsm-v2-b46/raw/1226_1147_boutique-service-26](../results/1226_1147_tsm-v2-b46/raw/1226_1147_boutique-service-26/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error log (134/174 errors, dominant pattern): 'could not retrieve currencies: rpc error: code = Unavailable ... dial tcp 10.68.90.185:7000: connect: connection refused'; 10.68.90.185 is the currencyservice ClusterIP and 7000 is the port its own Service declares. All boutique pods are 1/1 Running with 0 restarts, currencyservice endpoints are bound (172.20.3.3:7000) and its own error log is empty, so the server process is healthy. The break is on the service_endpoints surface: DescribeResource(service currencyservice) shows 'Port: grpc 7000/UDP, TargetPort: 7000/UDP' while the Deployme

### case-27

- **结论**：`app/paymentservice` + `service_protocol_mismatch` ｜ 标签 `app/paymentservice` + `service_protocol_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2857 · steps 15 · tokens 123,653
- **raw 日志**：[results/1226_1150_tsm-v2-b48/raw/1226_1150_boutique-service-27](../results/1226_1150_tsm-v2-b48/raw/1226_1150_boutique-service-27/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (168 errors, dominant pattern 119x) show 'failed to charge card: rpc error: code = Unavailable ... dial tcp 10.68.101.94:50051: connect: connection refused' targeting paymentservice. All 11 boutique pods are 1/1 Running with 0 RESTARTS (workload layer healthy). Services listing shows 'paymentservice ClusterIP 10.68.101.94 50051/UDP selector app=paymentservice' while its endpoints (172.20.3.28:50051) exist and its selector matches, excluding selector/endpoint faults. Active probe CheckServiceConnectivity(paymentservice, 50051) = Connection Failed, whereas CheckServiceConnect

### case-28

- **结论**：`app/productcatalogservice` + `service_protocol_mismatch` ｜ 标签 `app/productcatalogservice` + `service_protocol_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.375 · steps 17 · tokens 135,794
- **raw 日志**：[results/1226_1154_tsm-v2-b51/raw/1226_1154_boutique-service-28](../results/1226_1154_tsm-v2-b51/raw/1226_1154_boutique-service-28/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry caller frontend logs 171/682 errors (25.07%): 'could not retrieve product: rpc error: code = Unavailable desc = connection error: desc = "transport: Error while dialing: dial tcp 10.68.224.219:3550: connect: connection refused"', where 10.68.224.219:3550 is productcatalogservice's ClusterIP and declared Service port. All 11 boutique pods are Running 1/1 with RESTARTS=0, so no workload-lifecycle fault. Gets productcatalogservice error logs are completely clean and it is a leaf service, so the fault sits on the failing frontend->productcatalogservice edge. Pod detail productcatalogservice-

### case-29

- **结论**：`app/recommendationservice` + `service_protocol_mismatch` ｜ 标签 `app/recommendationservice` + `service_protocol_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 21 · tokens 169,298
- **raw 日志**：[results/1226_1157_tsm-v2-b53/raw/1226_1157_boutique-service-29](../results/1226_1157_tsm-v2-b53/raw/1226_1157_boutique-service-29/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend (entry caller) error logs are dominated by 'rpc error: code = Unavailable ... dial tcp 10.68.113.123:8080: connect: connection refused' with message 'failed to get product recommendations', and the newest frontend logs (09:23:07-09:23:09) still show exactly this error, while the same request completes HTTP 200 ('serving product page' then 'request complete'). All 11 boutique pods are 1/1 Running with RESTARTS 0; GetResources(events, namespace=boutique) returns 'No resources found'; GetAlerts() reports no metric anomalies; GetErrorLogs(recommendationservice) returns no error logs (app 

### case-30

- **结论**：`app/redis-cart` + `service_protocol_mismatch` ｜ 标签 `app/redis-cart` + `service_protocol_mismatch`（✓ 逐字命中）
- **流程**：MC 0.75 · EOC 0.75 · ECR 0 · EE 0.2941 · steps 18 · tokens 162,756
- **raw 日志**：[results/1226_1203_tsm-v2-b58/raw/1226_1203_boutique-service-30](../results/1226_1203_tsm-v2-b58/raw/1226_1203_boutique-service-30/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry-caller evidence: frontend error logs show 53x 'could not retrieve cart ... Can't access cart storage. StackExchange.Redis.RedisConnectionException: UnableToConnect on redis-cart:6379/Interactive ... state: Connecting' and 7x the same on add-to-cart; cartservice error logs show 76x 'UnableToConnect on redis-cart:6379' (37% error ratio). GetServiceDependencies(frontend) confirms the edge frontend -> cartservice -> redis-cart. Object layer is healthy: pod redis-cart-68db7b6f97-xjjtk 1/1 Running, RESTARTS 0, endpoints 172.20.1.50:6379 bound, namespace events empty (no FailedCreate/FailedMoun

### case-31

- **结论**：`app/adservice` + `service_selector_mismatch` ｜ 标签 `app/adservice` + `service_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3889 · steps 19 · tokens 173,224
- **raw 日志**：[results/1226_1206_tsm-v2-b60/raw/1226_1206_boutique-service-31](../results/1226_1206_tsm-v2-b60/raw/1226_1206_boutique-service-31/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend error logs show 94 failures 'failed to get ads: rpc error: code = Unavailable ... dial tcp 10.68.152.172:9555: connect: connection refused' targeting adservice's own Service ClusterIP/declared port 9555. The adservice pod is healthy (1/1 Running, RESTARTS 0, labels app=adservice, grpc probes on 9555). However endpoints/adservice is '<none>' while endpoints/productcatalogservice is correctly bound (172.20.1.89:3550), so the productcatalogservice 'no such host' lines are startup DNS noise, not the breakpoint. DescribeResource(service adservice) shows 'Selector: app=ad_service' whereas t

### case-32

- **结论**：`app/cartservice` + `service_selector_mismatch` ｜ 标签 `app/cartservice` + `service_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.375 · steps 17 · tokens 155,457
- **raw 日志**：[results/1226_1209_tsm-v2-b62/raw/1226_1209_boutique-service-32](../results/1226_1209_tsm-v2-b62/raw/1226_1209_boutique-service-32/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend error logs (272 errors) are dominated by 'could not retrieve cart / failed to add to cart': "rpc error: code = Unavailable desc = connection error: desc = transport: Error while dialing: dial tcp 10.68.202.188:7070: connect: connection refused" (118 + 68 occurrences). 10.68.202.188:7070 is exactly the cartservice ClusterIP/port in the boutique services listing. All 11 pods are Running 1/1 with RESTARTS 0 (no workload-level outlier), so the break is at the reachability layer. GetResources(endpoints, name=cartservice) returns '<none>' (no ready backend), while DescribeResource(service, 

### case-33

- **结论**：`app/checkoutservice` + `service_selector_mismatch` ｜ 标签 `app/checkoutservice` + `service_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.375 · steps 17 · tokens 150,508
- **raw 日志**：[results/1226_1213_tsm-v2-b65/raw/1226_1213_boutique-service-33](../results/1226_1213_tsm-v2-b65/raw/1226_1213_boutique-service-33/)（ndjson / mcp.jsonl / meta）
- **摘要**：All 11 boutique pods are Running 1/1 with 0 RESTARTS and GetAlerts reports no metric anomalies, ruling out scheduling/startup/probe/resource faults. The entry caller frontend logs 177x 'failed to complete the order: rpc error: code = Unavailable ... dial tcp 10.68.144.4:5050: connect: connection refused' on POST /cart/checkout, naming the checkoutservice Service ClusterIP 10.68.144.4:5050. checkoutservice's own error logs are empty (clean callee) while GetResources(endpoints, checkoutservice) returns ENDPOINTS <none> despite a Ready pod, and CheckServiceConnectivity(checkoutservice, 5050) retu

### case-34

- **结论**：`app/currencyservice` + `service_selector_mismatch` ｜ 标签 `app/currencyservice` + `service_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3529 · steps 18 · tokens 177,173
- **raw 日志**：[results/1226_1215_tsm-v2-b67/raw/1226_1215_boutique-service-34](../results/1226_1215_tsm-v2-b67/raw/1226_1215_boutique-service-34/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry caller frontend logged 133 errors: 'could not retrieve currencies: rpc error: code = Unavailable ... dial tcp 10.68.74.174:7000: connect: connection refused' - the Service name resolved to currencyservice's ClusterIP and the failing port 7000 is the port its Service spec declares, so resolution is fine and the Service-to-pod binding is broken. All 11 pods are Running 1/1 with 0 RESTARTS (currencyservice-75686c9564-vmnfs 1/1 Running), so no scheduling/image/restart cause. Anchored reachability surface: GetResources(endpoints, currencyservice) returns ENDPOINTS '<none>' and CheckServiceCon

### case-35

- **结论**：`app/frontend` + `service_selector_mismatch` ｜ 标签 `app/frontend` + `service_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4286 · steps 15 · tokens 144,897
- **raw 日志**：[results/1226_1218_tsm-v2-b69/raw/1226_1218_boutique-service-35](../results/1226_1218_tsm-v2-b69/raw/1226_1218_boutique-service-35/)（ndjson / mcp.jsonl / meta）
- **摘要**：All 11 boutique pods are 1/1 Running with 0 restarts (frontend pod frontend-657dd795f-6r4kt, labels app=frontend), so no workload/probe/resource branch applies. The outliers are on the address layer: endpoints/frontend is '<none>' while every other Service has a bound ready address, and DescribeResource(service/frontend) shows 'Selector: app=front_end' with empty 'Endpoints:'. GetAppYAML(frontend) confirms the Service manifest carries selector app=front_end while the Deployment pod template labels are app: frontend, and the sibling frontend-external Service with the correct selector app: front

### case-36

- **结论**：`app/productcatalogservice` + `service_selector_mismatch` ｜ 标签 `app/productcatalogservice` + `service_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4667 · steps 16 · tokens 128,316
- **raw 日志**：[results/1226_1220_tsm-v2-b71/raw/1226_1221_boutique-service-36](../results/1226_1220_tsm-v2-b71/raw/1226_1221_boutique-service-36/)（ndjson / mcp.jsonl / meta）
- **摘要**：所有 11 个 boutique Pod 均 1/1 Running 且 RESTARTS=0、无告警，指向服务寻址层而非调度/启动层。entry caller frontend 的错误日志（174 条错误）显示 172 条集中在 'could not retrieve products/product: rpc error: code = Unavailable desc = connection error: desc = transport: Error while dialing: dial tcp 10.68.72.207:3550: connect: connection refused'，该 IP:端口即 productcatalogservice 的 ClusterIP 与其 Service 声明端口 3550/TCP。沿失败边查 callee：productcatalogservice Pod 健康（1/1 Running，标签 app=productcatalogservice）、自身无错误日志，但 GetResources(endpoints, productcatalogservice) 返回 ENDPOINTS=<none>，CheckServiceConnectivity(productcatalogservice, 3550) 结果为 Connecti

### case-37

- **结论**：`app/redis-cart` + `service_selector_mismatch` ｜ 标签 `app/redis-cart` + `service_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 0 · EE 0.25 · steps 21 · tokens 162,503
- **raw 日志**：[results/1226_1223_tsm-v2-b73/raw/1226_1223_boutique-service-37](../results/1226_1223_tsm-v2-b73/raw/1226_1223_boutique-service-37/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: frontend GetErrorLogs shows 49x+23x 'could not retrieve cart / failed to add to cart: rpc error: code = FailedPrecondition desc = Can't access cart storage. RedisConnectionException ... It was not possible to connect to the redis server(s). ConnectTimeout ... serverEndpoint: redis-cart:6379'. Workload layer healthy: all 11 boutique pods Running 1/1 with RESTARTS 0 (no Pending/CrashLoop/image/probe outliers); redis-cart-68db7b6f97-j8vwx is Running, Ready=True, 0 restarts, labels 'app=redis-cart,pod-template-hash=68db7b6f97' on worker-03. Connectivity probe on the port the Service 

### case-38

- **结论**：`app/shippingservice` + `service_selector_mismatch` ｜ 标签 `app/shippingservice` + `service_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4118 · steps 18 · tokens 159,025
- **raw 日志**：[results/1226_1226_tsm-v2-b75/raw/1226_1226_boutique-service-38](../results/1226_1226_tsm-v2-b75/raw/1226_1226_boutique-service-38/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (124 hits, ratio 0.0942) show 'failed to get shipping quote: rpc error: code = Unavailable ... dial tcp 10.68.12.251:50051: connect: connection refused' - 10.68.12.251:50051 is exactly the shippingservice Service ClusterIP/port. All 11 boutique pods are 1/1 Running with RESTARTS 0, including shippingservice-7cbfcb6d68-vxqqs labeled app=shippingservice; the Deployment template label is app: shippingservice and its grpc 50051 probes pass. Yet 'endpoints/shippingservice' shows ENDPOINTS: <none>, DescribeResource(service/shippingservice) shows 'Selector: app=shipping_service' w

### case-39

- **结论**：`app/adservice` + `service_selector_mismatch` ｜ 标签 `app/adservice` + `service_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4286 · steps 15 · tokens 168,349
- **raw 日志**：[results/1226_1228_tsm-v2-b77/raw/1226_1228_boutique-service-39](../results/1226_1228_tsm-v2-b77/raw/1226_1228_boutique-service-39/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend error logs (164/846 errors) show the sole repeating failure: 'failed to get ads: rpc error: code = Unavailable desc = connection error: desc = "transport: Error while dialing: dial tcp 10.68.139.254:9555: connect: connection refused"' — pointing at adservice. All 11 boutique pods are 1/1 Running with 0 RESTARTS, and adservice's pod (adservice-84dbdf99d-zlgfk, labels app=adservice) is healthy with a passing gRPC probe on containerPort 9555, so the workload is fine. The adservice Service exists at ClusterIP 10.68.139.254 with port 9555/TCP -> TargetPort 9555/TCP (matching the caller's d

### case-40

- **结论**：`app/cartservice` + `service_selector_mismatch` ｜ 标签 `app/cartservice` + `service_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3529 · steps 18 · tokens 224,889
- **raw 日志**：[results/1226_1235_tsm-v2-b81/raw/1226_1235_boutique-service-40](../results/1226_1235_tsm-v2-b81/raw/1226_1235_boutique-service-40/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry caller frontend error logs (272 of 280 errors) show 'could not retrieve cart / failed to add to cart: rpc error: code = Unavailable ... dial tcp 10.68.16.141:7070: connect: connection refused' targeting cartservice. All boutique pods are 1/1 Running with 0 restarts (workload healthy), GetAlerts() reports no metric anomalies, and GetResources(events, namespace=boutique) returns 'No resources found' (ruling out scheduling/quota/image/mount mechanisms). The victim Service cartservice exists with ClusterIP 10.68.16.141 and a correct port mapping 'grpc 7070/TCP -> TargetPort 7070/TCP', but Ge

### case-41

- **结论**：`app/checkoutservice` + `service_selector_mismatch` ｜ 标签 `app/checkoutservice` + `service_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.5 · steps 15 · tokens 126,601
- **raw 日志**：[results/1226_1239_tsm-v2-b83/raw/1226_1239_boutique-service-41](../results/1226_1239_tsm-v2-b83/raw/1226_1239_boutique-service-41/)（ndjson / mcp.jsonl / meta）
- **摘要**：All 11 boutique pods are 1/1 Running with 0 restarts and GetAlerts reports no metric anomalies, so the workload layer is healthy. The signal comes from the entry caller: frontend GetErrorLogs shows 172 errors 'failed to complete the order: rpc error: code = Unavailable desc = connection error: desc = "transport: Error while dialing: dial tcp 10.68.145.159:5050: connect: connection refused"' on POST /cart/checkout, where 10.68.145.159:5050 is the checkoutservice ClusterIP and its declared port. The reachability surface shows GetResources(endpoints, checkoutservice) = ENDPOINTS <none> and CheckS

### case-42

- **结论**：`app/currencyservice` + `service_selector_mismatch` ｜ 标签 `app/currencyservice` + `service_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.5 · steps 15 · tokens 159,137
- **raw 日志**：[results/1226_1242_tsm-v2-b85/raw/1226_1242_boutique-service-42](../results/1226_1242_tsm-v2-b85/raw/1226_1242_boutique-service-42/)（ndjson / mcp.jsonl / meta）
- **摘要**：入口服务 frontend 的错误日志主导模式（141/738，19.1%）为 dial tcp 10.68.243.223:7000: connect: connection refused，指向 currencyservice 的 ClusterIP 不可达。工作负载层 currencyservice pod（app=currencyservice）状态 1/1 Running、RESTARTS 0，进程健康；但 GetResources(endpoints, currencyservice) 返回 ENDPOINTS <none>，CheckServiceConnectivity(currencyservice:7000) 返回 Connection Failed。DescribeResource(service, currencyservice) 与 GetAppYAML(currencyservice) 显示 Service spec.selector 为 application: currencyservice，而 Deployment pod 模板标签为 app: currencyservice —— 选择器键不匹配导致 Service 选不到任何 Pod、Endpoints 为空，调用方连接被拒。其余 12 个 Service 均使用 app=<name>，仅 cu

### case-43

- **结论**：`app/paymentservice` + `service_selector_mismatch` ｜ 标签 `app/paymentservice` + `service_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 22 · tokens 173,555
- **raw 日志**：[results/1226_1245_tsm-v2-b87/raw/1226_1246_boutique-service-43](../results/1226_1245_tsm-v2-b87/raw/1226_1246_boutique-service-43/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry-caller frontend error logs show 99x 'failed to charge card ... dial tcp 10.68.245.30:50051: connect: connection refused' for paymentservice. All 11 pods in boutique are 1/1 Running with 0 RESTARTS (no scheduling/crash/image fault) and all Services exist. GetResources(endpoints) shows paymentservice as the ONLY service with ENDPOINTS <none> (all others bound, e.g. shippingservice 172.20.3.22:50051). Active probe CheckServiceConnectivity(paymentservice,50051) returns 'Connection Failed' while shippingservice:50051 is open. Root mechanism: DescribeResource(service paymentservice) reports 'S

### case-44

- **结论**：`app/productcatalogservice` + `service_selector_mismatch` ｜ 标签 `app/productcatalogservice` + `service_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.5385 · steps 14 · tokens 129,442
- **raw 日志**：[results/1226_1249_tsm-v2-b89/raw/1226_1249_boutique-service-44](../results/1226_1249_tsm-v2-b89/raw/1226_1249_boutique-service-44/)（ndjson / mcp.jsonl / meta）
- **摘要**：Complaint side (frontend GetErrorLogs): 181 errors 'could not retrieve products / product: rpc error: code = Unavailable ... dial tcp 10.68.202.177:3550: connect: connection refused', all pointing at productcatalogservice; name resolution and address are correct so DNS addressing is excluded. Workload side: pod productcatalogservice-ddb46fc86-xnglr is 1/1 Running with 0 restarts on worker-03, so the container is healthy. Reachability surface is the breakpoint: GetResources(endpoints, productcatalogservice) returns ENDPOINTS <none>, while the Service exists with ClusterIP 10.68.202.177 (matchin

### case-45

- **结论**：`app/recommendationservice` + `service_selector_mismatch` ｜ 标签 `app/recommendationservice` + `service_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 22 · tokens 231,685
- **raw 日志**：[results/1226_1252_tsm-v2-b91/raw/1226_1252_boutique-service-45](../results/1226_1252_tsm-v2-b91/raw/1226_1252_boutique-service-45/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs show 36x 'failed to get product recommendations: rpc error ... dial tcp 10.68.64.86:8080: connect: connection refused'. Port probes on the ports the Services declare: productcatalogservice:3550 open (Connection Succeeded), recommendationservice:8080 (10.68.64.86) Connection Failed. No ResourceQuota exists in boutique (quota branch excluded) and the productcatalogservice Service exists with endpoints 172.20.1.36:3550, so the 'no such host' lines are not a missing-Service/quota case. Workload is healthy: pod recommendationservice-7df9c5b676-bj6q9 is 1/1 Running, RESTARTS 0 on

### case-46

- **结论**：`app/redis-cart` + `service_selector_mismatch` ｜ 标签 `app/redis-cart` + `service_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3684 · steps 20 · tokens 185,281
- **raw 日志**：[results/1226_1255_tsm-v2-b93/raw/1226_1255_boutique-service-46](../results/1226_1255_tsm-v2-b93/raw/1226_1255_boutique-service-46/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry caller frontend error logs show 174 errors, incl. 'could not retrieve cart / failed to add to cart: Can't access cart storage ... UnableToConnect on redis-cart:6379' (46+13+10+6). Active connectivity probes: productcatalogservice:3550 = Connection Succeeded (endpoints 172.20.1.43:3550 bound, so the earlier 'no such host' flock is transient noise), but redis-cart:6379 = Connection Failed. All 11 boutique pods are 1/1 Running with 0 RESTARTS and no ResourceQuota exists (quota branch excluded). GetResources(endpoints, redis-cart) returns '<none>' while pod redis-cart-68db7b6f97-qmsxn is Run

### case-47

- **结论**：`app/shippingservice` + `service_selector_mismatch` ｜ 标签 `app/shippingservice` + `service_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.5 · steps 13 · tokens 76,476
- **raw 日志**：[results/1226_1256_tsm-v2-b94/raw/1226_1256_boutique-service-47](../results/1226_1256_tsm-v2-b94/raw/1226_1256_boutique-service-47/)（ndjson / mcp.jsonl / meta）
- **摘要**：All 11 boutique pods are 1/1 Running with 0 restarts and no alerts, but Service shippingservice has selector 'application=shippingservice' while its pod carries label 'app=shippingservice' (shippingservice-7cbfcb6d68-47wzk), so 'kubectl get endpoints' shows 'shippingservice <none>' while every other service has healthy backends. DescribeResource(service/shippingservice) confirms: Labels app=shippingservice, Selector application=shippingservice, Port grpc 50051/TCP -> TargetPort 50051/TCP, Endpoints empty. GetAppYAML(shippingservice) confirms the Deployment template labels and containerPort/POR

### case-48

- **结论**：`app/cartservice` + `service_selector_mismatch` ｜ 标签 `app/cartservice` + `service_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3529 · steps 18 · tokens 139,156
- **raw 日志**：[results/1226_1259_tsm-v2-b96/raw/1226_1259_boutique-service-48](../results/1226_1259_tsm-v2-b96/raw/1226_1259_boutique-service-48/)（ndjson / mcp.jsonl / meta）
- **摘要**：Endpoints-level break on cartservice. Entry caller frontend error logs show 191 of 291 errors as 'could not retrieve cart / failed to add to cart: rpc error: code = Unavailable desc = connection error: desc = transport: Error while dialing: dial tcp 10.68.73.90:7070: connect: connection refused', and 10.68.73.90:7070 is exactly cartservice Service's declared ClusterIP:port. All 11 boutique pods are 1/1 Running with 0 RESTARTS, so the workload is alive. GetResources(endpoints, name=cartservice) returns ENDPOINTS '<none>' while productcatalogservice endpoints are bound (172.20.1.83:3550). The Se

### case-49

- **结论**：`app/checkoutservice` + `service_selector_mismatch` ｜ 标签 `app/checkoutservice` + `service_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4286 · steps 15 · tokens 128,859
- **raw 日志**：[results/1226_1303_tsm-v2-b97/raw/1226_1303_boutique-service-49](../results/1226_1303_tsm-v2-b97/raw/1226_1303_boutique-service-49/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (164/662 lines) show the checkout path failing: 'failed to complete the order: rpc error: code = Unavailable ... dial tcp 10.68.36.46:5050: connect: connection refused' on POST /cart/checkout. That IP:port is checkoutservice's own Service spec (ClusterIP 10.68.36.46, PORT(S) 5050/TCP). All 11 boutique pods are 1/1 Running with RESTARTS 0 and checkoutservice pod has no lifecycle outlier, so the fault is at the address layer. endpoints/checkoutservice is '<none>' while the Service selector is 'app=checkoutservice,env=production'; the running pod's labels are only 'app=checkou

### case-50

- **结论**：`app/currencyservice` + `service_selector_mismatch` ｜ 标签 `app/currencyservice` + `service_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.375 · steps 17 · tokens 171,100
- **raw 日志**：[results/1226_1309_tsm-v2-b101/raw/1226_1309_boutique-service-50](../results/1226_1309_tsm-v2-b101/raw/1226_1309_boutique-service-50/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend (entry caller) error logs show 133/178 errors as 'could not retrieve currencies: rpc error: code = Unavailable ... dial tcp 10.68.78.209:7000: connect: connection refused' - the exact ClusterIP:port of the currencyservice Service, proving name resolution works but no backend answers. All 11 pods are 1/1 Running with 0 RESTARTS, currencyservice pod 1/1 Running, and the namespace events surface is empty (no scheduling/startup/probe faults). Address layer: GetResources(endpoints, currencyservice) returns ENDPOINTS: <none> and CheckServiceConnectivity(currencyservice:7000) returns Connect

### case-51

- **结论**：`app/paymentservice` + `service_selector_mismatch` ｜ 标签 `app/paymentservice` + `service_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3529 · steps 18 · tokens 195,975
- **raw 日志**：[results/1226_1310_tsm-v2-b102/raw/1226_1310_boutique-service-51](../results/1226_1310_tsm-v2-b102/raw/1226_1310_boutique-service-51/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs show 99x 'dial tcp 10.68.148.209:50051: connect: connection refused' (the paymentservice ClusterIP), while a connectivity probe to paymentservice:50051 returns 'Connection Failed' (shippingservice:50051 probes open, so its DNS errors are startup history). All 11 boutique pods are 1/1 Running with 0 restarts, and paymentservice logs report 'PaymentService gRPC server started on port 50051', so the workload itself is healthy. The break is at the addressing layer: GetResources(endpoints, name=paymentservice) returns ENDPOINTS '<none>', and DescribeResource(service, paymentserv

### case-52

- **结论**：`app/recommendationservice` + `service_selector_mismatch` ｜ 标签 `app/recommendationservice` + `service_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3158 · steps 20 · tokens 185,140
- **raw 日志**：[results/1226_1311_tsm-v2-b103/raw/1226_1311_boutique-service-52](../results/1226_1311_tsm-v2-b103/raw/1226_1311_boutique-service-52/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs report 64x 'failed to get product recommendations' with 'rpc error: code = Unavailable ... dial tcp 10.68.74.184:8080: connect: connection refused' — that IP:port is the recommendationservice ClusterIP. All 11 boutique pods are 1/1 Running with 0 RESTARTS, and the recommendationservice pod carries labels only 'app=recommendationservice' (pod-template-hash=7df9c5b676). CheckServiceConnectivity(recommendationservice,8080) failed while productcatalogservice:3550 succeeded. GetResources(endpoints, recommendationservice) shows ENDPOINTS <none> despite a Ready backend, and Descri

### case-53

- **结论**：`app/redis-cart` + `service_selector_mismatch` ｜ 标签 `app/redis-cart` + `service_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3158 · steps 20 · tokens 251,861
- **raw 日志**：[results/1226_1313_tsm-v2-b105/raw/1226_1313_boutique-service-53](../results/1226_1313_tsm-v2-b105/raw/1226_1313_boutique-service-53/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom 'Service Availability Disruption.' with no named service; all 11 boutique pods were Running 1/1 with 0 RESTARTS (no metric alerts either), so the fault is config-level, not scheduling/startup. Entry-caller frontend error logs show 25.08% error ratio: 68x 'lookup productcatalogservice on 169.254.20.10:53: no such host' and 63x 'Can't access cart storage. StackExchange.Redis.RedisConnectionException: UnableToConnect on redis-cart:6379' from clientName cartservice-79b49f5555-vcznf. Active probing on the ports each Service declares: productcatalogservice:3550 is OPEN (endpoints bound to 17

### case-54

- **结论**：`app/shippingservice` + `service_selector_mismatch` ｜ 标签 `app/shippingservice` + `service_selector_mismatch`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4118 · steps 18 · tokens 177,056
- **raw 日志**：[results/1226_1314_tsm-v2-b106/raw/1226_1314_boutique-service-54](../results/1226_1314_tsm-v2-b106/raw/1226_1314_boutique-service-54/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (206/1203) dominate with 'failed to get shipping quote: rpc error: code = Unavailable ... dial tcp 10.68.64.58:50051: connect: connection refused'; 10.68.64.58 is the ClusterIP of the shippingservice Service (port 50051). All 11 boutique pods are 1/1 Running with 0 RESTARTS, including shippingservice-7cbfcb6d68-wgqkx, so the workload layer is healthy and the break is at the address layer. endpoints/shippingservice is '<none>' while its Service exists: DescribeResource(service shippingservice) shows 'Selector: app=shippingservice,env=production', 'IP: 10.68.64.58', 'Port: gr

