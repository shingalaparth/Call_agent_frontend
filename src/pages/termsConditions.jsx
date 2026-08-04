const TermsConditions = () => {
  const LAST_UPDATED = "August 19, 2025";

  return (
    <div className="min-h-screen text-foreground">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="prose prose-gray dark:prose-invert max-w-none">
          {/* Terms and Conditions Content */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-center mb-2">
                TERMS AND CONDITIONS
              </h1>
              <p className="text-center text-muted-foreground">
                Last updated {LAST_UPDATED}
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">
                AGREEMENT TO OUR LEGAL TERMS
              </h2>
              <p className="text-sm leading-relaxed mb-4">
                These Legal Terms constitute a legally binding agreement made
                between you, whether personally or on behalf of an entity (
                <strong>&quot;you&quot;</strong>), and{" "}
                <strong>Mirai Minds LLP</strong>, concerning your access to and
                use of the Services. You agree that by accessing the Services,
                you have read, understood, and agreed to be bound by all of
                these Legal Terms. IF YOU DO NOT AGREE WITH ALL OF THESE LEGAL
                TERMS, THEN YOU ARE EXPRESSLY PROHIBITED FROM USING THE SERVICES
                AND YOU MUST DISCONTINUE USE IMMEDIATELY.
              </p>

              <p className="text-sm leading-relaxed mb-4">
                We are <strong>Mirai Minds LLP</strong> (
                <strong>
                  &quot;Company,&quot; &quot;we,&quot; &quot;us,&quot;
                </strong>{" "}
                or <strong>&quot;our&quot;</strong>), a company incorporated in
                India and having our registered office in India. We operate the
                website{" "}
                <a
                  href="[Your Website URL]"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-blue-600 dark:text-blue-500 hover:underline"
                >
                  [Your Website URL]
                </a>{" "}
                (the <strong>&quot;Site&quot;</strong>), as well as any other
                related products and services that refer or link to these Legal
                Terms (the <strong>&quot;Legal Terms&quot;</strong>)
                (collectively, the <strong>&quot;Services&quot;</strong>).
              </p>

              <p className="text-sm leading-relaxed mb-4">
                <strong>Voice Agent</strong> is an AI calling agent for inbound
                and outbound calls that helps businesses automate their customer
                communications and improve operational efficiency.
              </p>
            </div>

            <div id="toc">
              <h2 className="text-2xl font-bold mb-4">TABLE OF CONTENTS</h2>
              <ol className="list-decimal pl-6 space-y-2 text-sm">
                <li>
                  <a
                    href="#services"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    OUR SERVICES
                  </a>
                </li>
                <li>
                  <a
                    href="#acceptable"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    ACCEPTABLE USE
                  </a>
                </li>
                <li>
                  <a
                    href="#userreg"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    USER REGISTRATION
                  </a>
                </li>
                <li>
                  <a
                    href="#prohibited"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    PROHIBITED ACTIVITIES
                  </a>
                </li>
                <li>
                  <a
                    href="#contribution"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    CONTRIBUTION LICENSE
                  </a>
                </li>
                <li>
                  <a
                    href="#3rdparty"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    THIRD-PARTY WEBSITE AND CONTENT
                  </a>
                </li>
                <li>
                  <a
                    href="#sitemanage"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    SERVICES MANAGEMENT
                  </a>
                </li>
                <li>
                  <a
                    href="#privacypolicy"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    PRIVACY POLICY
                  </a>
                </li>
                <li>
                  <a
                    href="#copyrightinfr"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    COPYRIGHT INFRINGEMENTS
                  </a>
                </li>
                <li>
                  <a
                    href="#terms"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    TERM AND TERMINATION
                  </a>
                </li>
                <li>
                  <a
                    href="#modifications"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    MODIFICATIONS AND INTERRUPTIONS
                  </a>
                </li>
                <li>
                  <a
                    href="#law"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    GOVERNING LAW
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
                    href="#corrections"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    CORRECTIONS
                  </a>
                </li>
                <li>
                  <a
                    href="#disclaimer"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    DISCLAIMER
                  </a>
                </li>
                <li>
                  <a
                    href="#liability"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    LIMITATIONS OF LIABILITY
                  </a>
                </li>
                <li>
                  <a
                    href="#indemnification"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    INDEMNIFICATION
                  </a>
                </li>
                <li>
                  <a
                    href="#userdata"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    USER DATA
                  </a>
                </li>
                <li>
                  <a
                    href="#electronic"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    ELECTRONIC COMMUNICATIONS, TRANSACTIONS, AND SIGNATURES
                  </a>
                </li>
                <li>
                  <a
                    href="#misc"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    MISCELLANEOUS
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    CONTACT US
                  </a>
                </li>
              </ol>
            </div>

            <div id="services">
              <h2 className="text-2xl font-bold mb-4">1. OUR SERVICES</h2>
              <p className="text-sm mb-4">
                The information provided when using the Services is not intended
                for distribution to or use by any person or entity in any
                jurisdiction or country where such distribution or use would be
                contrary to law or regulation or which would subject us to any
                registration requirement within such jurisdiction or country.
                Accordingly, those persons who choose to access the Services
                from other locations do so on their own initiative and are
                solely responsible for compliance with local laws, if and to the
                extent local laws are applicable.
              </p>
            </div>

            <div id="acceptable">
              <h2 className="text-2xl font-bold mb-4">2. ACCEPTABLE USE</h2>
              <p className="text-sm mb-4">
                You may not access or use the Services for any purpose other
                than that for which we make the Services available. The Services
                may not be used in connection with any commercial endeavors
                except those that are specifically endorsed or approved by us.
              </p>

              <p className="text-sm mb-4">
                As a user of the Services, you agree not to:
              </p>

              <ul className="list-disc pl-6 space-y-2 text-sm mb-4">
                <li>
                  Systematically retrieve data or other content from the
                  Services to create or compile, directly or indirectly, a
                  collection, compilation, database, or directory without
                  written permission from us
                </li>
                <li>
                  Trick, defraud, or mislead us and other users, especially in
                  any attempt to learn sensitive account information such as
                  user passwords
                </li>
                <li>
                  Circumvent, disable, or otherwise interfere with
                  security-related features of the Services
                </li>
                <li>
                  Disparage, tarnish, or otherwise harm, in our opinion, us
                  and/or the Services
                </li>
                <li>
                  Use any information obtained from the Services in order to
                  harass, abuse, or harm another person
                </li>
              </ul>
            </div>

            <div id="userreg">
              <h2 className="text-2xl font-bold mb-4">3. USER REGISTRATION</h2>
              <p className="text-sm mb-4">
                You may be required to register to use the Services. You agree
                to keep your password confidential and will be responsible for
                all use of your account and password. We reserve the right to
                remove, reclaim, or change a username you select if we
                determine, in our sole discretion, that such username is
                inappropriate, obscene, or otherwise objectionable.
              </p>
            </div>

            <div id="prohibited">
              <h2 className="text-2xl font-bold mb-4">
                4. PROHIBITED ACTIVITIES
              </h2>
              <p className="text-sm mb-4">
                You may not access or use the Services for any purpose other
                than that for which we make the Services available. The Services
                may not be used in connection with any commercial endeavors
                except those that are specifically endorsed or approved by us.
              </p>

              <p className="text-sm mb-4">
                As a user of the Services, you agree not to:
              </p>

              <ul className="list-disc pl-6 space-y-2 text-sm mb-4">
                <li>
                  Systematically retrieve data or other content from the
                  Services to create or compile, directly or indirectly, a
                  collection, compilation, database, or directory without
                  written permission from us
                </li>
                <li>
                  Trick, defraud, or mislead us and other users, especially in
                  any attempt to learn sensitive account information such as
                  user passwords
                </li>
                <li>
                  Circumvent, disable, or otherwise interfere with
                  security-related features of the Services, including features
                  that prevent or restrict the use or copying of any Content or
                  enforce limitations on the use of the Services and/or the
                  Content contained therein
                </li>
                <li>
                  Disparage, tarnish, or otherwise harm, in our opinion, us
                  and/or the Services
                </li>
                <li>
                  Use any information obtained from the Services in order to
                  harass, abuse, or harm another person
                </li>
                <li>
                  Make improper use of our support services or submit false
                  reports of abuse or misconduct
                </li>
                <li>
                  Use the Services in a manner inconsistent with any applicable
                  laws or regulations
                </li>
                <li>
                  Engage in unauthorized framing of or linking to the Services
                </li>
                <li>
                  Upload or transmit (or attempt to upload or to transmit)
                  viruses, Trojan horses, or other material that interferes with
                  any party&apos;s uninterrupted use and enjoyment of the Services
                </li>
                <li>
                  Engage in any automated use of the system, such as using
                  scripts to send comments or messages, or using any data
                  mining, robots, or similar data gathering and extraction tools
                </li>
                <li>
                  Delete the copyright or other proprietary rights notice from
                  any Content
                </li>
                <li>
                  Attempt to impersonate another user or person or use the
                  username of another user
                </li>
                <li>
                  Upload or transmit (or attempt to upload or to transmit) any
                  material that acts as a passive or active information
                  collection or transmission mechanism
                </li>
                <li>
                  Use the Services as part of any effort to compete with us or
                  otherwise use the Services and/or the Content for any
                  revenue-generating endeavor or commercial enterprise
                </li>
              </ul>
            </div>

            <div id="contribution">
              <h2 className="text-2xl font-bold mb-4">
                5. CONTRIBUTION LICENSE
              </h2>
              <p className="text-sm mb-4">
                You agree that we may access, store, process, and use any
                information and personal data that you provide, subject to and
                in accordance with your choices (including settings).
              </p>

              <p className="text-sm mb-4">
                By submitting suggestions or other feedback regarding the
                Services, you agree that we can use and share such feedback for
                any purpose without compensation to you.
              </p>

              <p className="text-sm mb-4">
                We do not assert any ownership over your Contributions. You
                retain full ownership of all of your Contributions and any
                intellectual property rights or other proprietary rights
                associated with your Contributions. We are not liable for any
                statements or representations in your Contributions provided by
                you in any area on the Services.
              </p>
            </div>

            <div id="3rdparty">
              <h2 className="text-2xl font-bold mb-4">
                6. THIRD-PARTY WEBSITES AND CONTENT
              </h2>
              <p className="text-sm mb-4">
                The Services may contain (or you may be sent via the Site) links
                to other websites (&quot;Third-Party Websites&quot;) as well as articles,
                photographs, text, graphics, pictures, designs, music, sound,
                video, information, applications, software, and other content or
                items belonging to or originating from third parties
                (&quot;Third-Party Content&quot;).
              </p>

              <p className="text-sm mb-4">
                Such Third-Party Websites and Third-Party Content are not
                investigated, monitored, or checked for accuracy,
                appropriateness, or completeness by us, and we are not
                responsible for any Third-Party Websites accessed through the
                Services or any Third-Party Content posted on, available
                through, or installed from the Services.
              </p>
            </div>

            <div id="sitemanage">
              <h2 className="text-2xl font-bold mb-4">
                7. SERVICES MANAGEMENT
              </h2>
              <p className="text-sm mb-4">
                We reserve the right, but not the obligation, to: (1) monitor
                the Services for violations of these Legal Terms; (2) take
                appropriate legal action against anyone who, in our sole
                discretion, violates the law or these Legal Terms; (3) remove
                from the Services or otherwise disable all files and content
                that are excessive in size or are in any way burdensome to our
                systems; and (4) otherwise manage the Services in a manner
                designed to protect our rights and property and to facilitate
                the proper functioning of the Services.
              </p>
            </div>

            <div id="privacypolicy">
              <h2 className="text-2xl font-bold mb-4">8. PRIVACY POLICY</h2>
              <p className="text-sm mb-4">
                We care about data privacy and security. Please review our{" "}
                <a
                  href="/privacy-policy"
                  className="text-blue-600 hover:text-blue-800 underline"
                >
                  Privacy Policy
                </a>
                . By using the Services, you agree to be bound by our Privacy
                Policy, which is incorporated into these Legal Terms.
              </p>

              <p className="text-sm mb-4">
                Please be advised the Services are hosted in India. If you
                access the Services from any other region of the world with laws
                or other requirements governing personal data collection, use,
                or disclosure that differ from applicable laws in India, then
                through your continued use of the Services, you are transferring
                your data to India, and you expressly consent to have your data
                transferred to and processed in India.
              </p>
            </div>

            <div id="copyrightinfr">
              <h2 className="text-2xl font-bold mb-4">
                9. COPYRIGHT INFRINGEMENTS
              </h2>
              <p className="text-sm mb-4">
                We respect the intellectual property rights of others. If you
                believe that any material available on or through the Services
                infringes upon any copyright you own or control, please
                immediately refer to the &quot;DMCA Notice and Takedown Procedure&quot;
                section below.
              </p>
            </div>

            <div id="terms">
              <h2 className="text-2xl font-bold mb-4">
                10. TERM AND TERMINATION
              </h2>
              <p className="text-sm mb-4">
                These Legal Terms shall remain in full force and effect while
                you use the Services. WITHOUT LIMITING ANY OTHER PROVISION OF
                THESE LEGAL TERMS, WE RESERVE THE RIGHT TO, IN OUR SOLE
                DISCRETION AND WITHOUT NOTICE OR LIABILITY, DENY ACCESS TO AND
                USE OF THE SERVICES (INCLUDING BLOCKING CERTAIN IP ADDRESSES),
                TO ANY PERSON FOR ANY REASON OR FOR NO REASON, INCLUDING WITHOUT
                LIMITATION FOR BREACH OF ANY REPRESENTATION, WARRANTY, OR
                COVENANT CONTAINED IN THESE LEGAL TERMS OR OF ANY APPLICABLE LAW
                OR REGULATION.
              </p>

              <p className="text-sm mb-4">
                We may terminate your use or participation in the Services or
                delete your account and any content or information that you
                posted at any time, without warning, in our sole discretion.
              </p>
            </div>

            <div id="modifications">
              <h2 className="text-2xl font-bold mb-4">
                11. MODIFICATIONS AND INTERRUPTIONS
              </h2>
              <p className="text-sm mb-4">
                We reserve the right to change, modify, or remove the contents
                of the Services at any time or for any reason at our sole
                discretion without notice. However, we have no obligation to
                update any information on our Services. We will not be liable to
                you or any third party for any modification, price change,
                suspension, or discontinuance of the Services.
              </p>

              <p className="text-sm mb-4">
                We cannot guarantee the Services will be available at all times.
                We may experience hardware, software, or other problems or need
                to perform maintenance related to the Services, resulting in
                interruptions, delays, or errors.
              </p>
            </div>

            <div id="law">
              <h2 className="text-2xl font-bold mb-4">12. GOVERNING LAW</h2>
              <p className="text-sm mb-4">
                These Legal Terms shall be governed by and defined following the
                laws of India. Mirai Minds LLP and yourself irrevocably consent
                that the courts of India shall have exclusive jurisdiction to
                resolve any dispute which may arise in connection with these
                Legal Terms.
              </p>
            </div>

            <div id="disputes">
              <h2 className="text-2xl font-bold mb-4">
                13. DISPUTE RESOLUTION
              </h2>
              <p className="text-sm mb-4">
                Any legal action of whatever nature brought by either you or us
                (collectively, the &quot;Parties&quot; and individually, a &quot;Party&quot;) shall
                be commenced or prosecuted in the state and federal courts
                located in India, and the Parties hereby consent to, and waive
                all defenses of lack of, personal jurisdiction and forum non
                conveniens with respect to venue and jurisdiction in such state
                and federal courts.
              </p>
            </div>

            <div id="corrections">
              <h2 className="text-2xl font-bold mb-4">14. CORRECTIONS</h2>
              <p className="text-sm mb-4">
                There may be information on the Services that contains
                typographical errors, inaccuracies, or omissions, including
                descriptions, pricing, availability, and various other
                information. We reserve the right to correct any errors,
                inaccuracies, or omissions and to change or update the
                information on the Services at any time, without prior notice.
              </p>
            </div>

            <div id="disclaimer">
              <h2 className="text-2xl font-bold mb-4">15. DISCLAIMER</h2>
              <p className="text-sm mb-4">
                THE SERVICES ARE PROVIDED ON AN AS-IS AND AS-AVAILABLE BASIS.
                YOU AGREE THAT YOUR USE OF THE SERVICES WILL BE AT YOUR SOLE
                RISK. TO THE FULLEST EXTENT PERMITTED BY LAW, WE DISCLAIM ALL
                WARRANTIES, EXPRESS OR IMPLIED, IN CONNECTION WITH THE SERVICES
                AND YOUR USE THEREOF.
              </p>

              <p className="text-sm mb-4">
                WE MAKE NO WARRANTIES OR REPRESENTATIONS ABOUT THE ACCURACY OR
                COMPLETENESS OF THE SERVICES&#39; CONTENT OR THE CONTENT OF ANY
                WEBSITES OR MOBILE APPLICATIONS LINKED TO THE SERVICES AND WE
                WILL ASSUME NO LIABILITY OR RESPONSIBILITY FOR ANY (1) ERRORS,
                MISTAKES, OR INACCURACIES OF CONTENT AND MATERIALS, (2) PERSONAL
                INJURY OR PROPERTY DAMAGE, OF ANY NATURE WHATSOEVER, RESULTING
                FROM YOUR ACCESS TO AND USE OF THE SERVICES.
              </p>
            </div>

            <div id="liability">
              <h2 className="text-2xl font-bold mb-4">
                16. LIMITATIONS OF LIABILITY
              </h2>
              <p className="text-sm mb-4">
                IN NO EVENT WILL WE OR OUR DIRECTORS, EMPLOYEES, OR AGENTS BE
                LIABLE TO YOU OR ANY THIRD PARTY FOR ANY DIRECT, INDIRECT,
                CONSEQUENTIAL, EXEMPLARY, INCIDENTAL, SPECIAL, OR PUNITIVE
                DAMAGES, INCLUDING LOST PROFIT, LOST REVENUE, LOSS OF DATA, OR
                OTHER DAMAGES ARISING FROM YOUR USE OF THE SERVICES.
              </p>
            </div>

            <div id="indemnification">
              <h2 className="text-2xl font-bold mb-4">17. INDEMNIFICATION</h2>
              <p className="text-sm mb-4">
                You agree to defend, indemnify, and hold us harmless, including
                our subsidiaries, affiliates, and all of our respective
                officers, agents, partners, and employees, from and against any
                loss, damage, liability, claim, or demand, including reasonable
                attorneys&apos; fees and expenses, made by any third party due to or
                arising out of: (1) your Contributions; (2) use of the Services;
                (3) breach of these Legal Terms; (4) any breach of your
                representations and warranties set forth in these Legal Terms;
                (5) your violation of the rights of a third party, including but
                not limited to intellectual property rights; or (6) any overt
                harmful act toward any other user of the Services with whom you
                connected via the Services.
              </p>
            </div>

            <div id="userdata">
              <h2 className="text-2xl font-bold mb-4">18. USER DATA</h2>
              <p className="text-sm mb-4">
                We will maintain certain data that you transmit to the Services
                for the purpose of managing the performance of the Services, as
                well as data relating to your use of the Services. Although we
                perform regular routine backups of data, you are solely
                responsible for all data that you transmit or that relates to
                any activity you have undertaken using the Services.
              </p>

              <p className="text-sm mb-4">
                You agree that we shall have no liability to you for any loss or
                corruption of any such data, and you hereby waive any right of
                action against us arising from any such loss or corruption of
                such data.
              </p>
            </div>

            <div id="electronic">
              <h2 className="text-2xl font-bold mb-4">
                19. ELECTRONIC COMMUNICATIONS, TRANSACTIONS, AND SIGNATURES
              </h2>
              <p className="text-sm mb-4">
                Visiting the Services, sending us emails, and completing online
                forms constitute electronic communications. You consent to
                receive electronic communications, and you agree that all
                agreements, notices, disclosures, and other communications we
                provide to you electronically, via email and on the Services,
                satisfy any legal requirement that such communication be in
                writing.
              </p>

              <p className="text-sm mb-4">
                YOU HEREBY AGREE TO THE USE OF ELECTRONIC SIGNATURES, CONTRACTS,
                ORDERS, AND OTHER RECORDS, AND TO ELECTRONIC DELIVERY OF
                NOTICES, POLICIES, AND RECORDS OF TRANSACTIONS INITIATED OR
                COMPLETED BY US OR VIA THE SERVICES.
              </p>
            </div>

            <div id="misc">
              <h2 className="text-2xl font-bold mb-4">20. MISCELLANEOUS</h2>
              <p className="text-sm mb-4">
                These Legal Terms and any policies or operating rules posted by
                us on the Services or in respect to the Services constitute the
                entire agreement and understanding between you and us. Our
                failure to exercise or enforce any right or provision of these
                Legal Terms shall not operate as a waiver of such right or
                provision.
              </p>

              <p className="text-sm mb-4">
                These Legal Terms operate to the fullest extent permissible by
                law. We may assign any or all of our rights and obligations to
                others at any time. We shall not be responsible or liable for
                any loss, damage, delay, or failure to act caused by any cause
                beyond our reasonable control.
              </p>

              <p className="text-sm mb-4">
                If any provision or part of a provision of these Legal Terms is
                determined to be unlawful, void, or unenforceable, that
                provision or part of the provision is deemed severable from
                these Legal Terms and does not affect the validity and
                enforceability of any remaining provisions.
              </p>
            </div>

            <div id="contact">
              <h2 className="text-2xl font-bold mb-4">21. CONTACT US</h2>
              <p className="text-sm mb-4">
                In order to resolve a complaint regarding the Services or to
                receive further information regarding use of the Services,
                please contact us at:
              </p>

              <div className="text-sm mb-4">
                <p>
                  <strong>Mirai Minds LLP</strong>
                </p>
                <p>
                  Email:{" "}
                  <a
                    href="mailto:[Your Email Address]"
                    className="font-medium text-blue-600 dark:text-blue-500 hover:underline"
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
              </div>
            </div>

            <div className="border-t pt-6 mt-8 text-center text-sm text-muted-foreground">
              <p>
                These terms and conditions were last updated on {LAST_UPDATED}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsConditions;
