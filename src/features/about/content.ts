import type { Locale } from '../../data/types';

interface AboutItem { icon: string; title: string; body: string; }
interface AboutValue extends AboutItem { lead: string; }
interface AboutContent {
  title: string;
  meta: string;
  headline: string;
  introductionTitle: string;
  introduction: string[];
  missionTitle: string;
  mission: string;
  visionTitle: string;
  vision: string;
  valuesTitle: string;
  values: AboutValue[];
  strengthsTitle: string;
  strengths: AboutItem[];
}

export const aboutContent: Record<Locale, AboutContent> = {
  zh: {
    title: '关于扎马星辰',
    meta: '深圳市扎马星辰科技有限公司为企业提供 AI 协作平台与业务场景落地服务，以 TeGo 数字员工协作平台为核心，连接岗位职责、企业知识与业务工具。',
    headline: 'AI 协作平台与业务场景落地',
    introductionTitle: '公司介绍',
    introduction: [
      '深圳市扎马星辰科技有限公司，是一家为企业提供 AI 协作平台与业务场景落地服务的科技公司。',
      '我们以 TeGo 数字员工协作平台为核心，将岗位职责、企业知识与业务工具连接起来，让数字员工融入组织，与人类团队围绕共同目标协作，交付可审阅、可验收的工作成果。',
      '我们围绕企业具体任务，提供业务梳理、场景配置、系统对接、联调验证和运行支持服务，并将有效的规则、流程与模板整理为可维护、可复用的工作方法。',
    ],
    missionTitle: '我们的使命',
    mission: '让 AI 服务业务，让知识与经验持续创造价值',
    visionTitle: '我们的愿景',
    vision: '成为企业 AI 协作领域值得信赖的科技公司',
    valuesTitle: '我们的价值观',
    values: [
      { icon: 'wrench', title: '躬身实践', lead: '以自身为始，以实战为尺。', body: '从自身工作和具体业务出发，亲自使用产品、验证方法，用实际运行与交付结果检验工作。' },
      { icon: 'check', title: '知行合一', lead: '所言即所能，所诺即所成。', body: '准确说明产品能力和交付范围，让对外表达、实际能力与交付成果保持一致。' },
      { icon: 'shield', title: '信任基石', lead: '坦诚为道，信任为基。', body: '如实沟通进展、问题与变更，按授权使用企业资料和业务工具，认真对待客户与同事的信任。' },
      { icon: 'target', title: '价值导向', lead: '以成果为终，以价值为衡。', body: '围绕业务目标检查交付成果，关注使用效果，并根据反馈持续改进。' },
    ],
    strengthsTitle: '核心优势',
    strengths: [
      { icon: 'layers', title: '产品创新', body: '以 TeGo 数字员工协作平台为核心，将数字员工、企业知识、业务工具与成果协作组织在同一平台，持续拓展企业 AI 应用的产品形态。' },
      { icon: 'cpu', title: '技术领先', body: '围绕多 Agent 协同、技能编排与执行治理持续研发，支撑复杂任务分工、跨工具执行和全过程回溯。' },
      { icon: 'search', title: '业务洞察', body: '理解企业经营目标、业务流程与管理要求，识别关键问题，将业务需求转化为可实施的 AI 应用方案。' },
      { icon: 'message', title: '品质服务', body: '提供专业响应、清晰沟通与持续支持，围绕系统联调、人员使用和运行改进，持续服务企业应用。' },
    ],
  },
  en: {
    title: 'About Zhama Xingchen',
    meta: 'Shenzhen Zhama Xingchen Technology Co., Ltd. provides an AI collaboration platform and implementation services, connecting job responsibilities, enterprise knowledge and business tools through TeGo.',
    headline: 'AI collaboration platform and business implementation services',
    introductionTitle: 'Company introduction',
    introduction: [
      'Shenzhen Zhama Xingchen Technology Co., Ltd. is a technology company providing an AI collaboration platform and business implementation services for enterprises.',
      'Our core product, TeGo Digital Employee Collaboration Platform, connects job responsibilities, enterprise knowledge and business tools. It brings digital employees into the organization to work alongside human teams toward shared goals and deliver work that can be reviewed and checked against acceptance criteria.',
      'For specific business tasks, we provide workflow analysis, use case configuration, systems integration, integration testing and operational support. We turn effective rules, processes and templates into working methods that can be maintained and reused.',
    ],
    missionTitle: 'Our mission',
    mission: 'Put AI to work for business, and help knowledge and experience keep creating value.',
    visionTitle: 'Our vision',
    vision: 'Become a trusted technology company in enterprise AI collaboration.',
    valuesTitle: 'Our values',
    values: [
      { icon: 'wrench', title: 'Hands-on practice', lead: 'Start with ourselves. Measure through real work.', body: 'Start with our own work and specific business needs. Use the product ourselves, test our methods, and assess our work through operational results and delivery outcomes.' },
      { icon: 'check', title: 'Knowledge into action', lead: 'Say what we can do. Deliver what we promise.', body: 'Describe product capabilities and delivery scope accurately. Keep what we say, what the product can do and what we deliver consistent.' },
      { icon: 'shield', title: 'Trust as a foundation', lead: 'Act with candor. Build on trust.', body: 'Communicate progress, problems and changes honestly. Use enterprise materials and business tools within authorized limits, and take the trust of customers and colleagues seriously.' },
      { icon: 'target', title: 'Value-driven work', lead: 'Work toward outcomes. Measure by value.', body: 'Assess deliverables against business goals, pay attention to how they work in use, and keep improving based on feedback.' },
    ],
    strengthsTitle: 'Core strengths',
    strengths: [
      { icon: 'layers', title: 'Product innovation', body: 'With TeGo Digital Employee Collaboration Platform at the core, we bring digital employees, enterprise knowledge, business tools and collaboration on deliverables into one platform, and continue developing ways to use AI in enterprise work.' },
      { icon: 'cpu', title: 'Technical leadership', body: 'We continue developing multi-Agent collaboration, skill orchestration and execution governance to support the division of complex tasks, execution across tools and tracing the full work process.' },
      { icon: 'search', title: 'Business insight', body: 'We study enterprise goals, business processes and management requirements, identify key problems, and turn business needs into AI application plans that can be implemented.' },
      { icon: 'message', title: 'Quality service', body: 'We provide professional responses, clear communication and ongoing support for systems integration, adoption and operational improvement.' },
    ],
  },
};
