# ACTIVE-WORK: 전남대 RPG

- 작업 ID: CNU-WAYFIND-001 / verify, 학교별 콘텐츠 및 현실 재현
- 기준 main: 4b8e0df33cbdae3e13fc918fb3ddeb0707c154a6; 열린 PR 0. 이전 Pages 47623850674 build/deploy success, 이전 실제 브라우저 QA 47621248168 server/avatar/wardrobe/keyboard/touch success (최신 변경 검증 아님).
- 범위: 두 개축 건물의 높이 및 기존 외벽 스타일, 사이트 재생성 설정, 창작 역할과 대사, 출처. 공용 엔진, 캐릭터, 차량, 입력, 기존 저장키, 지도 건물 순서 및 윤곽 보호.
- 변경 SHA: 이 문서를 포함한 동일 커밋(Git history). 출처 docs/CONTENT.md.
- 검사: 커밋 전 JSON 파싱, 변경 2개 건물만 허용, 기존 지형/도로/지도/기존 역할/대사 보존, 새 역할의 5개 건물 참조와 3개 대사 정규식, 양언어 및 재생성 override 등 52개 단언 통과(커넥터로 읽은 실제 파일 기반). 실제 브라우저, 전체 지도 재생성, 서버 전체 테스트 미실행(GitHub/Pages DNS 제한). Blender 미설치.
- 새 Pages: push 후 별도 확인. 실제 장면과 성능 미검증.
- 다음 한 가지: 인문대/법전원 개축 건물의 최신 윤곽 및 높이 단차를 허가된 자료로 검증하고 실제 브라우저에서 역할 시작/5단계 완료/세이브 유지 확인.
