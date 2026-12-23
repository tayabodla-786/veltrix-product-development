import { useEffect, useMemo, useState } from 'react'
import {
  Archive, Bell, BookOpen, CalendarDays, ChevronDown,
  ChevronRight, CircleCheck, ClipboardCheck, Clock3,
  FileText, FlaskConical, LayoutDashboard, Lightbulb, Menu, MoreHorizontal,
  Plus, Search, Settings, SlidersHorizontal, Table2, Users, X,
  Download, RotateCcw, FolderKanban, Target,
} from 'lucide-react'
import {
  Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer,
  Tooltip, XAxis, YAxis,
} from 'recharts'
import './App.css'

type Idea = {
  id: string
  title: string
  description: string
  category: string
  status: string
  priority: string
  owner: string
  reviewer: string
  created: string
}
type Research = { id:string; title:string; objective:string; owner:string; status:string; target:string; area:string }
type Concept = { id:string; name:string; description:string; stage:string; owner:string; progress:number }
type Experiment = { id:string; title:string; concept:string; hypothesis:string; status:string; owner:string; progress:number }
type Requirement = { id:string; name:string; category:string; priority:string; status:string; owner:string }
type Roadmap = { id:string; initiative:string; milestone:string; owner:string; start:string; target:string; status:string }
type Task = { id:string; title:string; assignee:string; priority:string; due:string; status:string }
type Decision = { id:string; title:string; outcome:string; maker:string; date:string; related:string }
type Document = { id:string; name:string; category:string; author:string; date:string; size:string }

const navItems = [
  { name: 'Overview', icon: LayoutDashboard },
  { name: 'Ideas & Opportunities', icon: Lightbulb },
  { name: 'Research Workspace', icon: BookOpen },
  { name: 'Product Concepts', icon: FolderKanban },
  { name: 'Validation & Experiments', icon: FlaskConical },
  { name: 'Requirements', icon: ClipboardCheck },
  { name: 'Product Roadmap', icon: CalendarDays },
  { name: 'Tasks & Team', icon: Users },
  { name: 'Decision Log', icon: Archive },
  { name: 'Documents', icon: FileText },
  { name: 'Reports', icon: BarChart as unknown as typeof LayoutDashboard },
  { name: 'Settings', icon: Settings },
]

const seedIdeas: Idea[] = [
  {id:'IDE-001',title:'Project Northstar',description:'Explore a flexible opportunity discovery and planning framework.',category:'Product Strategy',status:'Researching',priority:'High',owner:'Maya Chen',reviewer:'Berkcan A.',created:'2026-10-08'},
  {id:'IDE-002',title:'Adaptive Research Hub',description:'A workspace for comparing hypotheses and evidence.',category:'Research',status:'Under Validation',priority:'High',owner:'Daniel Ross',reviewer:'Maya Chen',created:'2026-10-11'},
  {id:'IDE-003',title:'Unified Decision Timeline',description:'A chronological model for decision context and follow-ups.',category:'Workflow',status:'Captured',priority:'Medium',owner:'Sofia Patel',reviewer:'Unassigned',created:'2026-10-14'},
  {id:'IDE-004',title:'Evidence Confidence Score',description:'A structured confidence model for research findings.',category:'Analytics',status:'Under Review',priority:'Medium',owner:'Noah Kim',reviewer:'Maya Chen',created:'2026-10-16'},
  {id:'IDE-005',title:'Concept Comparison Canvas',description:'Compare assumptions, risks and expected value across concepts.',category:'Product Strategy',status:'Validated',priority:'High',owner:'Maya Chen',reviewer:'Berkcan A.',created:'2026-10-18'},
  {id:'IDE-006',title:'Milestone Dependency Map',description:'Visualize relationships between research and planning milestones.',category:'Planning',status:'Planned',priority:'Medium',owner:'Eli Morgan',reviewer:'Sofia Patel',created:'2026-10-21'},
  {id:'IDE-007',title:'Experiment Brief Builder',description:'Turn hypotheses into repeatable validation briefs.',category:'Validation',status:'Researching',priority:'High',owner:'Sofia Patel',reviewer:'Daniel Ross',created:'2026-10-22'},
  {id:'IDE-008',title:'Requirement Traceability View',description:'Trace requirements back to evidence and product decisions.',category:'Planning',status:'Under Validation',priority:'Medium',owner:'Daniel Ross',reviewer:'Maya Chen',created:'2026-10-24'},
  {id:'IDE-009',title:'Team Workload Lens',description:'A lightweight view of assignments and capacity.',category:'Operations',status:'Captured',priority:'Low',owner:'Noah Kim',reviewer:'Unassigned',created:'2026-10-26'},
  {id:'IDE-010',title:'Fictional Scenario Library',description:'Reusable sample scenarios for concept workshops.',category:'Enablement',status:'Archived',priority:'Low',owner:'Eli Morgan',reviewer:'Sofia Patel',created:'2026-09-30'},
  {id:'IDE-011',title:'Insight-to-Requirement Flow',description:'Convert validated findings into structured requirements.',category:'Workflow',status:'Validated',priority:'High',owner:'Maya Chen',reviewer:'Berkcan A.',created:'2026-11-01'},
  {id:'IDE-012',title:'Stakeholder Signal Board',description:'Collect and classify directional feedback during research.',category:'Research',status:'Under Review',priority:'Medium',owner:'Sofia Patel',reviewer:'Daniel Ross',created:'2026-11-03'},
]

const seedResearch: Research[] = [
  {id:'RES-001',title:'Northstar opportunity framing',objective:'Clarify the core problem and possible solution boundaries.',owner:'Maya Chen',status:'In Progress',target:'2026-12-12',area:'Opportunity framing'},
  {id:'RES-002',title:'Evidence capture patterns',objective:'Evaluate how teams can record traceable sample findings.',owner:'Daniel Ross',status:'In Progress',target:'2026-12-18',area:'Research workflow'},
  {id:'RES-003',title:'Concept comparison criteria',objective:'Identify useful dimensions for comparing future concepts.',owner:'Sofia Patel',status:'Completed',target:'2026-11-28',area:'Decision support'},
  {id:'RES-004',title:'Validation method suitability',objective:'Compare low-resource validation methods.',owner:'Noah Kim',status:'In Progress',target:'2027-01-08',area:'Validation'},
  {id:'RES-005',title:'Requirements traceability',objective:'Explore how evidence flows into planning requirements.',owner:'Eli Morgan',status:'Draft',target:'2027-01-15',area:'Planning'},
  {id:'RES-006',title:'Roadmap communication',objective:'Understand the best way to present future milestones.',owner:'Maya Chen',status:'Completed',target:'2026-12-01',area:'Roadmap'},
]

