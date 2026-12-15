import React, { useState } from 'react';
import { ExternalLinkIcon, CheckIcon } from '@radix-ui/react-icons';
import { Button } from '../components';
import NavigationMenu from '../components/NavigationMenu';
import Footer from '../components/Footer';

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState('monthly');

  // Max is monthly only: it keeps its monthly price when Yearly is selected.
  const cyclePricing = {
    pro: {
      monthly: {
        price: '$10',
        subtitle: 'per month',
        cycleDetail: 'billed monthly',
        buttonHref: 'https://3dstreet.app/#payment-pro'
      },
      yearly: {
        price: '$7',
        subtitle: 'per month',
        cycleDetail: 'billed yearly, $84/year',
        buttonHref: 'https://3dstreet.app/#payment-pro-annual'
      }
    },
    max: {
      monthly: {
        price: '$50',
        subtitle: 'per month',
        cycleDetail: 'billed monthly',
        buttonHref: 'https://3dstreet.app/#payment-max'
      }
    }
  };

  const plans = [
    {
      name: 'Community Edition',
      price: 'Free',
      description: 'Perfect for personal projects and exploration',
      privacy: 'public',
      privacyLabel: 'PUBLIC',
      privacyTitle: 'All scenes are public and remixable.',
      features: [
        'Store unlimited public, remixable scenes',
        '100 MB custom asset storage',
        'Prototype street configurations',
        'Access hundreds of 3D models',
        'Import from Streetmix and StreetPlan',
        'Download unlimited JPEG snapshots (with watermark)',
        <><img src="/img/token-geo.png" alt="Geo Token" style={{width: '16px', height: '16px', display: 'inline-block', verticalAlign: 'middle', marginRight: '4px'}} /><strong>3x</strong> Geospatial tokens</>,
        <><img src="/img/token-image.png" alt="AI Token" style={{width: '16px', height: '16px', display: 'inline-block', verticalAlign: 'middle', marginRight: '4px'}} /><strong>5x</strong> AI generation tokens</>,
        'Community support via Discord'
      ],
      buttonLabel: 'Start Now',
      buttonHref: 'https://3dstreet.app',
      buttonVariant: 'blue'
    },
    {
      name: 'Pro',
      cycleKey: 'pro',
      description: 'For individual professionals creating street designs',
      privacy: 'private',
      privacyLabel: 'PUBLIC · UNLISTED · ONLY ME',
      privacyTitle: 'Keep scenes public, unlisted, or private (only you), and turn off remixing.',
      features: [
        'Everything in Free, plus:',
        'Unlisted & private (only you) scenes',
        'Turn off remixing on your scenes',
        'Download image snapshots without watermark',
        'Unlimited geospatial maps & location changes',
        'HD renders, AR-ready glTF & video export',
        'Import custom 3D models & SVG / glTF files',
        '5 GB custom asset storage',
        <><img src="/img/token-image.png" alt="AI Token" style={{width: '16px', height: '16px', display: 'inline-block', verticalAlign: 'middle', marginRight: '4px'}} /><strong>100</strong> AI generation tokens / month</>
      ],
      buttonLabel: 'Go Pro',
      buttonVariant: 'blue'
    },
    {
      name: 'Max',
      cycleKey: 'max',
      description: 'For power users with heavy AI rendering and storage workloads',
      privacy: 'private',
      privacyLabel: 'PUBLIC · UNLISTED · ONLY ME',
      privacyTitle: 'Keep scenes public, unlisted, or private (only you), and turn off remixing.',
      features: [
        'Everything in Pro, plus:',
        <><img src="/img/token-image.png" alt="AI Token" style={{width: '16px', height: '16px', display: 'inline-block', verticalAlign: 'middle', marginRight: '4px'}} /><strong>500</strong> AI generation tokens / month</>,
        'Unlimited geospatial tokens',
        '25 GB custom asset storage',
        'Priority support',
        'Early access to new features'
      ],
      buttonLabel: 'Go Max',
      buttonHref: 'https://3dstreet.app/#payment-max',
      buttonVariant: 'blue'
    },
    {
      name: 'Teams',
      price: 'Contact Us',
      subtitle: 'seat-based annual plans',
      description: 'For planning departments, transit agencies, and consulting firms',
      privacy: 'private',
      privacyLabel: 'TEAM-ONLY · UNLISTED · PUBLIC',
      privacyTitle: 'Share private team-only scenes inside your workspace with full role and remix controls.',
      features: [
        'Everything in Pro or Max for every team seat',
        'Shared team projects & private team-only scenes',
        'One-editor-at-a-time collaboration & remix controls',
        'Shared team asset library with pooled storage',
        'Pooled monthly AI tokens with optional per-member caps',
        'Owner, Manager, Member, and free Viewer roles',
        'Invoice & PO billing available'
      ],
      buttonLabel: 'Contact Sales',
      buttonHref: '/contact',
      buttonVariant: 'blue'
    },
    {
      name: 'Site License & Enterprise',
      price: 'Contact Us',
      subtitle: 'domain-wide custom pricing',
      description: 'For universities, classrooms, and large public agencies',
      privacy: 'private',
      privacyLabel: 'TEAM-ONLY · UNLISTED · PUBLIC',
      privacyTitle: 'Share private team-only scenes across your verified email domain.',
      features: [
        'Everything in Teams, plus:',
        'Unlimited seats via verified email domain auto-join',
        'Custom pooled monthly AI token budget & storage limit',
        'Classroom mode (members edit only their own scenes)',
        'Optional Copy to Personal for student portfolios',
        'Custom onboarding, training, and dedicated support'
      ],
      buttonLabel: 'Contact Sales',
      buttonHref: '/contact',
      buttonVariant: 'blue'
    }
  ];

  const faqs = [
    {
      question: 'Can I change plans at any time?',
      answer: 'Yes! You can upgrade or downgrade your plan at any time.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, Mastercard, American Express). Invoice and PO billing options are available for Teams and Site License plans.'
    },
    {
      question: 'Do you offer educational discounts?',
      answer: <>Yes, for qualifying K-12 institutions. <a href="/docs/classroom-sponsorship#school-eligibility" style={{color: 'var(--primary-color, #0066ff)', textDecoration: 'underline'}}>Learn more about our school program</a>.</>
    },
    {
      question: 'What happens to my data if I cancel?',
      answer: 'Your scenes and data remain accessible. You can export your data at any time. When you cancel a Pro plan you may not be able to perform certain actions in the platform such as setting new geolocations for scenes, but your scenes and data will remain.'
    },
    {
      question: 'Is there a limit on Premium 3D Map Tiles?',
      answer: 'Paid plans include up to 10,000 Premium 3D Map Tiles sessions per month. Most users will not hit these limits.'
    },
    {
      question: 'Can I use 3DStreet for commercial projects?',
      answer: '3DStreet is free for personal and non-commercial use. If you\'re using 3DStreet for professional work, please support us with a Pro plan or higher.'
    },
    {
      question: 'Can I download 3D assets generated in 3DStreet and use them in other applications?',
      answer: 'Yes, Pro plans can export and download glTF versions of assets, and you can also access our entire asset repository on GitHub. If you use downloaded assets from 3DStreet for commercial projects, please maintain a paid Pro plan for the duration of the product, project, or service that makes use of these assets.'
    }
  ];

  return (
    <>
      <meta charSet="UTF-8" />
      <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Pricing - 3DStreet</title>
      <meta
        name="description"
        content="Choose the perfect 3DStreet plan for your street design needs. From free personal use to custom enterprise solutions."
      />

      {/* Open Graph and Twitter Meta Tags */}
      <meta property="og:url" content="https://www.3dstreet.com/pricing" />
      <meta property="og:type" content="website" />
      <meta property="og:title" content="Pricing - 3DStreet" />
      <meta
        property="og:description"
        content="Choose the perfect 3DStreet plan for your street design needs. From free personal use to custom enterprise solutions."
      />
      <meta property="og:image" content="/img/website/social-website-preview.jpg" />
      
      <meta name="twitter:card" content="summary_large_image" />
      <meta property="twitter:domain" content="www.3dstreet.com" />
      <meta property="twitter:url" content="https://www.3dstreet.com/pricing" />
      <meta name="twitter:title" content="Pricing - 3DStreet" />
      <meta
        name="twitter:description"
        content="Choose the perfect 3DStreet plan for your street design needs. From free personal use to custom enterprise solutions."
      />
      <meta name="twitter:image" content="/img/website/social-website-preview.jpg" />

      <div className="wrapper">
        <img
          className="st_header_ellipse"
          src="/img/website/header_ellipse.png"
        />
        <div className="st_main_grid_bg" />
        <div className="newHeader">
          <div className="logo">
            <a href="/">
              <img src="/img/3dstreet-logo.svg" alt="logo" />
            </a>
          </div>
          <NavigationMenu />
          <Button
            variant="blue"
            label="Open 3DStreet"
            trailingIcon={<ExternalLinkIcon />}
            href="https://3dstreet.app"
            target="_blank"
          />
        </div>

        {/* MAIN SECTION */}
        <main className="st_main">
          <div className="st_main_wrapper">
            <div className="st_pricing_page">
              <h1>Choose Your Plan</h1>
              <p className="st_hero_paragraph">
                Start free and scale as you grow. All plans include core 3D street design features.
              </p>

              {/* Billing cycle toggle (yearly applies to Pro only) */}
              <div className="st_billing_toggle_wrapper">
                <div className="st_billing_toggle" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={billingCycle === 'monthly'}
                    className={`st_toggle_button ${billingCycle === 'monthly' ? 'active' : ''}`}
                    onClick={() => setBillingCycle('monthly')}
                  >
                    Monthly
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={billingCycle === 'yearly'}
                    className={`st_toggle_button ${billingCycle === 'yearly' ? 'active' : ''}`}
                    onClick={() => setBillingCycle('yearly')}
                  >
                    Yearly <span className="st_save_pill">Save 30% on Pro</span>
                  </button>
                </div>
              </div>

              {/* Pricing Cards */}
              <div className="st_pricing_cards">
                {plans.slice(0, 3).map((plan, index) => {
                  const cycle = plan.cycleKey ? (cyclePricing[plan.cycleKey][billingCycle] || cyclePricing[plan.cycleKey].monthly) : null;
                  const displayPrice = cycle ? cycle.price : plan.price;
                  const displaySubtitle = cycle ? cycle.subtitle : plan.subtitle;
                  const buttonHref = cycle ? cycle.buttonHref : plan.buttonHref;
                  return (
                    <div key={index} className={`st_pricing_card ${plan.recommended ? 'recommended' : ''}`}>
                      <h3 className="st_plan_name">{plan.name}</h3>
                      <div className="st_plan_price">
                        <span className="st_price_amount">{displayPrice}</span>
                        <span className="st_price_period">{displaySubtitle}</span>
                        {cycle && (
                          <span className="st_price_cycle_detail">{cycle.cycleDetail}</span>
                        )}
                      </div>
                      <p className="st_plan_description">{plan.description}</p>
                      {plan.privacy && (
                        <span
                          className={`st_privacy_badge st_privacy_${plan.privacy}`}
                          title={plan.privacyTitle}
                        >
                          {plan.privacyLabel || plan.privacy.toUpperCase()}
                        </span>
                      )}
                      <Button
                        variant={plan.buttonVariant}
                        label={plan.buttonLabel}
                        href={buttonHref}
                        target={buttonHref.startsWith('http') ? '_blank' : undefined}
                      />
                      <ul className="st_plan_features">
                        {plan.features.map((feature, idx) => {
                          const isString = typeof feature === 'string';
                          const isEverythingIn = isString && feature.startsWith('Everything in');
                          return (
                            <li key={idx} className={isEverythingIn ? 'no-check' : ''}>
                              {!isEverythingIn && <CheckIcon className="st_check_icon" />}
                              <span>{feature}</span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })}
              </div>

              {/* Organizations Section - Teams and Site License & Enterprise */}
              <div className="st_org_section">
                <h2 className="st_org_heading">For Teams &amp; Organizations</h2>
                <div className="st_org_cards">
                  {/* Teams Card */}
                  <div className="st_pricing_card st_org_card">
                    <h3 className="st_plan_name">{plans[3].name}</h3>
                    <div className="st_plan_price">
                      <span className="st_price_amount">{plans[3].price}</span>
                      <span className="st_price_period">{plans[3].subtitle}</span>
                    </div>
                    <p className="st_plan_description">{plans[3].description}</p>
                    {plans[3].privacy && (
                      <span
                        className={`st_privacy_badge st_privacy_${plans[3].privacy}`}
                        title={plans[3].privacyTitle}
                      >
                        {plans[3].privacyLabel || plans[3].privacy.toUpperCase()}
                      </span>
                    )}
                    <Button
                      variant={plans[3].buttonVariant}
                      label={plans[3].buttonLabel}
                      href={plans[3].buttonHref}
                      target={plans[3].buttonHref.startsWith('http') ? '_blank' : undefined}
                    />
                    <ul className="st_plan_features">
                      {plans[3].features.map((feature, idx) => {
                        const isString = typeof feature === 'string';
                        const isEverythingIn = isString && feature.startsWith('Everything in');
                        return (
                          <li key={idx} className={isEverythingIn ? 'no-check' : ''}>
                            {!isEverythingIn && <CheckIcon className="st_check_icon" />}
                            <span>{feature}</span>
                          </li>
                        );
                      })}
                    </ul>
                    <div className="st_org_card_footer">
                      <Button
                        variant="transparent"
                        label="Schedule a Demo"
                        href="https://calendar.app.google/ohjYMBPuLjGupHov5"
                        target="_blank"
                        className="purple-outline-button"
                      />
                      <a
                        href="/docs/key-features/teams"
                        className="st_team_learn_more"
                      >
                        Learn more about Teams →
                      </a>
                    </div>
                  </div>

                  {/* Site License & Enterprise Card */}
                  <div className="st_pricing_card st_org_card st_agency_card">
                    <h3 className="st_plan_name">{plans[4].name}</h3>
                    <div className="st_plan_price">
                      <span className="st_price_amount">{plans[4].price}</span>
                      <span className="st_price_period">{plans[4].subtitle}</span>
                    </div>
                    <p className="st_plan_description">{plans[4].description}</p>
                    {plans[4].privacy && (
                      <span
                        className={`st_privacy_badge st_privacy_${plans[4].privacy}`}
                        title={plans[4].privacyTitle}
                      >
                        {plans[4].privacyLabel || plans[4].privacy.toUpperCase()}
                      </span>
                    )}
                    <Button
                      variant={plans[4].buttonVariant}
                      label={plans[4].buttonLabel}
                      href={plans[4].buttonHref}
                    />
                    <ul className="st_plan_features">
                      {plans[4].features.map((feature, idx) => {
                        const isString = typeof feature === 'string';
                        const isEverythingIn = isString && feature.startsWith('Everything in');
                        return (
                          <li key={idx} className={isEverythingIn ? 'no-check' : ''}>
                            {!isEverythingIn && <CheckIcon className="st_check_icon" />}
                            <span>{feature}</span>
                          </li>
                        );
                      })}
                    </ul>
                    <div className="st_org_card_footer">
                      <Button
                        variant="transparent"
                        label="Schedule a Demo"
                        href="https://calendar.app.google/ohjYMBPuLjGupHov5"
                        target="_blank"
                        className="purple-outline-button"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* FAQ Section */}
              <section id="faq" className="st_faq_section">
                <h2>Frequently Asked Questions</h2>
                <div className="st_faq_grid">
                  {faqs.map((faq, index) => (
                    <div key={index} className="st_faq_item">
                      <h3 className="st_faq_question">{faq.question}</h3>
                      <p className="st_faq_answer">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* CTA Section */}
              <section className="st_cta_section">
                <h2 className="st_cta_heading">Ready to transform your street designs?</h2>
                <p>Start with our free plan and upgrade anytime.</p>
                <div className="st_cta_buttons">
                  <Button
                    variant="blue"
                    label="Start Free"
                    href="https://3dstreet.app"
                    target="_blank"
                  />
                  <Button
                    variant="transparent"
                    label="Contact Sales"
                    href="/contact"
                  />
                </div>
              </section>
            </div>
          </div>
        </main>

        <Footer />
      </div>

      <style jsx>{`
        /* Override inherited styles and create clean pricing page layout */
        .st_pricing_page {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 1.5rem 1rem;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .st_pricing_page h1 {
          text-align: center;
          font-size: 3rem;
          margin-bottom: 1rem;
          color: #fff;
          font-family: "Kanit";
          width: 100%;
        }

        .st_pricing_page .st_hero_paragraph {
          text-align: center;
          font-size: 1.25rem;
          margin-bottom: 3rem;
          color: rgba(255, 255, 255, 0.9);
          width: 100%;
          max-width: 800px;
        }

        .st_pricing_cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          width: 100%;
          max-width: 1000px;
          margin: 2rem auto;
        }

        .st_custom_plan_wrapper {
          display: flex;
          justify-content: center;
          margin: 0 auto 4rem;
          max-width: 1200px;
          width: 100%;
        }

        .st_team_plan_wrapper {
          display: flex;
          justify-content: center;
          margin: 3rem auto 4rem;
          max-width: 1000px;
          width: 100%;
        }

        .st_pricing_card {
          position: relative;
          padding: 1.75rem 1.5rem;
          background: #f8f8f8;
          border: 2px solid #e5e5e5;
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          min-height: 480px;
        }

        .st_custom_card {
          max-width: 420px;
          width: 100%;
        }

        .st_team_card {
          width: 100%;
          min-height: auto;
          padding: 2rem;
        }

        .st_team_card_content {
          display: grid;
          grid-template-columns: 1fr 2fr 1fr;
          gap: 2rem;
          align-items: center;
        }

        .st_team_info {
          text-align: left;
        }

        .st_team_features {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .st_team_buttons {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .st_team_buttons button {
          margin: 0;
        }

        .st_team_learn_more {
          text-align: center;
          color: #764ba2;
          text-decoration: none;
          font-size: 0.95rem;
          font-weight: 500;
          margin-top: 0.5rem;
          transition: color 0.2s ease;
        }

        .st_team_learn_more:hover {
          color: #5a3780;
          text-decoration: underline;
        }

        /* Force purple text color for Schedule a Demo button */
        .purple-outline-button {
          background: transparent !important;
          border: 2px solid #764ba2 !important;
          color: #764ba2 !important;
        }

        /* Target the anchor tag and all nested elements more specifically */
        a.purple-outline-button,
        a.purple-outline-button:link,
        a.purple-outline-button:visited,
        .purple-outline-button[href] {
          color: #764ba2 !important;
        }

        .purple-outline-button *,
        .purple-outline-button span {
          color: inherit !important;
        }

        .purple-outline-button:hover {
          background: #764ba2 !important;
        }

        /* Override the button module's .wrapper[href] color on hover */
        a.purple-outline-button:hover,
        .purple-outline-button[href]:hover,
        .purple-outline-button:hover[href] {
          color: white !important;
        }

        .purple-outline-button:hover *,
        .purple-outline-button:hover span {
          color: white !important;
        }

        /* Disable highlighting and scaling for recommended card */
        .st_pricing_card.recommended {
          border-color: #e5e5e5;
          transform: none;
          box-shadow: none;
        }

        .st_recommended_badge {
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%);
          background: var(--primary-color, #0066ff);
          color: white;
          padding: 0.25rem 1rem;
          border-radius: 20px;
          font-size: 0.875rem;
          font-weight: 600;
          white-space: nowrap;
        }

        .st_plan_name {
          font-size: 2rem;
          margin-bottom: 0.35rem;
          text-align: center;
          color: #1a1a1a;
          font-weight: 400;
        }

        /* Privacy Badge Styles */
        .st_privacy_badge {
          display: inline-block;
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          padding: 0.2rem 0.6rem;
          border-radius: 12px;
          margin: 0 auto 0.75rem;
          text-transform: uppercase;
          cursor: help;
        }

        .st_privacy_public {
          color: #6b7280;
          border: 1.5px solid #d1d5db;
          background: transparent;
        }

        .st_privacy_private {
          color: #059669;
          border: 1.5px solid #10b981;
          background: rgba(16, 185, 129, 0.1);
        }

        /* Organizations Section */
        .st_org_section {
          width: 100%;
          max-width: 1000px;
          margin: 3rem auto 4rem;
        }

        .st_org_heading {
          text-align: center;
          font-size: 2rem;
          color: #fff;
          font-family: "Kanit";
          font-weight: normal;
          margin-bottom: 2rem;
        }

        .st_org_cards {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }

        .st_org_card {
          min-height: auto;
          display: flex;
          flex-direction: column;
        }

        .st_org_card .st_plan_features {
          flex-grow: 1;
        }

        .st_org_card_footer {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px solid #e5e5e5;
        }

        .st_agency_card {
          border-color: #10b981;
        }

        .st_plan_price {
          margin-bottom: 1rem;
          text-align: center;
        }

        .st_price_amount {
          font-size: 1.75rem;
          font-weight: bold;
          color: #1a1a1a;
        }

        .st_price_period {
          display: block;
          font-size: 0.875rem;
          color: #4a4a4a;
          margin-top: -0.5rem;
        }

        .st_price_savings {
          font-size: 0.875rem;
          color: #10b981;
        }

        .st_price_cycle_detail {
          display: block;
          font-size: 0.8rem;
          color: #6b7280;
          margin-top: 0.25rem;
        }

        .st_billing_toggle_wrapper {
          display: flex;
          justify-content: center;
          margin: 0 0 1.5rem;
        }

        .st_billing_toggle {
          display: inline-flex;
          background: #e5e7eb;
          border-radius: 999px;
          padding: 4px;
          gap: 4px;
        }

        .st_toggle_button {
          border: none;
          background: transparent;
          color: #4a4a4a;
          font-size: 0.85rem;
          font-weight: 500;
          padding: 0.4rem 0.9rem;
          border-radius: 999px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          transition: background 0.15s ease, color 0.15s ease;
        }

        .st_toggle_button.active {
          background: #fff;
          color: #1a1a1a;
          box-shadow: 0 1px 2px rgba(0,0,0,0.08);
        }

        .st_save_pill {
          background: #10b981;
          color: white;
          font-size: 0.7rem;
          font-weight: 600;
          padding: 0.1rem 0.45rem;
          border-radius: 999px;
        }

        .st_plan_description {
          color: #4a4a4a;
          margin-bottom: 0.5rem;
          text-align: center;
          min-height: 48px;
          font-size: 0.95rem;
        }

        .st_pricing_card button {
          width: 100%;
          margin: 0 auto 1rem auto;
          display: block;
        }

        .st_pricing_card a {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
        }

        .st_plan_features {
          list-style: none;
          padding: 0;
          margin: 0;
          padding-top: 1rem;
          flex-grow: 1;
        }

        .st_plan_features li {
          display: flex;
          align-items: flex-start;
          margin-bottom: 0.75rem;
          gap: 0.5rem;
          font-size: 0.9rem;
          color: #2a2a2a;
        }

        .st_plan_features li.no-check {
          padding-left: 0;
          font-style: italic;
          color: #4a4a4a;
        }

        .st_check_icon {
          color: #10b981;
          flex-shrink: 0;
          margin-top: 0.125rem;
          width: 16px;
          height: 16px;
        }

        .st_faq_section {
          margin: 5rem 0;
        }

        .st_faq_section h2 {
          text-align: center;
          margin-bottom: 3rem;
          font-size: 3rem;
          color: #fff;
          font-family: "Kanit";
          font-weight: normal;
          text-transform: none;
        }

        .st_faq_grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
          gap: 2rem;
        }

        .st_faq_item {
          padding: 1.5rem;
          background: #f8f8f8;
          border: 1px solid #e5e5e5;
          border-radius: 8px;
        }

        .st_faq_question {
          font-size: 1.125rem;
          margin-bottom: 1rem;
          color: #1a1a1a;
          font-weight: 600;
        }

        .st_faq_answer {
          color: #3a3a3a;
          line-height: 1.6;
        }

        .st_cta_section {
          text-align: center;
          padding: 4rem 0;
          margin: 5rem 0;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 12px;
          color: white;
        }

        .st_cta_heading {
          font-size: 3rem !important;
          margin-bottom: 1rem;
          color: #fff;
          font-family: "Kanit";
          font-weight: normal;
          text-transform: none;
        }

        .st_cta_section p {
          font-size: 1.25rem;
        }

        .st_cta_buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
          margin-top: 1.5rem;
        }

        @media (max-width: 992px) {
          .st_pricing_page {
            padding: 2rem 1rem;
          }

          .st_pricing_page h1 {
            font-size: 2.5rem;
          }

          .st_pricing_cards {
            grid-template-columns: 1fr;
            max-width: 400px;
            margin: 2rem auto;
          }

          .st_custom_plan_wrapper {
            padding: 0 1rem;
          }

          .st_custom_card {
            max-width: 500px;
          }

          .st_org_cards {
            grid-template-columns: 1fr;
            max-width: 500px;
            margin: 0 auto;
          }

          .st_org_section {
            padding: 0 1rem;
          }
        }

        @media (max-width: 768px) {
          .st_pricing_card.recommended {
            transform: none;
          }

          .st_pricing_card {
            min-height: auto;
          }

          .st_faq_grid {
            grid-template-columns: 1fr;
          }

          .st_cta_buttons {
            flex-direction: column;
            align-items: center;
            padding: 0 1rem;
            width: 100%;
          }

          /* Force center alignment for CTA buttons on mobile */
          .st_cta_section .st_cta_buttons {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            width: 100%;
          }

          .st_cta_buttons a {
            display: flex !important;
            justify-content: center !important;
            margin: 0 auto !important;
            width: auto !important;
          }
        }

      `}</style>
    </>
  );
}