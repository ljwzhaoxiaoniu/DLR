## trainticket/runtime

- cases: run=2 / selected=2 · invalid_actions=0

| CA | FA | JRA | MC | EOC | ECR | EE | steps | RAR | invalid_actions |
|---|---|---|---|---|---|---|---|---|---|
| 1.0 | 1.0 | 1.0 | 1.0 | 0.6667 | 1.0 | 0.2225 | 14.5 | 0.0 | 0.0 |

| case | CA | FA | JRA | MC | EOC | ECR | EE | steps | RAR | inv | pred#1 | gt |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 81 | 1 | 1 | 1 | 1 | 0.666667 | 1 | 0.230769 | 14 | 0 | 0 | app/ts-cancel-service + service_sidecar_port_conflict | app/ts-cancel-service + service_sidecar_port_conflict |
| 82 | 1 | 1 | 1 | 1 | 0.666667 | 1 | 0.214286 | 15 | 0 | 0 | app/ts-contacts-service + service_sidecar_port_conflict | app/ts-contacts-service + service_sidecar_port_conflict |
