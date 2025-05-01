import React from 'react'
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';


const HomeServicesList = () => {
  return (
    <div className='HomeServicesList'>
      <div><h1>Services</h1></div>
      <div className="HomeServicesListAccordions">
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="lessons-content" id="lessons-header">
            <Typography component="span">Private Lessons</Typography>
          </AccordionSummary>
          <AccordionDetails>
            Available for one-on-one lessons within the Austin area in both Viola and Violin.
          </AccordionDetails>
        </Accordion>
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="sectionals-content" id="sectionals-header">
            <Typography component="span">Sectional Coachings</Typography>
          </AccordionSummary>
          <AccordionDetails>
            Trained and experienced in providing middle and high-school sectionals in both Viola and Violin within the Austin area.
          </AccordionDetails>
        </Accordion>
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="ensemble-content" id="ensemble-header">
            <Typography component="span">Small Ensemble Performances</Typography>
          </AccordionSummary>
          <AccordionDetails>
            Available to book weddings, corporate events, and more. Violist in the Cardinal Ensemble, and excited for opportunities to play in additional ensembles.
          </AccordionDetails>
        </Accordion>
      </div>
    </div>
  )
}

export default HomeServicesList