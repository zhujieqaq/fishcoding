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

import { HeroButtons } from '../hero-buttons'

interface CTAProps {
  isAuthenticated?: boolean
}

export function CTA(props: CTAProps): JSX.Element {
  const { t } = useTranslation()

  return (
    <section
      className='home-section home-cta'
      aria-labelledby='home-cta-title'
    >
      <div className='home-container'>
        <div className='home-cta-panel'>
          <h2 id='home-cta-title'>
            {t('Ready to simplify')} {t('your AI integration?')}
          </h2>
          <p>
            {t(
              'Deploy your own gateway and start routing requests through your configured upstream services.'
            )}
          </p>
          <HeroButtons isAuthenticated={!!props.isAuthenticated} />
        </div>
      </div>
    </section>
  )
}
