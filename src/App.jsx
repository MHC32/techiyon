import { useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { audience, customers, employees, faq, features, footer, hero, integrations, nav, plans, visitors } from './content.js'
import john from './assets/av-john.webp'

const ease = [0.22, 1, 0.36, 1]
const pop = (delay) => ({ initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease } })
const reveal = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, ease },
}

export default function App() {
  const demo = useRef(null)
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="overflow-x-clip">
        <Hero openDemo={() => demo.current?.showModal()} />
        <main>
          <section aria-label="Integrations" className="mx-auto max-w-[1022px] px-5 py-16 lg:py-[90px]">
            <p className="text-center text-sm font-medium tracking-[0.12em] text-[#5f5b80] uppercase">
              Connects with the tools you already use
            </p>
            <ul className="mt-8 flex flex-wrap justify-center gap-x-14 gap-y-4 font-display text-2xl font-bold text-[#ababab] lg:justify-between lg:text-[32px]">
              {integrations.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </section>
          <section id="features" className="mx-auto max-w-[1440px] px-5 lg:px-0">
            <div className="flex flex-col items-center gap-14 lg:flex-row lg:gap-[220px]">
              <div className="shrink-0 max-sm:h-[296px] max-sm:w-[350px]">
                <ClientVisual />
              </div>
              <FeatureText {...features[0]} />
            </div>
            <div className="mt-24 flex flex-col-reverse items-center gap-14 lg:mt-[106px] lg:flex-row lg:justify-between lg:pl-[90px]">
              <FeatureText {...features[1]} />
              <div className="shrink-0 max-sm:h-[301px] max-sm:w-[350px]">
                <VisitorsVisual />
              </div>
            </div>
          </section>
          <Pricing />
          <Faq />
        </main>
        <Footer openDemo={() => demo.current?.showModal()} />
        <dialog
          ref={demo}
          aria-labelledby="demo-title"
          onClick={(e) => e.target === demo.current && demo.current.close()}
          className="m-auto max-w-[420px] rounded-xl text-center backdrop:bg-[#161c28]/60"
        >
          <div className="p-10">
            <h2 id="demo-title" className="font-display text-3xl font-bold text-[#1e1e1e]">
              This is a demo
            </h2>
            <p className="mt-4 text-[#3f3f3f]">
              Techiyon is a made-up product, so there is no account to create. Pricing, FAQ and the dashboard previews all work.
            </p>
            <form method="dialog" className="mt-8">
              <button className="h-12 rounded-[10px] bg-green px-10 font-medium text-white">Close</button>
            </form>
          </div>
        </dialog>
      </div>
    </MotionConfig>
  )
}

