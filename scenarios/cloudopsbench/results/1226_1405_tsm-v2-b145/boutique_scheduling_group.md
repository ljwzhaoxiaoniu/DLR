## boutique/scheduling

- cases: run=5 / selected=5 · invalid_actions=0

| CA | FA | JRA | MC | EOC | ECR | EE | steps | RAR | invalid_actions |
|---|---|---|---|---|---|---|---|---|---|
| 1.0 | 0.4 | 0.4 | 0.95 | 0.95 | 0.8 | 0.28 | 15.0 | 0.0 | 0.0 |

| case | CA | FA | JRA | MC | EOC | ECR | EE | steps | RAR | inv | pred#1 | gt |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 64 | 1 | 1 | 1 | 1 | 1 | 1 | 0.307692 | 14 | 0 | 0 | app/cartservice + node_affinity_mismatch | app/cartservice + node_affinity_mismatch |
| 65 | 1 | 0 | 0 | 1 | 1 | 1 | 0.363636 | 12 | 0 | 0 | app/currencyservice + node_cordon_mismatch | app/currencyservice + node_affinity_mismatch |
| 66 | 1 | 0 | 0 | 0.75 | 0.75 | 0 | 0.176471 | 18 | 0 | 0 | app/emailservice + node_cordon_mismatch | app/emailservice + node_affinity_mismatch |
| 67 | 1 | 0 | 0 | 1 | 1 | 1 | 0.266667 | 16 | 0 | 0 | app/frontend + node_cordon_mismatch | app/frontend + node_affinity_mismatch |
| 68 | 1 | 1 | 1 | 1 | 1 | 1 | 0.285714 | 15 | 0 | 0 | app/productcatalogservice + node_affinity_mismatch | app/productcatalogservice + node_affinity_mismatch |
