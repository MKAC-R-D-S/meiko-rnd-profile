/* Solution listing D. Load before app.js; shared globals are read only when called. */
function solutionListingD() {
  const tx = (vi, en, ja) => t(vi, en, ja);
  const route = (id, label, cls = '') => a(id, label, cls);
  const solutionCard = ({ number, id, title, intro, audience, need, flow, products, productLinks, contact }) => `
    <article class="sl-solution" aria-labelledby="sl-${id}-title">
      <div class="sl-solution-head">
        <div><span class="sl-kicker">${number} / ${tx('BÀI TOÁN VẬN HÀNH','OPERATIONAL NEED','運用課題')}</span>
          <h2 id="sl-${id}-title">${title}</h2><p class="sl-intro">${intro}</p></div>
        <a class="sl-open" href="#solution/${id}" aria-label="${tx('Tìm hiểu giải pháp: ','Explore solution: ','ソリューションを見る: ')}${title}">${tx('Khám phá giải pháp','Explore solution','詳しく見る')} <span aria-hidden="true">↗</span></a>
      </div>
      <div class="sl-solution-grid">
        <div class="sl-diagram" role="img" aria-label="${flow.map(x=>x.label).join(' → ')}">
          <div class="sl-diagram-label">${tx('SƠ ĐỒ KHÁI NIỆM','CONCEPTUAL FLOW','概念フロー')}</div>
          <div class="sl-flow">${flow.map((x,i)=>`${i?'<span class="sl-arrow" aria-hidden="true">→</span>':''}<div class="sl-node"><span>${String(i+1).padStart(2,'0')}</span><b>${x.label}</b><small>${x.note}</small></div>`).join('')}</div>
          <p>${tx('Luồng cần khảo sát theo cấu hình thực tế; sơ đồ không xác nhận tích hợp hoặc nghiệm thu.','Flow to assess against the actual configuration; this diagram does not confirm integration or acceptance.','実際の構成に応じて調査する概念図です。連携や検収を示すものではありません。')}</p>
        </div>
        <div class="sl-facts">
          <div><span class="sl-kicker">${tx('PHÙ HỢP ĐỂ BẮT ĐẦU','A PLACE TO START','相談の対象')}</span><p>${audience}</p></div>
          <div><span class="sl-kicker">${tx('NHU CẦU CẦN LÀM RÕ','QUESTIONS TO CLARIFY','確認したいこと')}</span><p>${need}</p></div>
          <div><span class="sl-kicker">${tx('CẤU PHẦN CẦN XEM XÉT','COMPONENTS TO ASSESS','検討する構成')}</span><p>${products}</p><div class="sl-product-links">${productLinks.map(([id,name])=>route(`product/${id}`,name,'sl-product-link')).join('')}</div></div>
        </div>
      </div>
      <div class="sl-solution-foot"><p>${tx('Tiếp theo: trao đổi điểm đo, nguồn sự kiện, môi trường, giao diện và người phụ trách.','Next: discuss measurement points, event sources, environment, interfaces and ownership.','次に測定点、イベント発生源、環境、インターフェース、担当範囲を確認します。')}</p>
        <div>${route(`solution/${id}`, tx('Xem cách tiếp cận','View the approach','進め方を見る'),'sl-text-link')}${route(`contact/solution-${id}`, contact,'sl-button')}</div>
      </div>
    </article>`;

  const signals = solutionCard({
    number:'01', id:'signals',
    title:tx('Theo dõi tín hiệu thiết bị','Monitor equipment signals','機器信号のモニタリング'),
    intro:tx('Xác định điểm đo và đường đi của dữ liệu trước khi chọn cấu hình theo dõi.','Define measurement points and data paths before selecting a monitoring configuration.','監視構成を選ぶ前に、測定点とデータ経路を整理します。'),
    audience:tx('Đội vận hành, bảo trì và kỹ thuật nhà máy đang cần thống nhất thiết bị nào cần quan sát và ai sẽ dùng thông tin.','Factory operations, maintenance and engineering teams deciding what to observe and who will use the information.','監視対象と情報の利用者を整理したい工場の運用・保全・技術チーム。'),
    need:tx('Loại tín hiệu, vị trí, nguồn cấp, môi trường lắp đặt, giao diện hiện có và đích sử dụng dữ liệu.','Signal type, location, power, installation environment, existing interfaces and intended data destination.','信号種別、設置場所、電源、設置環境、既存インターフェース、データの利用先。'),
    products:tx('MESI-V1 là ứng viên theo dõi dòng điện; MGWI-V1 là ứng viên gateway. Model, revision, dải đo, giao tiếp và tương thích cần được xác nhận theo cấu hình.','MESI-V1 is a candidate for current monitoring; MGWI-V1 is a candidate gateway. Model, revision, range, interfaces and compatibility need configuration-specific confirmation.','MESI-V1は電流監視、MGWI-V1はゲートウェイの候補です。型式、revision、測定範囲、接続、互換性は構成ごとに確認が必要です。'),
    productLinks:[['mesi-v1','MESI-V1'],['mgwi-v1','MGWI-V1']],
    flow:[
      {label:tx('Thiết bị','Equipment','設備'),note:tx('Vị trí & điều kiện','Location & conditions','場所・条件')},
      {label:tx('Tín hiệu','Signal','信号'),note:tx('Điểm đo cần chọn','Points to define','測定点を整理')},
      {label:tx('Kết nối','Connectivity','接続'),note:tx('Giao diện cần đối chiếu','Interfaces to review','接続を確認')},
      {label:tx('Thông tin','Information','情報'),note:tx('Nơi dùng cần xác định','Destination to define','利用先を確認')}
    ],
    contact:tx('Trao đổi nhu cầu theo dõi','Discuss signal monitoring','信号監視について相談')
  });
  const alerts = solutionCard({
    number:'02', id:'alerts',
    title:tx('Cảnh báo tại hiện trường','On-site notifications','現場への通知'),
    intro:tx('Làm rõ sự kiện bắt đầu từ đâu, ai cần nhận thông tin và quy trình phản hồi được tổ chức thế nào.','Clarify where an event starts, who needs the information and how a response is organized.','イベントの発生元、通知先、対応手順を整理します。'),
    audience:tx('Đội vận hành cần thống nhất cách chuyển một sự kiện đã xác định tới người có thể xem xét và phản hồi.','Operations teams aligning how a defined event reaches someone who can review and respond.','定義したイベントを確認・対応できる担当者へ伝える方法を整理したい運用チーム。'),
    need:tx('Nguồn sự kiện, điều kiện kích hoạt, mức ưu tiên, người nhận theo ca, kênh thông báo và cách xác nhận trách nhiệm.','Event source, trigger conditions, priority, shift recipients, notification channel and acknowledgement responsibilities.','イベント発生源、条件、優先度、勤務ごとの通知先、通知手段、確認責任。'),
    products:tx('MGAW-V1 là ứng viên thiết bị thông báo. Cần xác nhận nguồn sự kiện, cấu hình đầu ra, môi trường, BOM và quan hệ với gateway trước khi chốt.','MGAW-V1 is a candidate notification device. Event source, outputs, environment, BOM and gateway relationship need confirmation before scope is set.','MGAW-V1は通知機器の候補です。範囲を決める前に、イベント発生源、出力、環境、BOM、ゲートウェイとの関係を確認します。'),
    productLinks:[['mgaw-v1','MGAW-V1']],
    flow:[
      {label:tx('Sự kiện','Event','イベント'),note:tx('Nguồn & điều kiện','Source & trigger','発生源・条件')},
      {label:tx('Định tuyến','Routing','通知先'),note:tx('Nhóm nhận & kênh','Recipients & channel','通知先・手段')},
      {label:tx('Hiện trường','Field output','現場出力'),note:tx('Thiết bị cần khảo sát','Devices to assess','機器を検討')},
      {label:tx('Phản hồi','Response','対応'),note:tx('Trách nhiệm & ghi nhận','Ownership & record','責任・記録')}
    ],
    contact:tx('Trao đổi nhu cầu cảnh báo','Discuss on-site notifications','現場通知について相談')
  });

  return `<div class="sl-page"><div class="sl-wrap">
    ${bread(tx('Giải pháp','Solutions','ソリューション'))}
    <header class="sl-hero"><div><span class="sl-kicker">MEIKO IoT / SOLUTIONS</span><h1>${tx('Bắt đầu từ bài toán tại hiện trường.','Start with the need on site.','現場の課題から始める。')}</h1>
      <p>${tx('Làm rõ điều cần theo dõi hoặc sự kiện cần chuyển tới đội vận hành. Từ đó cùng xem xét cấu phần, điều kiện tích hợp và thông tin cần trao đổi.','Clarify what needs monitoring or which event should reach operations. Then review components, integration conditions and the information to discuss.','監視したい内容や運用チームへ伝えるイベントを整理し、構成要素、連携条件、相談事項を確認します。')}</p>
      <div class="sl-hero-links">${route('solution/signals',tx('Theo dõi tín hiệu','Monitor signals','信号監視'),'sl-chip')}${route('solution/alerts',tx('Cảnh báo hiện trường','On-site notifications','現場通知'),'sl-chip')}</div>
    </div><aside class="sl-hero-aside"><b>${tx('Chưa chắc chọn bài toán nào?','Not sure where to start?','どこから始めるか迷っていますか？')}</b><p>${tx('Chia sẻ thiết bị, quy trình hoặc câu hỏi đang có. Có thể bắt đầu bằng tư vấn chung, chưa cần chọn model.','Share the equipment, workflow or question you have. Start with a general consultation; you do not need to choose a model first.','設備、業務フロー、確認したいことからご相談ください。最初に型式を選ぶ必要はありません。')}</p>${route('contact',tx('Trao đổi nhu cầu chung','Discuss your requirements','要件を相談'),'sl-text-link')}</aside>
    </header>

    <section class="sl-solutions" aria-label="${tx('Hai bài toán giải pháp','Two solution areas','2つの課題')}" id="sl-options">${signals}${alerts}</section>

    <section class="sl-capabilities" aria-labelledby="sl-cap-title"><div class="sl-section-heading"><div><span class="sl-kicker">${tx('NĂNG LỰC LIÊN QUAN','RELATED CAPABILITIES','関連する能力')}</span><h2 id="sl-cap-title">${tx('Mở rộng trao đổi theo phạm vi phù hợp','Explore the relevant capability scope','必要に応じて能力範囲を確認')}</h2></div>
      <p>${tx('Platform, Cloud, AI và End-to-end là các chủ đề năng lực cần trao đổi theo phạm vi và trạng thái thực tế. Từng nội dung cần xác nhận cấu phần, trách nhiệm và bằng chứng phù hợp.','Platform, Cloud, AI and End-to-end are capability topics to discuss against actual scope and status. Components, responsibilities and evidence need confirmation for each.','Platform、Cloud、AI、End-to-endは実際の範囲と状況に応じて相談する能力領域です。構成、責任、根拠の確認が必要です。')}</p>
    </div><div class="sl-cap-grid">${[
      ['Platform',tx('Chức năng, người dùng và trạng thái hệ thống cần xác định.','System status, functions and users to clarify.','機能、利用者、システム状況を確認。')],
      ['Cloud',tx('Mô hình triển khai, dữ liệu và trách nhiệm vận hành cần trao đổi.','Discuss deployment, data and operating responsibilities.','導入方式、データ、運用責任を相談。')],
      ['AI',tx('Bài toán, đầu vào, đầu ra và cách đánh giá cần xác định.','Define the use case, inputs, outputs and evaluation.','用途、入力、出力、評価方法を確認。')],
      ['End-to-end',tx('Làm rõ phạm vi và trách nhiệm giữa Meiko, khách hàng và bên liên quan.','Clarify scope and responsibilities across Meiko, the customer and other parties.','Meiko、顧客、関係者間の範囲と責任を整理。')]
    ].map(([name,body],i)=>`<a href="#capabilities" class="sl-cap" aria-label="${name} — ${tx('Tìm hiểu năng lực','Explore capabilities','能力を見る')}"><span>0${i+1}</span><b>${name}</b><p>${body}</p><small>${tx('Xem phạm vi năng lực','Explore capabilities','能力範囲を見る')} ↗</small></a>`).join('')}</div>
      <p class="sl-boundary">${tx('Định hướng O05 bao gồm cả bốn mảng; trang này không khẳng định hệ thống cụ thể đã vận hành hoặc bàn giao. Cloud và AI được xem xét khi phù hợp, không mặc định là bắt buộc.','O05 includes all four areas; this page does not claim that a specific system is operational or delivered. Cloud and AI are considered where relevant, not assumed as mandatory.','O05は4領域を含みますが、特定システムの稼働・提供を示すものではありません。CloudやAIは必要に応じて検討し、必須とはしません。')}</p>
    </section>

    <section class="sl-discovery" aria-labelledby="sl-discovery-title"><div><span class="sl-kicker">${tx('CHUẨN BỊ CHO BUỔI TRAO ĐỔI','PREPARE FOR A DISCUSSION','相談前の準備')}</span><h2 id="sl-discovery-title">${tx('Vài thông tin giúp bắt đầu','A few details help us start','相談のための確認事項')}</h2><p>${tx('Chưa cần biết đầy đủ thông số. Chỉ cần chia sẻ những gì bạn đã biết; các điểm còn thiếu có thể cùng làm rõ.','You do not need every specification. Share what you know; we can clarify the rest together.','すべての仕様が分からなくても大丈夫です。分かる範囲を共有し、残りは相談しながら整理できます。')}</p></div><ol>${[
      tx('Thiết bị hoặc quy trình liên quan','Equipment or process involved','対象設備・工程'),
      tx('Tín hiệu cần theo dõi hoặc sự kiện cần thông báo','Signal to monitor or event to notify','監視する信号・通知するイベント'),
      tx('Vị trí, môi trường và điều kiện kết nối đã biết','Known location, environment and connection conditions','場所、環境、接続条件'),
      tx('Người dùng thông tin và cách phản hồi mong muốn','Who uses the information and the intended response','情報の利用者・希望する対応')
    ].map((x,i)=>`<li><span>0${i+1}</span>${x}</li>`).join('')}</ol><div class="sl-discovery-cta">${route('contact',tx('Bắt đầu trao đổi chung','Start a general discussion','まずは相談する'),'sl-button')}</div></section>

    <section class="sl-faq" aria-labelledby="sl-faq-title"><span class="sl-kicker">FAQ</span><h2 id="sl-faq-title">${tx('Câu hỏi thường gặp','Common questions','よくある質問')}</h2><details><summary>${tx('Tôi chưa biết thiết bị nào phù hợp, có thể bắt đầu tư vấn không?','Can I start a consultation if I do not know which device fits?','適した機器が分からなくても相談できますか？')}</summary><p>${tx('Có. Hãy bắt đầu từ bài toán, thiết bị và điều kiện hiện trường. Model và cấu hình sẽ được xem xét sau khi có đủ thông tin.','Yes. Start with the need, equipment and site conditions. Models and configuration can be reviewed when enough information is available.','はい。課題、設備、現場条件からご相談ください。情報がそろった段階で型式や構成を検討します。')}</p></details><details><summary>${tx('Các thiết bị được nêu đã xác nhận tương thích với nhau chưa?','Are the listed devices confirmed to be compatible with one another?','記載された機器間の互換性は確認済みですか？')}</summary><p>${tx('Chưa. MESI-V1, MGWI-V1 và MGAW-V1 là cấu phần ứng viên theo bài toán; giao diện, revision, BOM và cấu hình cần được kỹ thuật đối chiếu.','No. MESI-V1, MGWI-V1 and MGAW-V1 are candidate components for these needs; engineering must review interfaces, revisions, BOM and configuration.','いいえ。MESI-V1、MGWI-V1、MGAW-V1は候補構成要素です。インターフェース、revision、BOM、構成を技術確認する必要があります。')}</p></details><details><summary>${tx('Mọi giải pháp đều cần Cloud hoặc AI?','Does every solution require Cloud or AI?','すべてのソリューションにCloudやAIが必要ですか？')}</summary><p>${tx('Không. Mỗi bài toán cần xác định đường đi dữ liệu và phạm vi phù hợp. Cloud hoặc AI chỉ được xem xét khi đáp ứng nhu cầu và điều kiện đã trao đổi.','No. Each need calls for a suitable data path and scope. Cloud or AI is considered only when it fits the requirements and agreed conditions.','いいえ。課題に応じてデータ経路と範囲を決めます。CloudやAIは要件や条件に合う場合に検討します。')}</p></details><details><summary>${tx('Có thể đặt lịch demo ngay trên trang không?','Can I book a demo directly on this page?','このページからデモを予約できますか？')}</summary><p>${tx('Bạn có thể hỏi về khả năng demo. Cấu hình và đầu mối cần được xác nhận trước; trang không đặt lịch tự động hay cam kết thời gian.','You can ask whether a demo is possible. Configuration and an owner need confirmation first; this page does not book a time or promise availability.','デモの可否をご相談いただけます。構成と担当者の確認が必要です。このページで自動予約や提供時期の確約は行いません。')}</p></details></section>

    <footer class="sl-final"><div><span class="sl-kicker">MEIKO IoT / ${tx('TRAO ĐỔI KỸ THUẬT','TECHNICAL DISCUSSION','技術相談')}</span><h2>${tx('Bắt đầu từ điều bạn cần làm rõ.','Start with what you need to clarify.','確認したいことから始めましょう。')}</h2><p>${tx('Cùng xác định bài toán, cấu phần cần xem xét và thông tin cần xác minh tiếp theo.','Discuss the need, components to assess and what should be verified next.','課題、検討する構成要素、次に確認することを相談できます。')}</p></div><div>${route('contact',tx('Yêu cầu tư vấn / báo giá','Request consultation / quotation','相談・見積りを依頼'),'sl-button')}${route('capabilities',tx('Tìm hiểu năng lực','Explore capabilities','能力を見る'),'sl-text-link')}</div></footer>
  </div></div>`;
}