const seedConcepts: Concept[] = [
  {id:'CON-001',name:'Project Northstar',description:'A unified workspace for moving sample opportunities toward structured planning.',stage:'Validation',owner:'Maya Chen',progress:68},
  {id:'CON-002',name:'Research Evidence Studio',description:'A concept for organizing research questions and fictional findings.',stage:'Concept Definition',owner:'Daniel Ross',progress:52},
  {id:'CON-003',name:'Decision Trail',description:'A concept for preserving decision context and follow-up actions.',stage:'Research',owner:'Sofia Patel',progress:35},
  {id:'CON-004',name:'Planning Signal',description:'A concept for translating validation results into requirements.',stage:'Approved for Planning',owner:'Eli Morgan',progress:78},
  {id:'CON-005',name:'Experiment Atlas',description:'A repeatable approach to defining and evaluating experiments.',stage:'Idea',owner:'Noah Kim',progress:18},
]

const seedExperiments: Experiment[] = [
  {id:'EXP-001',title:'Problem framing clarity test',concept:'Project Northstar',hypothesis:'A structured problem brief improves team alignment.',status:'Running',owner:'Maya Chen',progress:64},
  {id:'EXP-002',title:'Finding confidence review',concept:'Research Evidence Studio',hypothesis:'Confidence levels help users distinguish evidence quality.',status:'Planned',owner:'Daniel Ross',progress:24},
  {id:'EXP-003',title:'Decision log usability test',concept:'Decision Trail',hypothesis:'Chronological decision context reduces rework.',status:'Completed',owner:'Sofia Patel',progress:100},
  {id:'EXP-004',title:'Requirement trace prototype',concept:'Planning Signal',hypothesis:'Tracing requirements to findings improves review quality.',status:'Successful',owner:'Eli Morgan',progress:100},
  {id:'EXP-005',title:'Fictional scenario workshop',concept:'Experiment Atlas',hypothesis:'Reusable scenarios improve workshop consistency.',status:'Draft',owner:'Noah Kim',progress:10},
  {id:'EXP-006',title:'Concept comparison exercise',concept:'Project Northstar',hypothesis:'A comparison matrix reveals unclear assumptions.',status:'Completed',owner:'Maya Chen',progress:100},
  {id:'EXP-007',title:'Roadmap orientation test',concept:'Planning Signal',hypothesis:'A timeline view makes future dependencies easier to understand.',status:'Inconclusive',owner:'Sofia Patel',progress:82},
  {id:'EXP-008',title:'Research source tagging',concept:'Research Evidence Studio',hypothesis:'Source tags improve filtering and review speed.',status:'Running',owner:'Daniel Ross',progress:48},
]

const seedRequirements: Requirement[] = [
  {id:'REQ-001',name:'Create initiative records',category:'Functional',priority:'High',status:'Approved',owner:'Maya Chen'},
  {id:'REQ-002',name:'Persist demo state locally',category:'Technical',priority:'High',status:'Completed',owner:'Eli Morgan'},
  {id:'REQ-003',name:'Display concept progress',category:'User Experience',priority:'Medium',status:'Approved',owner:'Sofia Patel'},
  {id:'REQ-004',name:'Define experiment success criteria',category:'Functional',priority:'High',status:'In Review',owner:'Noah Kim'},
  {id:'REQ-005',name:'Filter research by owner',category:'Functional',priority:'Medium',status:'Draft',owner:'Daniel Ross'},
  {id:'REQ-006',name:'Export reports to CSV',category:'Functional',priority:'Medium',status:'Approved',owner:'Eli Morgan'},
  {id:'REQ-007',name:'Protect sensitive demo data',category:'Security',priority:'High',status:'In Review',owner:'Maya Chen'},
  {id:'REQ-008',name:'Responsive navigation',category:'User Experience',priority:'High',status:'Completed',owner:'Sofia Patel'},
  {id:'REQ-009',name:'Support local file metadata',category:'Integration',priority:'Low',status:'Draft',owner:'Noah Kim'},
  {id:'REQ-010',name:'Render roadmap timeline',category:'User Experience',priority:'High',status:'Approved',owner:'Daniel Ross'},
  {id:'REQ-011',name:'Provide audit timestamps',category:'Technical',priority:'Medium',status:'Draft',owner:'Eli Morgan'},
  {id:'REQ-012',name:'Use fictional sample labels',category:'Research',priority:'High',status:'Approved',owner:'Maya Chen'},
  {id:'REQ-013',name:'Support mobile dialogs',category:'User Experience',priority:'Medium',status:'In Review',owner:'Sofia Patel'},
  {id:'REQ-014',name:'Search across workspace records',category:'Functional',priority:'High',status:'Approved',owner:'Daniel Ross'},
  {id:'REQ-015',name:'Reset demo data',category:'Functional',priority:'Medium',status:'Completed',owner:'Eli Morgan'},
]

