import React from 'react';
import { ChevronRight, Info } from 'lucide-react';

export interface ModuleMetadata {
  name: string;
  writingRequirements: string[];
  correctPosition: string;
  correctIsOnline: string;
  correctReasons: string[];
  allReasons: { id: string; text: string }[];
  reasonAnalysis: string;
}

export interface StandardSection {
  id: string;
  title: string;
  type?: 'register_card' | 'text';
  content: React.ReactNode;
  writingRequirements: string[];
}

export const MODULE_METADATA: Record<string, ModuleMetadata> = {
  register_page: {
    name: '左侧注册页：同意机制',
    writingRequirements: [
      '涉及敏感个人信息处理的，应取得单独同意；',
      '单独同意不应被合并在一个笼统同意勾选框中。'
    ],
    correctPosition: '不参与放置',
    correctIsOnline: '是，可以上线',
    correctReasons: [],
    allReasons: [
      { id: 'A', text: '员工福利项目必须取得员工直属经理的额外确认，否则同意无效' },
      { id: 'B', text: '员工参与福利项目时，普通隐私声明同意和敏感个人信息单独同意必须合并为一个勾选项' },
      { id: 'C', text: '隐私声明同意应该自动勾选上，无需用户手动勾选' }
    ],
    reasonAnalysis: '注册页目前已经包含“我已完整阅读并同意本隐私声明中的个人信息处理情形”以及“为了履行目的处理本人敏感个人信息的单独同意”两个勾选框，符合合规上线要求。'
  },
  collection: {
    name: '1. 我们收集哪些您的个人信息',
    writingRequirements: [
      '列举所收集的个人信息类型，不应使用概括性语言；如“我们收集您的身份等相关信息”此类描述',
      '若涉及敏感个人信息，需单独列出并说明必要性；',
      '应说明处理敏感个人信息对个人权益可能产生的影响。'
    ],
    correctPosition: '章节 A (Section A)',
    correctIsOnline: '否，需要修改',
    correctReasons: [
      '家族病史为敏感个人信息，需要告知处理敏感个人信息的必要性以及对个人权益的影响'
    ],
    allReasons: [
      { id: 'A', text: '因为该问卷的目的是向员工提供福利，因此无需告知收集哪些个人信息' },
      { id: 'B', text: '家族病史为敏感个人信息，需要告知处理敏感个人信息的必要性以及对个人权益的影响' },
      { id: 'C', text: '该问卷收集信息属于人力资源管理所必须的，因此无需特别说明' }
    ],
    reasonAnalysis: '该章节列明了收集的个人信息类型，但未进一步说明处理“家族病史”这一敏感个人信息的必要性及其对个人权益可能产生的影响。'
  },
  purpose: {
    name: '2. 我们如何使用您的个人信息',
    writingRequirements: [
      '详细列举收集和使用个人信息的业务功能，不应使用概括性语言',
      '根据不同业务功能，分别列出各业务功能所收集的个人信息类型；',
      '处理敏感个人信息还应告知处理必要性以及对个人权益的影响。'
    ],
    correctPosition: '章节 B (Section B)',
    correctIsOnline: '否，需要修改',
    correctReasons: [
      '未说明各处理目的所需的个人信息字段，以满足最小必要原则'
    ],
    allReasons: [
      { id: 'A', text: '用户填写问卷即可视同为同意赛诺菲随意使用其个人信息，无需说明处理目的' },
      { id: 'B', text: '处理目的数量过多，应当合并为一个统一目的' },
      { id: 'C', text: '未说明各处理目的所需的个人信息字段，以满足最小必要原则' }
    ],
    reasonAnalysis: '应按照不同业务功能分别列明所需个人信息类型，例如问卷邀请、健康评估、礼品寄送分别对应不同字段，以体现最小必要原则。'
  },
  entrust_share_transfer_disclosure: {
    name: '3. 我们如何委托处理、共享、转让、公开披露您的个人信息',
    writingRequirements: [
      '委托处理：披露委托处理目的和受托方类型；',
      '共享、转让：需要说明是否需要共享、转让个人信息给其他的个人信息处理者。如有，还需详细说明接收方的名称或者姓名、联系方式、处理目的、处理方式 and 个人信息的种类；',
      '公开披露：需要说明是否需要公开披露，并详细描述需要公开披露的个人信息类型、原因、是否对个人信息主体带来高危风险。'
    ],
    correctPosition: '章节 C (Section C)',
    correctIsOnline: '是，可以上线',
    correctReasons: [],
    allReasons: [
      { id: 'A', text: '应当详细列明 SurveyTech 的详细联系方式和地址' },
      { id: 'B', text: '针对“委托处理”，缺少数据处理的具体技术规范' },
      { id: 'C', text: '未说明委托处理服务商是否通过供应商信息风险评估流程' }
    ],
    reasonAnalysis: '该章节已经说明了委托处理、共享、转让和公开披露的主要处理安排。'
  },
  cross_border_transfer: {
    name: '4. 您的个人信息如何在全球范围转移',
    writingRequirements: [
      '如果当前业务不涉及个人信息出境，应清晰说明不会将个人信息传输至中国境外；',
      '如果未来发生个人信息跨境传输，应根据适用法律法规另行告知，并在需要时取得单独同意；'
    ],
    correctPosition: '章节 D (Section D)',
    correctIsOnline: '是，可以上线',
    correctReasons: [],
    allReasons: [
      { id: 'A', text: '只要赛诺菲是跨国公司，就一定构成个人信息出境' },
      { id: 'B', text: '只要SurveyTech是服务提供商，就必然发生个人信息跨境传输' },
      { id: 'C', text: '即使当前不发生跨境传输，也必须提前取得个人信息跨境传输的单独同意' }
    ],
    reasonAnalysis: '当前隐私声明已相应说明不发生个人信息出境。不应仅因公司为跨国公司或供应商具有海外背景，就当然认定为个人信息出境。'
  },
  security_protection: {
    name: '5. 我们如何保护您的个人信息',
    writingRequirements: [
      '详细说明个人信息控制者对个人信息进行安全保护的措施；',
      '应描述提供个人信息后可能存在的安全风险；',
      '应表明发生个人信息安全事件后，将及时告知个人信息主体。'
    ],
    correctPosition: '缺失的关键章节区域 (missing_zone)',
    correctIsOnline: '未参与',
    correctReasons: [],
    allReasons: [],
    reasonAnalysis: '该章节为缺陷版中完全缺失的章节，应正确归类为“缺失的关键章节”。'
  },
  retention: {
    name: '6. 我们如何存储您的个人信息',
    writingRequirements: [
      '根据个人信息使用情况，注明不同类型个人信息预计的保留时间；',
      '不可无限期保留数据。'
    ],
    correctPosition: '章节 E (Section E)',
    correctIsOnline: '否，需要修改',
    correctReasons: [
      '员工回答将无限期保留，违反存储期限最小化原则'
    ],
    allReasons: [
      { id: 'A', text: '存储地点信息不明确，未说明数据存储的具体国家或地区' },
      { id: 'B', text: '员工回答将无限期保留，违反存储期限最小化原则' },
      { id: 'C', text: '未说明不同类型个人信息的差异化存储期限' }
    ],
    reasonAnalysis: '个人信息不应无限期保留。应说明明确的保留期限，并在期限届满后删除或匿名化处理。'
  },
  rights: {
    name: '7. 如何行使您的权利',
    writingRequirements: [
      '说明个人信息主体对其个人信息拥有何种权利；',
      '说明个人信息主体行使权利的方法和程序。'
    ],
    correctPosition: '章节 F (Section F)',
    correctIsOnline: '是，可以上线',
    correctReasons: [],
    allReasons: [
      { id: 'A', text: '个人不能要求复制或删除自己的个人信息' },
      { id: 'B', text: '个人不能要求将提供给赛诺菲的个人信息提供给其他个人信息处理者' },
      { id: 'C', text: '列出的权利过多，会增加公司运营成本' }
    ],
    reasonAnalysis: '该章节已列明个人信息主体可行使的主要权利，包括访问、更正、删除、限制处理、询问、解释说明、反对处理和要求以常用格式提供个人信息等，并说明权利行使方式和程序见“如何联系我们”章节。'
  },
  contact: {
    name: '8. 如何联系我们',
    writingRequirements: [
      '提供个人信息安全问题相关反馈、投诉渠道；',
      '明确个人信息主体可以收到回应的时间；',
      '提供外部争议解决或投诉渠道，以应对无法协商解决 of 争议和纠纷。'
    ],
    correctPosition: '章节 G (Section G)',
    correctIsOnline: '是，可以上线',
    correctReasons: [],
    allReasons: [
      { id: 'A', text: '提供监管投诉渠道会增加公司的合规风险' },
      { id: 'B', text: '联系方式单一，缺少电话、传真或邮寄地址等备选渠道' },
      { id: 'C', text: '联系邮箱必须适用员工个人邮箱，否则无法确认责任人' }
    ],
    reasonAnalysis: '该章节已提供公司隐私合规办公室官方公邮，并说明一般情况下将在验证身份后的十五日内回复，同时提供监管投诉渠道。'
  }
};

