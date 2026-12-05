/* Any copyright is dedicated to the Public Domain.
   http://creativecommons.org/publicdomain/zero/1.0/ */

"use strict";

const COMPATIBLE_RUNTIME = "Compatible Runtime";
const OLD_RUNTIME = "Old Runtime";
const RECENT_RUNTIME = "Recent Runtime";
const RUNTIME_PORTS = {
  [COMPATIBLE_RUNTIME]: 1234,
  [OLD_RUNTIME]: 1235,
  [RECENT_RUNTIME]: 1236,
};

add_task(async function () {
  const {
    COMPATIBILITY_STATUS,
  } = require("resource://devtools/client/shared/remote-debugging/version-checker.js");
  const { COMPATIBLE, TOO_OLD, TOO_RECENT } = COMPATIBILITY_STATUS;

  info("Create network runtimes with different compatibility reports");
  const mocks = new Mocks();
  createRuntimeWithReport(mocks, COMPATIBLE_RUNTIME, COMPATIBLE);
  createRuntimeWithReport(mocks, OLD_RUNTIME, TOO_OLD);
  createRuntimeWithReport(mocks, RECENT_RUNTIME, TOO_RECENT);

  const { document, tab } = await openAboutDebugging();

  info("Connect to all runtimes");
  for (const runtimeName of Object.keys(RUNTIME_PORTS)) {
    const host = `localhost:${RUNTIME_PORTS[runtimeName]}`;
    await connectToRuntime(host, document);
  }

  info("Check the compatible runtime has no warning");
  const compatibleHost = `localhost:${RUNTIME_PORTS[COMPATIBLE_RUNTIME]}`;
  await selectRuntime(compatibleHost, COMPATIBLE_RUNTIME, document);
  ok(
    !document.querySelector(".qa-compatibility-warning"),
    "Compatibility warning is not displayed"
  );

  info("Check the old runtime warning");
  const oldHost = `localhost:${RUNTIME_PORTS[OLD_RUNTIME]}`;
  await selectRuntime(oldHost, OLD_RUNTIME, document);
  ok(
    document.querySelector(".qa-compatibility-warning-too-old"),
    "Expected compatibility warning is displayed (too-old)"
  );

  info("Check the recent runtime warning");
  const recentHost = `localhost:${RUNTIME_PORTS[RECENT_RUNTIME]}`;
  await selectRuntime(recentHost, RECENT_RUNTIME, document);
  ok(
    document.querySelector(".qa-compatibility-warning-too-recent"),
    "Expected compatibility warning is displayed (too-recent)"
  );

  await removeTab(tab);
});

function createRuntimeWithReport(mocks, name, status) {
  const host = `localhost:${RUNTIME_PORTS[name]}`;
  const client = mocks.createNetworkRuntime(host, { name });
  client.checkVersionCompatibility = () => ({ status });
}