const seedRoadmap: Roadmap[] = [
  {id:'RM-001',initiative:'Northstar',milestone:'Research brief approved',owner:'Maya Chen',start:'2026-11-12',target:'2026-12-12',status:'In Progress'},
  {id:'RM-002',initiative:'Northstar',milestone:'Concept definition review',owner:'Sofia Patel',start:'2026-12-14',target:'2027-01-10',status:'Planned'},
  {id:'RM-003',initiative:'Northstar',milestone:'Validation cycle',owner:'Daniel Ross',start:'2027-01-12',target:'2027-02-06',status:'Planned'},
  {id:'RM-004',initiative:'Research Evidence Studio',milestone:'Evidence model workshop',owner:'Noah Kim',start:'2026-12-08',target:'2026-12-22',status:'In Progress'},
  {id:'RM-005',initiative:'Decision Trail',milestone:'Decision log prototype',owner:'Sofia Patel',start:'2026-11-20',target:'2026-12-02',status:'Completed'},
  {id:'RM-006',initiative:'Planning Signal',milestone:'Requirements baseline',owner:'Eli Morgan',start:'2026-12-14',target:'2027-01-04',status:'Planned'},
  {id:'RM-007',initiative:'Experiment Atlas',milestone:'Method library',owner:'Maya Chen',start:'2027-01-10',target:'2027-02-10',status:'Planned'},
  {id:'RM-008',initiative:'Northstar',milestone:'Founder decision review',owner:'Berkcan A.',start:'2027-02-12',target:'2027-02-16',status:'Planned'},
  {id:'RM-009',initiative:'Planning Signal',milestone:'Development planning brief',owner:'Maya Chen',start:'2027-02-18',target:'2027-03-05',status:'Planned'},
  {id:'RM-010',initiative:'Cross-workspace',milestone:'Roadmap review',owner:'Sofia Patel',start:'2027-01-20',target:'2027-01-22',status:'Planned'},
  {id:'RM-011',initiative:'Research Evidence Studio',milestone:'Finding library review',owner:'Daniel Ross',start:'2027-01-15',target:'2027-01-29',status:'Planned'},
  {id:'RM-012',initiative:'Northstar',milestone:'Future development gate',owner:'Berkcan A.',start:'2027-03-08',target:'2027-03-12',status:'Planned'},
]

const seedTasks: Task[] = [
  {id:'TSK-101',title:'Draft Northstar problem brief',assignee:'Maya Chen',priority:'High',due:'2026-12-08',status:'In Progress'},
  {id:'TSK-102',title:'Review evidence confidence model',assignee:'Daniel Ross',priority:'Medium',due:'2026-12-09',status:'Under Review'},
  {id:'TSK-103',title:'Prepare concept comparison workshop',assignee:'Sofia Patel',priority:'High',due:'2026-12-10',status:'To Do'},
  {id:'TSK-104',title:'Tag research findings',assignee:'Noah Kim',priority:'Low',due:'2026-12-12',status:'In Progress'},
  {id:'TSK-105',title:'Update roadmap dependencies',assignee:'Eli Morgan',priority:'Medium',due:'2026-12-15',status:'To Do'},
  {id:'TSK-106',title:'Finalize experiment brief',assignee:'Maya Chen',priority:'High',due:'2026-12-16',status:'Under Review'},
  {id:'TSK-107',title:'Check requirements traceability',assignee:'Daniel Ross',priority:'Medium',due:'2026-12-18',status:'To Do'},
  {id:'TSK-108',title:'Document workshop outcomes',assignee:'Sofia Patel',priority:'Low',due:'2026-12-20',status:'Completed'},
  {id:'TSK-109',title:'Create fictional validation report',assignee:'Noah Kim',priority:'Medium',due:'2026-12-22',status:'Completed'},
  {id:'TSK-110',title:'Confirm decision follow-ups',assignee:'Maya Chen',priority:'High',due:'2026-12-23',status:'In Progress'},
  {id:'TSK-111',title:'Triage captured opportunities',assignee:'Sofia Patel',priority:'Medium',due:'2026-12-24',status:'To Do'},
  {id:'TSK-112',title:'Update research owner list',assignee:'Eli Morgan',priority:'Low',due:'2026-12-26',status:'Completed'},
  {id:'TSK-113',title:'Define concept acceptance criteria',assignee:'Maya Chen',priority:'High',due:'2027-01-04',status:'Blocked'},
  {id:'TSK-114',title:'Prepare reporting CSV fields',assignee:'Eli Morgan',priority:'Low',due:'2027-01-06',status:'In Progress'},
  {id:'TSK-115',title:'Review document taxonomy',assignee:'Daniel Ross',priority:'Medium',due:'2027-01-08',status:'To Do'},
  {id:'TSK-116',title:'Run mobile navigation check',assignee:'Sofia Patel',priority:'Medium',due:'2027-01-10',status:'In Progress'},
  {id:'TSK-117',title:'Add local storage reset test',assignee:'Eli Morgan',priority:'Medium',due:'2027-01-11',status:'To Do'},
  {id:'TSK-118',title:'Summarize validation outcomes',assignee:'Noah Kim',priority:'High',due:'2027-01-12',status:'Under Review'},
  {id:'TSK-119',title:'Plan founder decision review',assignee:'Maya Chen',priority:'High',due:'2027-01-14',status:'To Do'},
  {id:'TSK-120',title:'Publish sample report',assignee:'Sofia Patel',priority:'Medium',due:'2027-01-16',status:'Blocked'},
]

const seedDecisions: Decision[] = [
  {id:'DEC-001',title:'Continue Northstar research',outcome:'Approved',maker:'Berkcan A.',date:'2026-11-18',related:'Project Northstar'},
  {id:'DEC-002',title:'Use structured confidence levels',outcome:'Approved',maker:'Maya Chen',date:'2026-11-20',related:'Evidence Studio'},
  {id:'DEC-003',title:'Postpone stakeholder signal board',outcome:'Postponed',maker:'Sofia Patel',date:'2026-11-24',related:'Stakeholder Signal Board'},
  {id:'DEC-004',title:'Approve concept comparison exercise',outcome:'Approved',maker:'Berkcan A.',date:'2026-11-27',related:'Project Northstar'},
  {id:'DEC-005',title:'Prioritize traceability requirement',outcome:'Approved',maker:'Maya Chen',date:'2026-12-01',related:'Planning Signal'},
  {id:'DEC-006',title:'Change roadmap review cadence',outcome:'Modified',maker:'Sofia Patel',date:'2026-12-03',related:'Cross-workspace'},
  {id:'DEC-007',title:'Run a fictional validation cycle',outcome:'Approved',maker:'Berkcan A.',date:'2026-12-05',related:'Project Northstar'},
  {id:'DEC-008',title:'Archive scenario library proposal',outcome:'Archived',maker:'Maya Chen',date:'2026-12-07',related:'Fictional Scenario Library'},
  {id:'DEC-009',title:'Advance Planning Signal to planning',outcome:'Approved',maker:'Berkcan A.',date:'2026-12-10',related:'Planning Signal'},
  {id:'DEC-010',title:'Keep Experiment Atlas at idea stage',outcome:'Deferred',maker:'Maya Chen',date:'2026-12-12',related:'Experiment Atlas'},
]

