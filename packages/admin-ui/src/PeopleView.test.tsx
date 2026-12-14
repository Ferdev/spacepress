import { useState } from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { PeopleView, type PeopleViewProps, type Person } from "./components/PeopleView.js";

const member: Person = {
  id: "1",
  name: "Cleo",
  email: "cleo@example.test",
  source: "team",
  kind: "member",
  status: "active",
  role: "Editor",
  avatarUrl: null,
};
const account: Person = {
  ...member,
  name: "Cleo's profile",
  source: "app",
  kind: "app_user",
  status: "suspended",
  role: null,
};
const invite: Person = {
  ...member,
  id: "2",
  name: "",
  email: "jo@example.test",
  source: "direct",
  kind: "invitation",
  status: "pending",
};

function Directory(props: Partial<PeopleViewProps>) {
  const [next, setNext] = useState(false);
  const [search, setSearch] = useState("");
  const people = next ? [invite] : [member, account];
  return (
    <PeopleView
      people={people.filter((person) => person.name.includes(search))}
      loading={false}
      search={search}
      onSearch={setSearch}
      onNext={() => setNext(true)}
      onPrevious={() => setNext(false)}
      hasNext={!next}
      hasPrevious={next}
      {...props}
    />
  );
}

describe("PeopleView", () => {
  it("keeps app accounts and membership distinct even when emails and local IDs match", () => {
    render(
      <Directory
        labels={{ team: "Via team", suspended: "Paused" }}
        renderActions={(person) => person.kind === "app_user" && <button>Restore</button>}
      />,
    );

    const team = within(screen.getByRole("row", { name: /Via team/ }));
    expect(team.getByText("Editor")).toBeInTheDocument();
    expect(team.queryByRole("button")).not.toBeInTheDocument();
    const app = within(screen.getByRole("row", { name: /App user/ }));
    expect(app.getByText("Paused")).toBeInTheDocument();
    expect(app.getByRole("button", { name: "Restore" })).toBeEnabled();
  });

  it("retains focus while searching and pages with only the host's cursor flags", async () => {
    const user = userEvent.setup();
    render(<Directory />);
    const search = screen.getByRole("searchbox", { name: "Search people" });
    await user.type(search, "Ki");
    expect(screen.getByText("No matching people found.")).toBeInTheDocument();
    expect(search).toHaveFocus();
    await user.clear(search);
    expect(screen.getByRole("button", { name: "Previous" })).toHaveAttribute("aria-disabled", "true");
    await user.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByRole("row", { name: /jo@example.test Invitation Editor Pending/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next" })).toHaveAttribute("aria-disabled", "true");
    await user.click(screen.getByRole("button", { name: "Previous" }));
    expect(screen.getByText("Cleo")).toBeInTheDocument();
  });

  it("does not leave stale actions visible on a failed request and keeps search mounted through retry", async () => {
    function Retry() {
      const [failed, setFailed] = useState(true);
      return (
        <Directory
          error={failed ? "Unable to load people" : undefined}
          onRetry={() => setFailed(false)}
        />
      );
    }
    const user = userEvent.setup();
    render(<Retry />);
    const search = screen.getByRole("searchbox");
    expect(screen.getByRole("alert")).toHaveTextContent("Unable to load people");
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Try again" }));
    expect(screen.getByText("Cleo")).toBeInTheDocument();
    expect(screen.getByRole("searchbox")).toBe(search);
  });
});