export const standardSections: StandardSection[] = [
  {
    id: "register_consent",
    title: "标准注册页同意机制",
    type: "register_card",
    content: (
      <div className="space-y-4">
        <p className="text-xs text-slate-500 mb-3 leading-relaxed">
          注册页面必须针对敏感个人信息和跨境转移设置<strong>两个单独的勾选框</strong>，不能将所有同意捆绑在一起。
        </p>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 max-w-sm mx-auto shadow-sm space-y-4">
          <div className="text-center">
            <div className="w-6 h-6 mx-auto bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-black text-[9px] flex items-center justify-center rounded-md tracking-wider">
              S
            </div>
            <h4 className="text-[11px] font-bold text-slate-800 mt-1 font-sans">My Wellbeing</h4>
          </div>
          
          <div className="space-y-2">
            <div>
              <label className="block text-[9px] text-slate-500 font-semibold uppercase mb-0.5">
                您的姓名
              </label>
              <div className="bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-xs text-slate-400">
                请输入您的姓名/昵称：________
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200 space-y-2">
            <div className="flex items-start space-x-1.5 p-1 rounded hover:bg-slate-100 transition-colors">
              <input type="checkbox" checked={false} readOnly className="mt-0.5 rounded text-indigo-600 bg-white border-slate-300 pointer-events-none scale-75" />
              <span className="text-[8.5px] text-slate-600 leading-snug">
                本人已完整阅读并同意本隐私声明中的个人信息处理情形。
              </span>
            </div>

            {/* Highlighted checkbox 1 */}
            <div className="relative group flex items-start space-x-1.5 p-1 rounded bg-amber-50 border border-amber-200 hover:bg-amber-100 transition-colors cursor-help">
              <input type="checkbox" checked={false} readOnly className="mt-0.5 rounded text-indigo-600 bg-white border-amber-300 pointer-events-none scale-75 animate-pulse" />
              <span className="text-[8.5px] text-slate-700 leading-snug font-semibold">
                本人同意，为了履行本隐私声明所述的目的，处理本人的敏感个人信息。
              </span>
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-1 hidden group-hover:block bg-slate-900 text-white text-[10px] px-2 py-1 rounded shadow-lg whitespace-nowrap z-35 pointer-events-none">
                该项用于满足单独同意要求。
              </div>
            </div>
          </div>
        </div>

        {/* Collapsible Teaching Tip */}
        <details className="group border border-sky-100 bg-sky-50/70 rounded-xl p-3 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex items-center justify-between font-bold text-xs text-sky-800 cursor-pointer select-none">
            <span className="flex items-center gap-1.5">
              <span>ⓘ 如发生个人信息出境，还应增加以下单独同意：</span>
            </span>
            <span className="transition group-open:rotate-180 text-sky-500">
              <ChevronRight className="w-4 h-4 transform rotate-90 group-open:-rotate-90 transition-transform" />
            </span>
          </summary>
          <div className="mt-2 pt-2 border-t border-sky-100 text-xs text-slate-700">
            <div className="flex items-start space-x-1.5 p-1 rounded hover:bg-sky-100/50 transition-colors">
              <input type="checkbox" checked={false} readOnly className="mt-0.5 rounded text-sky-600 bg-white border-sky-300 pointer-events-none scale-75" />
              <span className="text-[8.5px] text-slate-600 leading-snug">
                本人同意公司按本隐私声明所述将本人的个人信息传输至境外接收方。
              </span>
            </div>
          </div>
        </details>
      </div>
    ),
    writingRequirements: [
      '不应只使用一个笼统同意勾选框覆盖所有处理活动；',
      '涉及敏感个人信息处理 of 应该取得单独同意。'
    ]
  },
  {
    id: "intro",
    title: "总说明段落",
    content: (
      <p className="text-xs text-slate-700 leading-relaxed font-sans">
        My Wellbeing 是一个员工福利项目，用于为员工提供健康方面的自我评估，并根据评估结果设计健康支持计划并向员工提供支持。本隐私声明旨在向您提供明确的信息，说明有关赛诺菲及其服务提供商 <strong>SURVEYTECH</strong> 将如何处理您的个人信息，用于开展下文所述的“My Wellbeing”问卷调研（以下简称“问卷”）。
      </p>
    ),
    writingRequirements: [
      '说明本隐私政策适用的个人信息控制者名称、所提供的产品或服务，以及本政策的适用范围。'
    ]
  },
  {
    id: "collection",
    title: "1. 我们收集哪些您的个人信息",
    content: (
      <div className="space-y-3 text-xs text-slate-700 leading-relaxed font-sans">
        <p>我们主要收集您的以下个人信息：</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>基本信息</strong>：姓名、电子邮箱地址、电话号码、收货地址。</li>
          <li><strong>教育工作信息</strong>：职位。</li>
          <li><strong>健康生理信息</strong>：身高、体重、家族病史、生活方式。</li>
        </ul>
        <div className="bg-amber-50 border border-amber-200 text-slate-800 p-3 rounded-xl hover:bg-amber-100 transition-all space-y-2">
          <p className="font-semibold text-slate-950">
            [修订重点] 本问卷将收集您的家族病史等个人敏感信息。我们深知此类信息的特殊性与敏感性，并郑重向您说明收集上述信息的必要性及其对您个人权益可能产生的影响。
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>必要性说明</strong>：家族病史是评估个体健康风险的重要参考维度，如果不提供该信息，"My Wellbeing"问卷调研可能无法为您提供更具针对性的个人健康自我评估结果。</li>
            <li><strong>对个人权益的影响</strong>：
              <ul className="list-disc pl-5 mt-1 space-y-0.5">
                <li><strong className="text-emerald-700">正面</strong>：精准提供健康评估结果及建议</li>
                <li><strong className="text-rose-700">风险</strong>：若发生信息泄露，可能暴露您的患病情况，造成隐私歧视、人格权益受损。我们已采取加密、访问权限管控等安全措施保护您的敏感个人信息安全。</li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    ),
    writingRequirements: [
      '列举所收集的个人信息类型，不应使用概括性语言，如“我们收集您的身份等相关信息”此类描述；',
      '若涉及敏感个人信息，需单独列出并说明必要性；',
      '应说明处理敏感个人信息对个人权益可能产生的影响。'
    ]
  },
  {
    id: "purpose",
    title: "2. 我们如何使用您的个人信息",
    content: (
      <div className="space-y-3 text-xs text-slate-700 leading-relaxed font-sans">
        <p>为了开展问卷调查，将处理以下几类个人信息：</p>
        <div className="bg-amber-50 border border-amber-200 text-slate-800 p-3 rounded-xl hover:bg-amber-100 transition-all space-y-2">
          <p className="font-semibold text-slate-950">[修订重点] 根据不同业务功能，分别列出各业务功能所收集的个人信息类型：</p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>用于接收问卷邀请</strong>：姓名、电子邮箱地址、职位</li>
            <li><strong>用于开展健康评估</strong>：身高、体重、家族病史、生活方式</li>
            <li><strong>用于在评估结束后寄送礼品</strong>：收货地址、电话号码</li>
          </ul>
        </div>
      </div>
    ),
    writingRequirements: [
      '详细列举收集和使用个人信息的业务功能，不应使用概括性语言；',
      '根据不同业务功能，分别列出各业务功能所收集的个人信息类型；',
      '处理敏感个人信息还应当向个人告知处理敏感个人信息的必要性以及对个人权益的影响。'
    ]
  },
  {
    id: "entrust_share_transfer_disclosure",
    title: "3. 我们如何委托处理、共享、转让、公开披露您的个人信息",
    content: (
      <div className="space-y-3 text-xs text-slate-700 leading-relaxed font-sans">
        <p><strong>1）委托处理</strong></p>
        <p>为实现本声明所列示的部分个人信息处理活动的目的，赛诺菲委托下列服务提供商，该供应商将作为受托处理者收集和处理数据，他们将代表赛诺菲并按照其收到的指示行事：</p>
        <p className="bg-slate-50 border border-slate-200 p-2.5 rounded-lg">
          <strong>SurveyTech 平台</strong>将运行问卷并进行分析，以生成关于员工健康状态的相关见解。
        </p>
        
        <p><strong>2）共享</strong></p>
        <p>我们可能会根据法律法规规定，或按监管部门的强制性要求，向相关的执法机构、监管机构、政府、法院或者其他第三方提供您的个人信息。如适用，在进行具体的共享前，我们会根据适用法律法规的要求向您告知相关事项，并取得您的同意（法律法规另有规定的除外）。</p>

        <p><strong>3）转让</strong></p>
        <p>除上述提及的委托处理和共享外，我们不会将您的个人信息转让给任何公司、组织或个人。</p>

        <p><strong>4）公开披露</strong></p>
        <p>除非获取您的明确同意，我们不会公开披露您的个人信息。</p>
      </div>
    ),
    writingRequirements: [
      '委托处理：披露委托处理的目的和受托方的类型；',
      '共享、转让：需要说明是否需要共享、转让个人信息给其他的个人信息处理者。如有，还需详细说明接收方的名称或者姓名、联系方式、处理目的、处理方式和个人信息的种类；',
      '公开披露：需要说明是否需要公开披露，并详细描述需要公开披露的个人信息类型、原因、是否对个人信息主体带来高危风险。'
    ]
  },
  {
    id: "cross_border_transfer",
    title: "4. 您的个人信息如何在全球范围转移",
    content: (
      <div className="space-y-4 text-xs text-slate-700 leading-relaxed font-sans">
        {/* Block A: 本轮标准表述 */}
        <div className="space-y-3">
          <p>
            原则上，我们在中华人民共和国境内收集和产生的个人信息，将存储在中华人民共和国境内。赛诺菲是一家跨国组织，在全球许多国家设有分支机构、合作伙伴和分包商。因此，赛诺菲可能需要（通过访问、可视化、存储等方式）将您的个人信息传输到其他司法管辖区，包括传输至中国境外。如果赛诺菲需要对个人信息进行国际传输，我们将采取适当措施保护您的个人信息，以符合适用法律法规的要求。例如，我们会单独向您告知关于跨境转移个人信息的相关事项，请求您对跨境转移个人信息的同意，或者在跨境转移之前实施去标识化等安全举措。
          </p>
          <p>
            对于在赛诺菲及其关联公司内的个人信息传输，赛诺菲已遵照适用法律法规的要求采取一系列措施，包括但不限于建立集团实体之间的数据转移内部协议。
          </p>
        </div>

        {/* Block B: 教学补充：如发生个人信息出境 */}
        <details className="group border border-slate-200 bg-slate-50/50 rounded-xl p-4 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex items-center justify-between font-bold text-xs text-slate-800 cursor-pointer select-none">
            <span className="flex items-center gap-1.5">
              <span>ⓘ 如发生个人信息出境，隐私声明应补充哪些内容？</span>
            </span>
            <span className="transition group-open:rotate-180 text-slate-500">
              <ChevronRight className="w-4 h-4 transform rotate-90 group-open:-rotate-90 transition-transform" />
            </span>
          </summary>
          <div className="mt-3 pt-3 border-t border-slate-200 text-xs text-slate-700 space-y-4">
            <div className="space-y-2">
              <p className="font-semibold text-slate-900">如未来发生个人信息跨境传输，应向个人告知：</p>
              <ul className="list-disc pl-5 space-y-1 text-slate-600">
                <li>出境的个人信息的种类</li>
                <li>境外接收方的处理目的、处理方式</li>
                <li>境外接收方的名称或者姓名、联系方式</li>
                <li>个人向境外接收方行使本法规定权利的方式和程序</li>
                <li>如适用，应在注册页或相应交互流程中取得个人信息跨境传输单独同意。</li>
              </ul>
            </div>

            <div className="space-y-3 pt-3 border-t border-dashed border-slate-200">
              <p className="font-semibold text-indigo-900 bg-indigo-50 px-2 py-1 rounded inline-block">示例表述：</p>
              <div className="bg-white border border-slate-200 rounded-xl p-3 space-y-3">
                <p>
                  请您知悉，为了运行问卷并进行分析，我们可能将您以下信息传输至境外接收方：
                </p>
                <ul className="list-disc pl-5 space-y-1 text-slate-600">
                  <li><strong>基本信息</strong>：姓名、电子邮箱地址、电话号码、收货地址。</li>
                  <li><strong>教育工作信息</strong>：职位。</li>
                  <li><strong>健康生理信息</strong>：身高、体重、家族病史、生活方式。</li>
                </ul>
                <p>
                  为实现上述处理目的，境外接收方将访问、存储或使用您的个人信息，并采取多种安全技术手段保护您的个人信息。
                </p>

                <div className="space-y-1 pt-2 border-t border-slate-100">
                  <p className="font-semibold text-slate-800">境外接收方名称及其联系方式</p>
                  <ul className="list-disc pl-5 space-y-1 text-slate-600">
                    <li><strong>境外接收方</strong>：赛诺菲温思罗普工业公司 Sanofi Winthrop Industrie</li>
                    <li><strong>地址</strong>：82 Av Raspail - 94250 Gentilly</li>
                    <li><strong>邮箱</strong>：privacy-office-GLOBAL2@sanofi.com</li>
                  </ul>
                </div>
                
                <p className="text-slate-500 text-[11px]">
                  如果您希望向境外接收方行使您的个人信息相关权利，可以通过上述联系方式，与境外接收方联系。
                </p>

                <p className="pt-2 border-t border-slate-100">
                  对于集团内部的个人信息传输，赛诺菲已遵照适用法律法规的要求采取一系列措施，包括但不限于建立集团实体之间的数据转移内部协议。
                </p>
              </div>
            </div>
          </div>
        </details>
      </div>
    ),
    writingRequirements: [
      '如果当前业务不涉及个人信息出境，应清晰说明不会将个人信息传输至中国境外；',
      '如果未来发生个人信息跨境传输，应根据适用法律法规另行告知，并在需要时取得单独同意。'
    ]
  },
  {
    id: "security_protection",
    title: "5. 我们如何保护您的个人信息",
    content: (
      <div className="space-y-3 text-xs text-slate-700 bg-emerald-50/20 border border-emerald-100 p-3.5 rounded-xl hover:bg-emerald-50/50 transition-all leading-relaxed font-sans">
        <div className="flex justify-between items-center mb-2 border-b border-emerald-100 pb-1.5">
          <span className="font-bold text-emerald-800 text-sm">🛡️ 新增章节</span>
          <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-bold uppercase">完全新增</span>
        </div>
        <p>
          赛诺菲已实施各种技术和组织程序和措施，以确保您的个人信息的完整性和机密性，防止未经授权的访问、使用、公开披露、篡改、损失或丢失。这些措施考虑到了技术水平、实施成本、处理的性质、范围、背景和目的，以及自然人的权利和自由受到不同可能性和严重性的风险。
        </p>
        <p className="font-semibold text-slate-900">1) 安全措施</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>我们已采取符合业界标准、合理可行的安全防护措施保护您提供的个人信息安全，防止个人信息遭到未经授权访问、公开披露、使用、修改、损失或丢失。例如，我们会使用加密技术、匿名化处理等手段来保护您的个人信息。</li>
          <li>我们对个人信息采取分类管理，采取合理可行的措施，尽力避免收集无关的个人信息。</li>
          <li>我们建立专门的管理制度、流程和组织以保障您的个人信息的安全。我们仅允许有必要知晓您的个人信息的我们及关联公司的员工、合作伙伴访问个人信息，并设置了严格的访问权限控制。我们同时会要求接触您的个人信息的员工、合作伙伴履行保密义务，明确岗位职责及行为准则，确保只有授权人员才可访问个人信息。</li>
          <li>我们会举办数据安全和隐私保护培训课程，加强对于个人信息保护的意识。</li>
        </ul>
        <p className="font-semibold text-slate-900 mt-2">2) 安全事件应对</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>我们会制定相应的网络安全事件应急预案，及时处置系统漏洞、计算机病毒、网络攻击、网络侵入等安全风险，在发生危害网络安全的事件时，我们会立即启动应急预案，采取相应的补救措施。</li>
          <li>在您的个人信息不幸发生泄露或其他涉及您个人信息安全的事件发生后，我们将按照法律法规的要求，及时向您告知：个人信息安全事件的基本情况和可能的影响、已采取或将要采取的处置措施、您可自主防范和降低风险的建议、对您的补救措施等。赛诺菲将及时将个人信息安全事件的相关情况以公告、邮件、信函、电话等方式告知您。同时，本公司还将按照监管部门要求，主动上报个人信息安全事件的处置情况。</li>
        </ul>
      </div>
    ),
    writingRequirements: [
      '详细说明个人信息控制者对个人信息进行安全保护的措施。',
      '应描述提供个人信息后可能存在的安全风险。',
      '应表明在发生个人信息安全事件后，将及时告知个人信息主体。'
    ]
  },
  {
    id: "retention",
    title: "6. 我们如何存储您的个人信息",
    content: (
      <div className="space-y-3 text-xs text-slate-700 leading-relaxed font-sans">
        <p>为完成我们在本声明中所述目的，我们必须保留您的个人信息。您的回答将存储在赛诺菲和SurveyTech平台上，</p>
        <div className="bg-amber-55 bg-amber-50 border border-amber-200 text-slate-800 p-3 rounded-xl hover:bg-amber-100 transition-all">
          <p className="font-semibold text-slate-950">[修订重点] 规范保留期限与到期销毁流程：</p>
          <p className="mt-1">
            <strong>并在完成评估后保留五年</strong>，作为对未来评估结果的参考。在您的个人信息存储期限到期后，除根据法律法规规定必须继续存储更长时间的个人信息外，我们将对您的个人信息进行<strong>删除或匿名化处理</strong>，使其处于不可被访问的状态，并留存相关删除或匿名化处理记录。
          </p>
        </div>
      </div>
    ),
    writingRequirements: [
      '根据个人信息使用情况，注明不同类型个人信息预计的保留时间；',
      '不可无限期保留数据。'
    ]
  },
  {
    id: "rights",
    title: "7. 如何行使您的权利",
    content: (
      <div className="space-y-3 text-xs text-slate-700 leading-relaxed font-sans">
        <p>按照中国相关的法律、法规、标准，我们保障您对自己的个人信息行使以下权利：</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>访问您的个人信息</strong>。您有权访问您的个人信息并获取您的个人信息副本，但法律法规规定的例外情况除外。如数据存储在员工个人账户、赛诺菲内网或其他员工可以直接访问的网站中，您可直接对您的个人信息进行访问。</li>
          <li><strong>要求我们更正您的错误或不完整的个人信息</strong>。</li>
          <li><strong>基于以下情形要求我们删除您的个人信息</strong>：
            <ul className="list-disc pl-5 mt-0.5 space-y-0.5">
              <li>如果处理目的已实现、无法实现或者为实现处理目的不再必要；</li>
              <li>如果我们不再为您提供产品或服务，或者保存期限已届满；</li>
              <li>如果我们违反法律、行政法规或者违反约定处理您的个人信息；</li>
              <li>法律、行政法规规定的其他情形。</li>
            </ul>
          </li>
          <li>基于适用法律法规，要求我们限制对您的信息的处理；</li>
          <li>询问您的个人信息处理情况；</li>
          <li>要求我们对您的个人信息处理规则进行解释说明；</li>
          <li><strong>对您的个人信息处理情况提出反对</strong>。在这种情况下，您需要通过向我们解释您的具体情况来证明您的请求是合理的。</li>
          <li><strong>要求以常用的格式将您提供给我们的某些个人信息提供给您或其他个人信息处理者</strong>。</li>
        </ul>
        <p>根据《中华人民共和国个人信息保护法》等适用的法律法规，您有权行使上述权利，权利行使的方式和程序请见“如何联系我们”章节所述。</p>
      </div>
    ),
    writingRequirements: [
      '说明个人信息主体对其个人信息拥有何种权利以及行使权利的方法。'
    ]
  },
  {
    id: "contact",
    title: "8. 如何联系我们",
    content: (
      <div className="space-y-3 text-xs text-slate-700 leading-relaxed font-sans">
        <p>如您对本声明的内容有任何疑问、意见或建议，请通过以下方式与我们联系：</p>
        <p>
          电子邮箱：<strong>privacy-office-china@sanofi.com</strong>
        </p>
        <p>
          一般情况下，我们将在验证您的身份后的十五日内予以回复。如果您对我们的回复不满意，特别是我们对个人信息的收集和处理损害了您的合法权益，您还可以向网信、公安等监管部门进行举报或投诉。
        </p>
      </div>
    ),
    writingRequirements: [
      '提供个人信息安全问题相关反馈、投诉渠道；',
      '明确个人信息主体可以收到回应的时间；',
      '需给出外部争议解决机构，以应对与个人信息主体出现无法协商解决的争议和纠纷。'
    ]
  },
  {
    id: "policy_update",
    title: "9. 本政策的更新情况",
    content: (
      <div className="space-y-3 text-xs text-slate-700 bg-emerald-50/20 border border-emerald-100 p-3.5 rounded-xl hover:bg-emerald-50/50 transition-all leading-relaxed font-sans">
        <div className="flex justify-between items-center mb-2 border-b border-emerald-100 pb-1.5">
          <span className="font-bold text-emerald-800 text-sm">🛡️ 新增章节</span>
          <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-bold uppercase">完全新增</span>
        </div>
        <p>
          我们可能会根据适用法律法规的更新、个人信息处理事项和规则的变更不时地修改本政策。我们会通过页面提示、交互流程、网站公告等方式另行向您说明信息收集的内容、范围和目的。我们邀请您定期查看本政策。
        </p>
        <p className="font-semibold text-slate-900 border-t border-emerald-100 pt-2">
          最近更新：2026年6月22日
        </p>
      </div>
    ),
    writingRequirements: [
      '说明在个人信息保护政策发生重大变化时，需及时更新隐私声明；',
      '说明通知个人信息主体的方式；',
      '说明本隐私声明的最后更新日期。'
    ]
  }
];
