import type { Proposal } from './types'

function daysAgo(n: number): string {
  const d = new Date('2026-06-11')
  d.setDate(d.getDate() - n)
  return d.toISOString()
}

export const SEED_PROPOSALS: Proposal[] = [
  { id: 'seed-1',  title: '버스 노선 추가 요청',               content: '마을버스가 없어 지하철역까지 도보 30분이 걸립니다. 마을버스 노선을 신설해 주세요.',          created_at: daysAgo(0)  },
  { id: 'seed-2',  title: '공원 내 쓰레기통 확충',               content: '주말 나들이객이 늘어 공원 내 쓰레기통이 부족합니다. 쓰레기통을 추가 설치해 주세요.',         created_at: daysAgo(1)  },
  { id: 'seed-3',  title: '어린이 놀이터 CCTV 설치',             content: '놀이터에 CCTV가 없어 안전사고 우려가 있습니다. 인근 주민으로서 CCTV 설치를 요청합니다.',    created_at: daysAgo(2)  },
  { id: 'seed-4',  title: '노인 일자리 프로그램 확대',             content: '은퇴 후 사회 참여를 원하는 어르신이 많습니다. 노인 일자리 프로그램을 늘려 주세요.',         created_at: daysAgo(3)  },
  { id: 'seed-5',  title: '주민 문화센터 야간 강좌 개설',           content: '직장인도 참여할 수 있도록 저녁 시간대 강좌를 만들어 주세요.',                           created_at: daysAgo(4)  },
  { id: 'seed-6',  title: '횡단보도 신호등 대기 시간 단축',         content: '출퇴근 시간에 신호 대기가 너무 길어 불편합니다. 신호 주기를 조정해 주세요.',              created_at: daysAgo(5)  },
  { id: 'seed-7',  title: '분리수거 요일 세분화',                  content: '재활용품 종류별로 수거 요일을 나누면 더 깔끔하게 관리될 것 같습니다.',                    created_at: daysAgo(7)  },
  { id: 'seed-8',  title: '골목길 가로등 교체',                   content: '오래된 가로등이 고장나 야간 귀가가 불안합니다. 밝은 LED 가로등으로 교체 요청드립니다.',      created_at: daysAgo(8)  },
  { id: 'seed-9',  title: '보육 시설 야간 운영 연장',              content: '야근이 잦은 직장맘을 위해 야간 보육을 운영해 주세요.',                                   created_at: daysAgo(10) },
  { id: 'seed-10', title: '공공 도서관 독서실 좌석 확충',           content: '수험생이 많아 항상 만석입니다. 독서실 공간을 넓혀 주세요.',                               created_at: daysAgo(11) },
]
