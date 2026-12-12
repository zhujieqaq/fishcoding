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

import { useStatus } from '@/hooks/use-status'
import { DEFAULT_LOGO } from '@/lib/constants'

import { HeroButtons } from '../hero-buttons'

interface CTAProps {
  isAuthenticated?: boolean
}

export function CTA(props: CTAProps): JSX.Element {
  const { t } = useTranslation()
  const { status } = useStatus()

  return (
    <section
      className='home-section home-cta home-dots'
      aria-labelledby='home-cta-title'
    >
      <div className='home-container'>
        <code aria-hidden='true'>
          Tokyo · Edge 03 <span>39ms</span>
        </code>
        <code aria-hidden='true'>
          <span>✓ 200 OK</span> · 0.38s
        </code>
        <img className='home-brand' alt='' src={status?.logo || DEFAULT_LOGO} />
        <h2 id='home-cta-title'>
          {t('Ready to simplify')} <strong>{t('your AI integration?')}</strong>
        </h2>
        <p>{t('Compatible API routes for common AI application workflows')}</p>
        <HeroButtons isAuthenticated={!!props.isAuthenticated} />
      </div>
    </section>
  )
}
