# Session upgrade (WIP)

Draft note. These endpoints are not live and are not yet in
`DigitalOcean-public.v2.yaml`. Replace this file with
`agents_create_session_upgrade.yml` and `agents_get_session_upgrade.yml`
(plus models in `models/definitions.yml`) when harness-api ships them.

A session upgrade swaps the workload of a running session to the template of
another config (nest swap). The two configs must share a base template.

## Start an upgrade

`POST /v2/agents/sessions/{session_id}/upgrade`

Request body:

```json
{
  "to_config_id": "…",
  "when": "immediate",
  "force": false
}
```

| Field | Type | Notes |
| --- | --- | --- |
| `to_config_id` | string, required | Config whose template the session moves to. |
| `when` | `immediate` or `next_resume` | Apply now, or on the next resume. |
| `force` | boolean | Default `false`. |

## Get upgrade status

`GET /v2/agents/sessions/{session_id}/upgrades/{upgrade_id}`

## Response: `SessionUpgrade`

| Field | Type | Notes |
| --- | --- | --- |
| `upgrade_id` | string | |
| `session_id` | string | |
| `from_config_id`, `to_config_id` | string | |
| `from_template`, `to_template` | string | |
| `swap_id` | string | |
| `when` | `immediate` or `next_resume` | |
| `state` | `PENDING`, `RUNNING`, `SUCCEEDED`, `FAILED`, `ROLLED_BACK` | |
| `error_message` | string | Set when `state` is `FAILED` or `ROLLED_BACK`. |
| `created_at`, `updated_at`, `completed_at` | timestamp | |

## Open points

- The existing agents paths in this spec use `/v2/harness-runtime/sessions/…`.
  Confirm the final prefix for the new routes.
- Scopes, error responses and rate limits follow the other session routes.
