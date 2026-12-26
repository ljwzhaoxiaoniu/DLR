# 评测明细 · train-ticket/startup — cloudopsbench

> 本家族已跑 **24/24** 题：JRA ✅24 ❌0 ｜ 证据链全闭 23 ｜ token 中位 235,892 ｜ 生成 2026-12-26T13:01:00.164Z
> 总账（覆盖度 / 汇总 / 索引）见 [../DETAIL.md](../DETAIL.md)；口径与列义同总账。

## 逐题校验表

| 案例 | CA | FA | JRA | MC | EOC | ECR | EE | steps | tokens | RAR | inv | 轮次 | 备注 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1](#case-1) | 1 | 1 | 1 | 0.75 | 0 | 0 | 0.3077 | 14 | 213,353 | 0 | 0 | 1226_1045_tsm-v2-b3 | 结果对·链未闭 |
| [2](#case-2) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 295,899 | 0 | 0 | 1226_1126_tsm-v2-b30 | 全对·链闭 |
| [3](#case-3) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3125 | 17 | 251,868 | 0 | 0 | 1226_1146_tsm-v2-b45 | 全对·链闭 |
| [4](#case-4) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 317,091 | 0 | 0 | 1226_1149_tsm-v2-b47 | 全对·链闭 |
| [5](#case-5) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4167 | 13 | 233,676 | 0 | 0 | 1226_1151_tsm-v2-b49 | 全对·链闭 |
| [6](#case-6) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 16 | 213,320 | 0 | 0 | 1226_1155_tsm-v2-b52 | 全对·链闭 |
| [7](#case-7) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 16 | 267,263 | 0 | 0 | 1226_1158_tsm-v2-b54 | 全对·链闭 |
| [8](#case-8) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 243,926 | 0 | 0 | 1226_1202_tsm-v2-b57 | 全对·链闭 |
| [9](#case-9) | 1 | 1 | 1 | 1 | 1 | 1 | 0.375 | 17 | 272,786 | 0 | 0 | 1226_1204_tsm-v2-b59 | 全对·链闭 |
| [10](#case-10) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4167 | 13 | 213,644 | 0 | 0 | 1226_1050_tsm-v2-b6 | 全对·链闭 |
| [11](#case-11) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4615 | 14 | 230,536 | 0 | 0 | 1226_1055_tsm-v2-b9 | 全对·链闭 |
| [12](#case-12) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 234,810 | 0 | 0 | 1226_1057_tsm-v2-b11 | 全对·链闭 |
| [13](#case-13) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3846 | 14 | 215,427 | 0 | 0 | 1226_1100_tsm-v2-b13 | 全对·链闭 |
| [14](#case-14) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3846 | 14 | 239,818 | 0 | 0 | 1226_1105_tsm-v2-b16 | 全对·链闭 |
| [15](#case-15) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 16 | 235,892 | 0 | 0 | 1226_1107_tsm-v2-b18 | 全对·链闭 |
| [16](#case-16) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 16 | 228,900 | 0 | 0 | 1226_1112_tsm-v2-b21 | 全对·链闭 |
| [17](#case-17) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 16 | 232,152 | 0 | 0 | 1226_1115_tsm-v2-b23 | 全对·链闭 |
| [18](#case-18) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 241,949 | 0 | 0 | 1226_1118_tsm-v2-b25 | 全对·链闭 |
| [19](#case-19) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3846 | 14 | 152,467 | 0 | 0 | 1226_1122_tsm-v2-b28 | 全对·链闭 |
| [20](#case-20) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3125 | 17 | 249,252 | 0 | 0 | 1226_1130_tsm-v2-b33 | 全对·链闭 |
| [21](#case-21) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4615 | 14 | 233,919 | 0 | 0 | 1226_1132_tsm-v2-b35 | 全对·链闭 |
| [22](#case-22) | 1 | 1 | 1 | 1 | 1 | 1 | 0.5 | 13 | 332,250 | 0 | 0 | 1226_1135_tsm-v2-b37 | 全对·链闭 |
| [23](#case-23) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3571 | 15 | 240,530 | 0 | 0 | 1226_1139_tsm-v2-b40 | 全对·链闭 |
| [24](#case-24) | 1 | 1 | 1 | 1 | 1 | 1 | 0.375 | 17 | 218,804 | 0 | 0 | 1226_1142_tsm-v2-b42 | 全对·链闭 |

## 证据正文

### case-1

- **结论**：`app/ts-assurance-service` + `missing_secret_binding` ｜ 标签 `app/ts-assurance-service` + `missing_secret_binding`（✓ 逐字命中）
- **流程**：MC 0.75 · EOC 0 · ECR 0 · EE 0.3077 · steps 14 · tokens 213,353
- **raw 日志**：[results/1226_1045_tsm-v2-b3/raw/1226_1045_trainticket-startup-1](../results/1226_1045_tsm-v2-b3/raw/1226_1045_trainticket-startup-1/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side: single alert on ts-assurance-service (GET /api/v1/assuranceservice/assurances/types, 85x HTTPError 503); Service ts-assurance-service declares port 18888 and CheckServiceConnectivity to ts-assurance-service:18888 fails from worker-01/worker-02/worker-03 (Connection Failed); GetErrorLogs shows the container 'is waiting to start: CreateContainerConfigError'. Object layer: pod ts-assurance-service-f84b798d-h2tkp is Pending with PodScheduled=True on worker-01, container State Waiting Reason CreateContainerConfigError, Ready=False, RestartCount=0, image already present; its Events carr

### case-2

- **结论**：`app/ts-auth-service` + `missing_secret_binding` ｜ 标签 `app/ts-auth-service` + `missing_secret_binding`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 295,899
- **raw 日志**：[results/1226_1126_tsm-v2-b30/raw/1226_1126_trainticket-startup-2](../results/1226_1126_tsm-v2-b30/raw/1226_1126_trainticket-startup-2/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alert points at ts-auth-service login 503 (370 occurrences, HTTPError 503). Pod listing shows the single outlier ts-auth-service-796f849c7c-6gkj9 0/1 CreateContainerConfigError (all other 46 pods 1/1 Running). GetErrorLogs(ts-auth-service): container is waiting to start: CreateContainerConfigError. CheckServiceConnectivity on the Service-declared port 12340 from worker-01/02/03 all Connection Failed. Pod describe: State Waiting Reason CreateContainerConfigError, Restart Count 0, Environment Variables from ts-auth-mysql1 Secret Optional false; pod Events: Warning Failed (x12 over 4m57s) kubelet

### case-3

- **结论**：`app/ts-config-service` + `missing_secret_binding` ｜ 标签 `app/ts-config-service` + `missing_secret_binding`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3125 · steps 17 · tokens 251,868
- **raw 日志**：[results/1226_1146_tsm-v2-b45/raw/1226_1146_trainticket-startup-3](../results/1226_1146_tsm-v2-b45/raw/1226_1146_trainticket-startup-3/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: alert on entry service ts-preserve-service POST /api/v1/preserveservice/preserve -> HTTPError 500; GetErrorLogs(ts-preserve-service) shows 65x '[preserve][Step 3][Check tickets num][Search For Trip Detail Information error][TripId: G1236, message: getTickets failed]' with root cause HttpServerErrorException 500 on /api/v1/travelservice/trip_detail; ts-travel-service logs show 500 on /api/v1/seatservice/seats/left_tickets from ts-seat-service, and ts-seat-service calls ts-config-service (L1 relation + GetServiceDependencies). Workload scan: single outlier pod ts-config-service-5cc

### case-4

- **结论**：`app/ts-consign-service` + `missing_secret_binding` ｜ 标签 `app/ts-consign-service` + `missing_secret_binding`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 317,091
- **raw 日志**：[results/1226_1149_tsm-v2-b47/raw/1226_1149_trainticket-startup-4](../results/1226_1149_tsm-v2-b47/raw/1226_1149_trainticket-startup-4/)（ndjson / mcp.jsonl / meta）
- **摘要**：Outlier pod ts-consign-service-855b6bfd98-gsh82 is 0/1 in CreateContainerConfigError (pod sheet: State Waiting/Reason CreateContainerConfigError, Ready False, 'Environment Variables from: ts-consign-mysql2 Secret Optional: false'). Mechanism event: kubelet 'Warning Failed (x12 over 4m58s) Error: secret "ts-consign-mysql2" not found', also bound in the namespace events surface to that pod. Config closure: Deployment ts-consign-service declares envFrom.secretRef.name=ts-consign-mysql2, while the Secret actually present is ts-consign-mysql; direct read returns 'Error from server (NotFound): secre

### case-5

- **结论**：`app/ts-contacts-service` + `missing_secret_binding` ｜ 标签 `app/ts-contacts-service` + `missing_secret_binding`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4167 · steps 13 · tokens 233,676
- **raw 日志**：[results/1226_1151_tsm-v2-b49/raw/1226_1151_trainticket-startup-5](../results/1226_1151_tsm-v2-b49/raw/1226_1151_trainticket-startup-5/)（ndjson / mcp.jsonl / meta）
- **摘要**：Alerts point at ts-contacts-service (GET /api/v1/contactservice/contacts/account/{userId}, 92x HTTPError('503 Server Error')) with ts-preserve-service 500s as downstream symptom. Pod listing shows the single outlier ts-contacts-service-5cbbccffcb-gn4qm 0/1 CreateContainerConfigError, and its error log says container 'ts-contacts-service' is waiting to start: CreateContainerConfigError. Pod sheet gives the mechanism event: Warning Failed (x12) kubelet 'Error: secret "ts-contacts-mysql" not found', with env vars from secretRef ts-contacts-mysql (Optional: false). GetAppYAML(ts-contacts-service) 

### case-6

- **结论**：`app/ts-delivery-service` + `missing_secret_binding` ｜ 标签 `app/ts-delivery-service` + `missing_secret_binding`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 16 · tokens 213,320
- **raw 日志**：[results/1226_1155_tsm-v2-b52/raw/1226_1155_trainticket-startup-6](../results/1226_1155_tsm-v2-b52/raw/1226_1155_trainticket-startup-6/)（ndjson / mcp.jsonl / meta）
- **摘要**：Earliest divergence is on the ts-delivery-service workload: pod ts-delivery-service-78fc79dcf6-dpqs5 is 0/1 CreateContainerConfigError while all other train-ticket workloads are 1/1 Running. Connectivity probe to the Service's own declared port (ts-delivery-service:18808) fails from all three nodes, and GetErrorLogs reports the container 'is waiting to start: CreateContainerConfigError'. The mechanism event in the pod sheet (and in the namespace events surface) is: Warning Failed 2m50s (x12 over 4m59s) kubelet - Error: secret ts-delivery-mysql not found. GetAppYAML(ts-delivery-service) shows e

### case-7

- **结论**：`app/ts-food-delivery-service` + `missing_secret_binding` ｜ 标签 `app/ts-food-delivery-service` + `missing_secret_binding`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 16 · tokens 267,263
- **raw 日志**：[results/1226_1158_tsm-v2-b54/raw/1226_1158_trainticket-startup-7](../results/1226_1158_tsm-v2-b54/raw/1226_1158_trainticket-startup-7/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod ts-food-delivery-service-bdcf5577f-v4x6f is 0/1 with Status Pending and container State Waiting/Reason CreateContainerConfigError while Restart Count is 0; its Events show repeated kubelet failures (x12 over 4m59s): 'Error: secret ts-food-delivery-mysq1 not found', while Scheduling and Image Pull succeeded (worker-01, image already present). The namespace events surface confirms the same Warning Failed line for that pod as the only active workload failure. The config the mechanism points at closes the case: GetAppYAML(ts-food-delivery-service) sets envFrom.secretRef.name to ts-food-deliver

### case-8

- **结论**：`app/ts-food-service` + `missing_secret_binding` ｜ 标签 `app/ts-food-service` + `missing_secret_binding`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 243,926
- **raw 日志**：[results/1226_1202_tsm-v2-b57/raw/1226_1202_trainticket-startup-8](../results/1226_1202_tsm-v2-b57/raw/1226_1202_trainticket-startup-8/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry-side signal: alerts report 503 (x70) and 500 on POST /api/v1/preserveservice/preserve from ts-preserve-service; GetErrorLogs(ts-preserve-service) shows 56x '[preserve][Step 3][Check tickets num][Search For Trip Detail Information error] ... message: getTickets failed' and 8x 'java.lang.IllegalArgumentException: Service Instance cannot be null' (a downstream callee has no running instance). Pod listing shows exactly one outlier: ts-food-service-6b7777876d-2h6dc 0/1 CreateContainerConfigError (all other 45 pods 1/1 Running, so no node/quota class). Its own sheet: State Waiting Reason Creat

### case-9

- **结论**：`app/ts-notification-service` + `missing_secret_binding` ｜ 标签 `app/ts-notification-service` + `missing_secret_binding`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.375 · steps 17 · tokens 272,786
- **raw 日志**：[results/1226_1204_tsm-v2-b59/raw/1226_1204_trainticket-startup-9](../results/1226_1204_tsm-v2-b59/raw/1226_1204_trainticket-startup-9/)（ndjson / mcp.jsonl / meta）
- **摘要**：Inventory outlier: pod ts-notification-service-5fd4cd4dcd-2vbnx is 0/1 CreateContainerConfigError while all other train-ticket workloads are 1/1 Running. Signal side: CheckServiceConnectivity(ts-notification-service, 17853 - the port its Service declares) returns 'Connection Failed' from worker-01, worker-02 and worker-03; GetErrorLogs(ts-notification-service) returns 'container "ts-notification-service" in pod "ts-notification-service-5fd4cd4dcd-2vbnx" is waiting to start: CreateContainerConfigError'. Workload: Deployment ts-notification-service Available=False (MinimumReplicasUnavailable, un

### case-10

- **结论**：`app/ts-order-other-service` + `missing_secret_binding` ｜ 标签 `app/ts-order-other-service` + `missing_secret_binding`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4167 · steps 13 · tokens 213,644
- **raw 日志**：[results/1226_1050_tsm-v2-b6/raw/1226_1050_trainticket-startup-10](../results/1226_1050_tsm-v2-b6/raw/1226_1050_trainticket-startup-10/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod ts-order-other-service-5fdd56f7f9-r5kch is the only outlier in the namespace: 0/1 CreateContainerConfigError with kubelet events 'Error: secret "ts-order-other-mysql1" not found' (x12), while scheduling succeeded (Scheduled -> worker-02) and the image is already present, so neither scheduling nor image pull is the fault. GetAppYAML(ts-order-other-service) shows envFrom.secretRef.name=ts-order-other-mysql1, but the secrets listing contains only 'ts-order-other-mysql' (the name embedded in the same app YAML) and no 'ts-order-other-mysql1', confirming a dangling Secret reference. Because the 

### case-11

- **结论**：`app/ts-order-service` + `missing_secret_binding` ｜ 标签 `app/ts-order-service` + `missing_secret_binding`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4615 · steps 14 · tokens 230,536
- **raw 日志**：[results/1226_1055_tsm-v2-b9/raw/1226_1055_trainticket-startup-11](../results/1226_1055_tsm-v2-b9/raw/1226_1055_trainticket-startup-11/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 exact playbook followed (complaint side -> workload -> events -> config). Symptom side: alert names entry_service ts-order-service with HTTPError('503 Server Error') on /api/v1/orderservice/order/refresh; GetErrorLogs(ts-order-service) returns the single error: 'Error from server (BadRequest): container "ts-order-service" in pod "ts-order-service-6c6b786d8-kqmpg" is waiting to start: CreateContainerConfigError'. Workload scan: this is the ONLY outlier out of 40+ workloads - pod ts-order-service-6c6b786d8-kqmpg 0/1 CreateContainerConfigError, while all other pods (incl. ts-order-other-servic

### case-12

- **结论**：`app/ts-payment-service` + `missing_secret_binding` ｜ 标签 `app/ts-payment-service` + `missing_secret_binding`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 234,810
- **raw 日志**：[results/1226_1057_tsm-v2-b11/raw/1226_1057_trainticket-startup-12](../results/1226_1057_tsm-v2-b11/raw/1226_1057_trainticket-startup-12/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side: ts-gateway-service has no error logs; its downstream caller ts-inside-payment-service repeatedly logs 'IllegalArgumentException: Service Instance cannot be null' (null callee instance). Connectivity probe on the Service's own declared port (ts-payment-service:19001) failed from worker-01/02/03. Pod listing shows the single outlier ts-payment-service-57597f9bb4-zmzsz 0/1 CreateContainerConfigError. Pod detail: State Waiting / Reason CreateContainerConfigError, Events 'Warning Failed 2m54s (x12 over 5m2s) kubelet Error: secret "ts-payment-mysql2" not found' (pod is Scheduled on work

### case-13

- **结论**：`app/ts-price-service` + `missing_secret_binding` ｜ 标签 `app/ts-price-service` + `missing_secret_binding`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3846 · steps 14 · tokens 215,427
- **raw 日志**：[results/1226_1100_tsm-v2-b13/raw/1226_1100_trainticket-startup-13](../results/1226_1100_tsm-v2-b13/raw/1226_1100_trainticket-startup-13/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod ts-price-service-755858595b-6ztwg is 0/1 with STATUS CreateContainerConfigError; its own Events carry 'Warning Failed ... Error: secret "ts-price-mysql" not found' (x12), and the namespace events surface repeats 'Warning Failed pod/ts-price-service-755858595b-6ztwg Error: secret "ts-price-mysql" not found'. GetAppYAML(ts-price-service) shows envFrom: secretRef name ts-price-mysql (Optional: false), while the secrets listing in train-ticket contains every peer ts-*-mysql secret but no ts-price-mysql at all. Consequently the Service endpoints for ts-price-service are empty (no ready pod), so

### case-14

- **结论**：`app/ts-security-service` + `missing_secret_binding` ｜ 标签 `app/ts-security-service` + `missing_secret_binding`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3846 · steps 14 · tokens 239,818
- **raw 日志**：[results/1226_1105_tsm-v2-b16/raw/1226_1105_trainticket-startup-14](../results/1226_1105_tsm-v2-b16/raw/1226_1105_trainticket-startup-14/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod ts-security-service-59cb94797b-t5w8x is 0/1 in CreateContainerConfigError (State: Waiting, Reason: CreateContainerConfigError); kubelet events: "Warning Failed 3m (x12 over 5m5s) kubelet Error: secret \"ts-security-mysql\" not found", while the image is already present and PodScheduled=True. The namespace events surface repeats the same Warning on pod/ts-security-service-59cb94797b-t5w8x. GetAppYAML(ts-security-service) shows envFrom: secretRef name ts-security-mysql (Optional: false, used for MySQL credentials/env), but GetResources(secrets, ns=train-ticket) contains no ts-security-mysql 

### case-15

- **结论**：`app/ts-station-food-service` + `missing_secret_binding` ｜ 标签 `app/ts-station-food-service` + `missing_secret_binding`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 16 · tokens 235,892
- **raw 日志**：[results/1226_1107_tsm-v2-b18/raw/1226_1107_trainticket-startup-15](../results/1226_1107_tsm-v2-b18/raw/1226_1107_trainticket-startup-15/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod listing shows a single outlier: ts-station-food-service-d7d77b769-46xcs 0/1 CreateContainerConfigError (all other 47 pods 1/1 Running). Signal side: GetErrorLogs(ts-station-food-service) reports 'container is waiting to start: CreateContainerConfigError', and CheckServiceConnectivity(ts-station-food-service:18855, the port declared by its Service) fails from worker-01/02/03; alerts show HTTP 500. Pod detail: PodScheduled=True, image already present, State Waiting Reason CreateContainerConfigError with envFrom 'Environment Variables from: ts-station-food-mysql1 Secret Optional: false'. Mech

### case-16

- **结论**：`app/ts-station-service` + `missing_secret_binding` ｜ 标签 `app/ts-station-service` + `missing_secret_binding`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 16 · tokens 228,900
- **raw 日志**：[results/1226_1112_tsm-v2-b21/raw/1226_1112_trainticket-startup-16](../results/1226_1112_tsm-v2-b21/raw/1226_1112_trainticket-startup-16/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry signal: alert on ts-preserve-service (POST /api/v1/preserveservice/preserve, 61x HTTP 500); its error log shows 500 from downstream /api/v1/travelservice/trip_detail and 'getTickets failed', ts-travel-service shows 500 from /api/v1/basicservice/basic/travel, and ts-basic-service's only error pattern is 'java.lang.IllegalArgumentException: Service Instance cannot be null' (64x) - i.e. ts-station-service has no usable instance in discovery. TCP probe to ts-station-service:12345 (its declared Service port) fails from worker-01/worker-02/worker-03. Workload scan shows exactly one outlier pod

### case-17

- **结论**：`app/ts-ticket-office-service` + `missing_secret_binding` ｜ 标签 `app/ts-ticket-office-service` + `missing_secret_binding`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 16 · tokens 232,152
- **raw 日志**：[results/1226_1115_tsm-v2-b23/raw/1226_1115_trainticket-startup-17](../results/1226_1115_tsm-v2-b23/raw/1226_1115_trainticket-startup-17/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing shows the single outlier ts-ticket-office-service-5b479ccdf6-9727s 0/1 CreateContainerConfigError while all 47 peers are 1/1 Running. Complaint side confirmed the victim: ts-ticket-office-service Service (port 16108 -> targetPort 16108, selector app=ts-ticket-office-service) has EMPTY endpoints and CheckServiceConnectivity on 16108 failed from worker-01, worker-02 and worker-03. Pod detail gives the mechanism: container state Waiting, Reason CreateContainerConfigError, Container ID empty, and pod Events: "Warning Failed 2m53s (x12 over 5m5s) kubelet Error: secret \"ts-ticket-offic

### case-18

- **结论**：`app/ts-train-food-service` + `missing_secret_binding` ｜ 标签 `app/ts-train-food-service` + `missing_secret_binding`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 241,949
- **raw 日志**：[results/1226_1118_tsm-v2-b25/raw/1226_1118_trainticket-startup-18](../results/1226_1118_tsm-v2-b25/raw/1226_1118_trainticket-startup-18/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: ts-gateway-service has no error logs; the pods inventory shows exactly one outlier row: ts-train-food-service-57684b5b44-kbhjt 0/1 CreateContainerConfigError (0 restarts), all other services 1/1 Running. The Service ts-train-food-service declares port/targetPort 19999 with selector app=ts-train-food-service but its endpoints list is EMPTY, and a connectivity probe on the Service's own declared port 19999 fails from worker-01/worker-02/worker-03. The direct caller ts-food-service emits 64 errors 'java.lang.IllegalArgumentException: Service Instance cannot be null' (a symptom of th

### case-19

- **结论**：`app/ts-train-service` + `missing_secret_binding` ｜ 标签 `app/ts-train-service` + `missing_secret_binding`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3846 · steps 14 · tokens 152,467
- **raw 日志**：[results/1226_1122_tsm-v2-b28/raw/1226_1122_trainticket-startup-19](../results/1226_1122_tsm-v2-b28/raw/1226_1122_trainticket-startup-19/)（ndjson / mcp.jsonl / meta）
- **摘要**：Only one workload outlier in train-ticket: pod ts-train-service-68845fd764-6xwgp is 0/1 CreateContainerConfigError (Status Pending, State Waiting). Signal side confirms unreachability: CheckServiceConnectivity on the Service-declared port 14567 fails from worker-01/02/03 and GetResources(endpoints, ts-train-service) shows an empty ENDPOINTS list. Pod sheet mechanism event: kubelet 'Warning Failed ... Error: secret "ts-train-mysql" not found' (recurring x12, and also on the previous pod ...-qvqcb); image is already present on machine so this is not an image-pull failure, and PodScheduled=True s

### case-20

- **结论**：`app/ts-travel2-service` + `missing_secret_binding` ｜ 标签 `app/ts-travel2-service` + `missing_secret_binding`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3125 · steps 17 · tokens 249,252
- **raw 日志**：[results/1226_1130_tsm-v2-b33/raw/1226_1130_trainticket-startup-20](../results/1226_1130_tsm-v2-b33/raw/1226_1130_trainticket-startup-20/)（ndjson / mcp.jsonl / meta）
- **摘要**：Inventory outlier: only pod ts-travel2-service-c6bb89b56-cgz7b is 0/1 in CreateContainerConfigError (Deployment ts-travel2-service 0/1 AVAILABLE); all other pods are 1/1 Running. Signal side: CheckServiceConnectivity on the Service's own declared port 16346 fails from worker-01/02/03 ('Connection Failed'), the only unreachable target. Pod sheet gives the mechanism: kubelet event 'Warning Failed ... Error: secret "ts-travel2-mysql" not found' (x12) while Scheduled/Pulled are Normal (so not scheduling, not image). Config: GetAppYAML(ts-travel2-service) shows envFrom secretRef name ts-travel2-mys

### case-21

- **结论**：`app/ts-travel-service` + `missing_secret_binding` ｜ 标签 `app/ts-travel-service` + `missing_secret_binding`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4615 · steps 14 · tokens 233,919
- **raw 日志**：[results/1226_1132_tsm-v2-b35/raw/1226_1132_trainticket-startup-21](../results/1226_1132_tsm-v2-b35/raw/1226_1132_trainticket-startup-21/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side: alerts show 503/500s and ts-preserve-service error logs report java.lang.IllegalArgumentException: Service Instance cannot be null (93x) on POST /api/v1/preserveservice/preserve; ts-travel-service is a downstream callee of ts-preserve-service (GetServiceDependencies). Workload: single outlier pod ts-travel-service-5fb5fb5d6-vzx7t is 0/1 CreateContainerConfigError on worker-01. Mechanism event: kubelet Warning Failed (x12) Error: secret ts-travel-mysql not found; image already present and pod scheduled, ruling out image-pull and scheduling classes. Config closure: Deployment ts-tra

### case-22

- **结论**：`app/ts-user-service` + `missing_secret_binding` ｜ 标签 `app/ts-user-service` + `missing_secret_binding`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.5 · steps 13 · tokens 332,250
- **raw 日志**：[results/1226_1135_tsm-v2-b37/raw/1226_1135_trainticket-startup-22](../results/1226_1135_tsm-v2-b37/raw/1226_1135_trainticket-startup-22/)（ndjson / mcp.jsonl / meta）
- **摘要**：Namespace train-ticket: the only outlier pod is ts-user-service-6bd575b698-dxnl8 (0/1, CreateContainerConfigError, 0 restarts) on worker-01. Complaint side: alert entry_service ts-preserve-service returns HTTP 500 on POST /api/v1/preserveservice/preserve; its GetErrorLogs shows 55x 'getTickets failed' plus 'Request processing failed; nested exception is java.lang.IllegalArgumentException: Service Instance cannot be null' - a downstream callee symptom, and ts-preserve-service -> ts-user-service is a confirmed call edge. Pod sheet: State Waiting / Reason CreateContainerConfigError, PodScheduled=

### case-23

- **结论**：`app/ts-voucher-service` + `missing_secret_binding` ｜ 标签 `app/ts-voucher-service` + `missing_secret_binding`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3571 · steps 15 · tokens 240,530
- **raw 日志**：[results/1226_1139_tsm-v2-b40/raw/1226_1139_trainticket-startup-23](../results/1226_1139_tsm-v2-b40/raw/1226_1139_trainticket-startup-23/)（ndjson / mcp.jsonl / meta）
- **摘要**：Namespace train-ticket pods listing shows a single outlier: ts-voucher-service-65795cb488-qv8tf 0/1 CreateContainerConfigError (all other 46 pods Running/READY). Service ts-voucher-service declares port 16101 with selector app=ts-voucher-service; its endpoints object is empty and CheckServiceConnectivity on the declared port 16101 fails from worker-01/02/03 - confirming partial service unreachability on this service. Pod detail shows State Waiting / Reason CreateContainerConfigError, Ready False, Scheduled to worker-03, controlled by ReplicaSet ts-voucher-service-65795cb488 (deployment has 1 d

### case-24

- **结论**：`app/ts-wait-order-service` + `missing_secret_binding` ｜ 标签 `app/ts-wait-order-service` + `missing_secret_binding`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.375 · steps 17 · tokens 218,804
- **raw 日志**：[results/1226_1142_tsm-v2-b42/raw/1226_1142_trainticket-startup-24](../results/1226_1142_tsm-v2-b42/raw/1226_1142_trainticket-startup-24/)（ndjson / mcp.jsonl / meta）
- **摘要**：pods 清单唯一离群行为 ts-wait-order-service-66bf698774-2ddx4（0/1, CreateContainerConfigError, worker-01, Scheduled 成功）。Pod 详情 Events 逐字: Warning Failed (x12) kubelet Error: secret "ts-wait-order-mysql" not found；命名空间 events 面同样出现该 Warning。GetAppYAML(ts-wait-order-service) 的 Deployment envFrom 引用 secretRef name=ts-wait-order-mysql（Optional: false），而实查 GetResources(secrets, name=ts-wait-order-mysql) 返回 NotFound；secrets 清单中实际存在的同义对象名是 ts-waitorder-mysql（Opaque, DATA 5）——命名不一致。命名空间无任何 ResourceQuota 对象（quota 分支排除），受害服务的 Service 对象缺失属背景。镜像已 present（非镜像拉取类故障），容器因引用 Secret 缺失无法创建，副本可用 0/1，导致该业务经 ts-gateway-se

