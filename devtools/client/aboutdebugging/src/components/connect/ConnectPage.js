/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

"use strict";

const {
  createFactory,
  PureComponent,
} = require("resource://devtools/client/shared/vendor/react.mjs");
const dom = require("resource://devtools/client/shared/vendor/react-dom-factories.js");
const PropTypes = require("resource://devtools/client/shared/vendor/react-prop-types.mjs");

const FluentReact = require("resource://devtools/client/shared/vendor/fluent-react.js");
const Localized = createFactory(FluentReact.Localized);
const Actions = require("resource://devtools/client/aboutdebugging/src/actions/index.js");

const Link = createFactory(
  require("resource://devtools/client/shared/vendor/react-router-dom.js").Link
);
const ConnectSection = createFactory(
  require("resource://devtools/client/aboutdebugging/src/components/connect/ConnectSection.js")
);
const NetworkLocationsForm = createFactory(
  require("resource://devtools/client/aboutdebugging/src/components/connect/NetworkLocationsForm.js")
);
const NetworkLocationsList = createFactory(
  require("resource://devtools/client/aboutdebugging/src/components/connect/NetworkLocationsList.js")
);

const {
  PAGE_TYPES,
  RUNTIMES,
} = require("resource://devtools/client/aboutdebugging/src/constants.js");
const Types = require("resource://devtools/client/aboutdebugging/src/types/index.js");

const GLOBE_ICON_SRC =
  "chrome://devtools/skin/images/aboutdebugging-globe-icon.svg";
const TROUBLESHOOT_NETWORK_URL =
  "https://firefox-source-docs.mozilla.org/devtools-user/about_colon_debugging/index.html#connecting-over-the-network";

class ConnectPage extends PureComponent {
  static get propTypes() {
    return {
      dispatch: PropTypes.func.isRequired,
      networkLocations: PropTypes.arrayOf(Types.location).isRequired,
    };
  }

  componentDidMount() {
    this.props.dispatch(Actions.selectPage(PAGE_TYPES.CONNECT));
  }

  renderNetwork() {
    const { dispatch, networkLocations } = this.props;

    return Localized(
      {
        id: "about-debugging-setup-network",
        attrs: { title: true },
      },
      ConnectSection({
        icon: GLOBE_ICON_SRC,
        title: "Network Location",
        extraContent: dom.div(
          {},
          NetworkLocationsList({ dispatch, networkLocations }),
          NetworkLocationsForm({ dispatch, networkLocations }),
          dom.aside(
            {
              className:
                "connect-page__troubleshoot connect-page__troubleshoot--network",
            },
            Localized(
              {
                id: "about-debugging-setup-network-troubleshoot",
                a: dom.a({
                  href: TROUBLESHOOT_NETWORK_URL,
                  target: "_blank",
                }),
              },
              dom.p({}, "about-debugging-setup-network-troubleshoot")
            )
          )
        ),
      })
    );
  }

  render() {
    return dom.article(
      {
        className: "page connect-page qa-connect-page",
      },
      Localized(
        { id: "about-debugging-setup-title" },
        dom.h1({ className: "alt-heading alt-heading--larger" }, "Setup")
      ),
      Localized(
        { id: "about-debugging-setup-intro" },
        dom.p({}, "Add a network location to remotely debug a runtime.")
      ),
      Localized(
        {
          id: "about-debugging-setup-this-firefox2",
          a: Link({ to: `/runtime/${RUNTIMES.THIS_FIREFOX}` }),
        },
        dom.p({}, "about-debugging-setup-this-firefox")
      ),
      dom.section(
        { className: "connect-page__breather" },
        Localized(
          { id: "about-debugging-setup-connect-heading" },
          dom.h2({ className: "alt-heading" }, "Connect a runtime")
        ),
        this.renderNetwork()
      )
    );
  }
}

module.exports = FluentReact.withLocalization(ConnectPage);
