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
  thumb: string;       // /resources/thumbs/....
  extra?: { label: string; format: string; size: string; file: string; downloadName: string };
}

export const resources: Resource[] = [
  {
    id: 'R-002',
    date: '2026.12',
    category: '스케줄 참고',
    stage: 'plan',
    title: '2027 공휴일 통합 캘린더 · 6개국',
    description:
      '한국·중국·베트남·인도네시아·미얀마·미국의 2027년 공휴일을 한 달력에 모았습니다. 해외 공장·거래처와 스케줄을 잡을 때 참고하세요.',
    points: [
      '6개국 공휴일 146건, 각국 정부 공식 발표 기준 (2026.11.30 확인)',
      '한국 줄에 동대문종합시장 휴장일 추가, 베트남·인도네시아·미얀마 표기 보완 (2026.12.07)',
      '대체공휴일, 중국 주말 출근일, 인도네시아 공동휴가까지 표시',
      'PDF: 연간 한눈에 보기 + 월별 달력 (A4 가로 15쪽)',
      '엑셀: 날짜별 6개국 비교표, 필터 되는 전체 목록, 국가별 요약',
      '인도네시아 르바란·이드, 미얀마 예상일은 * 표시. 베트남 뗏·국경일은 공공부문 기준이니 공장 공지로 한 번 더 확인하세요',
    ],
    format: 'PDF',
    size: '2.1 MB',
    file: '/resources/saw-2027-holiday-calendar-6-countries.pdf',
    downloadName: 'SAW_2027_Public_Holidays_6_Countries.pdf',
    thumb: '/resources/thumbs/r-002.jpg',
    extra: { label: '엑셀', format: 'XLSX', size: '46 KB', file: '/resources/saw-2027-holiday-calendar-6-countries.xlsx', downloadName: 'SAW_2027_Public_Holidays_6_Countries.xlsx' },
  },
  {
    id: 'R-001',
    date: '2026.12',
    category: '일정 관리',
    stage: 'plan',
    title: '프로덕션 캘린더 v1.1 · 온라인 브랜드',
    description:
      '출시일만 넣으면 핵심 날짜와 주간 스케줄이 역산되는 엑셀 대시보드.',
    points: [
      '출시일 입력 → 단계별 시작 주 자동 계산 (수요일 기준)',
      '소요 주를 바꾸면 앞쪽 스케줄이 함께 움직임',
      '드롭 4개, 핵심 날짜·남은 일수, 주간 타임라인',
      '기본값은 온라인 브랜드 기준 예시 (출시까지 12주)',
    ],
    format: 'XLSX',
    size: '20 KB',
    file: '/resources/saw-production-calendar-v1.1.xlsx',
    downloadName: 'Production Schedule Management Calendar_V1.1_SAW.xlsx',
    thumb: '/resources/thumbs/r-001.jpg?v=2',
  },
];
