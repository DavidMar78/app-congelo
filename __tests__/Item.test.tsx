import React from "react";
import { render } from "@testing-library/react-native";
import Item from "../components/Item";

test("affiche le titre correctement", () => {
    const { getByText } = render(<Item title="Viandes" />);
    expect(getByText("Viandes")).toBeTruthy();
});
