import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { Grid, InfoCard, Section } from '../components/Common';
import { InlinePolicy } from '../components/InlinePolicy';
import { Link } from '../components/Link';
import { catalog, contact, team, telLink, whatsappLink } from '../data';
import { formatPrice, requestLink } from '../lib/catalog';
import { homeSections } from '../lib/sections';
import { goldLight } from '../theme';

const solutions = [
  ['Individual tax', 'Federal, state and local returns, nonresident filing, foreign account reporting, extensions and help with tax notices.', 'Individual services', '/shop/#individual'],
  ['Business tax and accounting', 'Partnership and corporate returns, monthly accounting packages, annual reporting and CPA or accountant consultations.', 'Business services', '/shop/#business'],
  ['Company formation', 'LLC and corporation setup, Employer Identification Numbers, operating agreements and bank account assistance.', 'View formation services', '/shop/#business'],
  ['Payments, web and technology', 'Merchant accounts, domains, hosting, websites, business systems setup and hourly IT support.', 'View technology services', '/shop/#business'],
  ['Legal and immigration', 'Employment and contractor agreements, workplace policies, consultations and attorney fees for immigration filings.', 'View legal services', '/shop/#business'],
  ['Planning and advisory', 'Current-year tax planning, review of prior returns and guidance before major financial decisions.', 'View advisory services', '/shop/#individual'],
] as const;

const values = [
  ['Diligence', 'We work carefully through every government form and calculation, because details decide the outcome.'],
  ['Integrity', 'We build client relationships on transparency and trust, and we explain our work in plain language.'],
  ['Expertise', 'Tax professionals who study the law and apply it to the circumstances of each client.'],
  ['Quality', 'We treat every engagement as an opportunity to serve better, and we keep improving how we work.'],
] as const;

const steps = [
  ['1. Choose a service', 'Review scope and pricing in the Shop.'],
  ['2. Send your request', 'Email us the service you need. Do not include sensitive numbers.'],
  ['3. Confirm the engagement', 'We confirm scope, fee and the documents required before work begins.'],
] as const;

const featured = [
  ['01', 'Annual federal return for US residents'],
  ['11', 'Partnership and corporate returns'],
  ['14', 'Bookkeeping, payroll and tax filing each month'],
  ['17', 'LLC, S corporation or C corporation setup'],
].flatMap(([code, summary]) => catalog.filter((service) => service.code === code).map((service) => ({ ...service, summary })));

function Points({ items }: { items: readonly string[] }) {
  return (
    <Box component="ul" sx={{ m: 0, pl: 2.5, color: 'text.secondary', fontSize: '.875rem', lineHeight: 1.9 }}>
      {items.map((item) => <li key={item}>{item}</li>)}
    </Box>
  );
}

