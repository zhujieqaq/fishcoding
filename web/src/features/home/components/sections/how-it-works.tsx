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
import { BarChart3, Layers3, Radio } from 'lucide-react'
import type { JSX } from 'react'
import { useTranslation } from 'react-i18next'

export function HowItWorks(): JSX.Element {
  const { t } = useTranslation()
  const steps = [
    {
      number: '01',
      icon: Layers3,
      title: t('Create API Key'),
      description: t(
        'Create an API key in the dashboard and copy the base URL above into your client.'
      ),
    },
    {
      number: '02',
      icon: Radio,
      title: t('Connect'),
      description: t(
        'Connect through OpenAI, Claude, Gemini, and other compatible API routes'
      ),
    },
    {
      number: '03',
      icon: BarChart3,
      title: t('Monitor'),
      description: t(
        'Track usage, costs and performance with real-time analytics'
      ),
    },
  ]

  return (
    <section
      className='home-section home-dots home-workflow'
      aria-labelledby='home-workflow-title'
    >
      <div className='home-container'>
        <div className='home-section-heading'>
          <p className='home-kicker'>{t('How It Works')}</p>
          <h2 id='home-workflow-title'>
            <mark>{t('Three steps to get started')}</mark>
          </h2>
        </div>
        <ol className='home-steps'>
          {steps.map((step) => (
            <li key={step.number} className='home-step'>
              <span className='home-icon-tile' aria-hidden='true'>
                <step.icon size={21} strokeWidth={1.8} />
              </span>
              <span className='home-step-number' aria-hidden='true'>
                {step.number}
              </span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
