# sample-backend

u-server 배포 흐름 검증용 샘플 백엔드 (Node 24, PostgreSQL).

- 배포: main에 머지된 커밋에 `vX.Y.Z` 태그 push → 이미지 빌드 → `infra-apps`에 버전 기록 → ArgoCD 배포
- 마이그레이션: `migrations/`에 추가 → 배포 때 migration Job이 자동 실행 (되돌리기도 새 마이그레이션으로)
- 비밀값은 `.env`(커밋 금지). 설계: [infra docs](https://github.com/cheolho37773/infra/tree/main/docs)
