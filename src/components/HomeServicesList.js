import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
// import Icon from '@mdi/react';
// import { mdiMusicClefAlto, mdiMusicClefTreble, mdiMusicClefBass } from '@mdi/js';

export default function ControlledAccordions() {
  const [expanded, setExpanded] = React.useState("lessons");

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <div className='HomeServicesList'>
      <div className="HomeServicesTitle"><h1>Services</h1></div>
      <div>
        <Accordion sx={{ boxShadow: 0, backgroundColor: "#F8EDE0" }} className='HomeServicesAccordion' expanded={expanded === 'lessons'} onChange={handleChange('lessons')}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />/*<Icon path={mdiMusicClefAlto} size={1} />*/} aria-controls="lessonsbh-content" id="lessonsbh-header">
            <Typography component="span" sx={{ fontSize: "2em" }} >Private Lessons</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography>Available for one-on-one lessons within the Austin area in both Viola and Violin.</Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion sx={{ boxShadow: 0, backgroundColor: "#F8EDE0" }} className='HomeServicesAccordion' expanded={expanded === 'sectionals'} onChange={handleChange('sectionals')}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />/*<Icon path={mdiMusicClefTreble} size={1} />*/} aria-controls="sectionalsbh-content" id="sectionalsbh-header">
            <Typography component="span" sx={{ fontSize: "2em" }} >Sectional Coachings</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography>Trained and experienced in providing middle and high-school sectionals in both Viola and Violin within the Austin area.</Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion sx={{ boxShadow: 0, backgroundColor: "#F8EDE0" }} className='HomeServicesAccordion' expanded={expanded === 'ensembles'} onChange={handleChange('ensembles')}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />/*<Icon path={mdiMusicClefBass} size={1} />*/} aria-controls="ensemblesbh-content" id="ensemblesbh-header">
            <Typography component="span" sx={{ fontSize: "2em" }} >Small Ensemble Performances</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography>Available to book weddings, corporate events, and more. Violist in the Cardinal Ensemble, and excited for opportunities to play in additional ensembles.</Typography>
          </AccordionDetails>
        </Accordion>
      </div>
    </div>
  );
}
