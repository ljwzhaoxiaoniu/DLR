## boutique/scheduling

- cases: run=5 / selected=5 · invalid_actions=0

| CA | FA | JRA | MC | EOC | ECR | EE | steps | RAR | invalid_actions |
|---|---|---|---|---|---|---|---|---|---|
| 0.8 | 0.8 | 0.8 | 0.75 | 0.75 | 0.4 | 0.1887 | 14.4 | 0.0 | 0.0 |

| case | CA | FA | JRA | MC | EOC | ECR | EE | steps | RAR | inv | pred#1 | gt |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 10 | 1 | 1 | 1 | 1 | 1 | 1 | 0.230769 | 14 | 0 | 0 | app/checkoutservice + node_cordon_mismatch | app/checkoutservice + node_cordon_mismatch |
| 65 | 1 | 1 | 1 | 0.75 | 0.75 | 0 | 0.25 | 13 | 0 | 0 | app/currencyservice + node_affinity_mismatch | app/currencyservice + node_affinity_mismatch |
| 84 | 1 | 1 | 1 | 0.666667 | 0.666667 | 0 | 0.153846 | 14 | 0 | 0 | app/paymentservice + node_selector_mismatch | app/paymentservice + node_selector_mismatch |
| 116 | 0 | 0 | 0 | 0.333333 | 0.333333 | 0 | 0.0588235 | 18 | 0 | 0 | app/shippingservice + service_dns_resolution_failure | app/paymentservice + pod_anti_affinity_conflict |
| 142 | 1 | 1 | 1 | 1 | 1 | 1 | 0.25 | 13 | 0 | 0 | app/cartservice + taint_toleration_mismatch | app/cartservice + taint_toleration_mismatch |
