// v0.2.1: 방문 메모 컬럼 추가 (expand 단계: nullable 컬럼 추가만 → 이전 버전 앱과 호환)
export const up = (pgm) => {
  pgm.addColumn('visits', { note: { type: 'text' } });
};
export const down = false;
