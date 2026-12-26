# Cloud-OpsBench 评测 · 1226_1357

- runs: 5 个（1226_1356_boutique-codedefect-97 1226_1356_boutique-codedefect-98 1226_1356_boutique-scheduling-39 1226_1356_boutique-scheduling-4 1226_1356_boutique-scheduling-40 ）
- model: dsh-tsm · checkout: D:/Code_Proj/Dataset/Cloud-OpsBench（快照 ea05daf）
- 指标：CA/FA/JRA=结果对上错；MC/EOC/ECR/EE=流程分（证据链）；steps/RAR/inv=过程统计

## boutique/codedefect

- cases: run=2 / selected=2 · invalid_actions=0

| CA | FA | JRA | MC | EOC | ECR | EE | steps | RAR | invalid_actions |
|---|---|---|---|---|---|---|---|---|---|
| 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 0.2225 | 14.5 | 0.0 | 0.0 |

| case | CA | FA | JRA | MC | EOC | ECR | EE | steps | RAR | inv | pred#1 | gt |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 97 | 1 | 1 | 1 | 1 | 1 | 1 | 0.230769 | 14 | 0 | 0 | app/shippingservice + code_excessive_file_writes | app/shippingservice + code_excessive_file_writes |
| 98 | 1 | 1 | 1 | 1 | 1 | 1 | 0.214286 | 15 | 0 | 0 | app/shippingservice + code_excessive_file_writes | app/shippingservice + code_excessive_file_writes |
## boutique/scheduling

- cases: run=3 / selected=3 · invalid_actions=0 · errors={'unparsed_final_answer': 1}

| CA | FA | JRA | MC | EOC | ECR | EE | steps | RAR | invalid_actions |
|---|---|---|---|---|---|---|---|---|---|
| 0.6667 | 0.6667 | 0.6667 | 1.0 | 1.0 | 1.0 | 0.2512 | 14.0 | 0.0 | 0.0 |

| case | CA | FA | JRA | MC | EOC | ECR | EE | steps | RAR | inv | pred#1 | gt |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 4 | 1 | 1 | 1 | 1 | 1 | 1 | 0.230769 | 14 | 0 | 0 | app/frontend + node_cordon_mismatch | app/frontend + node_cordon_mismatch |
| 39 | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 17 | 0 | 0 | app/paymentservice + memory_capacity_mismatch | app/paymentservice + memory_capacity_mismatch |
| 40 | 0 | 0 | 0 | 1 | 1 | 1 | 0.272727 | 11 | 0 | 0 |  +  | app/productcatalogservice + memory_capacity_mismatch |
