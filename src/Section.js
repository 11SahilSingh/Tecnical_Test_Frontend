import { Box, Button, TextField } from '@mui/material';
import { useState } from 'react';

function TestForm() {

    const [sectionName,setsectionName] = useState("");
    const [totalQuestions,setTotalQuestions] = useState("");

  return (
    <Box component="form" sx={{border: 1,borderRadius: 2,p: 3,maxWidth: 400,mx: 'auto',display: 'flex',flexDirection: 'column',gap: 2}}>

      <TextField label="Section Name"variant="outlined" fullWidth id="testName" onChange={(e)=>setsectionName(e.target.value)}/>
        
      <TextField label="Total Questions" variant="outlined" fullWidth id="totalMarks" onChange={(e)=>setTotalQuestions(e.target.value)}/>

      <Button variant="contained" type="submit">SUBMIT</Button>
    </Box>
  );
}

export default TestForm;
