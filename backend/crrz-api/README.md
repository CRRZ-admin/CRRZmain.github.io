# crrz-api

Minimal backend for the Shadow AI Check survey and the contact forms on crrz.org.

- Cloud Run service `crrz-api`, project `crrz-demo-project`, region `europe-west1`.
- Endpoint: https://crrz-api-523265570025.europe-west1.run.app
- Accepts browser requests only from https://crrz.org.
- Firestore `shadowAiResponses`: one document per survey with aggregate counters only. Surveys expire after 30 days.
- Firestore `leads`: contact enquiries. Expire after 180 days.
- Both collections use Firestore TTL on `expiresAt`.
- Public access uses the service annotation `run.googleapis.com/invoker-iam-disabled=true`.

Deploy from this directory:

```bash
gcloud run deploy crrz-api --source . --region europe-west1 --project crrz-demo-project --max-instances 1 --min-instances 0 --memory 256Mi --cpu 1
```
