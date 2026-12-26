# Cloud-OpsBench 评测 · 1226_1408

- runs: 5 个（1226_1406_boutique-scheduling-69 1226_1406_boutique-scheduling-7 1226_1406_boutique-scheduling-70 1226_1406_boutique-scheduling-71 1226_1406_boutique-scheduling-72 ）
- model: dsh-tsm · checkout: D:/Code_Proj/Dataset/Cloud-OpsBench（快照 ea05daf）
- 指标：CA/FA/JRA=结果对上错；MC/EOC/ECR/EE=流程分（证据链）；steps/RAR/inv=过程统计

## boutique/scheduling

- cases: run=5 / selected=5 · invalid_actions=0

| CA | FA | JRA | MC | EOC | ECR | EE | steps | RAR | invalid_actions |
|---|---|---|---|---|---|---|---|---|---|
| 1.0 | 0.4 | 0.4 | 1.0 | 1.0 | 1.0 | 0.281 | 14.6 | 0.0 | 0.0 |

| case | CA | FA | JRA | MC | EOC | ECR | EE | steps | RAR | inv | pred#1 | gt |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 7 | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 0 | 0 | app/redis-cart + node_cordon_mismatch | app/redis-cart + node_cordon_mismatch |
| 69 | 1 | 0 | 0 | 1 | 1 | 1 | 0.333333 | 13 | 0 | 0 | app/recommendationservice + node_cordon_mismatch | app/recommendationservice + node_affinity_mismatch |
| 70 | 1 | 0 | 0 | 1 | 1 | 1 | 0.285714 | 15 | 0 | 0 | app/redis-cart + node_cordon_mismatch | app/redis-cart + node_affinity_mismatch |
| 71 | 1 | 0 | 0 | 1 | 1 | 1 | 0.285714 | 15 | 0 | 0 | app/shippingservice + node_cordon_mismatch | app/shippingservice + node_affinity_mismatch |
| 72 | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 17 | 0 | 0 | app/adservice + node_affinity_mismatch | app/adservice + node_affinity_mismatch |
