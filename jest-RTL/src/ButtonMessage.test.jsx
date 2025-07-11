import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ButtonMessage from './ButtonMessage';

test('shows message when button is clicked', async() => {
    render(<ButtonMessage />);

    const button = screen.getByText('Click Me');

    await userEvent.click(button);
    const message = screen.getByText('You clicked the button!');
    expect(message).toBeInTheDocument();
})