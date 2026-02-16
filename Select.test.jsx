import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { Select, MenuItem, FormControl, InputLabel } from '@mui/material';

function TestSelect() {
  const [value, setValue] = React.useState('');

  return (
    <FormControl fullWidth>
      <InputLabel id="test-select-label">Age</InputLabel>
      <Select
        labelId="test-select-label"
        id="test-select"
        value={value}
        label="Age"
        onChange={(e) => setValue(e.target.value)}
      >
        <MenuItem value={10}>Ten</MenuItem>
        <MenuItem value={20}>Twenty</MenuItem>
        <MenuItem value={30}>Thirty</MenuItem>
      </Select>
    </FormControl>
  );
}

describe('MUI Select', () => {
  it('selects a value', () => {
    render(<TestSelect />);

    fireEvent.mouseDown(screen.getByLabelText('Age'));
    fireEvent.click(screen.getByText('Twenty'));
  });
});
