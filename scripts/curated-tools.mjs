import { readFileSync } from 'node:fs';
const restored = JSON.parse(readFileSync(new URL('./restored-tool-cards.json', import.meta.url), 'utf8'));
export const curatedTools = [
  { slug:'real-estate-acquisition-tax-calculator', title:'부동산 취득세', icon:'🏡', category:'money home', search:'부동산 취득세 아파트 주택 오피스텔 농지 매매 증여 상속 생애최초 세금', summary:'취득 원인·주택 수·면적별 세목 계산', description:'취득가액·주택 수·면적으로 주택 취득세를 추정하고 지방교육세와 농어촌특별세를 확인하세요.' },
  { slug:'real-estate-brokerage-fee-calculator', title:'부동산 중개보수', icon:'🏠', category:'money home', search:'부동산 중개보수 복비 중개수수료 매매 전세 월세 아파트 오피스텔 상가 토지', summary:'지역·물건·거래금액별 복비 상한 계산', description:'지역·물건 유형·거래금액별 매매·전세·월세 중개보수 상한과 부가세를 비교하세요.' },
  { slug:'electricity-cost-calculator', title:'가전제품 전기요금', icon:'⚡', category:'home money electricity', search:'전기요금 가전 에어컨 선풍기 제습기 건조기 세탁기 TV 컴퓨터 냉장고 전자레인지 인덕션', summary:'소비전력·사용시간으로 월 사용량 비교', description:'가전의 소비전력과 사용시간을 넣어 월 전력사용량과 예상 전기요금을 계산하세요.' },
  { slug:'unit-converter', title:'생활 단위 변환', icon:'📏', category:'tools home', search:'단위 변환 길이 무게 넓이 평수 부피 온도 속도 데이터 평 근 인치 파운드', summary:'평·근·인치 등 생활 단위를 상호 변환', description:'평·근·인치 등 생활 단위와 길이·무게·온도·데이터 용량을 서로 변환하세요.' },
  { slug:'fuel-cost-calculator', title:'여행 주유비', icon:'⛽', category:'travel money', search:'주유비 기름값 유류비 여행 거리 연비 유가 통행료 더치페이', summary:'거리·연비·유가로 차량 여행비 계산', description:'주행거리·연비·유가·통행료를 넣어 왕복 주유비와 1인당 분담액을 계산하세요.' },
  { slug:'travel-packing-checklist', title:'여행 짐 체크리스트', icon:'🧳', category:'travel home', search:'여행 짐 준비물 체크리스트 국내 해외 계절 출장 해변 캠핑 세탁', summary:'기간·계절·목적별 준비물 목록 생성', description:'여행 기간·계절·목적에 맞춘 준비물 목록을 만들고 챙긴 물건을 체크하세요.' },
  { slug:'parcel-box-calculator', title:'택배 박스 크기', icon:'📦', category:'home money', search:'택배 박스 크기 호수 가로 세로 높이 무게 포장 택배비', summary:'물품 치수·무게로 박스와 비용 추정', description:'물품의 크기와 무게에 완충 여유를 더해 알맞은 택배 박스와 예상 운임을 확인하세요.' },
  { slug:'moving-box-calculator', title:'이사 박스 수', icon:'🚚', category:'home', search:'이사 박스 수 포장 원룸 투룸 아파트 가족 짐 책 옷 주방', summary:'집 크기·인원·짐량별 포장 수량 추정', description:'집 크기·인원·짐의 양을 입력해 필요한 이사 박스 수와 크기별 구성을 추정하세요.' },
  { slug:'chicken-calculator', title:'치킨 몇 마리?', icon:'🍗', category:'food home', search:'치킨 몇 마리 주문 인원 성인 어린이 식사 간식 사이드 메뉴', summary:'모임 인원·식사 상황별 주문량 추천', description:'성인·어린이 인원과 식사·간식 여부에 따라 치킨 주문 마릿수와 조각 수를 추정하세요.' },
  { slug:'meat-calculator', title:'인원별 고기량', icon:'🥩', category:'food home', search:'고기량 몇 근 바비큐 삼겹살 소고기 인원 성인 어린이 캠핑', summary:'인원·끼니·식사량별 구매 중량 계산', description:'성인·어린이 인원, 끼니 수와 식사량을 넣어 필요한 고기 중량과 500g 팩 수를 계산하세요.' },
  { slug:'camping-food-calculator', title:'캠핑 음식량', icon:'🏕️', category:'food travel camping', search:'캠핑 음식량 장보기 쌀 고기 생수 라면 인원 숙박일', summary:'인원·숙박일별 쌀·단백질·생수 계산', description:'캠핑 인원·숙박일·식사 방식에 맞춰 쌀, 단백질 식재료, 생수와 라면 준비량을 계산하세요.' },
  { slug:'event-drink-calculator', title:'행사 음료·얼음', icon:'🥤', category:'food home', search:'행사 음료 얼음 생수 캔 병 인원 시간 날씨 야외 모임', summary:'참석자·시간·날씨별 음료 준비량 계산', description:'행사 인원·시간·날씨에 맞춰 물과 음료의 총량, 캔 수와 얼음 준비량을 추정하세요.' },
  { slug:'travel-budget-calculator', title:'여행 예산', icon:'💰', category:'travel money', search:'여행 예산 비용 경비 교통 숙박 식비 활동비', summary:'총예산과 1인당 여행비 계산', description:'교통비·숙박비·식비·활동비와 예비비를 더해 여행 총예산과 1인당 비용을 계산하세요.' },
  { slug:'date-calculator', title:'날짜 계산', icon:'📅', category:'tools home', search:'날짜 계산 디데이 며칠 기간 평일 주말 윤년', summary:'날짜 차이와 며칠 후·전 날짜 계산', description:'두 날짜 사이의 일수와 평일·주말 수를 세고 기준일에서 며칠 뒤나 전인지 확인하세요.' },
  { slug:'travel-expense-splitter', title:'여행 경비 분배', icon:'🧾', category:'travel money', search:'여행 경비 더치페이 정산 송금 참가자 결제금액', summary:'각자 결제한 금액을 간편하게 정산', description:'일행이 각자 결제한 금액을 입력해 1인당 부담액과 누가 누구에게 얼마를 보낼지 확인하세요.' },
  { slug:'loan-calculator', title:'대출 이자·상환금', icon:'🏦', category:'money', search:'대출 이자 원리금균등 원금균등 만기일시상환 월 상환금 총이자', summary:'상환방식별 월 납입액과 총이자 비교', description:'대출 금액·금리·기간에 따라 원리금균등·원금균등·만기일시상환의 납입액과 총이자를 비교하세요.' },
  { slug:'compound-interest-calculator', title:'월 적립식 복리', icon:'📈', category:'money', search:'복리 계산 적립식 투자 월 추가 투자금 연 수익률 미래가치 자산', summary:'초기금·월 적립금으로 미래 자산 추정', description:'초기 투자금과 월 적립금·예상 수익률을 넣어 복리로 쌓이는 자산을 연도별로 확인하세요.' },
  { slug:'inflation-calculator', title:'물가상승·화폐가치', icon:'🛒', category:'money', search:'물가 상승률 인플레이션 미래 금액 화폐 가치 구매력 실질가치', summary:'미래 필요금액과 현재 돈의 구매력 계산', description:'물가상승률을 가정해 같은 구매력을 유지하는 데 필요한 미래 금액을 계산하세요.' },
  { slug:'invoice-generator', title:'견적서·청구서 생성', icon:'🧾', category:'money tools', search:'견적서 청구서 인보이스 품목 수량 단가 부가세 PDF 인쇄', summary:'품목·부가세를 계산해 인쇄 양식 생성', description:'품목·수량·단가·부가세를 입력해 견적서나 청구서를 만들고 인쇄 또는 PDF로 저장하세요.' },
  { slug:'qr-code-generator', title:'QR 코드 생성', icon:'▦', category:'tools', search:'QR 코드 생성 URL 텍스트 이메일 전화번호 SVG 다운로드', summary:'URL·텍스트를 QR로 만들어 SVG 저장', description:'URL·텍스트·이메일·전화번호를 브라우저에서 QR 코드로 만들고 SVG로 저장하세요.' }
  , ...restored
];
