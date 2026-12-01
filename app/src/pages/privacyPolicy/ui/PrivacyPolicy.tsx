import Link from "next/link";
import styles from "./PrivacyPolicy.module.css";

const contactEmail = "sonavoiceos@gmail.com";

function ContactEmail() {
  return (
    <a className={styles.link} href={`mailto:${contactEmail}`}>
      {contactEmail}
    </a>
  );
}

export function PrivacyPolicy() {
  return (
    <main className={styles.page}>
      <header className={styles.intro}>
        <h1 className={styles.title}>Privacy Policy</h1>
        <p className={styles.effective}>Effective date: December 1, 2026</p>
      </header>

      <div className={styles.sheet}>
        <article className={styles.article}>
          <p className={styles.lede}>
            This policy explains how Sona Voice OS (&quot;we&quot;,
            &quot;us&quot;) handles your personal data when you visit
            sonavoiceos.com and join the Sona waitlist.
          </p>

          <section className={styles.section}>
            <h2>Who we are</h2>
            <p>
              Sona Voice OS, Via Roma 27, Rome, Italy, is the data controller.
              Contact us at <ContactEmail />.
            </p>
          </section>

          <section className={styles.section}>
            <h2>What we collect</h2>
            <ul className={styles.list}>
              <li>Your email address, when you join the waitlist.</li>
              <li>
                Your marketing choice, plus the date and time you made it.
              </li>
              <li>
                Usage data, such as pages visited, device and browser type, and
                approximate location, collected through analytics and our
                hosting provider&apos;s server logs.
              </li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>How we use it and why</h2>
            <ul className={styles.list}>
              <li>
                To send your early access invite and waitlist updates. You asked
                us to, by joining the waitlist.
              </li>
              <li>
                To send product news and offers. Only with your consent, which
                you can withdraw at any time.
              </li>
              <li>
                To run, secure and improve the site. This is our legitimate
                interest in a safe, working website.
              </li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>We never sell your email</h2>
            <p>
              We do not sell, rent or share your email with anyone for their own
              marketing. We send emails through our own system. We share data
              only with our hosting and analytics providers, who process it on
              our behalf and only to provide their services. If any of them
              processes data outside the European Economic Area, we make sure
              appropriate safeguards are in place, such as the European
              Commission&apos;s Standard Contractual Clauses.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Unsubscribe any time</h2>
            <p>
              Every email includes an unsubscribe link. You can also email us at{" "}
              <ContactEmail />. Unsubscribing from marketing emails does not
              remove you from the waitlist unless you ask us to.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Cookies and analytics</h2>
            <p>
              We use cookies that are needed for the site to work, and analytics
              to understand how visitors use the site. Where the law requires
              it, we ask for your consent before using analytics cookies. You
              can also block or delete cookies in your browser settings.
            </p>
          </section>

          <section className={styles.section}>
            <h2>How long we keep your data</h2>
            <p>
              We keep your email until you unsubscribe or ask us to delete it,
              and no longer than 24 months after early access ends. We may keep
              a record of your consent or unsubscribe request for as long as
              needed to prove we respected your choice.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Your rights</h2>
            <p>
              You can ask us to access, correct, delete or export your data, to
              restrict or object to its use, and you can withdraw your consent
              at any time. Just email <ContactEmail /> and we will reply within
              one month. You also have the right to complain to the Italian data
              protection authority, the Garante per la protezione dei dati
              personali (
              <a
                className={styles.link}
                href="https://www.garanteprivacy.it"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.garanteprivacy.it
              </a>
              ).
            </p>
          </section>

          <section className={styles.section}>
            <h2>Children</h2>
            <p>
              The site and waitlist are for people aged 16 and over. We do not
              knowingly collect data from anyone younger. If you think a child
              has signed up, contact us and we will delete their data.
            </p>
          </section>

          <section className={styles.section}>
            <h2>Changes</h2>
            <p>
              We may update this policy. We will post the new version here with
              a new effective date and, if the changes are significant, let you
              know by email.
            </p>
          </section>
        </article>

        <footer className={styles.sheetFooter}>
          <Link href="/" className={styles.back}>
            Back to Sona
          </Link>
          <span>&copy; {new Date().getFullYear()} Sona Voice OS</span>
        </footer>
      </div>
    </main>
  );
}
