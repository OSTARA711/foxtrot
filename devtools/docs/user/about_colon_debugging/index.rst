===============
about:debugging
===============

The ``about:debugging`` page provides a single place from which you can attach the Firefox Developer Tools to a number of debugging targets. At the moment it supports three main sorts of targets: restartless add-ons, tabs, and workers.

This is the main entry point for local debugging and remote debugging through a network location.

Opening the about:debugging page
********************************

There are two ways to open ``about:debugging``:

- Type ``about:debugging`` in the Firefox URL bar.
- In the **Tools** > **Browser Tools** menu, click **Remote Debugging**.


When about:debugging opens, on the left-hand side, you'll see a sidebar with two options and information about your remote debugging setup:


Setup
  Use the Setup tab to configure a remote network connection.
This Firefox
  Provides information about temporary extensions you have loaded for debugging, extensions that are installed in Firefox, the tabs that you currently have open, and service workers running on Firefox.

.. image:: about_debugging_setup.png
  :class: border


If your ``about:debugging`` page is different from the one displayed here, go to ``about:config``, find and set the option ``devtools.aboutdebugging.new-enabled`` to **true**.


Setup tab
*********

Connecting over the Network
---------------------------


You can connect to a Firefox Debug server on your network, or on your debugging machine using the **Network Location** settings of the about:debugging page.

.. image:: network_location.png
  :class: center

Enter the location and port on which the debugger server is running. The runtime is added to the Network locations list, as shown below:

.. image:: connect_network_location.png
  :class: center


This Firefox
************

The **This Firefox** tab combines the features of Extensions, Tabs, and Workers into a single tab with the following sections:


Temporary Extensions
  Displays a list of the extensions that you have loaded using the **Load Temporary Add-on** button.
Extensions
  This section lists information about the extensions that you have installed on your system.
Service Workers, Shared Workers, and Other Workers
  There are three sections on this page that deal with Service Workers, Shared Workers, and Other Workers.


.. image:: about_debugging_this_firefox.png
  :class: border


Whether internal extensions appear in the list on this page depends on the setting of the ``devtools.aboutdebugging.showHiddenAddons`` preference. If you need to see these extensions, navigate to ``about:config`` and make sure that the preference is set to ``true``.


Extensions
**********

Loading a temporary extension
-----------------------------

With the **Load Temporary Add-on** button you can temporarily load a WebExtension from a directory on disk. Click the button, navigate to the directory containing the add-on and select its manifest file. The temporary extension is then displayed under the **Temporary Extensions** header.

You don't have to package or sign the extension before loading it, and it stays installed until you restart Firefox.

The major advantages of this method, compared with installing an add-on from an XPI, are:


- You don't have to rebuild an XPI and reinstall when you change the add-on's code;
- You can load an add-on without signing it and without needing to disable signing.


Once you have loaded a temporary extension, you can see information about it and perform operations on it.

.. image:: temporary_extension.png
  :alt: Screenshot of the debugging information panel for a temporary extension
  :class: center


You can use the following buttons:


Inspect
  Loads the extension in the debugger.
Reload
  Reloads the temporary extension. This is handy when you have made changes to the extension.
Remove
  Unloads the temporary extension.


Other information about the extension is displayed:


Location
  The location of the extension's source code on your local system.
Extension ID
  The temporary ID assigned to the extension.
Internal UUID
  The internal UUID assigned to the extension.
Manifest URL
  If you click the link, the manifest for this extension is loaded in a new tab.


Updating a temporary extension
------------------------------

If you install an extension in this way, what happens when you update the extension?


- If you change files that are loaded on demand, like `content scripts <https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Content_scripts>`_ or `popups <https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Anatomy_of_a_WebExtension#browser_actions_2>`_, then changes you make are picked up automatically, and you'll see them the next time the content script is loaded or the popup is shown.

