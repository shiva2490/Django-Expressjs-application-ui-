import { render, screen } from "@testing-library/react";
import axios from "axios";
import React from "react";
import UserCurd from "./UserCurd";
import userEvent from "@testing-library/user-event";

jest.mock('axios') //Mock axios for the test

beforeEach(() => {
  // Safe: mock GET so component doesn't crash
  axios.get.mockResolvedValue({ data: { name: "Shiva" } });
});

test('GET: loads and displays user',async()=> {
    // Mock axios response
    axios.get.mockResolvedValueOnce({
    data: { name: 'Shiva' },
  });
  // Render the component
  render(<UserCurd />)
  //Loading message appears first
  expect(screen.getByText('Loading...')).toBeInTheDocument();
  //Wait for user name to appear
  const name = await screen.findByText("Name: Shiva");
  expect(name).toBeInTheDocument();
});

test('POST: Create user', async() => {

  axios.post.mockResolvedValueOnce({data: {message: "User created"}});
  render(<UserCurd />);
  const button = screen.getByText('Create');
  await userEvent.click(button);
  const message = screen.getByText('User created');
  expect(message).toBeInTheDocument();
});


test("PUT: updates user", async () => {
  axios.put.mockResolvedValueOnce({ data: { message: "User updated" } });

  render(<UserCurd />);
  const button = await screen.findByText("Update");
  await userEvent.click(button);

  const message = await screen.findByText("User updated");
  expect(message).toBeInTheDocument();
});

test("DELETE: deletes user", async () => {
  axios.delete.mockResolvedValueOnce({ data: { message: "User deleted" } });

  render(<UserCurd />);
  const button = await screen.findByText("Delete");
  await userEvent.click(button);

  const message = await screen.findByText("User deleted");
  expect(message).toBeInTheDocument();
});