function Hero({ openDemo }) {
  return (
    <header className="relative bg-[#f9f9ff] bg-[radial-gradient(ellipse_at_85%_60%,rgba(82,189,149,0.12),transparent_55%)] lg:h-[900px]">
      <div className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between border-b border-[#e8e8f0] px-5 lg:mt-[41px] lg:h-[74px] lg:px-[60px] lg:pb-[26px]">
        <Logo />
        <nav aria-label="Main" className="hidden gap-[60px] lg:flex">
          {nav.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-[#5f5b80] uppercase hover:text-green">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex gap-[15px]">
          <button
            type="button"
            onClick={openDemo}
            className="hidden h-12 w-[106px] rounded bg-white text-sm font-semibold text-[#1e1e1e] sm:block"
          >
            LOG IN
          </button>
          <button
            type="button"
            onClick={openDemo}
            className="h-12 w-[106px] rounded bg-green text-sm font-semibold text-white transition-colors hover:bg-[#45a882]"
          >
            SIGN UP
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 pt-16 text-center lg:pt-[122px]">
        <h1 className="font-display text-[40px] leading-[1.1] font-bold text-[#1e1e1e] lg:text-[72px] lg:leading-[72px]">
          {hero.title[0]}
          <br />
          {hero.title[1]}
        </h1>
        <p className="mx-auto mt-5 max-w-[698px] text-base leading-7 text-[#3f3f3f] lg:mt-[20px] lg:text-lg">{hero.text}</p>
        <a
          href="#features"
          className="group mt-8 inline-flex h-14 items-center gap-6 rounded-[10px] bg-green pr-1.5 pl-[23px] text-xs font-medium text-white lg:mt-[40px]"
        >
          GET STARTED
          <span className="grid size-11 place-items-center rounded-[10px] bg-white text-green transition-transform group-hover:translate-x-1">
            <Arrow className="w-[7px]" />
          </span>
        </a>
      </div>

      <div className="relative mx-auto mt-14 grid max-w-[1440px] gap-6 px-5 pb-16 sm:grid-cols-2 lg:mt-0 lg:block lg:h-0 lg:p-0">
        <motion.div {...pop(0.2)} className="card p-4 lg:absolute lg:-top-[163px] lg:left-[98px] lg:w-[225px]">
          <AudienceCard />
        </motion.div>
        <motion.div {...pop(0.35)} className="card lg:absolute lg:top-[127px] lg:left-[139px] lg:w-[367px]">
          <OverviewCard />
        </motion.div>
        <motion.div {...pop(0.5)} className="relative lg:absolute lg:top-[58px] lg:left-[528px] lg:w-[350px]">
          <CustomersCard />
        </motion.div>
        <motion.div {...pop(0.65)} className="card lg:absolute lg:-top-[62px] lg:left-[897px] lg:w-[459px]">
          <EmployeesCard />
        </motion.div>
      </div>
    </header>
  )
}

function AudienceCard() {
  let start = 0
  const r = 36
  const c = 2 * Math.PI * r
  return (
    <>
      <p className="text-left text-base font-medium text-[#28445c]">Our Audience</p>
      <svg
        viewBox="0 0 100 100"
        className="mx-auto mt-3 w-[150px] -rotate-90"
        role="img"
        aria-label="Audience by age: 55% 20 to 25, 20% 26 to 35, 17% 36 to 45, 8% 46 to 60"
      >
        {audience.map((s) => {
          const len = (s.value / 100) * c
          const el = (
            <motion.circle
              key={s.label}
              cx="50"
              cy="50"
              r={r}
              fill="none"
              stroke={s.color}
              strokeWidth="18"
              strokeDasharray={`${len} ${c}`}
              strokeDashoffset={-start}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 + start / 400 }}
            />
          )
          start += len
          return el
        })}
      </svg>
      <ul className="mt-3 grid grid-cols-4 gap-1 text-left">
        {audience.map((s) => (
          <li key={s.label}>
            <p className="flex items-center gap-1 text-xs font-semibold text-[#28445c]">
              <span className="size-1.5 rounded-full" style={{ background: s.color }} />
              {s.value}%
            </p>
            <p className="text-[8px] text-[#a5adc0]">{s.label}</p>
          </li>
        ))}
      </ul>
    </>
  )
}

function OverviewCard() {
  const line = 'M0 90 C25 95 35 60 60 62 S90 90 110 78 S140 20 160 40 S190 80 205 60 S240 10 264 0'
  return (
    <div className="p-[30px] pb-5">
      <div className="flex items-center justify-between">
        <p className="text-xl font-medium text-[#28445c]">Overview</p>
        <span className="rounded-full bg-green px-3 py-1 text-xs text-white">Monthly</span>
      </div>
      <div className="mt-6 flex gap-4">
        <div className="flex h-[151px] flex-col justify-between text-sm text-[#28445c]">
          {['10k', '6k', '5k', '1k'].map((v) => (
            <span key={v}>{v}</span>
          ))}
        </div>
        <svg
          viewBox="0 0 264 146"
          className="h-[146px] flex-1 overflow-visible"
          aria-label="Income rising over the month, 5,560 dollars on the highlighted day"
          role="img"
        >
          <defs>
            <linearGradient id="fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#52bd95" stopOpacity="0.18" />
              <stop offset="1" stopColor="#52bd95" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={i} x1={10 + i * 60} x2={10 + i * 60} y1="0" y2="146" stroke="#eef1f6" />
          ))}
          <path d={`${line} V146 H0Z`} fill="url(#fill)" />
          <motion.path
            d={line}
            fill="none"
            stroke="#1f3bb2"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.6, delay: 0.7, ease }}
          />
          <circle cx="160" cy="40" r="5" fill="#52bd95" stroke="#fff" strokeWidth="2" />
          <text x="150" y="12" className="fill-[#28445c] text-[14px] font-medium">
            5,560$
          </text>
          <text x="152" y="25" className="fill-[#28445c] text-[10px]">
            Income
          </text>
        </svg>
      </div>
    </div>
  )
}

