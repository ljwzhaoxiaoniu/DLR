# 评测明细 · boutique/startup — cloudopsbench

> 本家族已跑 **62/62** 题：JRA ✅61 ❌1 ｜ 证据链全闭 62 ｜ token 中位 130,799 ｜ 生成 2026-12-26T07:24:07.028Z
> 总账（覆盖度 / 汇总 / 索引）见 [../DETAIL.md](../DETAIL.md)；口径与列义同总账。

## 逐题校验表

| 案例 | CA | FA | JRA | MC | EOC | ECR | EE | steps | tokens | RAR | inv | 轮次 | 备注 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [1](#case-1) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3077 | 14 | 145,046 | 0 | 0 | 1226_1042_tsm-v2-b1 | 全对·链闭 |
| [2](#case-2) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 13 | 140,048 | 0 | 0 | 1226_1124_tsm-v2-b29 | 全对·链闭 |
| [3](#case-3) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 182,540 | 0 | 0 | 1226_1159_tsm-v2-b55 | 全对·链闭 |
| [4](#case-4) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 10 | 109,236 | 0 | 0 | 1226_1232_tsm-v2-b79 | 全对·链闭 |
| [5](#case-5) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 130,809 | 0 | 0 | 1226_1306_tsm-v2-b99 | 全对·链闭 |
| [6](#case-6) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 143,646 | 0 | 0 | 1226_1322_tsm-v2-b112 | 全对·链闭 |
| [7](#case-7) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 110,947 | 0 | 0 | 1226_1327_tsm-v2-b116 | 全对·链闭 |
| [8](#case-8) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2857 | 15 | 130,624 | 0 | 0 | 1226_1328_tsm-v2-b117 | 全对·链闭 |
| [9](#case-9) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 129,361 | 0 | 0 | 1226_1329_tsm-v2-b118 | 全对·链闭 |
| [10](#case-10) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 130,799 | 0 | 0 | 1226_1046_tsm-v2-b4 | 全对·链闭 |
| [11](#case-11) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 122,896 | 0 | 0 | 1226_1051_tsm-v2-b7 | 全对·链闭 |
| [12](#case-12) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 108,871 | 0 | 0 | 1226_1055_tsm-v2-b9 | 全对·链闭 |
| [13](#case-13) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 110,871 | 0 | 0 | 1226_1059_tsm-v2-b12 | 全对·链闭 |
| [14](#case-14) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 170,653 | 0 | 0 | 1226_1101_tsm-v2-b14 | 全对·链闭 |
| [15](#case-15) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 110,193 | 0 | 0 | 1226_1106_tsm-v2-b17 | 全对·链闭 |
| [16](#case-16) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 131,055 | 0 | 0 | 1226_1109_tsm-v2-b19 | 全对·链闭 |
| [17](#case-17) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4286 | 8 | 41,924 | 0 | 0 | 1226_1112_tsm-v2-b21 | 全对·链闭 |
| [18](#case-18) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 131,053 | 0 | 0 | 1226_1116_tsm-v2-b24 | 全对·链闭 |
| [19](#case-19) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 108,887 | 0 | 0 | 1226_1119_tsm-v2-b26 | 全对·链闭 |
| [20](#case-20) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 128,585 | 0 | 0 | 1226_1127_tsm-v2-b31 | 全对·链闭 |
| [21](#case-21) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 128,331 | 0 | 0 | 1226_1130_tsm-v2-b33 | 全对·链闭 |
| [22](#case-22) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 151,069 | 0 | 0 | 1226_1134_tsm-v2-b36 | 全对·链闭 |
| [23](#case-23) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 10 | 106,045 | 0 | 0 | 1226_1137_tsm-v2-b38 | 全对·链闭 |
| [24](#case-24) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 11 | 106,767 | 0 | 0 | 1226_1141_tsm-v2-b41 | 全对·链闭 |
| [25](#case-25) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 11 | 107,542 | 0 | 0 | 1226_1144_tsm-v2-b43 | 全对·链闭 |
| [26](#case-26) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 128,572 | 0 | 0 | 1226_1146_tsm-v2-b45 | 全对·链闭 |
| [27](#case-27) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2667 | 16 | 144,964 | 0 | 0 | 1226_1150_tsm-v2-b48 | 全对·链闭 |
| [28](#case-28) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 10 | 177,868 | 0 | 0 | 1226_1153_tsm-v2-b50 | 全对·链闭 |
| [29](#case-29) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 11 | 107,667 | 0 | 0 | 1226_1157_tsm-v2-b53 | 全对·链闭 |
| [30](#case-30) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 10 | 107,248 | 0 | 0 | 1226_1202_tsm-v2-b57 | 全对·链闭 |
| [31](#case-31) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 130,326 | 0 | 0 | 1226_1206_tsm-v2-b60 | 全对·链闭 |
| [32](#case-32) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 10 | 106,772 | 0 | 0 | 1226_1209_tsm-v2-b62 | 全对·链闭 |
| [33](#case-33) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 130,367 | 0 | 0 | 1226_1211_tsm-v2-b64 | 全对·链闭 |
| [34](#case-34) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 110,225 | 0 | 0 | 1226_1214_tsm-v2-b66 | 全对·链闭 |
| [35](#case-35) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 204,243 | 0 | 0 | 1226_1218_tsm-v2-b69 | 全对·链闭 |
| [36](#case-36) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2667 | 16 | 171,697 | 0 | 0 | 1226_1220_tsm-v2-b71 | 全对·链闭 |
| [37](#case-37) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 128,090 | 0 | 0 | 1226_1223_tsm-v2-b73 | 全对·链闭 |
| [38](#case-38) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2857 | 15 | 128,619 | 0 | 0 | 1226_1226_tsm-v2-b75 | 全对·链闭 |
| [39](#case-39) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 108,291 | 0 | 0 | 1226_1228_tsm-v2-b77 | 全对·链闭 |
| [40](#case-40) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3333 | 13 | 130,952 | 0 | 0 | 1226_1235_tsm-v2-b81 | 全对·链闭 |
| [41](#case-41) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 131,625 | 0 | 0 | 1226_1239_tsm-v2-b83 | 全对·链闭 |
| [42](#case-42) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3077 | 14 | 175,486 | 0 | 0 | 1226_1242_tsm-v2-b85 | 全对·链闭 |
| [43](#case-43) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 174,867 | 0 | 0 | 1226_1245_tsm-v2-b87 | 全对·链闭 |
| [44](#case-44) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2 | 16 | 157,227 | 0 | 0 | 1226_1249_tsm-v2-b89 | 全对·链闭 |
| [45](#case-45) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2857 | 15 | 131,344 | 0 | 0 | 1226_1250_tsm-v2-b90 | 全对·链闭 |
| [46](#case-46) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 105,999 | 0 | 0 | 1226_1253_tsm-v2-b92 | 全对·链闭 |
| [47](#case-47) | 1 | 0 | 0 | 1 | 1 | 1 | 0.2727 | 12 | 79,447 | 0 | 0 | 1226_1256_tsm-v2-b94 | 未命中 |
| [48](#case-48) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 154,884 | 0 | 0 | 1226_1258_tsm-v2-b95 | 全对·链闭 |
| [49](#case-49) | 1 | 1 | 1 | 1 | 1 | 1 | 0.1875 | 17 | 149,686 | 0 | 0 | 1226_1303_tsm-v2-b97 | 全对·链闭 |
| [50](#case-50) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2 | 16 | 132,246 | 0 | 0 | 1226_1307_tsm-v2-b100 | 全对·链闭 |
| [51](#case-51) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3636 | 12 | 156,998 | 0 | 0 | 1226_1310_tsm-v2-b102 | 全对·链闭 |
| [52](#case-52) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 17 | 131,856 | 0 | 0 | 1226_1311_tsm-v2-b103 | 全对·链闭 |
| [53](#case-53) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 151,768 | 0 | 0 | 1226_1312_tsm-v2-b104 | 全对·链闭 |
| [54](#case-54) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 151,829 | 0 | 0 | 1226_1313_tsm-v2-b105 | 全对·链闭 |
| [55](#case-55) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2727 | 12 | 128,585 | 0 | 0 | 1226_1315_tsm-v2-b107 | 全对·链闭 |
| [56](#case-56) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2308 | 14 | 111,155 | 0 | 0 | 1226_1317_tsm-v2-b108 | 全对·链闭 |
| [57](#case-57) | 1 | 1 | 1 | 1 | 1 | 1 | 0.3 | 11 | 108,576 | 0 | 0 | 1226_1318_tsm-v2-b109 | 全对·链闭 |
| [58](#case-58) | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 131,929 | 0 | 0 | 1226_1319_tsm-v2-b110 | 全对·链闭 |
| [59](#case-59) | 1 | 1 | 1 | 1 | 1 | 1 | 0.2143 | 15 | 130,219 | 0 | 0 | 1226_1321_tsm-v2-b111 | 全对·链闭 |
| [60](#case-60) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4167 | 13 | 151,542 | 0 | 0 | 1226_1323_tsm-v2-b113 | 全对·链闭 |
| [61](#case-61) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4286 | 15 | 155,105 | 0 | 0 | 1226_1324_tsm-v2-b114 | 全对·链闭 |
| [62](#case-62) | 1 | 1 | 1 | 1 | 1 | 1 | 0.4167 | 13 | 153,171 | 0 | 0 | 1226_1325_tsm-v2-b115 | 全对·链闭 |

## 证据正文

### case-1

- **结论**：`app/adservice` + `image_registry_dns_failure` ｜ 标签 `app/adservice` + `image_registry_dns_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3077 · steps 14 · tokens 145,046
- **raw 日志**：[results/1226_1042_tsm-v2-b1/raw/1226_1043_boutique-startup-1](../results/1226_1042_tsm-v2-b1/raw/1226_1043_boutique-startup-1/)（ndjson / mcp.jsonl / meta）
- **摘要**：Namespace boutique pods listing shows a single outlier: adservice-7b5ff9bbd7-r2s5r 0/1 ErrImagePull (all other 10 services 1/1 Running). Complaint side: adservice Service declares port 9555/TCP but its endpoints list is empty and the connectivity probe on 9555 returned 'Connection Failed'; frontend (caller, edge frontend->adservice) error logs contain no adservice call errors, confirming the service never came up rather than a runtime call failure. Mechanism event on pod/adservice-7b5ff9bbd7-r2s5r: kubelet 'Failed to pull image "ghost-registry.example.net/google-samples/microservices-demo/adse

### case-2

- **结论**：`app/cartservice` + `image_registry_dns_failure` ｜ 标签 `app/cartservice` + `image_registry_dns_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 13 · tokens 140,048
- **raw 日志**：[results/1226_1124_tsm-v2-b29/raw/1226_1124_boutique-startup-2](../results/1226_1124_tsm-v2-b29/raw/1226_1124_boutique-startup-2/)（ndjson / mcp.jsonl / meta）
- **摘要**：pods listing outlier: cartservice-59798f66d6-87776 0/1 ImagePullBackOff on worker-02 (all other boutique pods 1/1 Running). Complaint side: CheckServiceConnectivity(cartservice, 7070 on its Service-declared port) returned Connection Failed and endpoints/cartservice has no addresses; frontend error logs show only GCE metadata noise. Pod events (and namespace events) give the mechanism verbatim: 'Failed to pull image "ghost-registry.example.net/google-samples/microservices-demo/cartservice:v0.10.3": failed to do request: Head "https://ghost-registry.example.net/v2/google-samples/microservices-de

### case-3

- **结论**：`app/checkoutservice` + `image_registry_dns_failure` ｜ 标签 `app/checkoutservice` + `image_registry_dns_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 182,540
- **raw 日志**：[results/1226_1159_tsm-v2-b55/raw/1226_1159_boutique-startup-3](../results/1226_1159_tsm-v2-b55/raw/1226_1159_boutique-startup-3/)（ndjson / mcp.jsonl / meta）
- **摘要**：Partial unreachability traced to checkoutservice. Pod listing outlier: checkoutservice-7bbc84d447-gfr6r 0/1 ErrImagePull while the other 10 boutique pods are 1/1 Running. Complaint side confirms: GetResources(endpoints, name=checkoutservice) returns an EMPTY endpoints list, CheckServiceConnectivity(checkoutservice, 5050) = 'Connection Failed', deployment app=checkoutservice shows READY 0/1 AVAILABLE 0. Pod detail: State Waiting Reason ErrImagePull, Container ID empty; Events: 'Warning Failed 16s (x2) kubelet Failed to pull image "ghost-registry.example.net/google-samples/microservices-demo/che

### case-4

- **结论**：`app/frontend` + `image_registry_dns_failure` ｜ 标签 `app/frontend` + `image_registry_dns_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 10 · tokens 109,236
- **raw 日志**：[results/1226_1232_tsm-v2-b79/raw/1226_1232_boutique-startup-4](../results/1226_1232_tsm-v2-b79/raw/1226_1232_boutique-startup-4/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry-caller frontend error log: container 'server' in pod 'frontend-7968b59db9-zs7zp' is waiting to start: image can't be pulled. Pods listing: only outlier is frontend-7968b59db9-zs7zp 0/1 ErrImagePull (all other 10 boutique pods 1/1 Running). Pod Events: Failed to pull image 'ghost-registry.example.net/google-samples/microservices-demo/frontend:v0.10.3' ... failed to do request: Head 'https://ghost-registry.example.net/v2/.../manifests/v0.10.3': dial tcp: lookup ghost-registry.example.net on 127.0.0.53:53: no such host, then Error: ErrImagePull / ImagePullBackOff. Per image-pull reading, th

### case-5

- **结论**：`app/productcatalogservice` + `image_registry_dns_failure` ｜ 标签 `app/productcatalogservice` + `image_registry_dns_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 130,809
- **raw 日志**：[results/1226_1306_tsm-v2-b99/raw/1226_1306_boutique-startup-5](../results/1226_1306_tsm-v2-b99/raw/1226_1306_boutique-startup-5/)（ndjson / mcp.jsonl / meta）
- **摘要**：Only outlier pod: productcatalogservice-67655fb89c-jmg58 0/1 ErrImagePull (all other 10 pods 1/1 Running). Service productcatalogservice declares port 3550/TCP; CheckServiceConnectivity(productcatalogservice:3550) = Connection Failed and endpoints/productcatalogservice has no addresses (no ready backend). Pod sheet: State Waiting, Reason ErrImagePull, Restart Count 0, Ready False, image 'ghost-registry.example.net/google-samples/microservices-demo/productcatalogservice:v0.10.3'; Warning event: Failed to pull image: failed to do request: Head https://ghost-registry.example.net/v2/.../manifests/

### case-6

- **结论**：`app/redis-cart` + `image_registry_dns_failure` ｜ 标签 `app/redis-cart` + `image_registry_dns_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 143,646
- **raw 日志**：[results/1226_1322_tsm-v2-b112/raw/1226_1322_boutique-startup-6](../results/1226_1322_tsm-v2-b112/raw/1226_1322_boutique-startup-6/)（ndjson / mcp.jsonl / meta）
- **摘要**：Outlier row in boutique pods: redis-cart-7cfcd8578b-pbb9c 0/1 ErrImagePull (node worker-03), while all 10 peer pods are 1/1 Running. Caller side is clean (cartservice has no error logs; frontend errors are benign GCE metadata noise), and the redis-cart Service (ClusterIP 10.68.51.0, port 6379/TCP, selector app=redis-cart exists) has EMPTY endpoints -> zero ready backends = availability disruption. Pod sheet mechanism event: Warning Failed - Failed to pull image "ghost-registry.example.net/redis:alpine": failed to resolve reference ... Head "https://ghost-registry.example.net/v2/redis/manifests

### case-7

- **结论**：`app/checkoutservice` + `image_registry_dns_failure` ｜ 标签 `app/checkoutservice` + `image_registry_dns_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 110,947
- **raw 日志**：[results/1226_1327_tsm-v2-b116/raw/1226_1327_boutique-startup-7](../results/1226_1327_tsm-v2-b116/raw/1226_1327_boutique-startup-7/)（ndjson / mcp.jsonl / meta）
- **摘要**：Inventory scan of namespace boutique shows 10/11 pods 1/1 Running and one outlier: checkoutservice-69985d5ddf-sfx79 0/1 ErrImagePull (node worker-01). Complaint side confirms the outage: frontend error logs are only benign GCE-metadata noise, CheckServiceConnectivity on the Service-declared port checkoutservice:5050 returns 'Connection Failed', and endpoints/checkoutservice has an empty ENDPOINTS column (no ready backend). The pod's own Events give the mechanism verbatim: 'Failed to pull image "internal-registry.corp.local/google-samples/microservices-demo/checkoutservice:v0.10.3": ... Head "h

### case-8

- **结论**：`app/currencyservice` + `image_registry_dns_failure` ｜ 标签 `app/currencyservice` + `image_registry_dns_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2857 · steps 15 · tokens 130,624
- **raw 日志**：[results/1226_1328_tsm-v2-b117/raw/1226_1328_boutique-startup-8](../results/1226_1328_tsm-v2-b117/raw/1226_1328_boutique-startup-8/)（ndjson / mcp.jsonl / meta）
- **摘要**：boutique 中仅 currencyservice 离群：pods 清单显示 currencyservice-749887fc48-j2mpn 为 0/1 ErrImagePull（其余 10 个服务均 1/1 Running）；按 Service 声明的端口 7000 探测连通性返回 'Connection Failed'，且 endpoints/currencyservice 的 ENDPOINTS 列为空，确认服务侧不可达（可用性中断）。Pod 详情：Status Pending、State Waiting Reason ErrImagePull、Ready False，Node worker-01 且事件中有 Normal Scheduled，说明调度成功、失败发生在容器创建阶段。Pod 事件原文给出机制：Failed to pull image 'corp-registry.internal/google-samples/microservices-demo/currencyservice:v0.10.3': failed to do request: Head 'https://corp-registry.internal/v2/.../manifests/v0.10.3': dial tcp: lookup corp-registry.internal on 12

### case-9

- **结论**：`app/emailservice` + `image_registry_dns_failure` ｜ 标签 `app/emailservice` + `image_registry_dns_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 129,361
- **raw 日志**：[results/1226_1329_tsm-v2-b118/raw/1226_1329_boutique-startup-9](../results/1226_1329_tsm-v2-b118/raw/1226_1329_boutique-startup-9/)（ndjson / mcp.jsonl / meta）
- **摘要**：Partial unreachability traces to emailservice only: its Service has no endpoints (EMAILSERVICE ENDPOINTS empty) and CheckServiceConnectivity(emailservice, port 5000, declared by the Service spec) returns Connection Failed, while the other 10 boutique pods are 1/1 Running. The pods listing shows the outlier emailservice-7f65596fc8-dvm5r 0/1 with STATUS ErrImagePull; the pod detail shows State Waiting, Reason ErrImagePull on node worker-03. Its Events give the mechanism verbatim: 'Failed to pull image "corp-registry.internal/microservices-demo/emailservice:v0.10.3": ... Head "https://corp-regist

### case-10

- **结论**：`app/frontend` + `image_registry_dns_failure` ｜ 标签 `app/frontend` + `image_registry_dns_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 130,799
- **raw 日志**：[results/1226_1046_tsm-v2-b4/raw/1226_1046_boutique-startup-10](../results/1226_1046_tsm-v2-b4/raw/1226_1046_boutique-startup-10/)（ndjson / mcp.jsonl / meta）
- **摘要**：所有 10 个其他 Pod 均 1/1 Running，唯独 frontend-6b6f5c6d86-82br7 为 0/1 ErrImagePull；Service frontend（port 80 -> targetPort 8080）的 endpoints 为空，frontend 错误日志为 'container server in pod frontend-6b6f5c6d86-82br7 is waiting to start: trying and failing to pull image'。Pod 详情中的 kubelet 事件给出机制原文：'Failed to pull image corp-registry.internal/google-samples/microservices-demo/frontend:v0.10.3: failed to do request: Head https://corp-registry.internal/v2/.../manifests/v0.10.3: dial tcp: lookup corp-registry.internal on 127.0.0.53:53: no such host'，随后 ErrImagePull / ImagePullBackOff。失败阶段是 registry 主机名解析（请求从未到达 re

### case-11

- **结论**：`app/paymentservice` + `image_registry_dns_failure` ｜ 标签 `app/paymentservice` + `image_registry_dns_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 122,896
- **raw 日志**：[results/1226_1051_tsm-v2-b7/raw/1226_1051_boutique-startup-11](../results/1226_1051_tsm-v2-b7/raw/1226_1051_boutique-startup-11/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod listing shows a single outlier: paymentservice-77758b64c-57ph2 READY 0/1 STATUS ImagePullBackOff on worker-01 (all other 10 pods 1/1 Running, RESTARTS 0). Pod detail (Controlled By ReplicaSet/paymentservice-77758b64c) shows container 'server' State Waiting Reason ErrImagePull with empty Image ID, and Events: 'Failed to pull image "internal-registry.corp.local/google-samples/microservices-demo/paymentservice:v0.10.3": ... failed to do request: Head "https://internal-registry.corp.local/v2/google-samples/microservices-demo/paymentservice/manifests/v0.10.3": dial tcp: lookup internal-registry

### case-12

- **结论**：`app/productcatalogservice` + `image_registry_dns_failure` ｜ 标签 `app/productcatalogservice` + `image_registry_dns_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 108,871
- **raw 日志**：[results/1226_1055_tsm-v2-b9/raw/1226_1055_boutique-startup-12](../results/1226_1055_tsm-v2-b9/raw/1226_1055_boutique-startup-12/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing shows a single outlier: productcatalogservice-54fc885f7f-49hkh 0/1 ErrImagePull on worker-01 (all other boutique pods 1/1 Running, 0 restarts). Complaint side: frontend error logs contain only GCE metadata noise (no causal trail); CheckServiceConnectivity(productcatalogservice, port 3550 as declared by its Service) returns 'Connection Failed' and GetResources(endpoints, productcatalogservice) shows empty ENDPOINTS, confirming caller-side unreachability. Pod describe gives the mechanism at the image-pull DNS stage: 'Failed to pull image "corp-registry.internal/productcatalogservice

### case-13

- **结论**：`app/shippingservice` + `image_registry_dns_failure` ｜ 标签 `app/shippingservice` + `image_registry_dns_failure`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 110,871
- **raw 日志**：[results/1226_1059_tsm-v2-b12/raw/1226_1059_boutique-startup-13](../results/1226_1059_tsm-v2-b12/raw/1226_1059_boutique-startup-13/)（ndjson / mcp.jsonl / meta）
- **摘要**：In namespace boutique, the only outlier pod is shippingservice-7465494576-gzcwz (0/1 ErrImagePull on worker-03; all other 10 pods are 1/1 Running with 0 restarts). The pod is Scheduled (PodScheduled=True, Initialized=True), so scheduling/admission is healthy and the break is in image pulling. Its Events show the kubelet failed at the registry lookup stage: 'Failed to pull image corp-registry.internal/google-samples/microservices-demo/shippingservice:v0.10.3: failed to do request: Head https://corp-registry.internal/v2/.../manifests/v0.10.3: dial tcp: lookup corp-registry.internal on 127.0.0.53

### case-14

- **结论**：`app/adservice` + `incorrect_image_reference` ｜ 标签 `app/adservice` + `incorrect_image_reference`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 170,653
- **raw 日志**：[results/1226_1101_tsm-v2-b14/raw/1226_1101_boutique-startup-14](../results/1226_1101_tsm-v2-b14/raw/1226_1101_boutique-startup-14/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom 'Partial Service Unreachability': only adservice is unreachable — pods listing shows the single outlier adservice-84b8c87d54-fhrvj 0/1 ErrImagePull while all other 10 boutique pods are 1/1 Running. Service-side reachability: adservice ClusterIP 10.68.164.51 declares port 9555/TCP and its ENDPOINTS object is empty (no ready pod), so frontend's call edge frontend -> adservice fails. Pod detail: Status Pending, container State Waiting Reason ErrImagePull, PodScheduled True (so not a scheduling/taint/quota class). Mechanism event verbatim: 'Failed to pull image "us-central1-docker.pkg.dev/

### case-15

- **结论**：`app/currencyservice` + `incorrect_image_reference` ｜ 标签 `app/currencyservice` + `incorrect_image_reference`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 110,193
- **raw 日志**：[results/1226_1106_tsm-v2-b17/raw/1226_1106_boutique-startup-15](../results/1226_1106_tsm-v2-b17/raw/1226_1106_boutique-startup-15/)（ndjson / mcp.jsonl / meta）
- **摘要**：All boutique pods are Running 1/1 except currencyservice-f9bc5fbdc-5bwxg, which is 0/1 ImagePullBackOff on worker-03. DescribeResource(pod) shows Status Pending, container State Waiting/Reason ImagePullBackOff, Restart Count 0, PodScheduled=True and Initialized=True (so this is not a scheduling/quota/ServiceAccount problem), and the mechanism event: 'Failed to pull image "us-central1-docker.pkg.dev/google-samples/microservices-demo/currencyservice:v0.10.33": rpc error: code = NotFound desc = failed to pull and unpack image ...: failed to resolve reference ...: not found' plus 'Error: ErrImageP

### case-16

- **结论**：`app/emailservice` + `incorrect_image_reference` ｜ 标签 `app/emailservice` + `incorrect_image_reference`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 131,055
- **raw 日志**：[results/1226_1109_tsm-v2-b19/raw/1226_1109_boutique-startup-16](../results/1226_1109_tsm-v2-b19/raw/1226_1109_boutique-startup-16/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod listing outlier: emailservice-85cf669ff7-r9vtk 0/1 ErrImagePull (all other 10 pods 1/1 Running). Signal side: Service emailservice declares 5000/TCP but endpoints/emailservice is empty, and CheckServiceConnectivity(emailservice,5000) returned 'Connection Failed'. Pod sheet mechanism event: 'Failed to pull image "us-central1-docker.pkg.dev/google-samples/microservices-demo/emailservice:v0.10.33": rpc error: code = NotFound desc = failed to pull and unpack image ...: failed to resolve reference ...: not found', followed by 'Error: ErrImagePull' and 'BackOff'/'ImagePullBackOff'; container Sta

### case-17

- **结论**：`app/frontend` + `incorrect_image_reference` ｜ 标签 `app/frontend` + `incorrect_image_reference`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4286 · steps 8 · tokens 41,924
- **raw 日志**：[results/1226_1112_tsm-v2-b21/raw/1226_1112_boutique-startup-17](../results/1226_1112_tsm-v2-b21/raw/1226_1112_boutique-startup-17/)（ndjson / mcp.jsonl / meta）
- **摘要**：In namespace boutique, 10 of 11 workloads are Running; the single outlier is pod frontend-f86d57544-9gsst which is 0/1 READY in ImagePullBackOff on worker-03. DescribeResource shows the container 'server' State Waiting with Reason ErrImagePull and kubelet events: 'Failed to pull image "us-central1-docker.pkg.dev/google-samples/microservices-demo/frontend:v0.10.3x": rpc error: code = NotFound desc = ... failed to resolve reference "...frontend:v0.10.3x": ...frontend:v0.10.3x: not found', followed by 'Error: ErrImagePull' and 'Error: ImagePullBackOff'. GetAppYAML(frontend) confirms the Deploymen

### case-18

- **结论**：`app/productcatalogservice` + `incorrect_image_reference` ｜ 标签 `app/productcatalogservice` + `incorrect_image_reference`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 131,053
- **raw 日志**：[results/1226_1116_tsm-v2-b24/raw/1226_1116_boutique-startup-18](../results/1226_1116_tsm-v2-b24/raw/1226_1116_boutique-startup-18/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing shows 10/11 boutique pods 1/1 Running with one outlier: productcatalogservice-77b9f6655f-g54pr 0/1 ImagePullBackOff on worker-03. Pod describe: pod was scheduled OK ("Successfully assigned boutique/productcatalogservice-77b9f6655f-g54pr to worker-03") but container state is Waiting/ImagePullBackOff with event "Failed to pull image \"us-central1-docker.pkg.dev/google-samples/microservices-demo/productcatalogservice:v0.10.33\": rpc error: code = NotFound desc = failed to pull and unpack image ... failed to resolve reference ...: not found" and "Error: ErrImagePull". The failure occu

### case-19

- **结论**：`app/recommendationservice` + `incorrect_image_reference` ｜ 标签 `app/recommendationservice` + `incorrect_image_reference`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 108,887
- **raw 日志**：[results/1226_1119_tsm-v2-b26/raw/1226_1119_boutique-startup-19](../results/1226_1119_tsm-v2-b26/raw/1226_1119_boutique-startup-19/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry-side reachability: Service recommendationservice declares port 8080 (targetPort 8080, selector app=recommendationservice matches pod labels), its Endpoints list is empty and CheckServiceConnectivity(recommendationservice, 8080) returned 'Connection Failed'. Workload scan: only outlier in boutique is pod recommendationservice-6f4d5b7797-27652, READY 0/1, STATUS ErrImagePull (all other pods 1/1 Running). Pod detail: PodScheduled=True on worker-01, PodReadyToStartContainers=True, but container 'server' State=Waiting Reason=ErrImagePull with empty Container ID (never started). Mechanism even

### case-20

- **结论**：`app/redis-cart` + `incorrect_image_reference` ｜ 标签 `app/redis-cart` + `incorrect_image_reference`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 128,585
- **raw 日志**：[results/1226_1127_tsm-v2-b31/raw/1226_1127_boutique-startup-20](../results/1226_1127_tsm-v2-b31/raw/1226_1127_boutique-startup-20/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom 'Partial Service Unreachability.' in boutique: frontend error logs show no downstream call failures, and the pod inventory isolates exactly one outlier — redis-cart-5449b7fcb4-zs6j6 is 0/1 ImagePullBackOff while the other 10 pods are 1/1 Running with 0 restarts. The pod detail shows Status Pending, container redis Waiting with Reason ImagePullBackOff, Image redis:alpinee, PodScheduled=True (so this is not a scheduling class), and the Events section records the mechanism verbatim: 'Failed to pull image "redis:alpinee": failed to pull and unpack image "docker.io/library/redis:alpinee": f

### case-21

- **结论**：`app/currencyservice` + `incorrect_image_reference` ｜ 标签 `app/currencyservice` + `incorrect_image_reference`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 128,331
- **raw 日志**：[results/1226_1130_tsm-v2-b33/raw/1226_1130_boutique-startup-21](../results/1226_1130_tsm-v2-b33/raw/1226_1130_boutique-startup-21/)（ndjson / mcp.jsonl / meta）
- **摘要**：Only outlier in boutique: pod currencyservice-7c7bd666d4-5jzs6 is 0/1 ErrImagePull while all other 10 pods are 1/1 Running. Service currencyservice declares port 7000/TCP but its endpoints object is empty; CheckServiceConnectivity(currencyservice, 7000) returned 'Connection Failed', explaining partial unreachability from frontend/checkoutservice. Pod sheet shows Status Pending, PodScheduled True on worker-03, container State Waiting/Reason ErrImagePull, image 'us-central1-docker.pkg.dev/google-samples/microservices-demo/currencyservice:v0.10.999'. Mechanism event: Warning Failed ... Failed to 

### case-22

- **结论**：`app/emailservice` + `incorrect_image_reference` ｜ 标签 `app/emailservice` + `incorrect_image_reference`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 151,069
- **raw 日志**：[results/1226_1134_tsm-v2-b36/raw/1226_1134_boutique-startup-22](../results/1226_1134_tsm-v2-b36/raw/1226_1134_boutique-startup-22/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod inventory outlier: emailservice-845967bc5c-tkgs9 is 0/1 with STATUS ErrImagePull (all other 10 boutique pods are 1/1 Running). Complaint side confirms the availability break: emailservice Service declares port 5000/TCP but its ENDPOINTS are empty, and a connectivity probe to emailservice:5000 returns 'Connection Failed'; frontend error logs are benign GCE metadata noise and checkoutservice has no errors. The pod sheet's Events give the mechanism verbatim: 'Failed to pull image "us-central1-docker.pkg.dev/google-samples/microservices-demo/emailservice:v0.99.9": rpc error: code = NotFound de

### case-23

- **结论**：`app/frontend` + `incorrect_image_reference` ｜ 标签 `app/frontend` + `incorrect_image_reference`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 10 · tokens 106,045
- **raw 日志**：[results/1226_1137_tsm-v2-b38/raw/1226_1137_boutique-startup-23](../results/1226_1137_tsm-v2-b38/raw/1226_1137_boutique-startup-23/)（ndjson / mcp.jsonl / meta）
- **摘要**：Complaint side: frontend error log shows 'container "server" in pod "frontend-5f87c65786-gpl9k" is waiting to start: image can't be pulled' (error ratio 1.0). Pod inventory outlier: frontend-5f87c65786-gpl9k 0/1 ErrImagePull on worker-03, while all other 10 boutique pods are 1/1 Running (hence 'partial' unreachability). Pod Events: 'Normal Scheduled ... assigned to worker-03', then 'Warning Failed ... Failed to pull image "us-central1-docker.pkg.dev/google-samples/microservices-demo/frontend:v0.10.999": ... failed to resolve reference ... : not found', followed by 'Error: ErrImagePull' and 'Er

### case-24

- **结论**：`app/paymentservice` + `incorrect_image_reference` ｜ 标签 `app/paymentservice` + `incorrect_image_reference`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 11 · tokens 106,767
- **raw 日志**：[results/1226_1141_tsm-v2-b41/raw/1226_1141_boutique-startup-24](../results/1226_1141_tsm-v2-b41/raw/1226_1141_boutique-startup-24/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing shows a single outlier: paymentservice-fd7bf684d-9zf2b 0/1 ImagePullBackOff (all other 10 boutique pods 1/1 Running), matching the 'partial' symptom. Pod detail carries the mechanism: 'Failed to pull image "us-central1-docker.pkg.dev/google-samples/microservices-demo/paymentservice:v0.10.999": rpc error: code = NotFound desc = ... failed to resolve reference ... not found' followed by 'Error: ErrImagePull' and 'Error: ImagePullBackOff'; the pod was scheduled fine (PodScheduled True, Node worker-03) so it is not a scheduling/SA/volume case. Per the image-pull reading the failure st

### case-25

- **结论**：`app/productcatalogservice` + `incorrect_image_reference` ｜ 标签 `app/productcatalogservice` + `incorrect_image_reference`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 11 · tokens 107,542
- **raw 日志**：[results/1226_1144_tsm-v2-b43/raw/1226_1144_boutique-startup-25](../results/1226_1144_tsm-v2-b43/raw/1226_1144_boutique-startup-25/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod inventory in boutique shows a single outlier: productcatalogservice-6bcf695fc8-jksfd 0/1 ImagePullBackOff (all other pods 1/1 Running). The pod's own events give the failing stage verbatim: 'Failed to pull image "us-central1-docker.pkg.dev/google-samples/microservices-demo/productcatalogservice:v0.10.999": rpc error: code = NotFound desc = failed to resolve reference ... : not found', followed by 'Error: ErrImagePull', 'Back-off pulling image' and 'Error: ImagePullBackOff'; container State Waiting/Reason ErrImagePull, Restart Count 0, PodScheduled True. Per the L2 image-pull reading this i

### case-26

- **结论**：`app/recommendationservice` + `incorrect_image_reference` ｜ 标签 `app/recommendationservice` + `incorrect_image_reference`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 128,572
- **raw 日志**：[results/1226_1146_tsm-v2-b45/raw/1226_1146_boutique-startup-26](../results/1226_1146_tsm-v2-b45/raw/1226_1146_boutique-startup-26/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing in boutique shows a single outlier: recommendationservice-575dc57964-m94kz 0/1 ErrImagePull (all other 10 pods 1/1 Running). The Service recommendationservice declares port 8080/TCP but its endpoints object is empty (no serving pod), explaining the partial unreachability of the recommendations path from frontend. DescribeResource(pod) Events: 'Failed to pull image "us-central1-docker.pkg.dev/google-samples/microservices-demo/recommendationservice:v0.10.999": rpc error: code = NotFound desc = failed to resolve reference "...:v0.10.999": not found' -> 'Error: ErrImagePull' -> 'Error

### case-27

- **结论**：`app/shippingservice` + `incorrect_image_reference` ｜ 标签 `app/shippingservice` + `incorrect_image_reference`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2667 · steps 16 · tokens 144,964
- **raw 日志**：[results/1226_1150_tsm-v2-b48/raw/1226_1150_boutique-startup-27](../results/1226_1150_tsm-v2-b48/raw/1226_1150_boutique-startup-27/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing in boutique shows a single outlier: shippingservice-7bd784d444-fz7w4 0/1 ErrImagePull (all other 10 pods 1/1 Running, 0 restarts). Signal side for the victim: Service shippingservice declares port 50051/TCP, CheckServiceConnectivity(shippingservice,50051) => 'Connection Failed' and GetResources(endpoints, shippingservice) shows an empty ENDPOINTS list (no ready address), explaining the partial unreachability. Pod detail shows PodScheduled=True (not a scheduling fault) with container state Waiting/Reason ErrImagePull and Image 'us-central1-docker.pkg.dev/google-samples/microservice

### case-28

- **结论**：`app/adservice` + `incorrect_image_reference` ｜ 标签 `app/adservice` + `incorrect_image_reference`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 10 · tokens 177,868
- **raw 日志**：[results/1226_1153_tsm-v2-b50/raw/1226_1153_boutique-startup-28](../results/1226_1153_tsm-v2-b50/raw/1226_1153_boutique-startup-28/)（ndjson / mcp.jsonl / meta）
- **摘要**：L3 exact playbook followed (signal first: frontend error log only carries GCE-metadata noise; pods inventory shows the single outlier row 'adservice-d8d4f4857-4jdhp 0/1 ErrImagePull 172.20.3.52 worker-03', all other 10 pods 1/1 Running). Anchored on adservice and re-queried L1 state_model_query(adservice, boutique), then read the pod sheet: Events show 'Failed to pull image us-central1-docker.pkg.dev/google-samples/microservices-demo/adservic:v0.10.3: rpc error: code = NotFound desc = failed to resolve reference ...: not found' plus 'Error: ErrImagePull' and 'Error: ImagePullBackOff', containe

### case-29

- **结论**：`app/cartservice` + `incorrect_image_reference` ｜ 标签 `app/cartservice` + `incorrect_image_reference`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 11 · tokens 107,667
- **raw 日志**：[results/1226_1157_tsm-v2-b53/raw/1226_1157_boutique-startup-29](../results/1226_1157_tsm-v2-b53/raw/1226_1157_boutique-startup-29/)（ndjson / mcp.jsonl / meta）
- **摘要**：boutique 命名空间 pods 清单唯一离群行：cartservice-6674f577f-l6z26 为 0/1 ImagePullBackOff（其余 10 个 Pod 均 1/1 Running、0 重启），锚定 app=cartservice。endpoints/cartservice 的 ENDPOINTS 列为空，确认服务无后端可用（与 Service Availability Disruption 吻合）。DescribeResource(pod) 事件：Warning Failed "Failed to pull image \"us-central1-docker.pkg.dev/google-samples/microservices-demo/cartservcie:v0.10.3\": rpc error: code = NotFound desc = ... failed to resolve reference ...: not found" 与 Error: ErrImagePull / Reason: ImagePullBackOff，Container ID 为空、PodScheduled True（排除调度/taint/容量类）；故障发生在 registry 的 manifest 查询阶段（NotFound），既非 lookup/dial 

### case-30

- **结论**：`app/checkoutservice` + `incorrect_image_reference` ｜ 标签 `app/checkoutservice` + `incorrect_image_reference`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 10 · tokens 107,248
- **raw 日志**：[results/1226_1202_tsm-v2-b57/raw/1226_1202_boutique-startup-30](../results/1226_1202_tsm-v2-b57/raw/1226_1202_boutique-startup-30/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing in namespace boutique shows a single outlier: checkoutservice-5cf79c94b8-fbcmx 0/1 ErrImagePull (all other 10 boutique pods are 1/1 Running), so the checkout serving pod never became Ready and the checkoutservice endpoint is drained. The pod's own Events show: Failed to pull image "us-central1-docker.pkg.dev/google-samples/microservices-demo/checkoutservcie:v0.10.3": failed to resolve reference "...checkoutservcie:v0.10.3": not found, followed by Error: ErrImagePull and Error: ImagePullBackOff. Scheduling succeeded (Scheduled / PodScheduled True) and ServiceAccount checkpointservi

### case-31

- **结论**：`app/currencyservice` + `incorrect_image_reference` ｜ 标签 `app/currencyservice` + `incorrect_image_reference`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 130,326
- **raw 日志**：[results/1226_1206_tsm-v2-b60/raw/1226_1206_boutique-startup-31](../results/1226_1206_tsm-v2-b60/raw/1226_1206_boutique-startup-31/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing shows a single outlier: currencyservice-b68d5576c-gbl9k is 0/1 ErrImagePull (all other 10 boutique pods are 1/1 Running, 0 restarts). Service-side signal: currencyservice Service declares port 7000/TCP but its Endpoints list is EMPTY and CheckServiceConnectivity(currencyservice, 7000) returns 'Connection Failed'; frontend's GetErrorLogs contains only benign GCE metadata noise (no currencyservice call errors), so reachability is lost at the backend, not in caller code. Pod sheet: Status Pending, container State Waiting/Reason ErrImagePull, Container ID empty (container never create

### case-32

- **结论**：`app/frontend` + `incorrect_image_reference` ｜ 标签 `app/frontend` + `incorrect_image_reference`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 10 · tokens 106,772
- **raw 日志**：[results/1226_1209_tsm-v2-b62/raw/1226_1209_boutique-startup-32](../results/1226_1209_tsm-v2-b62/raw/1226_1209_boutique-startup-32/)（ndjson / mcp.jsonl / meta）
- **摘要**：Namespace boutique has exactly one outlier pod among 11: frontend-57b59b9fcb-2xxwt is 0/1 in ErrImagePull (all other 10 pods 1/1 Running), so the frontend Service has no ready backend and service availability is disrupted. The entry caller's error log matches: 'Error from server (BadRequest): container "server" in pod "frontend-57b59b9fcb-2xxwt" is waiting to start: image can't be pulled'. The pod's own Events rule out scheduling: 'Normal Scheduled Successfully assigned boutique/frontend-57b59b9fcb-2xxwt to worker-01', then 'Warning Failed Failed to pull image "us-central1-docker.pkg.dev/googl

### case-33

- **结论**：`app/recommendationservice` + `incorrect_image_reference` ｜ 标签 `app/recommendationservice` + `incorrect_image_reference`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 130,367
- **raw 日志**：[results/1226_1211_tsm-v2-b64/raw/1226_1211_boutique-startup-33](../results/1226_1211_tsm-v2-b64/raw/1226_1211_boutique-startup-33/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom 'Partial Service Unreachability' lands on recommendationservice: pods listing shows all pods Running 1/1 except recommendationservice-85f884c789-bdwls (0/1 ErrImagePull), deployment recommendationservice READY 0/1 AVAILABLE 0. Reachability surface confirms the outage: Service recommendationservice declares 8080/TCP, its endpoints object is empty, and CheckServiceConnectivity(recommendationservice, 8080, boutique) returns 'Connection Failed'. The pod sheet binds the mechanism: 'Warning Failed ... Failed to pull image "us-central1-docker.pkg.dev/google-samples/microservices-demo/recomend

### case-34

- **结论**：`app/redis-cart` + `incorrect_image_reference` ｜ 标签 `app/redis-cart` + `incorrect_image_reference`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 110,225
- **raw 日志**：[results/1226_1214_tsm-v2-b66/raw/1226_1214_boutique-startup-34](../results/1226_1214_tsm-v2-b66/raw/1226_1214_boutique-startup-34/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom 'Partial Service Unreachability.': pods listing shows the single outlier redis-cart-7966c4885c-ckxnh 0/1 ImagePullBackOff (all 10 other boutique pods 1/1 Running, 0 restarts). Redis-cart Service exists (ClusterIP 10.68.144.102, port 6379/TCP) but its ENDPOINTS column is empty, and CheckServiceConnectivity(redis-cart, 6379) returned 'Connection Failed' -> service name resolves but has no ready backend. Pod sheet: Status Pending, PodScheduled True, container 'redis' Waiting/Reason ImagePullBackOff with empty Container ID, PVC redis-cart-pvc mounted (not a scheduling/quota/PVC branch). Po

### case-35

- **结论**：`app/adservice` + `incorrect_image_reference` ｜ 标签 `app/adservice` + `incorrect_image_reference`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 204,243
- **raw 日志**：[results/1226_1218_tsm-v2-b69/raw/1226_1218_boutique-startup-35](../results/1226_1218_tsm-v2-b69/raw/1226_1218_boutique-startup-35/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: frontend error logs show only GCE metadata noise (no downstream call failure), so the pods inventory was the allowed entry; only outlier row is adservice-6c84558cdf-82zhm 0/1 ImagePullBackOff (all other 10 boutique pods 1/1 Running). Anchored reachability: Service adservice ClusterIP 10.68.17.222 port 9555/TCP with ENDPOINTS empty, and CheckServiceConnectivity(adservice, 9555) = Connection Failed. Pod sheet: Status Pending, container server State Waiting Reason ImagePullBackOff, Restart Count 0, node worker-03. Mechanism event (verbatim): Failed to pull image 'us-central1-docker.

### case-36

- **结论**：`app/cartservice` + `incorrect_image_reference` ｜ 标签 `app/cartservice` + `incorrect_image_reference`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2667 · steps 16 · tokens 171,697
- **raw 日志**：[results/1226_1220_tsm-v2-b71/raw/1226_1221_boutique-startup-36](../results/1226_1220_tsm-v2-b71/raw/1226_1221_boutique-startup-36/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod cartservice-667794f8fd-xt7sw is the only outlier in boutique: READY 0/1, STATUS ErrImagePull on worker-03 (deployment cartservice 0/1 AVAILABLE). Its Events show a Warning Failed row: failed to pull image 'us-central1-docker.pkg.dev/google-samples/microservices-demo/cartservice:v0.10.3_beta': rpc error: code = NotFound desc = failed to resolve reference ...: not found, followed by BackOff / ImagePullBackOff, container State Waiting Reason ErrImagePull. The rejection happens at the manifest/reference-resolution stage (not a lookup/dial/no-such-host and not a failed-to-authorize token error)

### case-37

- **结论**：`app/checkoutservice` + `incorrect_image_reference` ｜ 标签 `app/checkoutservice` + `incorrect_image_reference`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 128,090
- **raw 日志**：[results/1226_1223_tsm-v2-b73/raw/1226_1223_boutique-startup-37](../results/1226_1223_tsm-v2-b73/raw/1226_1223_boutique-startup-37/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing in boutique shows one outlier: checkoutservice-5b5b445b57-zq9zm 0/1 ErrImagePull (all 10 other pods 1/1 Running, 0 restarts). Caller-side reachability confirms the drain: CheckServiceConnectivity(checkoutservice, 5050, boutique) = 'Connection Failed' and endpoints/checkoutservice has empty ENDPOINTS (Service declares port 5050/TCP, selector app=checkoutservice). Pod detail: Status Pending, PodScheduled=True (scheduling OK), State Waiting Reason ErrImagePull; events read: 'Failed to pull image "us-central1-docker.pkg.dev/google-samples/microservices-demo/checkoutservice:v0.1O.3": r

### case-38

- **结论**：`app/emailservice` + `incorrect_image_reference` ｜ 标签 `app/emailservice` + `incorrect_image_reference`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2857 · steps 15 · tokens 128,619
- **raw 日志**：[results/1226_1226_tsm-v2-b75/raw/1226_1226_boutique-startup-38](../results/1226_1226_tsm-v2-b75/raw/1226_1226_boutique-startup-38/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod scan in boutique shows a single outlier: emailservice-74fd46b589-7w9d9 0/1 ImagePullBackOff on worker-01, all other services 1/1 Running with 0 restarts. Signal side confirms the reachability break on the Service's own declared port: Service emailservice declares 5000/TCP (targetPort 8080), its Endpoints list is empty, and CheckServiceConnectivity(emailservice, 5000) returns 'Connection Failed'; upstream caller checkoutservice has no error logs and GetAlerts reports no metric anomalies. Pod detail gives the mechanism verbatim: State Waiting, Reason ImagePullBackOff, Restart Count 0, PodSch

### case-39

- **结论**：`app/productcatalogservice` + `incorrect_image_reference` ｜ 标签 `app/productcatalogservice` + `incorrect_image_reference`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 108,291
- **raw 日志**：[results/1226_1228_tsm-v2-b77/raw/1226_1228_boutique-startup-39](../results/1226_1228_tsm-v2-b77/raw/1226_1228_boutique-startup-39/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod listing outlier: productcatalogservice-56d788b4bc-xslrd 0/1 READY, STATUS ErrImagePull (all other 10 boutique pods Running 1/1). Pod events from kubelet: 'Failed to pull image "us-central1-docker.pkg.dev/google-samples/microservices-demo/productcatalogservice:v0.1O.3": rpc error: code = NotFound desc = failed to resolve reference ...: not found', followed by 'Error: ErrImagePull' and 'Error: ImagePullBackOff'. The failure stage is the manifest request itself being rejected by the registry (reference resolution completed and returned not found, not a lookup/dial DNS error and not an auth/to

### case-40

- **结论**：`app/recommendationservice` + `incorrect_image_reference` ｜ 标签 `app/recommendationservice` + `incorrect_image_reference`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3333 · steps 13 · tokens 130,952
- **raw 日志**：[results/1226_1235_tsm-v2-b81/raw/1226_1235_boutique-startup-40](../results/1226_1235_tsm-v2-b81/raw/1226_1235_boutique-startup-40/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side: frontend error logs show no clean business error; recommendationservice's Service declares 8080/TCP but its Endpoints object is empty (no ready address), confirming caller-side unavailability. Workload pruning: the only outlier pod is recommendationservice-685d5cfc97-6br5n (0/1, ErrImagePull, Status Pending) while all 10 other pods are 1/1 Running. Pod sheet: PodScheduled True, Initialized True, node worker-01, container 'server' Waiting with Reason ErrImagePull; kubelet event reads: 'Failed to pull image "us-central1-docker.pkg.dev/google-samples/microservices-demo/recommendation

### case-41

- **结论**：`app/shippingservice` + `incorrect_image_reference` ｜ 标签 `app/shippingservice` + `incorrect_image_reference`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 131,625
- **raw 日志**：[results/1226_1239_tsm-v2-b83/raw/1226_1239_boutique-startup-41](../results/1226_1239_tsm-v2-b83/raw/1226_1239_boutique-startup-41/)（ndjson / mcp.jsonl / meta）
- **摘要**：Namespace boutique pods listing shows a single outlier: shippingservice-8f77849b9-d7h52 is 0/1 ErrImagePull while all other 10 pods are 1/1 Running with 0 restarts. Complaint side confirms impact: CheckServiceConnectivity(shippingservice, 50051) returns 'Connection Failed' and endpoints/shippingservice has no ready addresses (empty ENDPOINTS); frontend error logs are clean apart from unrelated GCE metadata noise. Pod detail: Scheduled to worker-03, PodScheduled=True, Restart Count=0, container server Waiting with Reason ErrImagePull, Image 'us-central1-docker.pkg.dev/google-samples/microservic

### case-42

- **结论**：`app/adservice` + `missing_image_pull_secret` ｜ 标签 `app/adservice` + `missing_image_pull_secret`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3077 · steps 14 · tokens 175,486
- **raw 日志**：[results/1226_1242_tsm-v2-b85/raw/1226_1242_boutique-startup-42](../results/1226_1242_tsm-v2-b85/raw/1226_1242_boutique-startup-42/)（ndjson / mcp.jsonl / meta）
- **摘要**：boutique namespace: only outlier in pod listing is adservice-57758fbfbc-pc7rt (0/1, ImagePullBackOff, Pending, RESTARTS 0); all other 10 services are 1/1 Running. Signal side: adservice Service declares port 9555/TCP, but its Endpoints object is empty and CheckServiceConnectivity(adservice,9555) returns 'Connection Failed' -> service availability disruption confirmed. Pod Events mechanism: 'Failed to pull image "ghcr.io/testuser177/adservice:v0.10.3": failed to pull and unpack image "ghcr.io/testuser177/adservice:v0.10.3": failed to resolve reference "ghcr.io/testuser177/adservice:v0.10.3": fa

### case-43

- **结论**：`app/checkoutservice` + `missing_image_pull_secret` ｜ 标签 `app/checkoutservice` + `missing_image_pull_secret`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 174,867
- **raw 日志**：[results/1226_1245_tsm-v2-b87/raw/1226_1246_boutique-startup-43](../results/1226_1245_tsm-v2-b87/raw/1226_1246_boutique-startup-43/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry scan of boutique pods showed a single outlier: checkoutservice-5bb6f6875-txw5q 0/1 with STATUS ImagePullBackOff (all other 10 pods 1/1 Running). Complaint side: GetErrorLogs(frontend) was clean (only benign GCE metadata noise), but the reachability surfaces confirmed the disruption -- endpoints/checkoutservice is EMPTY (Service declares ClusterIP 10.68.158.139, port 5050/TCP) and CheckServiceConnectivity(checkoutservice, 5050) returned 'Connection Failed'. Pod sheet: Status Pending, ContainersReady False, container server Waiting with Reason ImagePullBackOff. Mechanism event (image-pull 

### case-44

- **结论**：`app/currencyservice` + `missing_image_pull_secret` ｜ 标签 `app/currencyservice` + `missing_image_pull_secret`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2 · steps 16 · tokens 157,227
- **raw 日志**：[results/1226_1249_tsm-v2-b89/raw/1226_1249_boutique-startup-44](../results/1226_1249_tsm-v2-b89/raw/1226_1249_boutique-startup-44/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: frontend error logs carry only unrelated GCE metadata noise; the pods listing has exactly one outlier - currencyservice-58fc98f787-56n7k 0/1 ImagePullBackOff (all other 10 pods 1/1 Running). Anchored to app=currencyservice: GetResources(services,currencyservice) declares port 7000/TCP, GetResources(endpoints,currencyservice) shows empty ENDPOINTS and CheckServiceConnectivity(currencyservice,7000,boutique) returns 'Connection Failed' - the partial unreachability. DescribeResource(pod) shows Status Pending, PodScheduled True, containers not created (Container ID empty), State Waiti

### case-45

- **结论**：`app/emailservice` + `missing_image_pull_secret` ｜ 标签 `app/emailservice` + `missing_image_pull_secret`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2857 · steps 15 · tokens 131,344
- **raw 日志**：[results/1226_1250_tsm-v2-b90/raw/1226_1250_boutique-startup-45](../results/1226_1250_tsm-v2-b90/raw/1226_1250_boutique-startup-45/)（ndjson / mcp.jsonl / meta）
- **摘要**：boutique pod listing shows the single outlier emailservice-6b89575c-jttr4 as 0/1 ErrImagePull (RESTARTS 0) while all 10 peer pods are 1/1 Running. On the complaint side, CheckServiceConnectivity(emailservice, 5000) returns 'Connection Failed' on the port the Service object itself declares (port 5000 -> targetPort 8080), and GetResources(endpoints, emailservice) shows an empty ENDPOINTS column, so callers such as checkoutservice have no ready backend (frontend error logs contain only GCE metadata noise; checkoutservice has no error logs). DescribeResource(pod emailservice-6b89575c-jttr4) shows 

### case-46

- **结论**：`app/frontend` + `missing_image_pull_secret` ｜ 标签 `app/frontend` + `missing_image_pull_secret`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 105,999
- **raw 日志**：[results/1226_1253_tsm-v2-b92/raw/1226_1253_boutique-startup-46](../results/1226_1253_tsm-v2-b92/raw/1226_1253_boutique-startup-46/)（ndjson / mcp.jsonl / meta）
- **摘要**：Complaint side: GetErrorLogs(frontend) returns 1/1 error: container "server" in pod "frontend-5cb85b46cc-5fxvx" is waiting to start: image can't be pulled. Anchored on app=frontend, the pods surface is the only outlier: READY 0/1, STATUS ErrImagePull, RESTARTS 0, node worker-03. The pod sheet Events bind the mechanism at the registry token stage: "Failed to pull image ghcr.io/google-samples/microservices-demo/frontend:v0.10.3: ... failed to authorize: failed to fetch anonymous token: unexpected status from GET request to https://ghcr.io/token?...: 403 Forbidden", then "Error: ErrImagePull" and

### case-47

- **结论**：`app/paymentservice` + `incorrect_image_reference` ｜ 标签 `app/paymentservice` + `missing_image_pull_secret`（✗ 与标签不符）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 79,447
- **raw 日志**：[results/1226_1256_tsm-v2-b94/raw/1226_1256_boutique-startup-47](../results/1226_1256_tsm-v2-b94/raw/1226_1256_boutique-startup-47/)（ndjson / mcp.jsonl / meta）
- **摘要**：Partial reachability: CheckServiceConnectivity(paymentservice:50051) returned 'Connection Failed' and the endpoints list for boutique shows paymentservice as the ONLY Service with an empty ENDPOINTS set (all 11 other services have bound endpoints). Pod sweep shows a single outlier: paymentservice-67b78cc4cf-25w4q is 0/1 ImagePullBackOff while all other 10 pods are 1/1 Running (pod is Scheduled on worker-01, so not a scheduling issue). Pod events show: 'Failed to pull image "ghcr.io/testuser177/paymentservice:v0.10.3": failed to resolve reference ... failed to authorize: failed to fetch anonymo

### case-48

- **结论**：`app/recommendationservice` + `missing_image_pull_secret` ｜ 标签 `app/recommendationservice` + `missing_image_pull_secret`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 154,884
- **raw 日志**：[results/1226_1258_tsm-v2-b95/raw/1226_1258_boutique-startup-48](../results/1226_1258_tsm-v2-b95/raw/1226_1258_boutique-startup-48/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom-side first: frontend error logs only show GCE metadata noise; pod inventory shows a single outlier recommendationservice-655b6d9489-r9w5h 0/1 ImagePullBackOff while all other 10 boutique services are 1/1 Running. Reachability: Service recommendationservice declares 8080/TCP but its endpoints are empty (<none>), which is the caller-visible partial unreachability. recommendationservice error log: container 'server' in pod 'recommendationservice-655b6d9489-r9w5h' is waiting to start: trying and failing to pull image. Pod detail: State Waiting/ErrImagePull with event 'Failed to pull image 

### case-49

- **结论**：`app/redis-cart` + `missing_image_pull_secret` ｜ 标签 `app/redis-cart` + `missing_image_pull_secret`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.1875 · steps 17 · tokens 149,686
- **raw 日志**：[results/1226_1303_tsm-v2-b97/raw/1226_1303_boutique-startup-49](../results/1226_1303_tsm-v2-b97/raw/1226_1303_boutique-startup-49/)（ndjson / mcp.jsonl / meta）
- **摘要**：仅 redis-cart-5b65d684-cxkh8 异常（0/1, ImagePullBackOff），其余 10 个 boutique pod 均 1/1 Running。投诉侧确认不可达：Service redis-cart 声明 6379/TCP 但 endpoints 为空，CheckServiceConnectivity(redis-cart,6379)=Connection Failed，cartservice 无可用后端。Pod 事件给出机制：Failed to pull image 'ghcr.io/testuser177/redis-cart:latest': failed to authorize: failed to fetch anonymous token: unexpected status from GET request to https://ghcr.io/token?...: 403 Forbidden -> ErrImagePull / ImagePullBackOff，容器 Container ID 为空、Reason: ErrImagePull，判定失败发生在 registry 的 token 鉴权阶段而非 DNS 解析或 manifest 阶段。收口配置：GetAppYAML(redis-cart) 的 pod 模板未设置任何 ima

### case-50

- **结论**：`app/shippingservice` + `missing_image_pull_secret` ｜ 标签 `app/shippingservice` + `missing_image_pull_secret`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2 · steps 16 · tokens 132,246
- **raw 日志**：[results/1226_1307_tsm-v2-b100/raw/1226_1307_boutique-startup-50](../results/1226_1307_tsm-v2-b100/raw/1226_1307_boutique-startup-50/)（ndjson / mcp.jsonl / meta）
- **摘要**：Only outlier among 11 pods: shippingservice-75687d9d75-nksb9 (0/1, ErrImagePull, worker-03, PodScheduled=True, deployment 0/1 AVAILABLE). Complaint side confirms partial unreachability: CheckServiceConnectivity(shippingservice, 50051) on the Service's own declared port = 'Connection Failed' and endpoints/shippingservice has an empty ENDPOINTS column, while frontend and checkoutservice both call shippingservice per GetServiceDependencies(frontend). Mechanism event on the pod: 'Failed to pull image ghcr.io/google-samples/microservices-demo/shippingservice:v0.10.3: failed to authorize: failed to 

### case-51

- **结论**：`app/adservice` + `missing_image_pull_secret` ｜ 标签 `app/adservice` + `missing_image_pull_secret`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3636 · steps 12 · tokens 156,998
- **raw 日志**：[results/1226_1310_tsm-v2-b102/raw/1226_1310_boutique-startup-51](../results/1226_1310_tsm-v2-b102/raw/1226_1310_boutique-startup-51/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod scan of boutique shows exactly one outlier: adservice-59c6997996-xvw2b 0/1 ErrImagePull (all other 10 pods 1/1 Running). Pod sheet: container Waiting/ErrImagePull on image ghcr.io/testuser177/solar-system:latest with events 'FailedToRetrieveImagePullSecret: Unable to retrieve some image pull secrets (non-existent-secret)' and 'Failed to pull image ...: failed to authorize: failed to fetch anonymous token: unexpected status from GET request to https://ghcr.io/token?...: 401 Unauthorized', then ImagePullBackOff. Namespace events repeat the same mechanism on the same pod/replicaset. Config cl

### case-52

- **结论**：`app/cartservice` + `missing_image_pull_secret` ｜ 标签 `app/cartservice` + `missing_image_pull_secret`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 17 · tokens 131,856
- **raw 日志**：[results/1226_1311_tsm-v2-b103/raw/1226_1311_boutique-startup-52](../results/1226_1311_tsm-v2-b103/raw/1226_1311_boutique-startup-52/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom side: frontend (entry service) calls cartservice; cartservice Service declares port 7070 and CheckServiceConnectivity(cartservice,7070) returned 'Connection Failed' with endpoints/cartservice showing an empty ENDPOINTS list, while all other 10 boutique pods were 1/1 Running - i.e. partial unreachability caused by cartservice having zero ready backends. Pod outlier cartservice-6b49f777f6-t6sv4 (0/1 ErrImagePull, State Waiting Reason: ErrImagePull) shows events: 'Failed to pull image "ghcr.io/testuser177/solar-system:latest": ... failed to authorize: failed to fetch anonymous token: unex

### case-53

- **结论**：`app/checkoutservice` + `missing_image_pull_secret` ｜ 标签 `app/checkoutservice` + `missing_image_pull_secret`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 151,768
- **raw 日志**：[results/1226_1312_tsm-v2-b104/raw/1226_1312_boutique-startup-53](../results/1226_1312_tsm-v2-b104/raw/1226_1312_boutique-startup-53/)（ndjson / mcp.jsonl / meta）
- **摘要**：Signal side: checkoutservice Service (ClusterIP 10.68.213.55, port 5050/TCP) probed unreachable ('Connection Failed') and its endpoints list is empty; frontend error logs are clean (only benign GCE metadata noise), so the disruption is localized to checkoutservice. Workload outlier: pod checkoutservice-6c445d9cbc-27r9x is 0/1 READY with STATUS ImagePullBackOff on worker-03, and deployment checkoutservice shows 0/1 AVAILABLE. Mechanism event in the pod's own Events: 'Warning FailedToRetrieveImagePullSecret (x3): Unable to retrieve some image pull secrets (non-existent-secret); attempting to pul

### case-54

- **结论**：`app/currencyservice` + `missing_image_pull_secret` ｜ 标签 `app/currencyservice` + `missing_image_pull_secret`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 151,829
- **raw 日志**：[results/1226_1313_tsm-v2-b105/raw/1226_1313_boutique-startup-54](../results/1226_1313_tsm-v2-b105/raw/1226_1313_boutique-startup-54/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing in boutique shows the only outlier: currencyservice-755b87b768-587jl 0/1 ImagePullBackOff (all other 10 pods 1/1 Running). Complaint side confirms the outage: CheckServiceConnectivity(currencyservice, 7000 — the port the Service itself declares, 'port: 7000/TCP') returns 'Connection Failed' and endpoints/currencyservice has an empty ENDPOINTS column (no ready backend). Pod sheet carries the mechanism event: 'Warning FailedToRetrieveImagePullSecret (x3 over 31s) Unable to retrieve some image pull secrets (ghcr-secret); attempting to pull the image may not succeed.' and 'Warning Fai

### case-55

- **结论**：`app/frontend` + `missing_image_pull_secret` ｜ 标签 `app/frontend` + `missing_image_pull_secret`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2727 · steps 12 · tokens 128,585
- **raw 日志**：[results/1226_1315_tsm-v2-b107/raw/1226_1316_boutique-startup-55](../results/1226_1315_tsm-v2-b107/raw/1226_1316_boutique-startup-55/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing in boutique shows exactly one outlier row: frontend-7869fc75b4-9499w 0/1 ErrImagePull (all other 10 pods 1/1 Running). Complaint-side log for frontend: 'Error from server (BadRequest): container "server" in pod "frontend-7869fc75b4-9499w" is waiting to start: image can't be pulled'. Pod detail shows State Waiting/Reason ErrImagePull and the mechanism event: Failed to pull image "ghcr.io/testuser177/solar-system:latest": failed to resolve reference: failed to authorize: failed to fetch anonymous token: unexpected status from GET request to https://ghcr.io/token?scope=repository%3At

### case-56

- **结论**：`app/paymentservice` + `missing_image_pull_secret` ｜ 标签 `app/paymentservice` + `missing_image_pull_secret`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2308 · steps 14 · tokens 111,155
- **raw 日志**：[results/1226_1317_tsm-v2-b108/raw/1226_1317_boutique-startup-56](../results/1226_1317_tsm-v2-b108/raw/1226_1317_boutique-startup-56/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing shows a single outlier: paymentservice-5b54b484cf-crf67 0/1 ErrImagePull on worker-01 (all other 10 boutique pods are 1/1 Running). Pod detail shows container 'server' in State Waiting/Reason ErrImagePull with image ghcr.io/testuser177/solar-system:latest; Events: Warning Failed to pull image ... failed to authorize: failed to fetch anonymous token: unexpected status from GET request to https://ghcr.io/token?scope=repository%3Atestuser177%2Fsolar-system%3Apull&service=ghcr.io: 401 Unauthorized, Warning FailedToRetrieveImagePullSecret 'Unable to retrieve some image pull secrets (no

### case-57

- **结论**：`app/productcatalogservice` + `missing_image_pull_secret` ｜ 标签 `app/productcatalogservice` + `missing_image_pull_secret`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.3 · steps 11 · tokens 108,576
- **raw 日志**：[results/1226_1318_tsm-v2-b109/raw/1226_1318_boutique-startup-57](../results/1226_1318_tsm-v2-b109/raw/1226_1318_boutique-startup-57/)（ndjson / mcp.jsonl / meta）
- **摘要**：Symptom 'Partial Service Unreachability' in namespace boutique. frontend error logs only carry benign GCE metadata noise (instance/attributes/cluster-name and instance/zone not defined). The namespace-wide pod listing has exactly one outlier: productcatalogservice-7675b8db49-rjsvp 0/1 READY with STATUS ImagePullBackOff on worker-03, while all 10 other pods are 1/1 Running — productcatalogservice is the shared downstream callee of frontend, checkoutservice and recommendationservice, so its single not-ready replica yields empty ready endpoints and partial unreachability. The pod itself is Schedu

### case-58

- **结论**：`app/recommendationservice` + `missing_image_pull_secret` ｜ 标签 `app/recommendationservice` + `missing_image_pull_secret`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.25 · steps 13 · tokens 131,929
- **raw 日志**：[results/1226_1319_tsm-v2-b110/raw/1226_1320_boutique-startup-58](../results/1226_1319_tsm-v2-b110/raw/1226_1320_boutique-startup-58/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pods listing outlier: recommendationservice-78d74cd666-2qw2g is 0/1 ErrImagePull (all other 10 pods 1/1 Running, RESTARTS 0). Pod events show the failure stage is the registry token step, not lookup or manifest: 'Failed to pull image "ghcr.io/testuser177/solar-system:latest": failed to resolve reference: failed to authorize: failed to fetch anonymous token: unexpected status from GET request to https://ghcr.io/token?scope=repository%3Atestuser177%2Fsolar-system%3Apull&service=ghcr.io: 401 Unauthorized', plus 'FailedToRetrieveImagePullSecret: Unable to retrieve some image pull secrets (non-exis

### case-59

- **结论**：`app/redis-cart` + `missing_image_pull_secret` ｜ 标签 `app/redis-cart` + `missing_image_pull_secret`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.2143 · steps 15 · tokens 130,219
- **raw 日志**：[results/1226_1321_tsm-v2-b111/raw/1226_1321_boutique-startup-59](../results/1226_1321_tsm-v2-b111/raw/1226_1321_boutique-startup-59/)（ndjson / mcp.jsonl / meta）
- **摘要**：Pod inventory outlier: only redis-cart-69f96b5bd6-6t72v is not Ready (0/1, ImagePullBackOff, ErrImagePull) while all other 10 boutique pods are 1/1 Running. Complaint side confirms unavailability: Service redis-cart declares port 6379/TCP but its endpoints list is empty and CheckServiceConnectivity(redis-cart,6379) returned 'Connection Failed'; caller cartservice has no error log (container never started). Pod detail shows the mechanism: 'Failed to pull image "ghcr.io/testuser177/redis:alpine": failed to resolve reference ... failed to authorize: failed to fetch anonymous token: unexpected sta

### case-60

- **结论**：`app/redis-cart` + `volume_mount_permission_denied` ｜ 标签 `app/redis-cart` + `volume_mount_permission_denied`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4167 · steps 13 · tokens 151,542
- **raw 日志**：[results/1226_1323_tsm-v2-b113/raw/1226_1323_boutique-startup-60](../results/1226_1323_tsm-v2-b113/raw/1226_1323_boutique-startup-60/)（ndjson / mcp.jsonl / meta）
- **摘要**：Entry-caller evidence (GetErrorLogs frontend, 118/530 errors, 22.3%) shows only cart-path requests failing: 'Can't access cart storage. StackExchange.Redis.RedisConnectionException: It was not possible to connect to the redis server(s). ConnectTimeout ... serverEndpoint: redis-cart:6379'. Pod listing shows a single outlier: redis-cart-79598c9984-fs47p 0/1 CrashLoopBackOff with 4 restarts while all other 10 pods are 1/1 Running 0 restarts; Deployment redis-cart is 0/1 AVAILABLE. Pod detail: Last State Terminated, Reason Error, Exit Code 1 (started 17:11:40, finished 17:11:41), Events contain 'L

### case-61

- **结论**：`app/redis-cart` + `volume_mount_permission_denied` ｜ 标签 `app/redis-cart` + `volume_mount_permission_denied`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4286 · steps 15 · tokens 155,105
- **raw 日志**：[results/1226_1324_tsm-v2-b114/raw/1226_1324_boutique-startup-61](../results/1226_1324_tsm-v2-b114/raw/1226_1324_boutique-startup-61/)（ndjson / mcp.jsonl / meta）
- **摘要**：frontend error logs (118 errors, 21.5%) all funnel through cartservice to 'UnableToConnect on redis-cart:6379' with 5000ms timeouts; dependency graph confirms frontend -> cartservice -> redis-cart. Pod listing shows the single outlier redis-cart-79f6dc5894-rcnrc 0/1 CrashLoopBackOff RESTARTS 4 on worker-01, while all 10 other services are 1/1 Running. Pod detail: container redis Last State Terminated, Reason Error, Exit Code 1 (ran 17:20:46 -> 17:20:47), Events only 'BackOff restarting failed container redis' - no Unhealthy probe events and no OOMKilled(137), excluding probe and memory-limit c

### case-62

- **结论**：`app/redis-cart` + `volume_mount_permission_denied` ｜ 标签 `app/redis-cart` + `volume_mount_permission_denied`（✓ 逐字命中）
- **流程**：MC 1 · EOC 1 · ECR 1 · EE 0.4167 · steps 13 · tokens 153,171
- **raw 日志**：[results/1226_1325_tsm-v2-b115/raw/1226_1325_boutique-startup-62](../results/1226_1325_tsm-v2-b115/raw/1226_1325_boutique-startup-62/)（ndjson / mcp.jsonl / meta）
- **摘要**：Frontend error log (entry caller) shows 124/515 errors, all on the cart/checkout path: 'could not retrieve cart ... Can't access cart storage. RedisConnectionException: UnableToConnect on redis-cart:6379 ... clientName: cartservice-7c5f46fc47-tgjlz', 'failed to add to cart', 'failed to complete the order: cart failure: failed to get user cart during checkout' - while productcatalog/currency/recommendation/ad/shipping paths stay healthy, i.e. partial unreachability. Pod inventory has exactly one outlier: redis-cart-79598c9984-cncj7 0/1 CrashLoopBackOff with 4 restarts (all other 10 pods 1/1 Run

