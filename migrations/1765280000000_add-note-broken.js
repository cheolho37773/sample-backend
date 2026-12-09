// 시험용: 일부러 실패하는 마이그레이션 (컬럼 추가 후 없는 테이블 조회 → 트랜잭션 전체 롤백 기대)
export const up = (pgm) => {
  pgm.addColumn('visits', { note: { type: 'text' } });
  pgm.sql('SELECT * FROM table_that_does_not_exist');
};
export const down = false;
