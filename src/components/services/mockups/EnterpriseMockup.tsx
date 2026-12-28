import { Wallet, Users, TrendingUp, Cog, Server, Scale } from 'lucide-react'
import { MockupWindow } from './MockupKit'

const MODULES = [
  { icon: Wallet, name: 'Finance', meta: '214 users' },
  { icon: Users, name: 'HR & Payroll', meta: '98 users' },
  { icon: TrendingUp, name: 'Sales', meta: '156 users' },
  { icon: Cog, name: 'Operations', meta: '87 users' },
  { icon: Server, name: 'IT Services', meta: '42 users' },
  { icon: Scale, name: 'Legal', meta: '19 users' },
]

const APPROVALS = [
  { who: 'Fatima A. — PO #1042', what: 'Vendor payment · $8,400', yes: true },
  { who: 'Omar K. — Leave request', what: 'HR · annual leave · 5 days', yes: true },
  { who: ' system — Access grant', what: 'IT · prod DB read role', yes: false },
]

export function EnterpriseMockup() {
  return (
    <MockupWindow
      title="Northwind Group — admin console"
      badge={<span className="svc-mock__badge svc-mock__live"><i className="svc-anim" />3 pending</span>}
      bodyClass="svc-mock__body--ent"
    >
      <section className="svc-mock__card">
        <div className="svc-mock__card-head">
          <span className="svc-mock__card-title">Department modules</span>
          <span className="svc-mock__card-sub">Single sign-on · 616 seats</span>
        </div>
        <div className="svc-mock__mods">
          {MODULES.map((m) => (
            <div key={m.name} className="svc-mock__mod svc-anim">
              <span className="svc-mock__mod-ic">
                <m.icon style={{ width: '1em', height: '1em' }} strokeWidth={2.2} />
              </span>
              <span className="n">{m.name}</span>
              <span className="m">{m.meta}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="svc-mock__card">
        <div className="svc-mock__card-head">
          <span className="svc-mock__card-title">Pending approvals</span>
          <span className="svc-mock__card-sub">awaiting admin</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '.55em', overflow: 'hidden' }}>
          {APPROVALS.map((a) => (
            <div key={a.who} className="svc-mock__appr svc-anim">
              <div className="who">
                <b>{a.who}</b>
                <span>{a.what}</span>
              </div>
              <div className="svc-mock__btns">
                <button type="button" className="yes">Approve</button>
                <button type="button" className="no">Deny</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </MockupWindow>
  )
}
