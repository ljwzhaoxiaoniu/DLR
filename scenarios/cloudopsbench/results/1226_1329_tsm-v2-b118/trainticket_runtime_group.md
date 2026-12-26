## trainticket/runtime

- cases: run=2 / selected=2 · invalid_actions=0

| CA | FA | JRA | MC | EOC | ECR | EE | steps | RAR | invalid_actions |
|---|---|---|---|---|---|---|---|---|---|
| 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 | 0.5 | 19.0 | 0.0 | 0.0 |

| case | CA | FA | JRA | MC | EOC | ECR | EE | steps | RAR | inv | pred#1 | gt |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 65 | 1 | 1 | 1 | 1 | 1 | 1 | 0.555556 | 19 | 0 | 0 | app/ts-notification-service + mysql_invalid_port | app/ts-notification-service + mysql_invalid_port |
| 66 | 1 | 1 | 1 | 1 | 1 | 1 | 0.444444 | 19 | 0 | 0 | app/ts-order-other-service + mysql_invalid_port | app/ts-order-other-service + mysql_invalid_port |
