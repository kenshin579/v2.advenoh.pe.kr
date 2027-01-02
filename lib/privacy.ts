import type { Locale } from '@/lib/i18n/types'

/**
 * advenoh.pe.kr 아래 사이트가 함께 쓰는 개인정보 처리 안내의 글.
 * 애드센스의 유럽 동의 창과 두 블로그의 맨 아래 링크가 이 화면을 가리킨다.
 *
 * 지금 실제로 일어나는 것만 적는다. 광고, 방문 통계, 챗봇이 달라지면 두 언어와 PRIVACY_UPDATED 를 함께 고친다.
 */
export const PRIVACY_PATH: Record<Locale, string> = { en: '/privacy/', ko: '/ko/privacy/' }

export const PRIVACY_CONTACT = 'advenoh+privacy@gmail.com'

/** 마지막으로 고친 날 */
export const PRIVACY_UPDATED = '2027-01-02'

export type PrivacyLink = { label: string; href: string }

export type PrivacySection = {
  id: string
  title: string
  body: string[]
  links?: PrivacyLink[]
}

export type PrivacyDoc = {
  title: string
  description: string
  intro: string
  sections: PrivacySection[]
  contact: string
  updated: string
  home: string
  otherLang: string
}

const LINK = {
  googleAds: 'https://policies.google.com/technologies/partner-sites',
  googleAdsOff: 'https://myadcenter.google.com/',
  otherAdsOff: 'https://www.aboutads.info/choices/',
  analyticsOff: 'https://tools.google.com/dlpage/gaoptout',
  chatbotStats: 'https://ai-chatbot.advenoh.pe.kr/admin',
}

const en: PrivacyDoc = {
  title: 'Privacy',
  description: 'Ads, cookies and visit statistics on advenoh.pe.kr and the sites under it',
  intro:
    'This page is shared by the sites under advenoh.pe.kr. It covers ads and cookies on every site that shows ads, and what advenoh.pe.kr, the IT blog and the investment blog collect.',
  sections: [
    {
      id: 'ads',
      title: 'Ads',
      body: [
        'Some pages of the IT blog, the investment blog, InspireMe, moneyflow and Crisis Radar show Google AdSense ads. Google and other ad companies use cookies to show ads based on your visits to these and other websites.',
      ],
      links: [
        { label: 'How Google uses this information', href: LINK.googleAds },
        { label: 'Turn off personalized ads from Google', href: LINK.googleAdsOff },
        { label: 'Turn off personalized ads from other companies', href: LINK.otherAdsOff },
      ],
    },
    {
      id: 'consent',
      title: 'Consent in Europe',
      body: [
        'If you visit from the European Economic Area, the United Kingdom or Switzerland, a Google consent message asks whether cookies and personal data may be used for ads. You can refuse, or choose purpose by purpose. To change your choice later, use the privacy and cookie settings link at the bottom of the page with the ad.',
      ],
    },
    {
      id: 'statistics',
      title: 'Visit statistics',
      body: [
        'advenoh.pe.kr, the IT blog and the investment blog use Google Analytics to see which pages are read. It uses cookies to tell browsers apart.',
        'Page loads are also counted with Cloudflare Web Analytics, which does not use cookies.',
      ],
      links: [{ label: 'Browser add-on that blocks Google Analytics', href: LINK.analyticsOff }],
    },
    {
      id: 'chatbot',
      title: 'Blog chatbot',
      body: [
        'When you ask the chatbot on either blog, your question and the conversation so far are sent to OpenAI to write the answer. The question and the answer are stored on our server, without a name or account, to see how well the chatbot answers. Server logs may record your IP address and browser type.',
        'If you rate an answer, the question and your rating are stored and also sent to LangSmith.',
        'Questions that are asked often can appear word for word on the chatbot statistics page, which anyone can open. Please do not put personal information in a question.',
      ],
      links: [{ label: 'Chatbot statistics page', href: LINK.chatbotStats }],
    },
    {
      id: 'browser',
      title: 'Kept in your browser',
      body: [
        'Display settings such as theme and language, and the IT blog’s recent searches and recently viewed posts, are saved only in the browser you are using. They are not sent to our server.',
      ],
    },
    {
      id: 'youtube',
      title: 'YouTube videos',
      body: ['A few IT blog posts contain a YouTube video. Opening one connects your browser to YouTube (Google).'],
    },
    {
      id: 'accounts',
      title: 'Sites with a login',
      body: [
        'Sites you can log in to store more, such as your account. What they store and how to delete it is written on each site.',
      ],
      links: [
        { label: 'InspireMe', href: 'https://inspire-me.advenoh.pe.kr/en/privacy' },
        { label: 'moneyflow (Korean)', href: 'https://moneyflow.advenoh.pe.kr/privacy' },
        { label: 'Crisis Radar', href: 'https://crisis-radar.advenoh.pe.kr/en/privacy' },
      ],
    },
  ],
  contact: 'Contact',
  updated: 'Last updated',
  home: 'advenoh.pe.kr',
  otherLang: '한국어',
}

