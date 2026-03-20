import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TodoList } from "./TodoList";

describe("TodoList Component", () => {
  test("adds a new todo via button click", async () => {
    const user = userEvent.setup();
    render(<TodoList />);
    const input = screen.getByTestId("todo-input");
    const addButton = screen.getByTestId("add-button");

    await user.type(input, "New todo item");
    await user.click(addButton);

    expect(screen.getByText("New todo item")).toBeInTheDocument();
    expect(input).toHaveValue("");
  });
});