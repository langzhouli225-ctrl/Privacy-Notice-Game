import { Chapter } from '../types';

export const chaptersList: Chapter[] = [
  {
    id: 'collection',
    title: '我们收集哪些您的个人信息',
    correctDropZone: 'section_a',
    correctIsOnline: 'no',
    reasons: [
      { id: 'A', text: '因为该问卷的目的是向员工提供福利，因此无需告知收集哪些个人信息', isCorrect: false },
      { id: 'B', text: '家族病史为敏感个人信息，但注册页未提供敏感个人信息单独同意', isCorrect: true },
      { id: 'C', text: '健康问卷收集健康信息属于常规操作，无需特别说明', isCorrect: false }
    ],
    body: '我们主要收集您的以下个人信息：\n\n• **基本信息**：姓名、电子邮箱地址、电话号码、收货地址。\n• **教育工作信息**：职位。\n• **健康生理信息**：身高、体重、**家族病史**、生活方式。'
  },
  {
    id: 'purpose',
    title: '我们如何使用您的个人信息',
    correctDropZone: 'section_b',
    correctIsOnline: 'no',
    reasons: [
      { id: 'A', text: '只要用户填写问卷，就无需说明处理个人信息的具体用途', isCorrect: false },
      { id: 'B', text: '处理目的数量过多，应当合并为一个统一目的', isCorrect: false },
      { id: 'C', text: '未写明各个处理目的所需收集的对应个人信息字段', isCorrect: true }
    ],
    body: '赛诺菲承诺仅出于以下明确、清晰、合法的目的对您的个人信息进行处理：\n\n• 用于接收问卷邀请\n• 用于开展健康评估\n• 用于在评估结束后寄送礼品'
  },
  {
    id: 'entrust_share_transfer_disclosure',
    title: '我们如何委托处理、共享、转让、公开披露您的个人信息',
    correctDropZone: 'section_c',
    correctIsOnline: 'yes',
    reasons: [
      { id: 'A', text: '应当详细列明 SurveyTech 的详细联系方式和地址', isCorrect: false },
      { id: 'B', text: '针对“委托处理”，缺少数据处理的具体技术规范', isCorrect: false },
      { id: 'C', text: '未说明委托处理服务商是否通过供应商信息风险评估流程', isCorrect: false }
    ],
    body: '1）**委托处理**\n为实现本声明所列示的部分个人信息处理活动的目的，赛诺菲委托下列服务提供商，该供应商将作为受托处理者收集和处理数据，他们将代表赛诺菲并按照其收到的指示行事：\nSurveyTech 平台将运行问卷并进行分析，以生成关于员工健康状态的相关见解。\n\n2）**共享**\n我们可能会根据法律法规规定，或按监管部门的强制性要求，向相关的执法机构、监管机构、政府、法院或者其他第三方提供您的个人信息。如适用，在进行具体的共享前，我们会根据适用法律法规的要求向您告知相关事项，并取得您的同意（法律法规另有规定的除外）。\n\n3）**转让**\n除上述提及的委托处理和共享外，我们不会将您的个人信息转让给任何公司、组织或个人。\n\n4）**公开披露**\n除非获取您的明确同意，我们不会公开披露您的个人信息。'
  },
  {
    id: 'cross_border_transfer',
    title: '您的个人信息如何在全球范围转移',
    correctDropZone: 'section_d',
    correctIsOnline: 'no',
    reasons: [
      { id: 'A', text: '未写明跨境传输涉及的具体个人信息类型和字段', isCorrect: true },
      { id: 'B', text: '注册页未提供个人信息跨境传输单独同意', isCorrect: true },
      { id: 'C', text: '只要发生跨境传输，就必须删除全部问卷数据', isCorrect: false }
    ],
    body: '赛诺菲是一家跨国组织，在全球许多国家设有分支机构、合作伙伴和分包商。因此，赛诺菲可能需要（通过访问、可视化、存储等方式）将您的个人信息传输到其他司法管辖区，包括传输至中国境外。如果赛诺菲需要对个人信息进行国际传输，我们将采取适当措施保护您的个人信息，以符合适用法律法规的要求。\n对于集团内部的个人信息传输，赛诺菲已遵照适用法律法规的要求采取一系列措施，包括但不限于建立集团实体之间的数据转移内部协议。\n请您知悉，由于 SurveyTech 平台位于境外，为了运行问卷并进行分析，我们可能将您的信息传输至境外接收方。为实现上述处理目的，境外接收方将访问、存储或使用您的个人信息，并采取多种安全技术手段保护您的个人信息。\n\n**境外接收方名称及其联系方式**：\n境外接收方：赛诺菲温思罗普工业公司 Sanofi Winthrop Industrie\n地址：82 Av Raspail - 94250 Gentilly\n邮箱：privacy-office-GLOBAL2@sanofi.com\n如果您希望向境外接收方行使您的个人信息相关权利，可以通过上述联系方式，与境外接收方联系。'
  },
  {
    id: 'security_protection',
    title: '我们如何保护您的个人信息',
    correctDropZone: 'missing_zone',
    correctIsOnline: 'no',
    reasons: [
      { id: 'A', text: '缺少安全措施说明，如加密技术、访问权限控制、员工保密义务等', isCorrect: true },
      { id: 'B', text: '缺少个人信息分类管理的具体等级标准', isCorrect: false },
      { id: 'C', text: '缺少安全事件应对机制说明，如应急预案、事件通知、监管上报等', isCorrect: true }
    ],
    body: '' // This chapter is completely missing in the source privacy policy document!
  },
  {
    id: 'retention',
    title: '我们如何存储您的个人信息',
    correctDropZone: 'section_e',
    correctIsOnline: 'no',
    reasons: [
      { id: 'A', text: '存储地点信息不明确，未说明数据存储的具体国家或地区', isCorrect: false },
      { id: 'B', text: '员工回答将无限期保留且不会被删除，违反存储期限最小化原则', isCorrect: true },
      { id: 'C', text: '未说明不同类型个人信息的差异化存储期限', isCorrect: false }
    ],
    body: '在平台中，受访者和管理者将有过往 5 年信息的访问权，以便回顾过去的反馈并跟踪发展情况。\n\n**员工的回答将在赛诺菲和SurveyTech平台上永久保存。数据将无限期保留，不会被删除。**'
  },
  {
    id: 'rights',
    title: '如何行使您的权利',
    correctDropZone: 'section_f',
    correctIsOnline: 'yes',
    reasons: [
      { id: 'A', text: '个人不能要求复制或删除自己的个人信息', isCorrect: false },
      { id: 'B', text: '个人不能要求将提供给赛诺菲的个人信息提供给其他个人信息处理者', isCorrect: false },
      { id: 'C', text: '列出的权利过多，会增加公司运营成本', isCorrect: false }
    ],
    body: '• **访问您的个人信息**。您有权访问您的个人信息并获取您的个人信息副本，但法律法规规定的例外情况除外。如数据存储在员工个人账户、赛诺菲内网或其他员工可以直接访问的网站中，您可直接对您的个人信息进行访问。\n• **要求我们更正您的错误或不完整的个人信息**。\n• **基于以下情形要求我们删除您的个人信息**：\n    - 如果处理目的已实现、无法实现或者为实现处理目的不再必要；\n    - 如果我们不再为您提供产品或服务，或者保存期限已届满；\n    - 如果我们违反法律、行政法规或者违反约定处理您的个人信息；\n    - 法律、行政法规规定的其他情形。\n• **基于适用法律法规，要求我们限制对您的信息的处理**。\n• **询问您的个人信息处理情况**。\n• **要求我们对您的个人信息处理规则进行解释说明**。\n• **对您的个人信息处理情况提出反对**。在这种情况下，您需要通过向我们解释您的具体情况来证明您的请求是合理的。\n• **要求以常用的格式将您提供给我们的某些个人信息提供给您或其他个人信息处理者**。\n\n根据《中华人民共和国个人信息保护法》等适用的法律法规，您有权行使上述权利，权利行使的方式和程序请见“如何联系我们”章节所述。'
  },
  {
    id: 'contact',
    title: '如何联系我们',
    correctDropZone: 'section_g',
    correctIsOnline: 'no',
    reasons: [
      { id: 'A', text: '提供监管投诉渠道会增加公司的合规风险', isCorrect: false },
      { id: 'B', text: '联系方式单一，缺少电话、传真或邮寄地址等备选渠道', isCorrect: false },
      { id: 'C', text: '联系邮箱使用个人Gmail账户，而非公司官方邮箱地址', isCorrect: true }
    ],
    body: '如您对本声明的内容有任何疑问、意见或建议，请通过以下方式与我们联系：\n\n电子邮箱：**zhang.san@gmail.com**\n\n一般情况下，我们将在验证您的身份后的十五日内予以回复。如果您对我们的回复不满意，特别是我们对个人信息的收集和处理损害了您的合法权益，您还可以向网信、公安等监管部门进行举报或投诉。\n\n最后更新：2026 年 6 月'
  }
];

export const dropZonesMapping = [
  { id: 'section_a', label: '章节 A' },
  { id: 'section_b', label: '章节 B' },
  { id: 'section_c', label: '章节 C' },
  { id: 'section_d', label: '章节 D' },
  { id: 'section_e', label: '章节 E' },
  { id: 'section_f', label: '章节 F' },
  { id: 'section_g', label: '章节 G' }
];