const seedDocuments: Document[] = [
  {id:'DOC-001',name:'Northstar research brief',category:'Research documents',author:'Maya Chen',date:'2026-12-02',size:'1.8 MB'},
  {id:'DOC-002',name:'Concept comparison canvas',category:'Concept presentations',author:'Sofia Patel',date:'2026-11-28',size:'2.4 MB'},
  {id:'DOC-003',name:'Validation cycle summary',category:'Validation reports',author:'Noah Kim',date:'2026-12-04',size:'980 KB'},
  {id:'DOC-004',name:'Requirements baseline v1',category:'Product specifications',author:'Eli Morgan',date:'2026-12-06',size:'760 KB'},
  {id:'DOC-005',name:'Founder review notes',category:'Meeting records',author:'Maya Chen',date:'2026-12-09',size:'420 KB'},
]

type DemoState = {
  ideas: Idea[]; research: Research[]; concepts: Concept[]; experiments: Experiment[];
  requirements: Requirement[]; roadmap: Roadmap[]; tasks: Task[]; decisions: Decision[]; documents: Document[]
}
const initialState: DemoState = {
  ideas: seedIdeas, research: seedResearch, concepts: seedConcepts, experiments: seedExperiments,
  requirements: seedRequirements, roadmap: seedRoadmap, tasks: seedTasks, decisions: seedDecisions, documents: seedDocuments,
}

