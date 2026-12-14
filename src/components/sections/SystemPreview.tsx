import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { FormEvent } from 'react'
import type { Business, SystemModule } from '../../config/system'
import analyses from '../../assets/figma/FormaAnalisis.svg'
import management from '../../assets/figma/FormaGestion.svg'
import chartIcon from '../../assets/figma/FormaAnalisis1.svg'
import remindersIcon from '../../assets/figma/FormaGestion1.svg'
import counter from '../../assets/figma/Contador.svg'
import { PreviewChrome } from '../ui/PreviewChrome'

const roles = ['admin', 'sales', 'warehouse'] as const
type Role = typeof roles[number]
type Panel = SystemModule | 'overview'
const accessByRole: Record<Role, readonly SystemModule[]> = {
  admin: ['orders', 'inventory', 'suppliers', 'stats', 'clients', 'access'],
  sales: ['orders', 'stats', 'clients'],
  warehouse: ['orders', 'inventory', 'suppliers'],
}

const samples: Record<Business, string[]> = {
  field: ['mulch', 'stone', 'turf'],
  retail: ['soap', 'gloves', 'boxes'],
  food: ['coffee', 'milk', 'bread'],
}
const stock = [14, 9, 30]
const totals = [40, 20, 200]
const quantities = [16, 6, 80]
const barHeights = [30, 43, 36, 58, 52, 69, 86]
type Product = { name: string; quantity: number }

