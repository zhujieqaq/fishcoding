/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { useId, type JSX } from 'react'
import { useTranslation } from 'react-i18next'

import { toIntlLocale } from '@/i18n/languages'
import { formatCompactNumber, formatNumber } from '@/lib/format'

// Decorative examples only. No monitoring data is fetched on the public page.
const routes = [
  { region: 'Shanghai', node: '01', latency: 18 },
  { region: 'Tokyo', node: '03', latency: 39 },
  { region: 'Los Angeles', node: '07', latency: 92 },
]

export function RoutingPreview(): JSX.Element {
  const { t } = useTranslation()
  return (
    <>
      <div className='home-panel-title'>
        <span>{t('Smart routing')}</span>
        <small>{t('Example')}</small>
      </div>
      <ul className='home-routes' dir='ltr'>
        {routes.map((route) => (
          <li key={route.node}>
            {route.region} · Edge {route.node}
            <span>{route.latency}ms</span>
          </li>
        ))}
      </ul>
    </>
  )
}

export function UsagePreview(): JSX.Element {
  const { t, i18n } = useTranslation()
  const locale = toIntlLocale(i18n.resolvedLanguage || i18n.language)
  const gradient = useId()
  const curve =
    'M0 92 C32 84 44 85 72 65 S115 71 144 48 S191 61 215 32 S265 36 300 8'
  const metrics = [
    [t('Requests'), formatCompactNumber(126800, locale)],
    [t('Success rate'), `${formatNumber(99.98, locale)}%`],
    [t('Average latency'), '582ms'],
  ]

  return (
    <>
      <div className='home-panel-title'>
        <span>{t('Usage overview')}</span>
        <small>
          {t('Example')} · {t('Last 7 days')}
        </small>
      </div>
      <div className='home-chart'>
        <svg
          viewBox='0 0 300 100'
          preserveAspectRatio='none'
          aria-hidden='true'
        >
          <defs>
            <linearGradient id={gradient} x2='0' y2='1'>
              <stop stopColor='currentColor' stopOpacity='.05' />
              <stop offset='1' stopColor='#746eff' stopOpacity='.19' />
            </linearGradient>
          </defs>
          <path d={`${curve} V100 H0 Z`} fill={`url(#${gradient})`} />
          <path
            d={curve}
            fill='none'
            stroke='currentColor'
            strokeWidth='2.5'
            vectorEffect='non-scaling-stroke'
          />
        </svg>
      </div>
      <dl className='home-values'>
        {metrics.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </>
  )
}
