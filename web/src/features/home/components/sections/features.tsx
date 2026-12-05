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
import { BarChart3, Code2, Layers3, ShieldCheck } from 'lucide-react'
import type { JSX } from 'react'
import { useTranslation } from 'react-i18next'

export function Features(): JSX.Element {
  const { t } = useTranslation()
  const features = [
    {
      icon: Layers3,
      title: t('Model Access'),
      description: t(
        'Connect through OpenAI, Claude, Gemini, and other compatible API routes'
      ),
    },
    {
      icon: ShieldCheck,
      title: t('Secure & Reliable'),
      description: t(
        'Enterprise-grade security with comprehensive permission management'
      ),
    },
    {
      icon: BarChart3,
      title: t('Transparent Billing'),
      description: t('Pay-as-you-go with real-time usage monitoring'),
    },
    {
      icon: Code2,
      title: t('Developer Friendly'),
      description: t(
        'Compatible API routes for common AI application workflows'
      ),
    },
  ]

  return (
    <section className='home-section' aria-labelledby='home-features-title'>
      <div className='home-container'>
        <div className='home-section-heading'>
          <p className='home-kicker'>{t('Core Features')}</p>
          <h2 id='home-features-title'>
            {t('Built for developers,')} {t('designed for scale')}
          </h2>
          <p>{t('Community driven, self-hosted, and extensible')}</p>
        </div>
        <div className='home-features-grid'>
          {features.map((feature) => (
            <article key={feature.title} className='home-feature-card'>
              <span className='home-icon-tile' aria-hidden='true'>
                <feature.icon size={21} strokeWidth={1.8} />
              </span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