function App() {
  const [active, setActive] = useState('Overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [quickCreate, setQuickCreate] = useState(false)
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState<{title:string; fields:string[]; action:string}|null>(null)
  const [toast, setToast] = useState('')
  const [state, setState] = useState<DemoState>(() => {
    try {
      const saved = localStorage.getItem('veltrix-demo-state')
      return saved ? JSON.parse(saved) : initialState
    } catch { return initialState }
  })

  useEffect(() => localStorage.setItem('veltrix-demo-state', JSON.stringify(state)), [state])
  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 2800)
    return () => window.clearTimeout(timer)
  }, [toast])

  const notify = (message:string) => setToast(message)

  const resetDemo = () => {
    setState(initialState)
    notify('Fictional demo data restored')
  }

  const openCreate = (title:string, fields:string[], action:string) => setModal({ title, fields, action })

  const submitModal = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const title = String(form.get('Title') || form.get('Name') || 'New record')
    if (modal?.action === 'idea') {
      setState(s => ({...s, ideas:[...s.ideas,{id:`IDE-${String(s.ideas.length+1).padStart(3,'0')}`,title,description:String(form.get('Description')||'Fictional sample record'),category:'General',status:'Captured',priority:'Medium',owner:'Maya Chen',reviewer:'Unassigned',created:'2026-12-23'}]}))
    } else if (modal?.action === 'research') {
      setState(s => ({...s, research:[...s.research,{id:`RES-${String(s.research.length+1).padStart(3,'0')}`,title,objective:String(form.get('Objective')||'Fictional research objective'),owner:'Maya Chen',status:'Draft',target:'2027-02-28',area:'General'}]}))
    } else if (modal?.action === 'concept') {
      setState(s => ({...s, concepts:[...s.concepts,{id:`CON-${String(s.concepts.length+1).padStart(3,'0')}`,name:title,description:String(form.get('Description')||''),stage:'Idea',owner:'Maya Chen',progress:10}]}))
    } else if (modal?.action === 'experiment') {
      setState(s => ({...s, experiments:[...s.experiments,{id:`EXP-${String(s.experiments.length+1).padStart(3,'0')}`,title,concept:String(form.get('Concept')||'Project Northstar'),hypothesis:String(form.get('Hypothesis')||''),status:'Draft',owner:'Maya Chen',progress:0}]}))
    } else if (modal?.action === 'task') {
      setState(s => ({...s, tasks:[...s.tasks,{id:`TSK-${125+s.tasks.length}`,title,assignee:'Maya Chen',priority:'Medium',due:'2027-02-28',status:'To Do'}]}))
    }
    setModal(null)
    notify(`${title} saved`)
  }

  const metrics = [
    {label:'Total Ideas',value:state.ideas.length,delta:'+3 this month',icon:Lightbulb,color:'blue'},
    {label:'Ideas Under Research',value:state.ideas.filter(i=>i.status==='Researching').length,delta:'Active inquiry',icon:BookOpen,color:'cyan'},
    {label:'Active Research Projects',value:state.research.filter(r=>r.status==='In Progress').length,delta:'Fictional sample',icon:Target,color:'violet'},
    {label:'Product Concepts',value:state.concepts.length,delta:'Across 4 stages',icon:FolderKanban,color:'indigo'},
    {label:'Validation Experiments',value:state.experiments.length,delta:'5 in progress',icon:FlaskConical,color:'orange'},
    {label:'Validated Concepts',value:state.concepts.filter(c=>['Approved for Planning','Validation'].includes(c.stage)).length,delta:'Ready for review',icon:CircleCheck,color:'green'},
    {label:'Pending Decisions',value:state.decisions.filter(d=>d.outcome==='Approved').length,delta:'Requires follow-up',icon:Clock3,color:'amber'},
    {label:'Upcoming Milestones',value:state.roadmap.filter(r=>r.status==='Planned').length,delta:'Next 90 days',icon:CalendarDays,color:'teal'},
  ]

  const pipeline = [
    ['Captured',state.ideas.filter(i=>i.status==='Captured').length],
    ['Under Review',state.ideas.filter(i=>i.status==='Under Review').length],
    ['Researching',state.ideas.filter(i=>i.status==='Researching').length],
    ['Under Validation',state.ideas.filter(i=>i.status==='Under Validation').length],
    ['Validated',state.ideas.filter(i=>i.status==='Validated').length],
    ['Planned',state.ideas.filter(i=>i.status==='Planned').length],
  ].map(([name,value])=>({name,value}))
  const colors=['#94a3b8','#60a5fa','#2563eb','#14b8a6','#10b981','#7c3aed']

  const pageTitle = active
  const pageSubtitle: Record<string,string> = {
    Overview:'Track research, ideas and future development.',
    'Ideas & Opportunities':'Capture and shape opportunities.',
    'Research Workspace':'Organize questions, evidence and findings.',
    'Product Concepts':'Compare and evolve initiative concepts.',
    'Validation & Experiments':'Test assumptions before planning.',
    Requirements:'Translate validated ideas into structured plans.',
    'Product Roadmap':'Plan research and future development milestones.',
    'Tasks & Team':'Coordinate work across the fictional team.',
    'Decision Log':'Preserve context and outcomes.',
    Documents:'Manage supporting workspace records.',
    Reports:'Measure innovation progress using demo data.',
    Settings:'Configure and reset the demo workspace.',
  }

  const exportCsv = () => {
    const rows=[['Section','Reference','Name','Status'],...state.ideas.map(i=>['Idea',i.id,i.title,i.status])]
    const csv=rows.map(r=>r.map(v=>`"${String(v).replaceAll('"','""')}"`).join(',')).join('\n')
    const url=URL.createObjectURL(new Blob([csv],{type:'text/csv'}))
    const a=document.createElement('a'); a.href=url; a.download='veltrix-ideas.csv'; a.click(); URL.revokeObjectURL(url)
    notify('CSV export downloaded')
  }

  const filteredIdeas = useMemo(() => state.ideas.filter(i =>
    `${i.title} ${i.description} ${i.id}`.toLowerCase().includes(search.toLowerCase())
  ), [state.ideas, search])

  return (
    <div className="app-shell">
      {sidebarOpen && <button className="overlay" aria-label="Close navigation" onClick={()=>setSidebarOpen(false)} />}
      <aside className={`sidebar ${sidebarOpen?'open':''}`}>
        <div className="brand">
          <div className="brand-mark"><span>V</span></div>
          <div><strong>VELTRIX</strong><small>Product Development</small></div>
          <button className="mobile-close" onClick={()=>setSidebarOpen(false)}><X size={18}/></button>
        </div>
        <nav>
          {navItems.map(item=>{
            const Icon=item.icon
            return <button key={item.name} className={active===item.name?'nav-item active':'nav-item'} onClick={()=>{setActive(item.name);setSidebarOpen(false);setSearch('')}}>
              <Icon size={18}/><span>{item.name}</span>{item.name==='Tasks & Team'&&<b className="nav-count">20</b>}
            </button>
          })}
        </nav>
        <div className="sidebar-footer">
          <div className="storage-dot"></div>
          <div><strong>Demo workspace</strong><small>Local browser data</small></div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button className="menu-btn" onClick={()=>setSidebarOpen(true)}><Menu size={20}/></button>
          <div className="global-search">
            <Search size={17}/>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search workspace..." />
            <kbd>⌘ K</kbd>
          </div>
          <div className="top-actions">
            <span className="demo-badge"><span></span> Demo mode</span>
            <button className="icon-btn" title="Notifications" onClick={()=>notify('No new notifications')}><Bell size={18}/><i></i></button>
            <button className="create-btn" onClick={()=>setQuickCreate(!quickCreate)}><Plus size={16}/> Quick create <ChevronDown size={14}/></button>
            {quickCreate&&<div className="quick-menu">
              <button onClick={()=>{openCreate('Create idea',['Title','Description'],'idea');setQuickCreate(false)}}><Lightbulb size={16}/> Idea</button>
              <button onClick={()=>{openCreate('Create research record',['Title','Objective'],'research');setQuickCreate(false)}}><BookOpen size={16}/> Research</button>
              <button onClick={()=>{openCreate('Create concept',['Name','Description'],'concept');setQuickCreate(false)}}><FolderKanban size={16}/> Concept</button>
              <button onClick={()=>{openCreate('Create experiment',['Title','Concept','Hypothesis'],'experiment');setQuickCreate(false)}}><FlaskConical size={16}/> Experiment</button>
            </div>}
            <button className="profile" onClick={()=>setActive('Settings')}><span>BA</span><ChevronDown size={14}/></button>
          </div>
        </header>

        <div className="content">
          <div className="page-heading">
            <div><h1>{pageTitle}</h1><p>{pageSubtitle[active]||'VELTRIX innovation workspace'}</p></div>
            <div className="heading-actions">
              {active==='Overview'&&<button className="secondary-btn" onClick={exportCsv}><Download size={16}/> Export</button>}
              {active==='Overview'&&<button className="primary-btn" onClick={()=>openCreate('Create idea',['Title','Description'],'idea')}><Plus size={16}/> New idea</button>}
            </div>
          </div>

          {active==='Overview'&&<Overview metrics={metrics} pipeline={pipeline} colors={colors} state={state}/>}
          {active==='Ideas & Opportunities'&&<IdeasPage ideas={filteredIdeas} openCreate={()=>openCreate('Create idea',['Title','Description'],'idea')} onStatus={(id,status)=>setState(s=>({...s,ideas:s.ideas.map(i=>i.id===id?{...i,status}:i)}))} notify={notify}/>}
          {active==='Research Workspace'&&<ResearchPage rows={state.research} openCreate={()=>openCreate('Create research record',['Title','Objective'],'research')}/>}
          {active==='Product Concepts'&&<ConceptsPage rows={state.concepts} openCreate={()=>openCreate('Create concept',['Name','Description'],'concept')}/>}
          {active==='Validation & Experiments'&&<ExperimentsPage rows={state.experiments} openCreate={()=>openCreate('Create experiment',['Title','Concept','Hypothesis'],'experiment')}/>}
          {active==='Requirements'&&<RequirementsPage rows={state.requirements}/>}
          {active==='Product Roadmap'&&<RoadmapPage rows={state.roadmap}/>}
          {active==='Tasks & Team'&&<TasksPage rows={state.tasks} openCreate={()=>openCreate('Create task',['Title'],'task')}/>}
          {active==='Decision Log'&&<DecisionsPage rows={state.decisions}/>}
          {active==='Documents'&&<DocumentsPage rows={state.documents} notify={notify}/>}
          {active==='Reports'&&<ReportsPage state={state} exportCsv={exportCsv}/>}
          {active==='Settings'&&<SettingsPage reset={resetDemo}/>}
        </div>
      </main>

      {modal&&<div className="modal-backdrop" onMouseDown={()=>setModal(null)}>
        <form className="modal" onSubmit={submitModal} onMouseDown={e=>e.stopPropagation()}>
          <div className="modal-head"><div><h2>{modal.title}</h2><p>Fictional demo record</p></div><button type="button" onClick={()=>setModal(null)}><X size={18}/></button></div>
          <div className="modal-body">
            {modal.fields.map(field=>field==='Description'||field==='Objective'||field==='Hypothesis'
              ?<label key={field}>{field}<textarea name={field} rows={4} required /></label>
              :<label key={field}>{field}<input name={field} required /></label>)}
          </div>
          <div className="modal-actions"><button type="button" className="secondary-btn" onClick={()=>setModal(null)}>Cancel</button><button type="submit" className="primary-btn">Save record</button></div>
        </form>
      </div>}
      {toast&&<div className="toast"><CircleCheck size={17}/>{toast}</div>}
    </div>
  )
}

