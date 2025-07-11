import { render, screen } from "@testing-library/react";
import axios from "axios";
import React from "react";
import UserFetch from "./UserFetch";

jest.mock('axios') //Mock axios for the test

test('shows loading, then user name after axios call',async()=> {
    // Mock axios response
    axios.get.mockResolvedValueOnce({
    data: { name: 'Shiva Shankar' },
  });
  // Render the component
  render(<UserFetch />)
  //Loading message appears first
  expect(screen.getByText('Loading...')).toBeInTheDocument();
  //Wait for user name to appear
  const name = await screen.findByText("Name: Shiva Shankar");
  expect(name).toBeInTheDocument();
})