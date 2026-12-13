import assert from "node:assert/strict";

// tests/differential/client/drive.mjs loads the compiled island before calling this.
export default async function ({ stores, within }) {
  const { state, actions } = [...stores.values()][0];
  const linux = { platform: "Linux x64", name: "demo.tar.gz", url: "/linux", sha256: "a".repeat(64), size: 1200 };
  const portable = { platform: "Portable", name: "demo.zip", url: "https://cdn.example.org/demo.zip", sha256: "b".repeat(64), size: 720 };
  const picker = { assets: [linux, portable], index: 0, sha256: "", message: "" };
  const change = (selectedIndex) => within(picker, () => actions.change({ target: { selectedIndex } }));
  const copy = (context) => within(context, () => actions.copy());

  assert.deepEqual(await within(picker, () => state.asset), linux);
  let clipboard;
  Object.defineProperty(globalThis.navigator, "clipboard", {
    value: { writeText: async (value) => { clipboard = value; } },
  });
  await copy(picker);
  assert.equal(clipboard, linux.sha256);
  assert.equal(picker.message, "Checksum copied.");

  await change(1);
  assert.equal(picker.message, "");
  assert.deepEqual(await within(picker, () => state.asset), portable);
  assert.equal(await within(picker, () => state.checksum), portable.sha256);
  await copy(picker);
  assert.equal(clipboard, portable.sha256);

  const pending = Promise.withResolvers();
  navigator.clipboard.writeText = () => pending.promise;
  const previous = copy(picker);
  await change(0);
  pending.resolve();
  await previous;
  assert.equal(picker.message, "", "The old copy confirmation must not appear on the new download.");

  const empty = { assets: [], index: 0, sha256: "", message: "" };
  assert.equal(await within(empty, () => state.asset), undefined);
  assert.equal(await within(empty, () => state.checksum), "");
  const standalone = { ...empty, sha256: portable.sha256 };
  navigator.clipboard.writeText = async () => { throw new Error("Permission denied"); };
  await copy(standalone);
  assert.equal(standalone.message, "Select the checksum and copy it manually.");
  assert.equal(await within(standalone, () => state.checksum), portable.sha256);
  return { ok: true };
}