function Overview({metrics,pipeline,colors,state}:{metrics:any[];pipeline:any[];colors:string[];state:DemoState}) {
  return <>
    <section className="metrics-grid">
      {metrics.map(m=>{const Icon=m.icon;return <article className="metric-card" key={m.label}>
        <div className={`metric-icon ${m.color}`}><Icon size={18}/></div>
        <div><p>{m.label}</p><strong>{m.value}</strong><small>{m.delta}</small></div>
      </article>})}
    </section>
    <section className="dashboard-grid">
      <article className="panel pipeline-panel">
        <PanelHeader title="Innovation Pipeline" action="View ideas"/>
        <div className="pipeline-chart">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={pipeline} margin={{top:10,right:5,left:-24,bottom:0}}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf0f4"/>
              <XAxis dataKey="name" tick={{fontSize:10,fill:'#64748b'}} interval={0} tickFormatter={(v)=>v==='Under Validation'?'Validation':v==='Under Review'?'Review':v}/>
              <YAxis allowDecimals={false} tick={{fontSize:10,fill:'#94a3b8'}}/>
              <Tooltip/>
              <Bar dataKey="value" radius={[5,5,0,0]}>{pipeline.map((_,i)=><Cell key={i} fill={colors[i]}/>)}</Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </article>
      <article className="panel activity-panel">
        <PanelHeader title="Research Activity" action="Open workspace"/>
        <div className="activity-list">
          {state.research.slice(0,4).map((r,i)=><div className="activity-row" key={r.id}>
            <span className={`activity-avatar av${i}`}>{r.owner.split(' ').map(n=>n[0]).join('')}</span>
            <div><strong>{r.title}</strong><p>{r.owner} · {i===0?'Added a finding':i===1?'Updated objective':i===2?'Completed review':'Recorded evidence'}</p></div><small>{i+1}h</small>
          </div>)}
        </div>
      </article>
      <article className="panel validation-panel">
        <PanelHeader title="Validation Overview" action="View experiments"/>
        <div className="validation-list">{state.experiments.slice(0,4).map((e)=><div className="validation-row" key={e.id}>
          <div><strong>{e.title}</strong><span className={`status ${e.status.toLowerCase().replaceAll(' ','-')}`}>{e.status}</span></div>
          <p>{e.hypothesis}</p><div className="progress"><span style={{width:`${e.progress}%`}}></span></div>
        </div>)}</div>
      </article>
      <article className="panel milestone-panel">
        <PanelHeader title="Upcoming Milestones" action="View roadmap"/>
        <div className="milestone-list">{state.roadmap.slice(0,5).map((r)=><div className="milestone-row" key={r.id}>
          <div className="date-box"><strong>{new Date(r.target).getDate()}</strong><small>{new Date(r.target).toLocaleString('en',{month:'short'})}</small></div>
          <div><strong>{r.milestone}</strong><p>{r.initiative}</p></div><span className={`status ${r.status.toLowerCase().replaceAll(' ','-')}`}>{r.status}</span>
        </div>)}</div>
      </article>
      <article className="panel concept-panel">
        <PanelHeader title="Concept Progress" action="View concepts"/>
        <div className="concept-progress">{state.concepts.map(c=><div className="concept-row" key={c.id}>
          <div><strong>{c.name}</strong><span>{c.progress}%</span></div><p>{c.stage}</p><div className="progress"><span style={{width:`${c.progress}%`}}></span></div>
        </div>)}</div>
      </article>
      <article className="panel decisions-panel">
        <PanelHeader title="Recent Decisions" action="Decision log"/>
        <div className="decision-list">{state.decisions.slice(0,4).map(d=><div className="decision-row" key={d.id}>
          <div className="decision-icon"><Archive size={15}/></div><div><strong>{d.title}</strong><p>{d.maker} · {d.date}</p></div><span className="outcome">{d.outcome}</span>
        </div>)}</div>
      </article>
    </section>
  </>
}

function PanelHeader({title,action}:{title:string;action:string}) {
  return <div className="panel-header"><h2>{title}</h2><button>{action}<ChevronRight size={14}/></button></div>
}

function IdeasPage({ideas,openCreate,onStatus,notify}:{ideas:Idea[];openCreate:()=>void;onStatus:(id:string,status:string)=>void;notify:(m:string)=>void}) {
  const [view,setView]=useState<'table'|'kanban'>('table')
  const statuses=['Captured','Under Review','Researching','Under Validation','Validated','Planned']
  return <>
    <div className="toolbar">
      <div className="filter-tabs"><button className="active">All ideas <b>{ideas.length}</b></button><button>My ideas</button><button>Needs review</button></div>
      <div className="toolbar-actions"><button className="secondary-btn"><SlidersHorizontal size={15}/> Filters</button><div className="view-toggle"><button className={view==='table'?'active':''} onClick={()=>setView('table')}><Table2 size={15}/></button><button className={view==='kanban'?'active':''} onClick={()=>setView('kanban')}><LayoutDashboard size={15}/></button></div><button className="primary-btn" onClick={openCreate}><Plus size={16}/> New idea</button></div>
    </div>
    {view==='table'?<article className="panel table-panel"><table><thead><tr><th>Reference</th><th>Idea</th><th>Category</th><th>Owner</th><th>Priority</th><th>Status</th><th></th></tr></thead><tbody>{ideas.map(i=><tr key={i.id}>
      <td><span className="ref">{i.id}</span></td><td><strong>{i.title}</strong><small>{i.description}</small></td><td>{i.category}</td><td><div className="person"><span>{i.owner.split(' ').map(n=>n[0]).join('')}</span>{i.owner}</div></td><td><span className={`priority ${i.priority.toLowerCase()}`}>{i.priority}</span></td><td><select value={i.status} onChange={e=>onStatus(i.id,e.target.value)}>{statuses.map(s=><option key={s}>{s}</option>)}</select></td><td><button className="row-menu" onClick={()=>notify(`${i.title} opened`)}><MoreHorizontal size={17}/></button></td>
    </tr>)}</tbody></table></article>:
    <div className="kanban">{statuses.map(status=>{const items=ideas.filter(i=>i.status===status);return <div className="kanban-column" key={status}><div className="kanban-head"><strong>{status}</strong><span>{items.length}</span></div>{items.map(i=><article className="kanban-card" key={i.id}><div><span className="ref">{i.id}</span><MoreHorizontal size={15}/></div><h3>{i.title}</h3><p>{i.description}</p><div><span className={`priority ${i.priority.toLowerCase()}`}>{i.priority}</span><span className="person-dot">{i.owner.split(' ').map(n=>n[0]).join('')}</span></div></article>)}</div>})}</div>}
  </>
}

