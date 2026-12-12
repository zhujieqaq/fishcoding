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
import { Link } from '@tanstack/react-router'
import { ArrowUpRight, Plus } from 'lucide-react'
import type { JSX } from 'react'
import { useTranslation } from 'react-i18next'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Markdown } from '@/components/ui/markdown'
import { useFAQ } from '@/features/dashboard/hooks/use-status-data'
import { useStatus } from '@/hooks/use-status'

export function HomeFAQ(): JSX.Element | null {
  const { t } = useTranslation()
  const { status } = useStatus()
  const { items } = useFAQ()
  if (status?.faq_enabled === false) return null

  const questions = items.length
    ? items
    : [
        {
          question: t('Which models can I use?'),
          answer: t(
            'Check the pricing page for models and rates available to your group.'
          ),
        },
        {
          question: t('How do I connect my app?'),
          answer: t(
            'Create an API key in the dashboard and copy the base URL above into your client.'
          ),
        },
        {
          question: t('Can I keep my current SDK?'),
          answer: t(
            'Use an OpenAI or Anthropic compatible SDK and update the base URL and API key.'
          ),
        },
        {
          question: t('How is usage billed?'),
          answer: t(
            'Rates depend on the model. Check whether it is billed per token or per request before calling it.'
          ),
        },
        {
          question: t('Where can I check usage?'),
          answer: t(
            'Open Usage Logs in the dashboard to see requests, token counts and costs.'
          ),
        },
      ]

  return (
    <section className='home-section' aria-labelledby='home-faq-title'>
      <div className='home-container home-faq'>
        <div className='home-section-heading'>
          <p className='home-kicker'>{t('Model Access')}</p>
          <h2 id='home-faq-title'>
            <mark>{t('FAQ')}</mark>
          </h2>
          <p>{t('Answers for common access and billing questions')}</p>
          <div className='home-apps'>
            <p>
              {t(
                'Supports one-click configuration and perfectly adapts to NewAPI multi-protocol configuration.'
              )}
            </p>
            <Button render={<Link to='/pricing' />}>{t('View Pricing')}</Button>
            <Button
              variant='outline'
              render={
                <a
                  href='https://cherry-ai.com'
                  target='_blank'
                  rel='noopener noreferrer'
                />
              }
            >
              Cherry Studio <ArrowUpRight aria-hidden='true' />
            </Button>
            <Button
              variant='outline'
              render={
                <a
                  href='https://ccswitch.io'
                  target='_blank'
                  rel='noopener noreferrer'
                />
              }
            >
              CC Switch <ArrowUpRight aria-hidden='true' />
            </Button>
          </div>
        </div>
        <Accordion className='home-panel home-questions'>
          {questions.map((item, index) => (
            <AccordionItem key={item.question + index} value={`faq-${index}`}>
              <AccordionTrigger>
                {item.question}
                <Plus aria-hidden='true' className='size-4 shrink-0' />
              </AccordionTrigger>
              <AccordionContent>
                {items.length ? (
                  <Markdown>{item.answer}</Markdown>
                ) : (
                  item.answer
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
