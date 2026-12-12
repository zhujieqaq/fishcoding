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
import type { JSX } from 'react'
import { useTranslation } from 'react-i18next'

import { RoutingPreview, UsagePreview } from '../gateway-preview'

export function Features(): JSX.Element {
  const { t } = useTranslation()

  return (
    <section className='home-section' aria-labelledby='home-features-title'>
      <div className='home-container'>
        <div className='home-section-heading'>
          <p className='home-kicker'>{t('Core Features')}</p>
          <h2 id='home-features-title'>
            {t('Built for developers,')} <mark>{t('designed for scale')}</mark>
          </h2>
          <p>{t('Community driven, self-hosted, and extensible')}</p>
        </div>
        <div className='home-features-grid'>
          <article className='home-panel'>
            <RoutingPreview />
            <h3>{t('Load Balancing')}</h3>
            <p>
              {t('Support for high concurrency with automatic load balancing')}
            </p>
          </article>
          <article className='home-panel'>
            <UsagePreview />
            <h3>{t('Transparent Billing')}</h3>
            <p>{t('Pay-as-you-go with real-time usage monitoring')}</p>
          </article>
        </div>
      </div>
    </section>
  )
}