export function SystemPreview({ name, business = 'field', enabled = accessByRole.admin, mobile = false }: {
  name?: string
  business?: Business
  enabled?: readonly SystemModule[]
  mobile?: boolean
}) {
  const { t } = useTranslation('translation', { keyPrefix: 'redesign' })
  const [role, setRole] = useState<Role>('admin')
  const [added, setAdded] = useState<Product[]>([])
  const [panel, setPanel] = useState<Panel>('overview')
  const visible = enabled.filter((module) => accessByRole[role].includes(module))
  const activePanel = panel !== 'overview' && visible.includes(panel) ? panel : 'overview'
  const show = (module: SystemModule) => visible.includes(module)
    && (activePanel === 'overview' || activePanel === module)
  const products = samples[business].map((key) => t('sample.' + key))
  const title = name?.trim() || t('businessNames.' + business)
  const stats = [
    { key: 'sales', value: '$ 4.280.000', show: show('stats') },
    { key: 'pending', value: '2', show: show('orders') },
    { key: 'low', value: String(1 + added.filter(({ quantity }) => quantity < 5).length), show: show('inventory') },
    { key: 'reminder', value: '3', show: show('clients') },
  ].filter((metric) => metric.show)

  function addProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const productName = String(data.get('product')).trim()
    const quantity = Number(data.get('quantity'))
    if (!productName || !Number.isSafeInteger(quantity) || quantity < 0) return
    setAdded((previous) => [...previous, { name: productName, quantity }])
    form.reset()
  }

  const dashboard = (
    <div className="dashboard" data-mobile={mobile}>
      <aside className="dashboard-sidebar" aria-label={t('modulesLabel')}>
        <button type="button" aria-pressed={activePanel === 'overview'} onClick={() => setPanel('overview')}>{t('views.overview')}</button>
        {([
          { title: 'operation', items: ['orders', 'inventory', 'suppliers'], icon: null },
          { title: 'analysis', items: ['stats'], icon: analyses },
          { title: 'management', items: ['clients', 'access'], icon: management },
        ] as const).map((group) => {
          const items = group.items.filter((module) => visible.includes(module))
          return items.length > 0 && (
            <div key={group.title} className="dashboard-nav-group">
              <small>{t('dashboard.' + group.title)}</small>
              {items.map((module) => (
                <button key={module} type="button" aria-pressed={activePanel === module} onClick={() => setPanel(module)}>
                  {group.icon ? <img src={group.icon} alt="" /> : <i />}{t('modules.' + module)}
                </button>
              ))}
            </div>
          )
        })}
      </aside>
      <div className="dashboard-main">
        <div className="dashboard-heading">
          <strong>{title}</strong>
          <div className="dashboard-controls">
            <div className="dashboard-roles" role="group" aria-label={t('dashboard.role')}>
              {roles.map((item) => (
                <button key={item} type="button" aria-pressed={role === item} onClick={() => setRole(item)}>
                  {t('roles.' + item)}
                </button>
              ))}
            </div>
            {visible.includes('clients') && (
              <span className="dashboard-bell" aria-label={t('dashboard.remindersCount')}>
                <span aria-hidden="true">🔔</span><img src={counter} alt="" /><b aria-hidden="true">3</b>
              </span>
            )}
            <small>{t('dashboard.moduleCount', { count: visible.length })}</small>
          </div>
        </div>
        {stats.length > 0 && <div className="dashboard-metrics">
          {stats.map((metric) => <div key={metric.key}><strong>{metric.value}</strong><small>{t('metrics.' + metric.key)}</small></div>)}
        </div>}
        <div className="dashboard-panels">
          {show('stats') && <section className="dashboard-card dashboard-chart">
            <h3><img src={chartIcon} alt="" />{t('dashboard.sales')}</h3>
            <p><strong>$ 4.280.000</strong> <small>{t('dashboard.salesChange')}</small></p>
            <div className="dashboard-bars" aria-hidden="true">
              {barHeights.map((height) => <i key={height} style={{ height: height + '%' }} />)}
            </div>
          </section>}
          {show('clients') && <section className="dashboard-card dashboard-reminders">
            <h3><img src={remindersIcon} alt="" />{t('dashboard.reminders')}</h3>
            <ul>{['restock', 'callback', 'renew'].map((key) => <li key={key}>{t('dashboard.' + key)}</li>)}</ul>
          </section>}
          {show('orders') && <section className="dashboard-card">
            <h3><i />{t('modules.orders')}</h3>
            <ul>{products.map((product, index) => <li key={product}>
              <span>{product}<small>{quantities[index]} {t('dashboard.units')}</small></span>
              <em>{t('orderStatus.' + index)}</em>
            </li>)}</ul>
          </section>}
          {show('inventory') && <section className="dashboard-card">
            <h3><i />{t('modules.inventory')}</h3>
            <ul>
              {products.map((product, index) => <li key={product}>
                <span>{product}<small>{stock[index]} / {totals[index]} {t('dashboard.units')}</small></span>
                <progress value={stock[index]} max={totals[index]} aria-label={product} />
              </li>)}
              {added.map((item, index) => <li key={index}><span>{item.name}</span><small>{item.quantity} {t('dashboard.units')}</small></li>)}
            </ul>
          </section>}
          {show('suppliers') && (activePanel === 'suppliers' || !stats.length) && <section className="dashboard-card">
            <h3><i />{t('modules.suppliers')}</h3>
            <ul>{products.map((product) => <li key={product}>{product}<em>{t('dashboard.restock')}</em></li>)}</ul>
          </section>}
          {show('access') && (activePanel === 'access' || !stats.length) && <section className="dashboard-card">
            <h3><img src={remindersIcon} alt="" />{t('modules.access')}</h3>
            <ul>{roles.map((item) => <li key={item}>{t('roles.' + item)}<small>{t('dashboard.moduleCount', {
              count: enabled.filter((module) => accessByRole[item].includes(module)).length,
            })}</small></li>)}</ul>
          </section>}
        </div>
        {show('inventory') && <form className="dashboard-entry" onSubmit={addProduct}>
          <input name="product" aria-label={t('dashboard.newProduct')} placeholder={t('dashboard.newProduct')} maxLength={48} required />
          <input name="quantity" type="number" min="0" max="99999" step="1" aria-label={t('dashboard.quantity')}
            placeholder={t('dashboard.quantity')} required />
          <button type="submit">{t('dashboard.add')}</button>
          <small aria-live="polite">{added.length ? t('dashboard.added', { name: added.at(-1)?.name }) : t('dashboard.dataNote')}</small>
        </form>}
        {!visible.length && <p className="dashboard-empty">{t('dashboard.empty')}</p>}
      </div>
    </div>
  )

  return mobile ? <div className="dashboard-phone">{dashboard}</div>
    : <PreviewChrome label="tunegocio.app" detail={t('exampleData')}>{dashboard}</PreviewChrome>
}
