import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import React from "react";
import Input from "./Input";

test('display the text when you entered', async()=> {
    render(<Input />)
    // Find the input field
    const input = screen.getByPlaceholderText("Enter your name");
    // Typing something
    await userEvent.type(input, "Shiva");  //types "Shiva" into that input
    // Click the submit button
    const button = screen.getByText("Submit");
    await userEvent.click(button);
    // Expect the submitted text to appear
    const message = screen.getByText("You typed : Shiva")
    expect(message).toBeInTheDocument();
});