function ResearchPage({rows,openCreate}:{rows:Research[];openCreate:()=>void}) {
  return <><div className="toolbar"><div className="filter-tabs"><button className="active">All research <b>{rows.length}</b></button><button>Findings library</button></div><div className="toolbar-actions"><button className="secondary-btn"><SlidersHorizontal size={15}/> Filter</button><button className="primary-btn" onClick={openCreate}><Plus size={16}/> New research</button></div></div>
  <section className="card-grid">{rows.map(r=><article className="record-card" key={r.id}><div className="record-top"><span className="ref">{r.id}</span><span className={`status ${r.status.toLowerCase().replaceAll(' ','-')}`}>{r.status}</span></div><h3>{r.title}</h3><p>{r.objective}</p><div className="record-meta"><span><Users size={14}/>{r.owner}</span><span><CalendarDays size={14}/>{r.target}</span></div><div className="record-footer"><span>{r.area}</span><button><ChevronRight size={16}/></button></div></article>)}</section></>
}

function ConceptsPage({rows,openCreate}:{rows:Concept[];openCreate:()=>void}) {
  return <><div className="toolbar"><div className="filter-tabs"><button className="active">All concepts <b>{rows.length}</b></button><button>Compare</button></div><div className="toolbar-actions"><button className="secondary-btn"><SlidersHorizontal size={15}/> Filter</button><button className="primary-btn" onClick={openCreate}><Plus size={16}/> New concept</button></div></div>
  <section className="card-grid concept-grid">{rows.map(c=><article className="record-card" key={c.id}><div className="record-top"><span className="ref">{c.id}</span><button><MoreHorizontal size={16}/></button></div><h3>{c.name}</h3><p>{c.description}</p><div className="stage-line"><span>{c.stage}</span><strong>{c.progress}%</strong></div><div className="progress"><span style={{width:`${c.progress}%`}}></span></div><div className="record-meta"><span><Users size={14}/>{c.owner}</span></div></article>)}</section></>
}

function ExperimentsPage({rows,openCreate}:{rows:Experiment[];openCreate:()=>void}) {
  return <><div className="toolbar"><div className="filter-tabs"><button className="active">All experiments <b>{rows.length}</b></button><button>Running</button><button>Completed</button></div><div className="toolbar-actions"><button className="primary-btn" onClick={openCreate}><Plus size={16}/> New experiment</button></div></div>
  <article className="panel table-panel"><table><thead><tr><th>Experiment</th><th>Concept</th><th>Hypothesis</th><th>Owner</th><th>Status</th><th>Progress</th></tr></thead><tbody>{rows.map(e=><tr key={e.id}><td><strong>{e.title}</strong><small>{e.id}</small></td><td>{e.concept}</td><td className="hypothesis">{e.hypothesis}</td><td><div className="person"><span>{e.owner.split(' ').map(n=>n[0]).join('')}</span>{e.owner}</div></td><td><span className={`status ${e.status.toLowerCase().replaceAll(' ','-')}`}>{e.status}</span></td><td><div className="progress table-progress"><span style={{width:`${e.progress}%`}}></span></div></td></tr>)}</tbody></table></article></>
}

function RequirementsPage({rows}:{rows:Requirement[]}) {
  return <><div className="toolbar"><div className="filter-tabs"><button className="active">All requirements <b>{rows.length}</b></button><button>In review</button><button>Approved</button></div><div className="toolbar-actions"><button className="secondary-btn"><SlidersHorizontal size={15}/> Filter</button><button className="primary-btn"><Plus size={16}/> New requirement</button></div></div>
  <article className="panel table-panel"><table><thead><tr><th>ID</th><th>Requirement</th><th>Category</th><th>Priority</th><th>Owner</th><th>Status</th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td><span className="ref">{r.id}</span></td><td><strong>{r.name}</strong></td><td>{r.category}</td><td><span className={`priority ${r.priority.toLowerCase()}`}>{r.priority}</span></td><td><div className="person"><span>{r.owner.split(' ').map(n=>n[0]).join('')}</span>{r.owner}</div></td><td><span className={`status ${r.status.toLowerCase().replaceAll(' ','-')}`}>{r.status}</span></td></tr>)}</tbody></table></article></>
}

function RoadmapPage({rows}:{rows:Roadmap[]}) {
  return <><div className="toolbar"><div className="filter-tabs"><button className="active">Timeline</button><button>Kanban</button><button>Milestone list</button><button>Calendar</button></div><div className="toolbar-actions"><button className="secondary-btn"><CalendarDays size={15}/> 2027</button><button className="primary-btn"><Plus size={16}/> Add milestone</button></div></div>
  <article className="panel roadmap-panel"><div className="roadmap-months"><span></span><b>Nov</b><b>Dec</b><b>Jan</b><b>Feb</b><b>Mar</b></div>{rows.map((r,i)=><div className="roadmap-row" key={r.id}><div><strong>{r.initiative}</strong><small>{r.milestone}</small></div><div className="timeline"><span style={{left:`${(i%5)*8+2}%`,width:`${28+(i%3)*8}%`}} className={r.status.toLowerCase()==='completed'?'done':''}><b>{r.owner}</b></span></div></div>)}</article></>
}

