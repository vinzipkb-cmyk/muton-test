/**
 * About Page 콘텐츠 데이터
 *
 * AboutPage에서 사용하는 브랜드 소개, 이미지, 팀 정보를 정의.
 * 컴포넌트와 데이터를 분리하여 콘텐츠 관리 용이성을 높인다.
 */

// 인테리어 이미지
import interiorImage1 from '../assets/about-set/topimg_01.jpg';
import interiorImage2 from '../assets/about-set/sub-0.png';

// 팀 포트레이트
import ceoPortrait from '../assets/about-set/CEO-main-1.png';
import member1 from '../assets/about-set/sub-1.png';
import member2 from '../assets/about-set/sub-2.png';
import member3 from '../assets/about-set/sub-3.png';
import member4 from '../assets/about-set/sub-4.png';
import member5 from '../assets/about-set/sub-5.png';
import member6 from '../assets/about-set/sub-6.png';
import member7 from '../assets/about-set/sub-7.png';

/** 브랜드 소개 데이터 */
export const aboutIntro = {
  title: 'ABOUT',
  subtitle: '우리는 묵묵히 공간과 함께 존재 합니다.',
  body: [
    '건축이 숨 쉬는 방식에 우리는 손끝의 정밀함으로 응답합니다.',
    '공간 속에 침묵으로 존재하며 말을 더하기 보다 듣는 것에 시간을 들입니다. 기능은 설계의 논리를 따르고, 감각은 건축의 온도를 닮을 수 있도록 설계 합니다. 가구는 더 이상 우리 삶속에 가구로만 존재 하지 않습니다. 삶 속에서 기능과 디자인을 넘어 감각으로 메세지를 전합니다.',
    '건축과 공간 속에서 단순히 선을 맞추는 것을 넘어 그 안에 숨겨진 감각의 언어를 포착해 M U T O N은 내면의 울림을 표현합니다. 건축적 음영과 감각의 조화로 공간의 문장을 완성합니다.',
  ],
};

/** 이미지 섹션 데이터 */
export const aboutImages = {
  images: [
    { src: interiorImage1, alt: '주방 캐비닛 디테일' },
  ],
  caption: [
    '형태보다 맥락을. 기능보다 감각을 설계 합니다.',
    '그러기 위해 우리는 하나의 서랍, 경첩도 건축적 맥락 속에 존재 할 수 있길, 표면 너머의 깊이가 존재 할 수 있게 관찰하고 듣습니다.',
  ],
};

/** CEO 데이터 */
export const aboutCeo = {
  name: 'Eun-sang, Lee',
  role: 'CEO',
  portrait: ceoPortrait,
  quote: '본능 적이고 지적인 작업\n가구를 디자인하고 공간에 구축해 온 삶',
  bio: '인간의 지식에게 유리한 환경으로 부터 자유로워지면서, 이것이 가진 재능을 올바르게 작업 할 때 또는 공정이나 콘테라나 목표수를 때 대하 목걸이, 자신의 재능 모든 솔직하고도 감사한 마음으로 기꺼 할 수 있길.',
  bioSource: '스토아학파와의 편지 中',
};

/** 팀 멤버 데이터 */
export const aboutMembers = [
  { name: 'Da-el, Min', portrait: member1 },
  { name: 'E-soon, Cho', portrait: member2 },
  { name: 'Seo-in, Lee', portrait: member3 },
  { name: 'E-yoon, Kim', portrait: member4 },
  { name: 'Hyun-a, Im', portrait: member5 },
  { name: 'Member 6', portrait: member6 },
  { name: 'Member 7', portrait: member7 },
];
