// 자료실 목록. 새 자료는 맨 위에 추가하고, 파일은 public/resources/ 에 넣는다.
export type ResourceStage = 'plan' | 'sample' | 'mat' | 'prod' | 'ship';

export interface Resource {
  id: string;          // R-001
  date: string;        // 2026.12
  category: string;    // 일정 관리
  stage: ResourceStage;
  title: string;
  description: string;
  points: string[];
  format: string;      // XLSX
  size: string;        // 23 KB
  file: string;        // /resources/....
  downloadName: string;
}

export const resources: Resource[] = [
  {
    id: 'R-001',
    date: '2026.12',
    category: '일정 관리',
    stage: 'plan',
    title: '프로덕션 캘린더 v1 · 온라인 브랜드',
    description:
      '출시일만 입력하면 샘플 확정일, 원부자재 발주일, 생산 투입일까지 스케줄이 역산되는 엑셀 대시보드입니다.',
    points: [
      '출시일 입력 → 단계별 시작 주 자동 계산 (수요일 기준)',
      '소요 주를 바꾸면 앞쪽 스케줄이 함께 움직임',
      '드롭 4개, 핵심 날짜·남은 일수, 주간 타임라인',
      '기본값은 온라인 브랜드 기준 예시 (출시까지 12주)',
    ],
    format: 'XLSX',
    size: '17 KB',
    file: '/resources/saw-production-calendar-v1.xlsx',
    downloadName: 'SAW_프로덕션캘린더_v1.xlsx',
  },
];