function TasksPage({rows,openCreate}:{rows:Task[];openCreate:()=>void}) {
  const [tab,setTab]=useState('Team Tasks')
  const statuses=['To Do','In Progress','Under Review','Completed','Blocked']
  return <><div className="toolbar"><div className="filter-tabs"><button className={tab==='My Tasks'?'active':''} onClick={()=>setTab('My Tasks')}>My Tasks</button><button className={tab==='Team Tasks'?'active':''} onClick={()=>setTab('Team Tasks')}>Team Tasks <b>{rows.length}</b></button><button onClick={()=>setTab('Kanban')}>Kanban</button><button onClick={()=>setTab('Calendar')}>Calendar</button></div><div className="toolbar-actions"><button className="secondary-btn"><SlidersHorizontal size={15}/> Filter</button><button className="primary-btn" onClick={openCreate}><Plus size={16}/> New task</button></div></div>
  {tab==='Kanban'?<div className="kanban tasks-kanban">{statuses.map(status=>{const items=rows.filter(r=>r.status===status);return <div className="kanban-column" key={status}><div className="kanban-head"><strong>{status}</strong><span>{items.length}</span></div>{items.map(t=><article className="kanban-card" key={t.id}><span className="ref">{t.id}</span><h3>{t.title}</h3><div><span className={`priority ${t.priority.toLowerCase()}`}>{t.priority}</span><span className="person-dot">{t.assignee.split(' ').map(n=>n[0]).join('')}</span></div></article>)}</div>})}</div>:<article className="panel table-panel"><table><thead><tr><th>Task</th><th>Assignee</th><th>Priority</th><th>Due date</th><th>Status</th></tr></thead><tbody>{rows.map(t=><tr key={t.id}><td><strong>{t.title}</strong><small>{t.id}</small></td><td><div className="person"><span>{t.assignee.split(' ').map(n=>n[0]).join('')}</span>{t.assignee}</div></td><td><span className={`priority ${t.priority.toLowerCase()}`}>{t.priority}</span></td><td>{t.due}</td><td><span className={`status ${t.status.toLowerCase().replaceAll(' ','-')}`}>{t.status}</span></td></tr>)}</tbody></table></article>}</>
}

function DecisionsPage({rows}:{rows:Decision[]}) {
  return <><div className="toolbar"><div className="filter-tabs"><button className="active">Chronological <b>{rows.length}</b></button><button>By concept</button><button>By maker</button></div><div className="toolbar-actions"><button className="secondary-btn"><SlidersHorizontal size={15}/> Filter</button><button className="primary-btn"><Plus size={16}/> Record decision</button></div></div>
  <section className="decision-timeline">{rows.map(d=><article className="timeline-card" key={d.id}><div className="timeline-date"><strong>{new Date(d.date).getDate()}</strong><small>{new Date(d.date).toLocaleString('en',{month:'short'})}</small></div><div className="decision-content"><div><span className="ref">{d.id}</span><span className="outcome">{d.outcome}</span></div><h3>{d.title}</h3><p>Related concept: {d.related}</p><div className="record-meta"><span><Users size={14}/>{d.maker}</span></div></div></article>)}</section></>
}

function DocumentsPage({rows,notify}:{rows:Document[];notify:(m:string)=>void}) {
  return <><div className="toolbar"><div className="filter-tabs"><button className="active">All documents <b>{rows.length}</b></button><button>Research</button><button>Specifications</button><button>Presentations</button></div><div className="toolbar-actions"><button className="secondary-btn" onClick={()=>notify('Demo upload is simulated')}><Plus size={15}/> Upload</button></div></div>
  <article className="panel table-panel"><table><thead><tr><th>Document</th><th>Category</th><th>Author</th><th>Uploaded</th><th>Size</th><th></th></tr></thead><tbody>{rows.map(d=><tr key={d.id}><td><div className="document-name"><span><FileText size={16}/></span><strong>{d.name}</strong></div></td><td>{d.category}</td><td>{d.author}</td><td>{d.date}</td><td>{d.size}</td><td><button className="row-menu" onClick={()=>notify(`${d.name} opened in demo mode`)}><MoreHorizontal size={17}/></button></td></tr>)}</tbody></table></article><div className="demo-note">Demo storage only — uploaded files remain in the browser and are not sent to a server.</div></>
}

function ReportsPage({state,exportCsv}:{state:DemoState;exportCsv:()=>void}) {
  const data=[
    {name:'Captured',value:state.ideas.filter(i=>i.status==='Captured').length},
    {name:'Researching',value:state.ideas.filter(i=>i.status==='Researching').length},
    {name:'Validation',value:state.ideas.filter(i=>i.status==='Under Validation').length},
    {name:'Validated',value:state.ideas.filter(i=>i.status==='Validated').length},
  ]
  return <><div className="toolbar"><div className="filter-tabs"><button className="active">Innovation summary</button><button>Research</button><button>Validation</button></div><div className="toolbar-actions"><button className="secondary-btn" onClick={exportCsv}><Download size={15}/> Export CSV</button></div></div>
  <section className="reports-grid"><article className="panel"><PanelHeader title="Idea Pipeline" action="Sample data"/><ResponsiveContainer width="100%" height={260}><BarChart data={data}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="name" tick={{fontSize:11}}/><YAxis allowDecimals={false}/><Tooltip/><Bar dataKey="value" fill="#2563eb" radius={[5,5,0,0]}/></BarChart></ResponsiveContainer></article>
  <article className="panel"><PanelHeader title="Concept Stages" action="Sample data"/><ResponsiveContainer width="100%" height={260}><PieChart><Pie data={state.concepts.map(c=>({name:c.stage,value:1}))} dataKey="value" nameKey="name" innerRadius={58} outerRadius={88} paddingAngle={3}>{state.concepts.map((_,i)=><Cell key={i} fill={['#2563eb','#14b8a6','#7c3aed','#60a5fa','#94a3b8'][i]}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer></article></section></>
}

function SettingsPage({reset}:{reset:()=>void}) {
  return <section className="settings-grid"><article className="panel settings-card"><h2>Workspace settings</h2><label>Workspace name<input defaultValue="VELTRIX Innovation Workspace"/></label><label>Default view<select defaultValue="Overview"><option>Overview</option><option>Ideas & Opportunities</option></select></label><button className="primary-btn" onClick={()=>alert('Demo setting saved locally')}>Save settings</button></article><article className="panel settings-card"><h2>Demo data</h2><p>Restore the original fictional sample records. This action replaces any local changes made in this browser.</p><button className="danger-btn" onClick={reset}><RotateCcw size={16}/> Reset demo data</button></article></section>
}

export default App