function CustomersCard() {
  return (
    <div className="relative">
      <div className="card mx-auto flex h-[341px] w-[272px] flex-col items-center pt-[50px]">
        <span className="grid size-[41px] place-items-center rounded-full bg-[#e5f5ef] text-green">
          <UserIcon className="w-4" />
        </span>
        <p className="mt-3 text-2xl font-bold text-[#2c2a2b]">31950+</p>
        <p className="text-[13px] font-medium text-[#ced6d8]">Customers</p>
        <ul className="mt-6 flex -space-x-1">
          {customers.map((src, i) => (
            <li key={src}>
              <img
                src={src}
                alt=""
                width="25"
                height="25"
                className={`size-[25px] rounded-full border-2 border-white object-cover ${i === 4 ? 'brightness-75' : ''}`}
              />
            </li>
          ))}
        </ul>
      </div>
      <svg viewBox="0 0 350 77" fill="none" className="absolute top-[242px] left-1/2 w-[350px] -translate-x-1/2" aria-hidden>
        <motion.path
          d="M0 20 C40 -10 70 70 115 50 S170 -5 210 35 S280 85 350 10"
          stroke="#1f7ae0"
          strokeWidth="5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.8, delay: 0.9, ease }}
        />
      </svg>
    </div>
  )
}