export function HomePage() {
  return (
    <>
      {/* Light hero with a dark section index, as on the USLN home page. */}
      <Box sx={{ bgcolor: 'background.default', borderBottom: '1px solid #e3e8f0', py: { xs: 6, md: 11 } }}>
        <Container maxWidth="lg" sx={{ display: 'grid', gap: 5, alignItems: 'center', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1.15fr) minmax(0, 1fr)' } }}>
          <div>
          <Typography sx={{ color: 'secondary.main', fontSize: 12, fontWeight: 800, letterSpacing: '.15em', textTransform: 'uppercase', mb: 2 }}>
            Tax · Bookkeeping · Payroll
          </Typography>
          <Typography variant="h1" sx={{ maxWidth: 820 }}>
            Tax and business services <Box component="span" sx={{ color: '#a9782d' }}>built around clarity.</Box>
          </Typography>
          <Typography sx={{ mt: 2.5, maxWidth: 660, color: 'text.secondary' }}>
            MySafariTax helps individuals, small and mid-size businesses and companies file accurately, keep their books in order and plan ahead.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4, alignItems: { xs: 'stretch', sm: 'flex-start' } }}>
            <Button component={Link} href="/shop/" variant="contained" size="large">Shop services</Button>
            <Button component={Link} href="/#contact" variant="outlined" size="large" sx={{ bgcolor: 'white', borderColor: '#e3e8f0' }}>Talk to a specialist</Button>
          </Stack>
          </div>
          <Box
            component="nav"
            aria-label="Page sections"
            sx={{
              display: 'grid', gap: '10px', p: { xs: 2, sm: 2.5 }, borderRadius: { xs: '20px', md: '26px' }, background: 'linear-gradient(145deg, #0b1020, #1a2545)',
              boxShadow: '0 30px 80px #0e162b29', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            }}
          >
            {homeSections.map((section) => (
              <Box
                component={Link}
                key={section.id}
                href={`/#${section.id}`}
                sx={{
                  display: 'flex', alignItems: 'center', gap: { xs: '6px', sm: '14px' }, minHeight: 48, px: { xs: '8px', sm: '14px' }, borderRadius: '12px', fontSize: { xs: 12, sm: 13 }, fontWeight: 700,
                  bgcolor: '#ffffff0a', border: '1px solid #ffffff18', color: '#e4e8f1', textDecoration: 'none',
                  '&:hover': { bgcolor: '#ffffff16', borderColor: '#e8cf9d66' }, '&:focus-visible': { outline: `2px solid ${goldLight}`, outlineOffset: 2 },
                }}
              >
                <Box component="span" sx={{ color: goldLight }}>{section.number}</Box>
                {section.label}
                <Box component="span" aria-hidden sx={{ ml: 'auto', color: goldLight, display: { xs: 'none', sm: 'inline' } }}>→</Box>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      <Section id="about" title="Your guide through complex tax rules" intro="Tax law is broad and changes often. We bring tax consultants and advisors together under one roof, so that you have one place to take your questions.">
        <Stack spacing={2} sx={{ maxWidth: 820, mb: 4 }}>
          <Typography>
            Our team includes enrolled agents, certified bookkeepers, chartered accountants, financial advisors and registered tax return preparers who hold Preparer Tax Identification Numbers (PTINs). We are a tax consulting firm and an IRS Electronic Return Originator (ERO).
          </Typography>
        </Stack>
        <Grid columns={2}>
          <InfoCard title="Our mission" text="To lead in the areas where we work, to give everyone associated with us the opportunity to grow, and to serve the best interests of our clients." />
          <InfoCard title="Our vision" text="To support every individual and firm, whatever the size or complexity, and to build tax awareness through education." />
        </Grid>
        <Box sx={{ mt: 2.5 }}>
          <Grid columns={4}>{values.map(([title, text]) => <InfoCard key={title} title={title} text={text} />)}</Grid>
        </Box>
      </Section>

      <Section id="solutions" shaded title="Services for individuals and businesses" intro={`Browse ${catalog.length} services with descriptions and pricing in the Shop.`}>
        <Grid>
          {solutions.map(([title, text, action, href]) => (
            <InfoCard key={title} title={title} text={text}>
              <Button component={Link} href={href} sx={{ mt: 1.5, px: 0, color: 'secondary.main' }}>{action} →</Button>
            </InfoCard>
          ))}
        </Grid>
        <Typography variant="h3" component="h3" sx={{ mt: 5, mb: 2 }}>Frequently requested</Typography>
        <Grid columns={4}>
          {featured.map((service) => (
            <InfoCard key={service.slug} title={service.name} text={service.summary}>
              <Typography sx={{ mt: 1.5, fontWeight: 800, color: 'secondary.main' }}>{formatPrice(service)}</Typography>
              <Button component={Link} href={`/product/${service.slug}/`} variant="outlined" sx={{ mt: 1.5 }} aria-label={`View details: ${service.name}`}>View details</Button>
            </InfoCard>
          ))}
        </Grid>
      </Section>

      <Section id="bookkeeping" title="Accurate books, clearer decisions" intro="We work with individuals, partnerships, not-for-profit organizations, small businesses and corporations across a range of industries. Well-kept records help you understand financial health, find opportunities to improve profitability and manage cash flow.">
        <Grid columns={2}>
          <InfoCard title="Records and reporting"><Points items={['Monthly operating statements', 'Bank reconciliations', 'General ledger and balance sheets', 'Financial graphs and budgets']} /></InfoCard>
          <InfoCard title="QuickBooks support"><Points items={['Installation and initial setup', 'Choosing between Pro, Premier and Enterprise', 'Periodic review of data files', 'Ongoing support']} /></InfoCard>
        </Grid>
      </Section>

      <Section id="payroll" shaded title="Payroll that supports the whole business" intro="Whether you employ one person or a thousand, payroll must be accurate and on time. Late or incorrect payroll tax payments can lead to penalties, and well-managed payroll data supports compliance and planning.">
        <Grid columns={2}>
          <InfoCard title="Payroll calculations"><Points items={['Federal, state and local payroll taxes', 'Hourly pay and straight salary', 'Commissions and bonuses', 'General reimbursements']} /></InfoCard>
          <InfoCard title="Business value"><Points items={['Support for payroll compliance', 'Insight from payroll data', 'Packages that combine bookkeeping, payroll and tax filing', 'One point of contact']} /></InfoCard>
        </Grid>
      </Section>

      <Section id="standards" title="Standards we work to" intro="We follow applicable laws and industry standards, deliver promptly and measure our success by client satisfaction.">
        <Grid>
          <InfoCard title="Controlled access" text="Our policy limits access to personal information to personnel who need it, with training on security and compliance policies." />
          <InfoCard title="Protected data" text="Our policy calls for encryption, firewalls, secure passwords and regular backups of servers that store visitor information." />
          <InfoCard title="Your choices" text="You may ask what personal information we hold about you and request correction or deletion." />
        </Grid>
        <InlinePolicy />
      </Section>

      <Section id="team" shaded title="Our team">
        <Grid>{team.map((person) => <InfoCard key={person.name} title={person.name} text={person.role} />)}</Grid>
      </Section>

      <Section id="contact" title="Talk to a specialist" intro="Tell us what you need and we will confirm the scope, fee and documents. Please do not send Social Security numbers, card numbers or bank details by email or chat.">
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ alignItems: { xs: 'stretch', sm: 'flex-start' }, mb: 4 }}>
          <Button variant="contained" href={requestLink(contact.email, 'General enquiry')}>{contact.email}</Button>
          <Button variant="outlined" href={telLink}>Call {contact.phone}</Button>
          <Button variant="outlined" href={whatsappLink} target="_blank" rel="noreferrer">WhatsApp {contact.whatsapp}</Button>
        </Stack>
        <Grid columns={4}>
          {Object.entries(contact.addresses).map(([state, address]) => <InfoCard key={state} title={state} text={address} />)}
          <InfoCard title="Working hours">
            {Object.entries(contact.hours).map(([day, hours]) => <Typography key={day} variant="body2" color="text.secondary">{day}: {hours}</Typography>)}
          </InfoCard>
        </Grid>
        <Box sx={{ mt: 5 }}>
          <Typography variant="h3" component="h3" sx={{ mb: 2 }}>How to get started</Typography>
          <Grid>{steps.map(([title, text]) => <InfoCard key={title} title={title} text={text} />)}</Grid>
        </Box>
      </Section>
    </>
  );
}
