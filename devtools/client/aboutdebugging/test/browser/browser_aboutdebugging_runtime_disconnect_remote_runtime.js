/* Any copyright is dedicated to the Public Domain.
   http://creativecommons.org/publicdomain/zero/1.0/ */

"use strict";

const NETWORK_RUNTIME_HOST = "localhost:6080";
const NETWORK_RUNTIME_APP_NAME = "Lorem ipsum";

const DEFAULT_PAGE = "#/runtime/this-firefox";

/**
 * Check if the disconnect button disconnects the remote runtime
 * and redirects to the default page.
 */
add_task(async function () {
  // Create a real local client and use it as the remote network client for this
  // test.
  const clientWrapper = await createLocalClientWrapper();
  const mocks = new Mocks();
  mocks.createNetworkRuntime(NETWORK_RUNTIME_HOST, {
    name: NETWORK_RUNTIME_APP_NAME,
  });
  mocks._clients.network[NETWORK_RUNTIME_HOST] = clientWrapper;

  const { document, tab, window } = await openAboutDebugging();
  await selectThisFirefoxPage(document, window.AboutDebugging.store);

  const onRequestSuccess = waitForRequestsSuccess(window.AboutDebugging.store);
  await connectToRuntime(NETWORK_RUNTIME_HOST, document);
  await selectRuntime(NETWORK_RUNTIME_HOST, NETWORK_RUNTIME_APP_NAME, document);
  await onRequestSuccess;

  const disconnectRemoteRuntimeButton = document.querySelector(
    ".qa-runtime-info__action"
  );

  info("Check whether disconnect remote runtime button exists");
  ok(!!disconnectRemoteRuntimeButton, "Runtime contains the disconnect button");

  info("Click on the disconnect button");
  disconnectRemoteRuntimeButton.click();

  info("Wait until the runtime is disconnected");
  await waitUntil(() => document.querySelector(".qa-connect-button"));

  is(
    document.location.hash,
    DEFAULT_PAGE,
    "Redirection to the default page (this-firefox)"
  );

  info("Wait until the Runtime name is displayed");
  await waitUntil(() => {
    const runtimeInfo = document.querySelector(".qa-runtime-name");
    return runtimeInfo && runtimeInfo.textContent.includes("Firefox");
  });

  await removeTab(tab);
});
