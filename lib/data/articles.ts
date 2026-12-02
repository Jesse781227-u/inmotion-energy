import type { Article } from "@/lib/types";

export const articles: Article[] = [
  {
    slug: "designing-for-execution-in-nigerian-asset-development",
    title: "Designing for execution in Nigerian asset development",
    category: "Asset Development",
    excerpt:
      "A development concept is only as good as its construction sequence. Execution constraints belong in concept selection, not in the recovery plan after approval.",
    date: "2026-11-18",
    readingTime: 8,
    author: "Inmotion Energy Editorial",
    image: "/images/insight-asset.jpg",
    imageAlt:
      "Process modules and pipe racks under construction at an industrial fabrication yard in daylight.",
    featured: true,
    demo: true,
    content: [
      {
        type: "paragraph",
        text: "Asset development in Nigeria rarely fails because the subsurface story was weak. More often, a concept that looked elegant on a screening matrix meets the realities of fabrication capacity, swamp access, weather windows and a supply chain that is already committed elsewhere. Designing for execution means accepting those constraints at concept stage rather than discovering them during detailed design, when the cost of accommodation has already risen sharply.",
      },
      {
        type: "paragraph",
        text: "The practical consequence is that concept selection has to compare options on deliverability as well as recoverable volume and capital cost. A single large processing facility may offer economies of scale, but if the module weights exceed what local yards and roads can handle, the project inherits a transport problem that front-end engineering cannot solve cheaply. A cluster of smaller, standardised units may carry a higher unit cost and a lower execution risk, and the comparison should say so explicitly rather than leaving the trade-off to be discovered later.",
      },
      { type: "heading", text: "Start with the construction sequence" },
      {
        type: "paragraph",
        text: "A useful discipline is to write the construction and commissioning sequence before writing the facilities description. Which packages arrive complete, which are assembled on site, where the laydown area sits, how the heavy lifts are performed, and what the tie-in plan does to production. For asset teams, that narrative exposes interfaces that a block flow diagram hides, and it gives the cost estimate something real to price.",
      },
      {
        type: "list",
        items: [
          "Can the heaviest module be transported to site on the available road network, and does the route require upgrades that need their own approvals?",
          "Which fabrication packages depend on a single yard, and what happens to the schedule if that yard is committed to another campaign?",
          "Where are the temporary facilities, camps and laydown areas, and who owns the land access and community agreements behind them?",
          "Which commissioning activities require feed gas, power or produced water before the plant is mechanically complete?",
          "What can be pre-commissioned at the fabrication yard, and how will that work be witnessed and documented?",
        ],
      },
      {
        type: "paragraph",
        text: "Modularisation is often presented as the answer to remote or swamp locations. It helps, but only when the module boundaries follow the process and the interfaces are defined early. Splitting a system at an inconvenient point creates more site welding, more pressure testing and more chance that the as-built differs from the design. The decision is architectural rather than cosmetic, and it should be tested against the same sequence that will be used to build the asset.",
      },
      {
        type: "quote",
        text: "A concept is not executable because it can be drawn. It is executable because someone has walked through how it will be built, commissioned and operated.",
      },
      { type: "heading", text: "Local content as a planning input" },
      {
        type: "paragraph",
        text: "Nigerian content requirements are sometimes treated as a compliance exercise bolted onto procurement. Treated properly, they are a scheduling and quality input. The Nigerian Oil and Gas Industry Content Development Act sets expectations for the use of local services and materials, and the practical question is which scopes can genuinely be executed locally to the required specification, and which need a supervised transfer of capability before they can be.",
      },
      {
        type: "paragraph",
        text: "Where local capability is being developed, the plan should include the supervision, welding procedures, inspection and testing that make the transfer real. A fabrication scope awarded to a new yard without a credible quality plan transfers risk rather than capability. Budgeting for that support at concept stage is more honest than assuming it will appear in the contract, and it gives the asset team a defensible basis for deciding what to build locally and what to import.",
      },
      { type: "heading", text: "Decision gates that mean something" },
      {
        type: "paragraph",
        text: "Development plans also tend to carry stage gates that are calendar events rather than decisions. A gate should have a defined question, a defined evidence set and a defined consequence if the answer is no; if it cannot stop or reshape the project, it is a reporting milestone wearing the language of governance. For asset teams, this is where integrated planning earns its keep. Subsurface, drilling, facilities and operations each hold part of the execution risk, and the interfaces between them are where schedules slip. A single integrated plan with named owners for each interface is worth more than a library of separate functional plans that are each internally consistent and collectively impossible.",
      },
      {
        type: "callout",
        title: "A practical test",
        text: "Take the development plan and ask a construction manager, a commissioning engineer and an operations supervisor to explain their first ninety days. If the three accounts do not meet at the same interfaces, the plan is not yet integrated.",
      },
      {
        type: "paragraph",
        text: "None of this argues for caution at the expense of ambition. Nigeria's asset base needs development, and delay carries its own cost in deferred production and lost capability. The argument is narrower: execution thinking belongs in the concept, not in the recovery plan. The cheapest place to solve a transport constraint, a fabrication bottleneck or a commissioning dependency is before the concept is frozen and the contracts are shaped around it.",
      },
    ],
  },
  {
    slug: "the-exploration-decision-before-the-drilling-decision",
    title: "The exploration decision before the drilling decision",
    category: "Exploration",
    excerpt:
      "A drilling decision is the visible one. The value is settled earlier, in how the test is framed, evidenced and compared with other prospects.",
    date: "2026-10-29",
    readingTime: 7,
    author: "Inmotion Energy Editorial",
    image: "/images/insight-exploration.jpg",
    imageAlt:
      "Geologists reviewing seismic sections and well logs on large screens in a technical evaluation room.",
    featured: true,
    demo: true,
    content: [
      {
        type: "paragraph",
        text: "Exploration is usually described as a drilling business. The expensive, visible act is the well, and it attracts the attention of leadership, regulators and the market. But the decision that determines whether the well is worth drilling is made much earlier, in the quiet work of framing what is being tested and what evidence would change the plan.",
      },
      {
        type: "paragraph",
        text: "A prospect is not a single number. It is a set of linked judgements about charge, reservoir, trap and seal, each carrying its own uncertainty. When those judgements are compressed into one chance factor without a documented trail, the result is difficult to challenge during peer review and impossible to learn from after the well has been drilled and the results are known. A number that cannot be traced back to evidence is a position rather than an assessment.",
      },
      { type: "heading", text: "Define the test, not just the target" },
      {
        type: "paragraph",
        text: "Before a drilling decision, an exploration team should be able to state the test in one sentence: which element of the petroleum system is being confirmed, what measurement confirms it, and what result would send the programme in a different direction. That sentence shapes the data acquisition plan, the logging programme and the post-well review. Without it, the well may still find hydrocarbons, but it will struggle to answer the question it was drilled to settle.",
      },
      {
        type: "list",
        items: [
          "Which of the key risks is the well designed to reduce, and how will the result be measured?",
          "What data would make the prospect undrillable, and is there a cheaper way to obtain it?",
          "What minimum volume justifies the well, and how does that compare with the range of outcomes?",
          "Which adjacent opportunities share the same risk, and would a success or failure change their ranking?",
          "What will the team do differently if the result is ambiguous rather than clearly positive or negative?",
        ],
      },
      {
        type: "paragraph",
        text: "The question of ambiguity deserves particular attention. Many exploration wells fail to settle the question they were designed to answer because the acquisition plan assumed a clean result. Building a decision tree for partial information, with a defined response to an inconclusive test, is part of designing the well rather than an optional extra added at the end of the planning cycle. The acquisition plan is where that thinking becomes physical: which logs, which cores, which tests, and what each is expected to resolve.",
      },
      {
        type: "quote",
        text: "The purpose of an exploration well is not simply to find oil. It is to buy information at a price the organisation can afford.",
      },
      { type: "heading", text: "Consistency makes a portfolio" },
      {
        type: "paragraph",
        text: "Portfolio comparison only works when prospects are assessed on common criteria. Different teams can each be internally rigorous and still produce rankings that cannot be compared, because one uses a different volume definition, another a different chance convention, and a third a different view of commerciality. Normalising those conventions is unglamorous work, and it is disproportionately valuable when capital has to be allocated across several opportunities.",
      },
      {
        type: "paragraph",
        text: "Peer review is the other half of consistency. A review that checks arithmetic but not the reasoning behind the inputs adds little. The more useful review asks why a seal is believed to be effective, what analogue supports the reservoir quality assumption, and what would have to be true for the chance estimate to be wrong. Those questions are easier to answer when the evidence has been recorded alongside the number.",
      },
      { type: "heading", text: "Learning after the well" },
      {
        type: "paragraph",
        text: "Post-well reviews are often reduced to a scorecard of predicted versus actual, which is useful but incomplete. The deeper question is whether the pre-drill reasoning holds up. A dry hole can validate a good decision if the risk was understood and priced, and a discovery can validate a poor one if the outcome was luck. Separating decision quality from outcome quality is how an exploration organisation improves rather than merely records.",
      },
      {
        type: "callout",
        title: "For exploration teams",
        text: "A decision record written before the well, setting out the test, the risks, the volumes and the thresholds, is the cheapest learning tool available. It also makes the next peer review faster and less dependent on memory.",
      },
      {
        type: "paragraph",
        text: "The drilling decision will always attract scrutiny, and it should. But by the time it is taken, most of the value has already been created or lost in the framing. Teams that invest in that framing, and in the discipline of comparing opportunities on the same terms, make better use of every well they drill regardless of the result, and they leave behind a record that the next team can build on.",
      },
    ],
  },
  {
    slug: "why-equipment-standards-matter-more-than-spec-sheets",
    title: "Why equipment standards matter more than spec sheets",
    category: "Equipment & Technology",
    excerpt:
      "A datasheet describes what an item is. A standard describes what has been proven. Procurement needs both, treated as one document.",
    date: "2026-10-06",
    readingTime: 7,
    author: "Inmotion Energy Editorial",
    image: "/images/insight-equipment.jpg",
    imageAlt:
      "Close-up of a machined valve body being inspected with calipers in an equipment workshop.",
    featured: true,
    demo: true,
    content: [
      {
        type: "paragraph",
        text: "A specification sheet describes what a piece of equipment is. A standard describes what it has been proven to be. The difference matters most at the point where a purchase order is placed, when a bid that meets the headline parameters may still fall short of the requirements that determine whether the item survives a decade of service.",
      },
      {
        type: "paragraph",
        text: "Take a centrifugal pump. Two offers can both state a duty point, a casing material and a driver rating while differing in whether they comply with API 610 or its ISO counterpart, and in how the manufacturer documents hydraulic testing, mechanical runout and bearing life. The duty point is the easy part of the comparison. The assurance behind it is where the real difference lies.",
      },
      { type: "heading", text: "The standard is a contract for evidence" },
      {
        type: "paragraph",
        text: "Standards work because they define not only dimensions but the evidence required to demonstrate fitness. For wellhead equipment, API 6A links product specification levels to the testing, traceability and quality controls that must be applied. For piping, ASME B31.3 sets the basis for wall thickness, flexibility and examination. Choosing the standard is therefore choosing the evidence package that will accompany the equipment. The edition matters as well, because a claim of compliance without an edition is ambiguous, and older editions may not contain the testing or material requirements the project assumed.",
      },
      {
        type: "list",
        items: [
          "Which standard and edition applies, and does the offer explicitly claim compliance rather than merely imply it?",
          "What is the material specification, including any sour service requirement under ISO 15156 (NACE MR0175)?",
          "Which inspection and testing activities will be witnessed, by whom, and at which hold points?",
          "What traceability exists from the heat number through to the finished component and its test records?",
          "Which spares and interchangeable components are available, and over what support period?",
        ],
      },
      {
        type: "paragraph",
        text: "These questions are not adversarial. A manufacturer working to a recognised standard expects them and usually has the documentation ready. The difficulty arises when a standard is named in a tender but not carried into the contract, so the evidence requirement dissolves somewhere between award and delivery, and the buyer discovers the gap only when the item arrives without the records needed for commissioning. The evidence package should be written into the purchase order and the inspection and test plan, not left to a quality conversation after the vendor has been selected.",
      },
      {
        type: "quote",
        text: "A spec sheet tells you what the vendor promises. A standard tells you what the industry has agreed must be proven.",
      },
      { type: "heading", text: "Total cost lives in the interface" },
      {
        type: "paragraph",
        text: "Equipment rarely fails in isolation. A valve that meets its own specification can still cause problems if its face-to-face dimension forces a rework of adjacent pipework, or if its actuation package draws a power supply the facility does not have. Interface definition is part of the specification, and it is usually the least developed section of a datasheet. A simple interface register, agreed before award, prevents the most common disputes over who supplies the mating flange, the actuator and the cabling, and it clarifies which party owns the documentation that ties them together.",
      },
      {
        type: "paragraph",
        text: "For procurement teams, the practical answer is to treat the datasheet and the standard as one document. The datasheet states the duty; the standard states the proof. When the two are separated, the buyer ends up arbitrating a technical dispute that should have been settled at the bid clarification stage, often under schedule pressure that makes a poor compromise feel reasonable.",
      },
      { type: "heading", text: "Standardisation as an asset decision" },
      {
        type: "paragraph",
        text: "Beyond individual purchases, there is an asset-level argument for limiting the number of equipment families in service. Fewer variants mean fewer spare parts, simpler maintenance procedures and a more credible training programme. Standardising on a recognised specification family, rather than on a single vendor, keeps competitive tension in the market without multiplying the inventory that the warehouse has to hold.",
      },
      {
        type: "callout",
        title: "A review habit",
        text: "Before a purchase order is issued, ask whether the item could be accepted by an inspector who has never met the buyer. If the answer depends on a conversation rather than documentation, the evidence package is not yet complete.",
      },
      {
        type: "paragraph",
        text: "None of this diminishes the value of good vendors. It simply places the burden where it belongs: on documented conformity rather than on a well-formatted brochure. For asset teams, that shift is the difference between buying equipment and buying assurance, and the second is what keeps a facility running when the original sales engineer has moved on.",
      },
    ],
  },
  {
    slug: "flow-assurance-in-waxy-crude-systems",
    title: "Flow assurance in waxy crude systems",
    category: "Oilfield Services",
    excerpt:
      "Waxy crude is managed, not solved once. Characterisation, thermal design, chemical treatment and operating discipline have to move together across the whole asset life.",
    date: "2026-09-22",
    readingTime: 8,
    author: "Inmotion Energy Editorial",
    image: "/images/insight-flow.jpg",
    imageAlt:
      "Insulated flowlines and pigging equipment at a crude oil gathering station.",
    featured: false,
    demo: true,
    content: [
      {
        type: "paragraph",
        text: "Waxy crude behaves differently from the simplified fluid in a process simulation. At reservoir conditions the wax is dissolved. As the fluid cools through the wax appearance temperature, crystals begin to form, and what was a simple liquid becomes a suspension whose viscosity and gel strength depend on thermal history as much as on composition.",
      },
      {
        type: "paragraph",
        text: "For a production system, the practical questions are where the fluid cools, how long it stays cold, and what happens when flow stops. A wellbore, a flowline and a topside line each present a different thermal environment, and the coldest point is not always the one with the longest residence time. Mapping the temperature profile along the whole route is more useful than studying any single segment in isolation, because a single average ambient temperature can hide the condition that actually controls deposition.",
      },
      { type: "heading", text: "Characterise before you design" },
      {
        type: "paragraph",
        text: "Design work should begin with laboratory characterisation: wax content, wax appearance temperature, pour point and yield behaviour, ideally on representative samples with a documented thermal history. A single pour point measurement is a beginning rather than a specification. The gel strength that matters for restart depends on how the sample was cooled, how long it rested and what shear it experienced before the flow stopped.",
      },
      {
        type: "list",
        items: [
          "At what temperature does wax first appear, and how does that compare with the minimum ambient and seabed conditions?",
          "What is the yield stress of the gelled crude after a defined cooling and shut-in period?",
          "How does viscosity change with shear rate and temperature across the expected operating range?",
          "Are there deadlegs, low points or long uninsulated sections where cold fluid can accumulate?",
          "What restart pressure is available, and how does it compare with the pressure required to break the gel?",
        ],
      },
      {
        type: "paragraph",
        text: "The last question is often the one that reshapes a design. If the available restart pressure is marginal, the answer may be insulation, active heating, regular pigging or a chemical programme, and each carries a different operating cost and reliability profile. Choosing between them is an economic decision as much as a technical one, and it should be made with the operating team in the room.",
      },
      {
        type: "quote",
        text: "A flow assurance study is not a report about a fluid. It is a statement about what the operator will be able to do on the worst day.",
      },
      { type: "heading", text: "Operating discipline matters as much as design" },
      {
        type: "paragraph",
        text: "Even a well-designed system depends on operating discipline. Shut-in durations, restart procedures, pigging frequency and chemical injection rates need to be defined, understood and followed. A change in throughput or a reduction in produced water cut can alter the thermal profile enough to move the system outside its demonstrated envelope, which is why the operating limits deserve the same review as the hardware.",
      },
      {
        type: "paragraph",
        text: "Chemical selection deserves particular care. Wax inhibitors and pour point depressants are sensitive to crude composition and can lose effectiveness at low dosages or after a change in blend. A programme that works in the laboratory should be tested at representative conditions before it becomes the operating basis, and its performance should be monitored as the field matures and the fluid changes. Field trials are more convincing than vendor claims, provided the trial measures the condition the system will actually experience.",
      },
      { type: "heading", text: "Bring operations into the study" },
      {
        type: "paragraph",
        text: "Flow assurance studies are strongest when operations staff are involved from the start. The person who will manage a restart at three in the morning should have a view on whether the procedure is realistic, and whether the instrumentation needed to execute it has actually been installed and commissioned. That feedback improves the design and the procedure at the same time, and it reduces the chance of a document that is technically correct and operationally impossible. Their involvement also improves the operating procedures that the study is supposed to support.",
      },
      {
        type: "callout",
        title: "For asset teams",
        text: "Review the restart procedure against the flow assurance model at each major change. A procedure that has never been recomputed after a debottleneck is a procedure waiting for a surprise.",
      },
      {
        type: "paragraph",
        text: "Waxy crude is not an unusual problem, and it is not solved once. It is managed through a combination of characterisation, thermal design, chemical treatment and operating discipline, reviewed as the asset changes. Teams that treat flow assurance as a living part of operations rather than a one-off study tend to have fewer unpleasant surprises, and they recover faster when the unexpected shut-in arrives, with a plan rather than an improvisation.",
      },
    ],
  },
  {
    slug: "hse-leadership-when-the-plan-changes",
    title: "HSE leadership when the plan changes",
    category: "HSE",
    excerpt:
      "Safety systems are written for the plan as designed. The gap between the procedure and the situation is where leadership matters most.",
    date: "2026-08-19",
    readingTime: 6,
    author: "Inmotion Energy Editorial",
    image: "/images/insight-hse.jpg",
    imageAlt:
      "Supervisor leading a toolbox talk with workers in high-visibility clothing at an industrial site.",
    featured: false,
    demo: true,
    content: [
      {
        type: "paragraph",
        text: "Most safety management systems are written for the plan as designed. The plan then changes, and the gap between the procedure and the situation is where incidents live. A delayed vessel, a substituted contractor, an unseasonal weather window or a late design change can each rearrange the work while the paperwork remains as it was. The system is usually well designed for the work that was planned, and least reliable for the work that replaced it.",
      },
      {
        type: "paragraph",
        text: "Leadership in those moments is not a speech. It is the decision to slow down, to re-plan, to re-brief and to be visible while the change is absorbed. The most useful behaviour is often a question rather than an instruction: what is different about today, and who has checked it? That question is easy to ask and easy to skip when the schedule is under pressure, which is precisely when it matters.",
      },
      { type: "heading", text: "Management of change is a conversation" },
      {
        type: "paragraph",
        text: "Management of change is often treated as a form completed after the decision has been taken. Done properly, it is the conversation that precedes the decision. A change to a lifting plan, a temporary power supply or a shift pattern should trigger a structured review of the hazards that the change introduces, not merely a note that the change occurred. The distinction sounds administrative and is in practice the difference between a controlled change and an unmanaged one. A short written record of that conversation gives the next shift something to work from.",
      },
      {
        type: "list",
        items: [
          "What exactly has changed, and what has not changed but is now being done differently?",
          "Which hazards from the original risk assessment no longer apply, and which new ones have appeared?",
          "What temporary controls are needed, and when will they be removed?",
          "Who needs to know before work starts, and how will that be confirmed rather than assumed?",
          "What would make us stop and reassess again?",
        ],
      },
      {
        type: "paragraph",
        text: "The last question is the one that keeps a change under control. A temporary control that quietly becomes permanent is a familiar route to an unassessed risk, and it usually happens because nobody was asked to name the point at which the temporary arrangement would end.",
      },
      {
        type: "quote",
        text: "A plan that cannot survive contact with reality is not a plan. A procedure that cannot accommodate change is a hazard.",
      },
      { type: "heading", text: "Make it safe to stop" },
      {
        type: "paragraph",
        text: "Stop-work authority only works if it is exercised without cost to the person using it. That requires visible support: a supervisor who thanks the person who stopped a job, a review that looks at why the concern arose rather than who raised it, and a response that does not quietly punish the interruption through a later reassignment or a reputation for being difficult. A single public acknowledgement does more for the culture than a year of posters.",
      },
      {
        type: "paragraph",
        text: "Contractor interfaces are the hardest part. Different employers, different procedures and different risk tolerances meet at a boundary where nobody owns the whole job. Leadership across that boundary means agreeing the interface controls before work starts, and being present when they are tested, rather than reviewing them after an incident has exposed the mismatch. A joint risk assessment before mobilisation is more useful than a document exchange after it.",
      },
      { type: "heading", text: "Learn from the near miss" },
      {
        type: "paragraph",
        text: "Near misses are free lessons, but only if they are treated as information rather than as evidence of poor performance. An investigation that asks what made the event unsurprising, rather than who was at fault, is more likely to find the organisational conditions that allowed it. Those conditions usually persist until someone with authority names them and changes something visible in response. That response is the evidence that the lesson was learned.",
      },
      {
        type: "callout",
        title: "A leadership check",
        text: "Walk the job after a plan change. Ask three people from different employers to describe the current hazards and controls. If their accounts differ materially, the change has not been communicated.",
      },
      {
        type: "paragraph",
        text: "HSE leadership is often described in terms of commitment. In practice it is expressed in small decisions: whether to delay a lift, whether to re-brief a shift, whether to accept an inconvenient stop. Those decisions are the system working, and they are made every day, long after the policy has been signed and the posters have been taken down. The test is not whether the policy exists, but whether the people doing the work can describe what changed and why.",
      },
    ],
  },
  {
    slug: "nigeria-energy-transition-practical-view",
    title: "Nigeria's energy transition: a practical view",
    category: "Industry Insight",
    excerpt:
      "Transition is not a switch but a sequence of investments. Each phase must improve reliability while reducing emissions intensity per unit of useful energy.",
    date: "2026-07-28",
    readingTime: 9,
    author: "Inmotion Energy Editorial",
    image: "/images/insight-industry.jpg",
    imageAlt:
      "Solar array and gas processing infrastructure sharing a landscape under a clear sky.",
    featured: false,
    demo: true,
    content: [
      {
        type: "paragraph",
        text: "Energy transition debates in Nigeria often arrive as imported arguments. Targets framed for economies with universal grid access and mature capital markets do not map neatly onto a country where energy access, industrial competitiveness and fiscal stability are live daily concerns rather than distant policy objectives.",
      },
      {
        type: "paragraph",
        text: "A practical view starts from the current system: gas-fired generation, an extensive but constrained transmission network, diesel and petrol backup at considerable cost, and a large population without reliable supply. Transition is not a switch from one system to another. It is a sequence of investments that must improve reliability while reducing emissions intensity, and the sequencing matters as much as the ambition.",
      },
      { type: "heading", text: "Gas as a transition fuel, not a slogan" },
      {
        type: "paragraph",
        text: "Gas has a defensible role because it is available, it is lower carbon than the liquid fuels it displaces, and it can firm up intermittent renewables. The Petroleum Industry Act 2021 created a framework intended to encourage gas development and domestic utilisation, and its practical effect depends on project economics, infrastructure and offtake arrangements rather than on the statute alone. Domestic gas demand also depends on credible payment for power, which is a commercial problem before it becomes a technical one.",
      },
      {
        type: "paragraph",
        text: "The infrastructure gap is as important as the resource. Gas that cannot reach a power plant, an industrial cluster or a distribution network is not yet useful. Gathering, processing, transmission and distribution each carry their own commercial and security challenges, and a transition plan that funds production without funding delivery will disappoint the customers it was meant to serve. A pipeline that is built but not maintained is a future constraint rather than an asset.",
      },
      { type: "heading", text: "Renewables where they fit" },
      {
        type: "paragraph",
        text: "Solar and storage have an obvious role in places where the grid is weak or absent. Standalone systems for health facilities, schools and commercial users can displace diesel at a cost that is increasingly defensible. The constraint is not the technology but the financing, maintenance and asset management model that keeps a system working after the installation team has left.",
      },
      {
        type: "list",
        items: [
          "Improve the reliability and commercial viability of gas supply to existing generation.",
          "Reduce flaring through gathering and utilisation projects that have a real offtake.",
          "Support distributed renewables where they displace diesel and can be maintained locally.",
          "Build the local capability to design, operate and maintain the new infrastructure.",
          "Sequence investment so that each phase improves reliability rather than spreading capital too thinly.",
        ],
      },
      {
        type: "quote",
        text: "A transition is judged by what it delivers, not by what it pledges. Reliability is the first test.",
      },
      {
        type: "paragraph",
        text: "Capability is the overlooked variable. A transition that installs equipment without developing the engineers, technicians and managers who can operate it creates a new kind of dependence. Technical education, apprenticeships and the deliberate transfer of operating responsibility are as much a part of the plan as the capital programme, and they take longer to deliver than the hardware. That is a political and commercial question as much as an engineering one.",
      },
      { type: "heading", text: "Capital discipline is part of the argument" },
      {
        type: "paragraph",
        text: "Every transition pathway rests on assumptions about capital. In a context where the cost of capital is high and fiscal terms matter, projects must be robust to delay and price movement. That argues for modular, phased development, for using existing infrastructure where possible, and for being honest about which projects are strategic and which are merely fashionable. For asset teams, the transition changes the question from what to build to what to keep, upgrade and retire. That is a harder portfolio question because it requires an honest view of remaining life, operating cost and optionality. It also rewards the teams that maintain good data about their own assets, because the cheapest low-carbon barrel is often the one that is produced efficiently from facilities that already exist.",
      },
      {
        type: "callout",
        title: "A practical test",
        text: "Judge a transition project by three measures: whether it improves reliability, whether it reduces emissions intensity per unit of useful energy, and whether it leaves capable operators behind.",
      },
      {
        type: "paragraph",
        text: "Nigeria does not have the option of waiting for a perfect global consensus. It has to make choices with the capital, infrastructure and skills available, and to correct course as conditions change. A practical transition is one that can be described in phases, funded in phases and operated by people who are here, rather than one that depends on a single comprehensive plan arriving intact. That requires institutions able to sequence, review and adjust, not only capital to spend.",
      },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function getFeaturedArticles() {
  return articles.filter((article) => article.featured);
}
