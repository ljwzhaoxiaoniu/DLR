## trainticket/runtime

- cases: run=2 / selected=2 · invalid_actions=0

| CA | FA | JRA | MC | EOC | ECR | EE | steps | RAR | invalid_actions |
|---|---|---|---|---|---|---|---|---|---|
| 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 0.4265 | 17.5 | 0.0 | 0.0 |

| case | CA | FA | JRA | MC | EOC | ECR | EE | steps | RAR | inv | pred#1 | gt |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 68 | 1 | 1 | 1 | 1 | 1 | 1 | 0.5 | 17 | 0 | 0 | app/ts-payment-service + mysql_invalid_port | app/ts-payment-service + mysql_invalid_port |
| 69 | 1 | 1 | 1 | 1 | 1 | 1 | 0.352941 | 18 | 0 | 0 | app/ts-price-service + mysql_invalid_port | app/ts-price-service + mysql_invalid_port |