- For other changes, click the **Reload** button. This does what it says:

  - Reloads any persistent scripts, such as `background scripts <https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Anatomy_of_a_WebExtension#background_scripts>`_
  - Parses the ``manifest.json`` file again, so changes to `permissions <https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/permissions>`_, `content_scripts <https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/content_scripts>`_, `browser_action <https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/browser_action>`_ or any other keys take effect


Installed Extensions
--------------------

The permanently installed extensions are listed in the next section, **Extensions**. For each one, you see something like the following:

.. image:: installed_extension.png
  :alt: Screenshot of the debugging information panel for an installed extension
  :class: center


The **Inspect** button, and the **Extension ID** and **Internal UUID** fields are the same as for temporary extensions.

Just as it does with temporarily loaded extensions, the link next to **Manifest URL** opens the loaded manifest in a new tab.

.. note::

  It's recommended that you use the Browser Toolbox, not the Add-on Debugger, for debugging WebExtensions. See `Debugging WebExtensions <https://extensionworkshop.com/documentation/develop/debugging/>`_ for all the details.


The Add-ons section in about:debugging lists all WebExtensions that are currently installed. Next to each entry is a button labeled **Inspect**.

.. note::

  This list may include add-ons that came preinstalled with Firefox.


If you click **Inspect**, the Add-on Debugger will start in a new tab.

.. raw:: html

  <iframe width="560" height="315" src="https://www.youtube.com/embed/efCpDNuNg_c" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
  <br/>
  <br/>


Workers
*******

The Workers section shows all the workers you've got registered on your Firefox, categorized as follows:


- All registered `Service Workers <https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API>`_
- All registered `Shared Workers <https://developer.mozilla.org/en-US/docs/Web/API/SharedWorker>`_
- Other workers, including Chrome Workers and `Dedicated Workers <https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers#dedicated_workers>`_


You can connect the developer tools to each worker, and send push notifications to service workers.

.. image:: about_debugging_workers.png
  :class: border


Service worker state
--------------------

The list of service workers shows the state of the service worker in its `lifecycle <https://developers.google.com/web/fundamentals/primers/service-workers/lifecycle>`_. Three states are possible:


- *Registering*: this covers all states between the service worker's initial registration, and its assuming control of pages. That is, it subsumes the *installing*, *activating*, and *waiting* states.
- *Running*: the service worker is currently running. It's installed and activated, and is currently handling events.
- *Stopped*: the service worker is installed and activated, but has been terminated after being idle.


.. image:: sample_service_worker.png
  :alt: Screenshot of the debugging panel for a service worker that is in the Running state
  :class: center


This section uses a simple ServiceWorker demo, hosted at https://serviceworke.rs/push-simple/.

.. note::

  From Firefox 79 onwards, you can access similar information on the Service Workers registered on a particular domain by going to the Firefox DevTools :doc:`Application panel <../application/index>`.


Unregistering service workers
-----------------------------

Click the **Unregister** button to unregister the service worker.


Sending push events to service workers
--------------------------------------

To debug push notifications, you can set a breakpoint in the `push event <https://developer.mozilla.org/en-US/docs/Web/API/PushEvent>`_ listener. However, you can also debug push notifications locally, without needing the server. Click the **Push** button to send a push event to the service worker.


Service workers not compatible
------------------------------

A warning message is displayed at the top of the **This Firefox** tab if service workers are incompatible with the current browser configuration, and therefore cannot be used or debugged.

.. image:: worker_warning.png
  :class: center


Service workers can be unavailable if:

- ``dom.serviceWorkers.enable`` preference is set to false in ``about:config``.
- ``browser.privatebrowsing.autostart`` preference is set to true in ``about:config`` or through Firefox preferences UI.


The ``browser.privatebrowsing.autostart`` preference is set to true if the user selects **Never remember history** option or enables **Always use private browsing mode** in preferences UI, see about:preferences#privacy


Always use private browsing mode:

.. image:: always_use_private_browsing_mode.png
  :class: center


Never remember history:

.. image:: never_remember_history.png
  :class: center