const ko: PrivacyDoc = {
  title: '개인정보 처리 안내',
  description: 'advenoh.pe.kr과 그 아래 사이트의 광고, 쿠키, 방문 통계 안내',
  intro:
    'advenoh.pe.kr 아래의 사이트가 함께 쓰는 안내입니다. 광고가 있는 모든 사이트의 광고와 쿠키, 그리고 advenoh.pe.kr·IT 블로그·투자 블로그가 모으는 정보를 적었습니다.',
  sections: [
    {
      id: 'ads',
      title: '광고',
      body: [
        'IT 블로그, 투자 블로그, InspireMe, moneyflow, Crisis Radar의 일부 화면에 구글 애드센스(Google AdSense) 광고가 있습니다. 구글과 다른 광고 회사는 쿠키를 써서, 이 사이트들이나 다른 사이트를 방문한 기록에 맞춘 광고를 보여 줍니다.',
      ],
      links: [
        { label: '구글이 이 정보를 쓰는 방법', href: LINK.googleAds },
        { label: '구글의 맞춤 광고 끄기', href: LINK.googleAdsOff },
        { label: '다른 회사의 맞춤 광고 끄기(영어)', href: LINK.otherAdsOff },
      ],
    },
    {
      id: 'consent',
      title: '유럽에서의 동의',
      body: [
        '유럽경제지역, 영국, 스위스에서 접속하면 구글의 동의 창이 쿠키와 개인정보를 광고에 써도 되는지 묻습니다. 거부하거나 목적마다 따로 고를 수 있습니다. 나중에 바꾸려면 광고가 있는 화면 맨 아래의 개인정보 및 쿠키 설정 링크를 누르면 됩니다.',
      ],
    },
    {
      id: 'statistics',
      title: '방문 통계',
      body: [
        'advenoh.pe.kr, IT 블로그, 투자 블로그는 어떤 화면이 읽히는지 보려고 구글 애널리틱스(Google Analytics)를 씁니다. 구글 애널리틱스는 브라우저를 구분하는 데 쿠키를 씁니다.',
        '화면이 몇 번 열렸는지는 Cloudflare의 방문 통계로도 셉니다. 이 통계는 쿠키를 쓰지 않습니다.',
      ],
      links: [{ label: '구글 애널리틱스를 막는 브라우저 부가기능', href: LINK.analyticsOff }],
    },
    {
      id: 'chatbot',
      title: '블로그 챗봇',
      body: [
        '두 블로그의 챗봇에 질문하면 그 질문과 앞서 나눈 대화를 OpenAI로 보내 답을 만듭니다. 질문과 답은 챗봇이 잘 답하는지 보려고 서버에 저장합니다. 이름이나 계정은 함께 저장하지 않습니다. 서버 접속 기록에는 IP 주소와 브라우저 종류가 남을 수 있습니다.',
        '답을 평가하면 그 질문과 평가를 저장하고 LangSmith에도 보냅니다.',
        '자주 나온 질문은 누구나 볼 수 있는 챗봇 통계 화면에 글자 그대로 나올 수 있습니다. 질문에 개인정보를 적지 말아 주세요.',
      ],
      links: [{ label: '챗봇 통계 화면', href: LINK.chatbotStats }],
    },
    {
      id: 'browser',
      title: '브라우저에 저장하는 것',
      body: [
        '테마와 언어 같은 화면 설정, IT 블로그의 최근 검색어와 최근 본 글은 쓰고 있는 브라우저에만 저장합니다. 서버로 보내지 않습니다.',
      ],
    },
    {
      id: 'youtube',
      title: '유튜브 영상',
      body: ['IT 블로그의 몇몇 글에는 유튜브 영상이 있습니다. 그 글을 열면 브라우저가 유튜브(Google)에 연결됩니다.'],
    },
    {
      id: 'accounts',
      title: '로그인하는 사이트',
      body: [
        '로그인하는 사이트는 계정처럼 더 저장하는 것이 있습니다. 무엇을 저장하고 어떻게 지우는지는 각 사이트의 안내에 있습니다.',
      ],
      links: [
        { label: 'InspireMe', href: 'https://inspire-me.advenoh.pe.kr/privacy' },
        { label: 'moneyflow', href: 'https://moneyflow.advenoh.pe.kr/privacy' },
        { label: 'Crisis Radar', href: 'https://crisis-radar.advenoh.pe.kr/privacy' },
      ],
    },
  ],
  contact: '문의',
  updated: '고친 날',
  home: 'advenoh.pe.kr',
  otherLang: 'English',
}

export const privacyDocs: Record<Locale, PrivacyDoc> = { en, ko }
