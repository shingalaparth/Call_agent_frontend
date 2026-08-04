const RefundPolicy = () => {
  const LAST_UPDATED = "August 19, 2025";

  return (
    <div className="min-h-screen text-foreground">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="prose prose-gray dark:prose-invert max-w-none">
          {/* Refund Policy Content */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-center mb-2">
                REFUND POLICY
              </h1>
              <p className="text-center text-muted-foreground">
                Last updated {LAST_UPDATED}
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">
                REFUND POLICY OVERVIEW
              </h2>
              <p className="text-sm leading-relaxed mb-4">
                This Refund Policy applies to all purchases made through{" "}
                <strong>[Your Company Name]</strong> (<strong>&quot;Company,&quot;</strong>{" "}
                <strong>&quot;we,&quot;</strong> <strong>&quot;us,&quot;</strong> or{" "}
                <strong>&quot;our&quot;</strong>), a company incorporated in India and
                having our registered office in India. We operate the website{" "}
                <a
                  href="[Your Website URL]"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 underline"
                >
                  [Your Website URL]
                </a>{" "}
                and provide <strong>Voice Agent</strong> services, which is an AI
                calling agent for inbound and outbound calls.
              </p>

              <p className="text-sm leading-relaxed mb-4">
                By making a purchase through our Services, you acknowledge that
                you have read, understood, and agree to be bound by this Refund
                Policy. If you do not agree with this Refund Policy, please do
                not make any purchases through our Services.
              </p>
            </div>

            <div id="toc">
              <h2 className="text-2xl font-bold mb-4">TABLE OF CONTENTS</h2>
              <ol className="list-decimal pl-6 space-y-2 text-sm">
                <li>
                  <a
                    href="#refund-eligibility"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    REFUND ELIGIBILITY
                  </a>
                </li>
                <li>
                  <a
                    href="#non-refundable"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    NON-REFUNDABLE SERVICES
                  </a>
                </li>
                <li>
                  <a
                    href="#refund-process"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    REFUND REQUEST PROCESS
                  </a>
                </li>
                <li>
                  <a
                    href="#processing-time"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    REFUND PROCESSING TIME
                  </a>
                </li>
                <li>
                  <a
                    href="#partial-refunds"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    PARTIAL REFUNDS
                  </a>
                </li>
                <li>
                  <a
                    href="#subscription-refunds"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    SUBSCRIPTION REFUNDS
                  </a>
                </li>
                <li>
                  <a
                    href="#cancellation"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    CANCELLATION POLICY
                  </a>
                </li>
                <li>
                  <a
                    href="#disputes"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    DISPUTE RESOLUTION
                  </a>
                </li>
                <li>
                  <a
                    href="#modifications"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    MODIFICATIONS TO THIS POLICY
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    CONTACT INFORMATION
                  </a>
                </li>
              </ol>
            </div>

            <div id="refund-eligibility">
              <h2 className="text-2xl font-bold mb-4">1. REFUND ELIGIBILITY</h2>
              <p className="text-sm mb-4">
                We offer refunds under the following circumstances:
              </p>
              
              <ul className="list-disc pl-6 space-y-2 text-sm mb-4">
                <li>
                  <strong>Technical Issues:</strong> If our Voice Agent service
                  experiences significant technical problems that prevent you
                  from using the service as described.
                </li>
                <li>
                  <strong>Service Disruption:</strong> If we experience extended
                  service outages (more than 48 consecutive hours) that are not
                  due to scheduled maintenance.
                </li>
                <li>
                  <strong>Billing Errors:</strong> If you were charged
                  incorrectly due to a system error or billing mistake on our
                  part.
                </li>
                <li>
                  <strong>Unsatisfactory Service:</strong> If you are not
                  satisfied with our service within the first 14 days of your
                  initial purchase or subscription.
                </li>
              </ul>

              <p className="text-sm mb-4">
                <strong>Important:</strong> Refund requests must be submitted
                within 30 days of the original purchase date to be eligible for
                consideration.
              </p>
            </div>

            <div id="non-refundable">
              <h2 className="text-2xl font-bold mb-4">
                2. NON-REFUNDABLE SERVICES
              </h2>
              <p className="text-sm mb-4">
                The following services and charges are non-refundable:
              </p>
              
              <ul className="list-disc pl-6 space-y-2 text-sm mb-4">
                <li>
                  <strong>Usage-based charges:</strong> Costs incurred for
                  completed calls, minutes used, or API requests processed.
                </li>
                <li>
                  <strong>Third-party fees:</strong> Phone carrier charges,
                  telecommunications costs, or other third-party service fees.
                </li>
                <li>
                  <strong>Custom development:</strong> Any custom integrations,
                  configurations, or development work performed specifically for
                  your account.
                </li>
                <li>
                  <strong>Training and setup:</strong> Onboarding, training
                  sessions, or account setup fees.
                </li>
                <li>
                  <strong>Expired subscriptions:</strong> Subscriptions that
                  have been active for more than 30 days without a refund
                  request.
                </li>
              </ul>
            </div>

            <div id="refund-process">
              <h2 className="text-2xl font-bold mb-4">
                3. REFUND REQUEST PROCESS
              </h2>
              <p className="text-sm mb-4">
                To request a refund, please follow these steps:
              </p>
              
              <ol className="list-decimal pl-6 space-y-2 text-sm mb-4">
                <li>
                  Contact our support team at{" "}
                  <a
                    href="mailto:[Your Email Address]"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    [Your Email Address]
                  </a>
                </li>
                <li>
                  Include your account information, purchase details, and reason
                  for the refund request
                </li>
                <li>
                  Provide any relevant documentation or evidence supporting your
                  refund claim
                </li>
                <li>
                  Our team will review your request within 3-5 business days
                </li>
                <li>
                  You will receive a response with our decision and next steps
                </li>
              </ol>

              <p className="text-sm mb-4">
                <strong>Required Information:</strong>
              </p>
              <ul className="list-disc pl-6 space-y-1 text-sm mb-4">
                <li>Full name and account email address</li>
                <li>Transaction ID or invoice number</li>
                <li>Date of purchase</li>
                <li>Detailed explanation of the issue</li>
                <li>Screenshots or documentation (if applicable)</li>
              </ul>
            </div>

            <div id="processing-time">
              <h2 className="text-2xl font-bold mb-4">
                4. REFUND PROCESSING TIME
              </h2>
              <p className="text-sm mb-4">
                Once your refund request has been approved:
              </p>
              
              <ul className="list-disc pl-6 space-y-2 text-sm mb-4">
                <li>
                  <strong>Credit Card refunds:</strong> 5-10 business days to
                  appear on your statement
                </li>
                <li>
                  <strong>Bank transfers:</strong> 3-7 business days depending
                  on your bank
                </li>
                <li>
                  <strong>Digital wallet refunds:</strong> 1-3 business days
                </li>
                <li>
                  <strong>PayPal refunds:</strong> 1-2 business days
                </li>
              </ul>

              <p className="text-sm mb-4">
                Processing times may vary depending on your payment method and
                financial institution. We will provide you with a refund
                reference number for tracking purposes.
              </p>
            </div>

            <div id="partial-refunds">
              <h2 className="text-2xl font-bold mb-4">5. PARTIAL REFUNDS</h2>
              <p className="text-sm mb-4">
                In certain circumstances, we may approve partial refunds:
              </p>
              
              <ul className="list-disc pl-6 space-y-2 text-sm mb-4">
                <li>
                  <strong>Pro-rated refunds:</strong> For unused portions of
                  subscription periods
                </li>
                <li>
                  <strong>Service credits:</strong> For service disruptions or
                  quality issues
                </li>
                <li>
                  <strong>Downgrade refunds:</strong> When switching to a
                  lower-tier service plan
                </li>
              </ul>

              <p className="text-sm mb-4">
                Partial refunds are calculated based on the unused portion of
                your service and will exclude any usage-based charges already
                incurred.
              </p>
            </div>

            <div id="subscription-refunds">
              <h2 className="text-2xl font-bold mb-4">
                6. SUBSCRIPTION REFUNDS
              </h2>
              <p className="text-sm mb-4">
                For subscription-based services:
              </p>
              
              <ul className="list-disc pl-6 space-y-2 text-sm mb-4">
                <li>
                  <strong>Monthly subscriptions:</strong> Eligible for full
                  refund within 14 days of initial subscription
                </li>
                <li>
                  <strong>Annual subscriptions:</strong> Eligible for pro-rated
                  refund within 30 days of initial subscription
                </li>
                <li>
                  <strong>Renewal refunds:</strong> Automatic renewals can be
                  refunded within 7 days of the renewal date
                </li>
                <li>
                  <strong>Upgrade refunds:</strong> If you upgrade mid-cycle,
                  you may request a refund for the unused portion of your
                  previous plan
                </li>
              </ul>

              <p className="text-sm mb-4">
                <strong>Note:</strong> Cancelling your subscription stops future
                billing but does not automatically trigger a refund for the
                current billing period.
              </p>
            </div>

            <div id="cancellation">
              <h2 className="text-2xl font-bold mb-4">
                7. CANCELLATION POLICY
              </h2>
              <p className="text-sm mb-4">
                You may cancel your service at any time:
              </p>
              
              <ul className="list-disc pl-6 space-y-2 text-sm mb-4">
                <li>
                  <strong>Immediate cancellation:</strong> Service access ends
                  immediately upon cancellation
                </li>
                <li>
                  <strong>End-of-period cancellation:</strong> Service continues
                  until the end of your current billing period
                </li>
                <li>
                  <strong>Data retention:</strong> Your data will be retained for
                  30 days after cancellation for potential reactivation
                </li>
                <li>
                  <strong>No cancellation fees:</strong> We do not charge fees
                  for cancelling your service
                </li>
              </ul>

              <p className="text-sm mb-4">
                To cancel your service, log into your account dashboard or
                contact our support team at{" "}
                <a
                  href="mailto:[Your Email Address]"
                  className="text-blue-600 hover:text-blue-800 underline"
                >
                  [Your Email Address]
                </a>
                .
              </p>
            </div>

            <div id="disputes">
              <h2 className="text-2xl font-bold mb-4">
                8. DISPUTE RESOLUTION
              </h2>
              <p className="text-sm mb-4">
                If you disagree with our refund decision:
              </p>
              
              <ul className="list-disc pl-6 space-y-2 text-sm mb-4">
                <li>
                  You may appeal the decision by providing additional
                  documentation or information
                </li>
                <li>
                  Appeals will be reviewed by a senior member of our team
                </li>
                <li>
                  Final decisions on refund disputes will be communicated within
                  7 business days
                </li>
                <li>
                  If you remain unsatisfied, you may pursue resolution through
                  applicable legal channels in India
                </li>
              </ul>

              <p className="text-sm mb-4">
                We encourage resolving disputes through direct communication
                before pursuing legal action.
              </p>
            </div>

            <div id="modifications">
              <h2 className="text-2xl font-bold mb-4">
                9. MODIFICATIONS TO THIS POLICY
              </h2>
              <p className="text-sm mb-4">
                We reserve the right to modify this Refund Policy at any time.
                Changes will be effective immediately upon posting on our
                website. We will notify users of significant changes via:
              </p>
              
              <ul className="list-disc pl-6 space-y-2 text-sm mb-4">
                <li>Email notification to registered users</li>
                <li>Notice on our website</li>
                <li>In-app notification (where applicable)</li>
              </ul>

              <p className="text-sm mb-4">
                Your continued use of our services after any modifications
                constitutes acceptance of the updated Refund Policy.
              </p>
            </div>

            <div id="contact">
              <h2 className="text-2xl font-bold mb-4">10. CONTACT INFORMATION</h2>
              <p className="text-sm mb-4">
                For refund requests, questions, or concerns about this Refund
                Policy, please contact us:
              </p>

              <div className="text-sm mb-4">
                <p>
                  <strong>[Your Company Name]</strong>
                </p>
                <p>
                  Email:{" "}
                  <a
                    href="mailto:[Your Email Address]"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    [Your Email Address]
                  </a>
                </p>
                <p>
                  Website:{" "}
                  <a
                    href="[Your Website URL]"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    [Your Website URL]
                  </a>
                </p>
                <p>Subject Line: &quot;Refund Request - [Your Account Email]&quot;</p>
              </div>

              <p className="text-sm mb-4">
                <strong>Business Hours:</strong> Monday to Friday, 9:00 AM to
                6:00 PM (Indian Standard Time)
              </p>

              <p className="text-sm mb-4">
                We aim to respond to all refund inquiries within 24 hours during
                business days.
              </p>
            </div>

            <div className="border-t pt-6 mt-8 text-center text-sm text-muted-foreground">
              <p>
                This refund policy was last updated on {LAST_UPDATED}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RefundPolicy;
