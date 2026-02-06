import { Box } from '@mui/material';
import { PageContainer } from '../components/container/PageContainer';
import LineGrid from '../components/layout/LineGrid';
import { AboutIntro, AboutImage, AboutTeam } from '../sections/about';
import {
  aboutIntro,
  aboutImages,
  aboutCeo,
  aboutMembers,
} from '../data/about';

/**
 * AboutPage 컴포넌트
 *
 * MUTON 브랜드 웹사이트의 About 페이지.
 * 브랜드 소개, 이미지, 팀 소개 섹션으로 구성된다.
 * 다크 배경, 섹션 간 1px 구분선.
 *
 * 동작 방식:
 * 1. AboutIntro: 브랜드 철학 텍스트
 * 2. AboutImage: 인테리어 이미지 2장 (50:50) + 캡션
 * 3. AboutTeam: CEO 소개 + 멤버 그리드
 * 4. 각 섹션은 LineGrid 스택 모드로 1px 구분선 자동 삽입
 *
 * Props:
 * @param {object} introProps - AboutIntro 섹션 props [Optional]
 * @param {object} imageProps - AboutImage 섹션 props [Optional]
 * @param {object} teamProps - AboutTeam 섹션 props [Optional]
 *
 * Example usage:
 * <AboutPage />
 */
export function AboutPage({
  introProps = {},
  imageProps = {},
  teamProps = {},
}) {
  const borderColor = 'rgba(255, 255, 255, 0.12)';

  return (
    <Box sx={{ backgroundColor: '#1a1a1a', minHeight: '100vh' }}>
      {/* Intro 섹션 - 최대 1600px */}
      <Box sx={{ maxWidth: 1600, mx: 'auto' }}>
        <AboutIntro
          title={aboutIntro.title}
          subtitle={aboutIntro.subtitle}
          body={aboutIntro.body}
          {...introProps}
        />
      </Box>

      {/* 구분선 */}
      <Box sx={{ height: '1px', backgroundColor: borderColor }} />

      {/* 이미지 섹션 - 전체 너비 */}
      <AboutImage
        images={aboutImages.images}
        caption={aboutImages.caption}
        {...imageProps}
      />

      {/* 구분선 */}
      <Box sx={{ height: '1px', backgroundColor: borderColor }} />

      {/* Team 섹션 - 최대 1600px */}
      <AboutTeam
        ceo={aboutCeo}
        members={aboutMembers}
        {...teamProps}
      />
    </Box>
  );
}

export default AboutPage;