function EmployeesCard() {
  const [active, setActive] = useState(2)
  return (
    <div className="relative pt-[34px] pb-6" onMouseLeave={() => setActive(2)}>
      <div className="flex items-center justify-between px-[33px]">
        <p className="text-[23px] font-bold text-[#1b2137]">Employees</p>
        <span className="rounded bg-green px-6 py-2.5 text-xs font-medium text-white">Invite</span>
      </div>
      <table className="mt-6 w-full [clip-path:inset(-30px_-14px)] text-left text-[11.5px] text-[#1b2137]">
        <thead>
          <tr className="text-xs">
            <th className="py-2 pl-9 font-normal">Name</th>
            <th className="font-normal">Role</th>
            <th className="font-normal">Compliance</th>
            <th className="pr-6 font-normal">Status</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((e, i) => (
            <tr
              key={e.name}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              tabIndex={0}
              className="relative h-[53px] outline-none"
            >
              <td className="relative pl-9">
                {active === i && (
                  <motion.span
                    layoutId="row"
                    className="absolute inset-y-1 -right-[600px] -left-3 rounded bg-white shadow-[0_6px_24px_rgba(27,33,55,0.14)]"
                    style={{ borderLeft: `3px solid ${e.color}` }}
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative flex items-center gap-2">
                  <img src={e.photo} alt="" width="25" height="25" className="size-[25px] rounded-full object-cover" />
                  {e.name}
                </span>
              </td>
              <td className="relative">{e.role}</td>
              <td className="relative">
                <span className="block h-[3px] w-[106px] rounded bg-[#e8ebf2]">
                  <span className="block h-full rounded" style={{ width: `${e.compliance}%`, background: e.color }} />
                </span>
                <span className="sr-only">{e.compliance}%</span>
              </td>
              <td className="relative pr-6 text-[10.6px]">Active</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function FeatureText({ tag, title, text }) {
  return (
    <div className="max-w-[487px]">
      <p className="inline-block rounded-[10px] bg-[#e5f5ef] px-[29px] py-[14px] text-lg font-medium text-green">{tag}</p>
      <h2 className="mt-10 font-display text-[36px] leading-none font-medium text-[#1e1e1e] lg:text-[46px]">{title}</h2>
      <p className="mt-8 text-lg leading-7 text-[#3f3f3f]">{text}</p>
      <a
        href="#pricing"
        className="mt-10 inline-grid h-14 w-[205px] place-items-center rounded-[5px] bg-green font-semibold text-white shadow-[0_12px_30px_rgba(82,189,149,0.3)] transition-transform hover:-translate-y-0.5"
      >
        See pricing
      </a>
    </div>
  )
}

function ClientVisual() {
  return (
    <div className="relative h-[543px] w-[643px] origin-top-left rounded-r-[60px] bg-[#f9f9ff] max-sm:scale-[0.544]">
      <motion.div {...reveal} className="card absolute top-[72px] left-[58px] flex h-[322px] w-[233px] flex-col items-center pt-[54px]">
        <span className="relative">
          <img src={john} alt="" width="100" height="100" className="size-[100px] rounded-full object-cover" />
          <span className="absolute top-[38px] -right-3 grid size-[26px] place-items-center rounded-full bg-white text-[13px] text-[#555] shadow">
            5
          </span>
        </span>
        <p className="mt-[18px] text-lg font-medium text-[#262626]">John Smith</p>
        <p className="mt-1 text-xs text-[#666]">Since March 2026</p>
        <div className="mt-6 flex gap-10 text-center text-sm font-medium text-[#333]">
          <p>
            <HeartIcon className="mx-auto w-4 text-[#5b5b5b]" />
            12
            <span className="sr-only"> orders</span>
          </p>
          <p>
            <ChatIcon className="mx-auto w-4 text-[#5b5b5b]" />
            48
            <span className="sr-only"> messages</span>
          </p>
        </div>
      </motion.div>
      <motion.div
        {...reveal}
        transition={{ ...reveal.transition, delay: 0.15 }}
        className="card absolute top-[43px] left-[305px] flex h-[100px] w-[338px] items-center gap-5 px-6"
      >
        <span className="grid size-[52px] shrink-0 place-items-center rounded-full bg-[#fff2f2] text-xl text-[#ff4a4a]">!</span>
        <span>
          <span className="block text-sm leading-5 text-[#5f5f5f]">An email to John Smith bounced back ($94.00 invoice)</span>
          <span className="mt-1 block text-xs font-medium text-[#0275e5]">Update email here</span>
        </span>
      </motion.div>
      <motion.div
        {...reveal}
        transition={{ ...reveal.transition, delay: 0.3 }}
        className="card absolute top-[158px] left-[308px] flex h-[266px] w-[235px] flex-col items-center pt-[62px]"
      >
        <span className="grid size-11 place-items-center rounded-full bg-[#fff4e5] text-[#f5a623]">
          <SignalIcon className="w-6" />
        </span>
        <p className="mt-3 font-display text-4xl font-medium text-[#333]">23.8k</p>
        <p className="mt-2 text-sm font-medium text-[#666]">Reach</p>
        <p className="mt-5 text-[15px] font-medium text-green">↗ 11.5%</p>
      </motion.div>
      <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.45 }} className="absolute top-[415px] left-[148px] w-[193px]">
        <div className="mx-auto flex h-[128px] w-[129px] flex-col justify-between rounded bg-white py-2 text-center text-[14.6px] text-[#a5a5a5]">
          <span>09 &nbsp;&nbsp;&nbsp;&nbsp; 01</span>
          <span>07 &nbsp;&nbsp;&nbsp;&nbsp; 59</span>
        </div>
        <p
          className="absolute top-[39px] flex h-[55px] w-full items-center justify-center gap-7 rounded-full bg-green text-xl text-[#fff7ee]"
          aria-label="Meeting at 8:00"
        >
          08 <span className="text-[#ffe8cc]">:</span> 00
        </p>
      </motion.div>
    </div>
  )
}

function VisitorsVisual() {
  const [hover, setHover] = useState(4)
  const max = 30
  return (
    <div className="relative h-[539px] w-[627px] origin-top-left rounded-l-[60px] bg-[#f9f9ff] max-sm:scale-[0.558]">
      <motion.div {...reveal} className="card absolute top-[98px] left-0 h-[372px] w-[524px] max-w-full px-[59px] pt-[84px]">
        <div className="flex gap-5">
          <div className="flex h-[186px] flex-col justify-between text-[15px] font-medium text-[#a5adc0]">
            {['30k', '20k', '10k', '5k'].map((v) => (
              <span key={v}>{v}</span>
            ))}
          </div>
          <ul className="flex h-[168px] flex-1 items-end justify-between border-b border-[#eef1f6] pt-2" aria-label="Visitors per day">
            {visitors.map((v, i) => (
              <li key={v.day} className="relative flex h-full w-[30px] flex-col justify-end" onMouseEnter={() => setHover(i)}>
                {hover === i && (
                  <motion.span
                    layoutId="tip"
                    className="absolute -top-8 left-1/2 -translate-x-1/2 rounded bg-[#1b2137] px-2 py-1 text-xs whitespace-nowrap text-white"
                  >
                    {v.value}k
                  </motion.span>
                )}
                <motion.span
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 + i * 0.08, ease }}
                  style={{ height: `${(v.value / max) * 100}%`, originY: 1 }}
                  className={`block w-full ${i % 2 ? 'bg-green' : 'bg-[#c6ebdd]'}`}
                />
                <span className="sr-only">
                  {v.day}: {v.value} thousand
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-4 flex justify-between pl-[48px] text-[15px] font-medium">
          {visitors.map((v, i) => (
            <span key={v.day} aria-hidden className={i === hover ? 'text-[#1f3bb2]' : 'text-[#a5adc0]'}>
              {v.day}
            </span>
          ))}
        </div>
      </motion.div>
      <motion.div
        {...reveal}
        transition={{ ...reveal.transition, delay: 0.2 }}
        className="card absolute top-[49px] left-[87px] flex h-[97px] w-[352px] items-center justify-between px-[30px]"
      >
        <span>
          <span className="block text-lg text-[#666]">Visitors</span>
          <span className="block text-[25px] font-bold text-[#262626]">567,344</span>
        </span>
        <span className="text-right">
          <span className="block text-base text-[#717171]">Week ▾</span>
          <span className="block text-lg text-green">7,228 New</span>
        </span>
      </motion.div>
    </div>
  )
}

function Pricing() {
  const [period, setPeriod] = useState('monthly')
  return (
    <section id="pricing" className="relative mx-auto max-w-[1440px] px-5 pt-24 lg:pt-[170px]">
      <h2 className="text-center font-display text-[40px] leading-[1.5] font-bold text-[#35332f]">Our Pricing Policy</h2>
      <div role="radiogroup" aria-label="Billing period" className="mx-auto mt-6 flex w-fit rounded-full bg-[#f1f3f8] p-1">
        {['monthly', 'yearly'].map((p) => (
          <button
            key={p}
            role="radio"
            aria-checked={period === p}
            onClick={() => setPeriod(p)}
            className={`relative rounded-full px-6 py-2 text-sm font-medium capitalize transition-colors ${period === p ? 'text-white' : 'text-[#5f5b80]'}`}
          >
            {period === p && (
              <motion.span
                layoutId="period"
                className="absolute inset-0 rounded-full bg-green"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative">{p}</span>
          </button>
        ))}
      </div>
      <div className="mt-12 flex flex-col items-center gap-[34px] md:flex-row md:items-start md:justify-center lg:mt-[71px]">
        {plans.map((plan, i) => (
          <motion.article
            key={plan.name}
            {...reveal}
            transition={{ ...reveal.transition, delay: i * 0.15 }}
            className="relative w-full max-w-[396px] overflow-hidden rounded-[40px] border border-[#eef0f5] bg-white shadow-[0_30px_60px_rgba(27,33,55,0.06)]"
          >
            <div className="h-[200px] px-[42px] pt-[60px]">
              <h3 className="text-xl font-medium text-[#a0a0a0]">{plan.name}</h3>
              <p className="mt-2 flex items-baseline gap-2">
                <span className="relative inline-block h-[66px] w-[110px] overflow-hidden text-[56px] leading-none font-medium text-[#1e1e1e]">
                  <AnimatePresence initial={false} mode="popLayout">
                    <motion.span
                      key={period}
                      initial={{ y: 40, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -40, opacity: 0 }}
                      transition={{ duration: 0.35, ease }}
                      className="absolute left-0"
                    >
                      ${plan[period]}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <s className="text-xl text-[#aaabac] decoration-[#ff7e7e]">${plan.was}</s>
                <span className="text-sm text-[#a0a0a0]">/mo</span>
              </p>
              {period === 'yearly' && <p className="text-xs text-[#a0a0a0]">billed yearly</p>}
              {plan.badge && (
                <p className="absolute top-[122px] right-0 rounded-l-md bg-green px-3 py-2.5 text-[15px] font-medium text-white">
                  {plan.badge}
                </p>
              )}
            </div>
            <div className="border-t-2 border-[#f1f3f8] px-[42px] pt-[48px] pb-[40px]">
              <p className="text-sm font-medium text-[#929292]">WHAT’S INCLUDED:</p>
              <ul className="mt-5 flex flex-col gap-[14px] text-lg font-medium text-[#393939]">
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              {plan.extra && (
                <ul className="-mx-[42px] mt-10 flex flex-col gap-[14px] border-t-2 border-[#f1f3f8] px-[42px] pt-10 text-lg font-medium text-[#393939]">
                  {plan.extra.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              )}
            </div>
            <a
              href={`mailto:${footer.email}?subject=${encodeURIComponent(plan.name)}`}
              className={`group flex h-[82px] items-center justify-between px-[42px] text-lg font-medium text-[#fbfbfb] ${i ? 'bg-green' : 'bg-[#4fc3f7]'}`}
            >
              Subscribe
              <Arrow className="w-6 transition-transform group-hover:translate-x-1.5" long />
            </a>
          </motion.article>
        ))}
      </div>
      <div
        aria-hidden
        className="absolute top-[845px] -right-[136px] -z-10 hidden size-[272px] rounded-full bg-green/10 blur-3xl lg:block"
      />
    </section>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="mx-auto max-w-[1149px] px-5 py-24 lg:pt-[100px] lg:pb-[100px]">
      <h2 className="text-center font-display text-[40px] leading-[1.5] font-bold text-[#35332f]">Frequently Asked Questions</h2>
      <ul className="mt-12 grid items-start gap-[30px] md:grid-cols-2 lg:mt-[60px] lg:gap-x-[33px]">
        {faq.map((item, i) => {
          const isOpen = open === i
          return (
            <li key={item.q} className="rounded-[5px] bg-white shadow-[0_20px_50px_rgba(27,17,57,0.07)]">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center gap-8 px-9 py-[37px] text-left text-lg leading-[1.3] font-semibold text-[#1b1139]"
                >
                  <span aria-hidden className="relative block h-[18px] w-[22px] shrink-0">
                    <span
                      className={`absolute top-[8px] left-0 h-[3px] w-full rounded transition-colors ${isOpen ? 'bg-green' : 'bg-[#1b1139]'}`}
                    />
                    <span
                      className={`absolute top-0 left-[10px] h-full w-[3px] rounded bg-[#1b1139] transition-transform duration-300 ${isOpen ? 'scale-y-0' : ''}`}
                    />
                  </span>
                  {item.q}
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`faq-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease }}
                    className="overflow-hidden"
                  >
                    <p className="pr-9 pb-[37px] pl-[90px] max-sm:pl-9 text-base leading-[1.6] text-[#5f5f64]">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function Footer({ openDemo }) {
  return (
    <footer className="relative overflow-hidden bg-[#161c28] text-white">
      <div aria-hidden className="absolute top-0 right-0 size-[383px] bg-[#232937] [clip-path:polygon(0_0,100%_0,100%_100%)]" />
      <div className="relative mx-auto max-w-[1440px] px-5 pt-24 pb-10 text-center lg:pt-[175px]">
        <h2 className="mx-auto max-w-[774px] text-[40px] leading-[1.15] font-medium lg:text-[66px] lg:leading-[76px]">
          Ready to see your whole team in one place?
        </h2>
        <button
          type="button"
          onClick={openDemo}
          className="mt-10 h-[65px] w-[216px] rounded-[10px] bg-green font-medium transition-colors hover:bg-[#45a882] lg:mt-[62px]"
        >
          Schedule demo
        </button>
        <div className="mt-24 flex flex-col gap-12 text-left sm:flex-row sm:justify-between lg:mt-[180px] lg:px-[206px]">
          <div className="max-w-[200px]">
            <Logo light />
            <p className="mt-6 text-xs leading-5 text-white/80">Team, customer and revenue dashboard for small businesses.</p>
          </div>
          {footer.columns.map((c) => (
            <div key={c.title}>
              <h3 className="text-sm font-medium">{c.title}</h3>
              <ul className="mt-9 flex flex-col gap-6 text-xs">
                {c.links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="hover:text-green">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="text-sm font-medium">Get in touch</h3>
            <a href={`mailto:${footer.email}`} className="mt-9 block text-xs hover:text-green">
              {footer.email}
            </a>
          </div>
        </div>
        <p className="mt-24 text-xs text-white/80 lg:mt-[83px]">
          © 2026 Techiyon · {footer.credit}
        </p>
      </div>
    </footer>
  )
}

function Logo({ light }) {
  return (
    <a href="#top" className={`flex items-center gap-[9px] font-logo text-xl uppercase ${light ? 'text-white' : 'text-[#1e1e1e]'}`}>
      <svg viewBox="0 0 20 20" className="w-5" aria-hidden>
        <rect width="20" height="20" rx="3" fill="#52bd95" />
        <circle cx="10" cy="10" r="5" fill="#000" />
        <circle cx="16" cy="4" r="2" fill="#000" />
        <circle cx="3" cy="17" r="1" fill="#000" />
      </svg>
      Techiyon
    </a>
  )
}

const Arrow = ({ long, ...props }) =>
  long ? (
    <svg viewBox="0 0 24 12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden {...props}>
      <path d="M0 6h23M18 1l5 5-5 5" />
    </svg>
  ) : (
    <svg viewBox="0 0 7 11" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden {...props}>
      <path d="m1 1 4.5 4.5L1 10" />
    </svg>
  )
const UserIcon = (props) => (
  <svg viewBox="0 0 16 18" fill="currentColor" aria-hidden {...props}>
    <circle cx="8" cy="5" r="4" />
    <path d="M0 17c0-4 3.6-6 8-6s8 2 8 6z" />
  </svg>
)
const HeartIcon = (props) => (
  <svg viewBox="0 0 16 14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden {...props}>
    <path d="M8 13S1 8.6 1 4.4A3.4 3.4 0 0 1 8 3a3.4 3.4 0 0 1 7 1.4C15 8.6 8 13 8 13z" />
  </svg>
)
const ChatIcon = (props) => (
  <svg viewBox="0 0 16 14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden {...props}>
    <path d="M1 2.5A1.5 1.5 0 0 1 2.5 1h11A1.5 1.5 0 0 1 15 2.5v7a1.5 1.5 0 0 1-1.5 1.5H6l-3.5 2.5V11h0A1.5 1.5 0 0 1 1 9.5z" />
  </svg>
)
const SignalIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden {...props}>
    <circle cx="12" cy="12" r="2" fill="currentColor" />
    <path d="M8 8a5.5 5.5 0 0 0 0 8M16 8a5.5 5.5 0 0 1 0 8M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14" />
  </svg>
)
