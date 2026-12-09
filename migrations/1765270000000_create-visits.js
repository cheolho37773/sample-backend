// v0.1.0: 방문 기록 테이블 (expand 단계: 추가만)
export const up = (pgm) => {
  pgm.createTable('visits', {
    id: 'id',
    created_at: { type: 'timestamptz', notNull: true, default: pgm.func('now()') },
  });
};
export const down = false; // 다운 마이그레이션은 자동 실행하지 않음 (docs/01 §8-5)
