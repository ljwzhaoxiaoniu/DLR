# Cloud-OpsBench 评测 · 1226_1414

- runs: 5 个（1226_1412_boutique-scheduling-87 1226_1412_boutique-scheduling-88 1226_1412_boutique-scheduling-89 1226_1412_boutique-scheduling-9 1226_1412_boutique-scheduling-90 ）
- model: dsh-tsm · checkout: D:/Code_Proj/Dataset/Cloud-OpsBench（快照 ea05daf）
- 指标：CA/FA/JRA=结果对上错；MC/EOC/ECR/EE=流程分（证据链）；steps/RAR/inv=过程统计

## boutique/scheduling

- cases: run=5 / selected=5 · invalid_actions=0

| CA | FA | JRA | MC | EOC | ECR | EE | steps | RAR | invalid_actions |
|---|---|---|---|---|---|---|---|---|---|
| 1.0 | 0.8 | 0.8 | 1.0 | 1.0 | 1.0 | 0.2236 | 15.4 | 0.0 | 0.0 |

| case | CA | FA | JRA | MC | EOC | ECR | EE | steps | RAR | inv | pred#1 | gt |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 9 | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 0 | 0 | app/cartservice + node_cordon_mismatch | app/cartservice + node_cordon_mismatch |
| 87 | 1 | 1 | 1 | 1 | 1 | 1 | 0.1875 | 17 | 0 | 0 | app/shippingservice + node_selector_mismatch | app/shippingservice + node_selector_mismatch |
| 88 | 1 | 1 | 1 | 1 | 1 | 1 | 0.230769 | 14 | 0 | 0 | app/adservice + node_selector_mismatch | app/adservice + node_selector_mismatch |
| 89 | 1 | 0 | 0 | 1 | 1 | 1 | 0.214286 | 15 | 0 | 0 | app/cartservice + node_cordon_mismatch | app/cartservice + node_selector_mismatch |
| 90 | 1 | 1 | 1 | 1 | 1 | 1 | 0.235294 | 18 | 0 | 0 | app/currencyservice + node_selector_mismatch | app/currencyservice + node_selector_mismatch |
