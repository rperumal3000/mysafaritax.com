import { Box } from '@mui/material';
import { contact, telLink } from '../data';
import { goldLight, wrap } from '../theme';

// Names only. Official card artwork must come from each card network.
const cards = ['Visa', 'Mastercard', 'Amex', 'Discover', 'Zelle'];
const mobile = '@media (max-width:820px)';
// Phones held sideways have little height, so only the phone and email stay on screen.
const short = '@media (max-height:500px)';

/** Second header line, matching the USLN shop contact row. Stays on screen with the header. */
export function ContactBar() {
  return (
    <Box sx={{ bgcolor: '#151e33', color: '#e5eaf3', borderTop: '1px solid #ffffff20' }}>
      <Box sx={{ ...wrap, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px 12px', py: '10px', [mobile]: { gap: 0, py: '6px' } }}>
        <Box
          component="address"
          sx={{
            display: 'flex', alignItems: 'center', flexWrap: 'wrap', columnGap: '14px', fontStyle: 'normal', fontSize: 12, lineHeight: 1.6, minWidth: 0,
            '& a': { color: 'inherit', textDecoration: 'underline', textUnderlineOffset: 3 },
            '& a:focus-visible': { outline: `2px solid ${goldLight}`, outlineOffset: 1 },
            [mobile]: { width: '100%', columnGap: '14px', '& a': { display: 'inline-block', py: '7px' } },
          }}
        >
          <Box component="strong" sx={{ color: goldLight, fontSize: 13, [mobile]: { display: 'none' } }}>MySafariTax</Box>
          <Box component="span" sx={{ [mobile]: { width: '100%', fontSize: 'clamp(10px, 3.2vw, 12px)' }, [short]: { display: 'none' } }}>{contact.addresses.Delaware}</Box>
          <a href={telLink}>{contact.phone}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          {Object.entries(contact.hours).map(([days, hours]) => (
            <Box component="span" key={days} sx={{ [mobile]: { width: '100%', fontSize: 11, lineHeight: 1.5, pb: '3px' }, [short]: { display: 'none' } }}>
              Hours: {days} {hours}
            </Box>
          ))}
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '6px', [mobile]: { gap: '4px' }, [short]: { display: 'none' } }}>
          <Box component="span" id="cards-label" sx={{ fontSize: 10, mr: '4px', color: '#cfd6e5', [mobile]: { mr: 0, fontSize: 9 } }}>Cards accepted</Box>
          <Box component="ul" aria-labelledby="cards-label" sx={{ display: 'flex', gap: '6px', m: 0, p: 0, listStyle: 'none', [mobile]: { gap: '3px' } }}>
            {cards.map((name) => (
              <Box component="li" key={name} sx={{ minWidth: 34, height: 24, px: '5px', display: 'grid', placeItems: 'center', bgcolor: 'white', color: '#121826', borderRadius: '4px', fontSize: 9, fontWeight: 800, [mobile]: { minWidth: 0, height: 18, px: '3px', fontSize: 8.5 } }}>
                {name}
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
