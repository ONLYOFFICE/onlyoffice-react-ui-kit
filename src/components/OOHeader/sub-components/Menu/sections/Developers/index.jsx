/*
 * (c) Copyright Ascensio System SIA 2026
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import React from "react";
import clsx from "clsx";
import "./Developers.scss";
import { MenuItem } from "../../sub-components/MenuItem/index.jsx";
import { MenuLink } from "../../sub-components/MenuLink/index.jsx";

const Developers = ({
  t,
  locale,
  getBaseUrl,
  theme,
  highlight,
  registerCloseMenu,
  handleCloseAllMenus,
}) => {
  return (
    <MenuItem
      id="oo-menu-item-btn-developers"
      className={clsx("oo-menu-item--developers", locale)}
      heading={t("Developers")}
      theme={theme}
      active={highlight?.buttonId}
      registerCloseMenu={registerCloseMenu}
      handleCloseAllMenus={handleCloseAllMenus}
    >
      <div className="oo-header-menu-mob-height">
        <div className="oo-header-menu-d-flex oo-header-menu-mob-flex-column">
          <div className="oo-header-menu-item oo-header-menu-item--with-border">
            <MenuLink
              id="oo-menu-link-why-docs-developer"
              className="oo-header-menu-mb-12 oo-header-menu-mob-mb-8"
              href={getBaseUrl("/for-developers")}
              icon="docs-developer"
              active={highlight?.linkId}
            >
              {t("WhyDocsDeveloper")}
            </MenuLink>
            <MenuLink
              id="oo-menu-link-automation-api"
              className="oo-header-menu-mb-4"
              href={getBaseUrl("/automation-api")}
              variant="small"
              active={highlight?.linkId}
            >
              {t("AutomationAPI")}
            </MenuLink>
            <MenuLink
              id="oo-menu-link-conversion-api"
              className="oo-header-menu-mb-4"
              href={getBaseUrl("/conversion-api")}
              variant="small"
              active={highlight?.linkId}
            >
              {t("ConversionAPI")}
            </MenuLink>
            <MenuLink
              id="oo-menu-link-document-builder"
              className="oo-header-menu-mb-4"
              href={getBaseUrl("/document-builder")}
              variant="small"
              active={highlight?.linkId}
            >
              {t("DocumentBuilder")}
            </MenuLink>
            <MenuLink
              id="oo-menu-link-white-label"
              href={getBaseUrl("/white-label")}
              variant="small"
              active={highlight?.linkId}
            >
              {t("WhiteLabel")}
            </MenuLink>
          </div>
          <div className="oo-header-menu-item">
            <MenuLink
              id="oo-menu-link-ai-native-developers"
              className="oo-header-menu-mb-12 oo-header-menu-mob-mb-8"
              icon="ai-developer"
            >
              {t("ForAINativeDevelopers")}
            </MenuLink>
            <MenuLink
              id="oo-menu-link-agent-skills"
              className="oo-header-menu-mb-4"
              href={getBaseUrl("/agent-skills")}
              variant="small"
              active={highlight?.linkId}
            >
              {t("DeveloperSkills")}
            </MenuLink>
            <MenuLink
              id="oo-menu-link-mcp-server"
              href={getBaseUrl("/mcp-server")}
              variant="small"
              active={highlight?.linkId}
            >
              {t("MCPServer")}
            </MenuLink>
          </div>
        </div>
        <div className="oo-header-menu-bottom oo-header-menu-bottom--start">
          <MenuLink
            id="oo-menu-link-developer-api-docs"
            className="oo-header-menu-mob-mb-8"
            href="https://api.onlyoffice.com/"
            target="_blank"
            icon="pricing"
            active={highlight?.linkId}
          >
            {t("APIDocs")}
          </MenuLink>
          <MenuLink
            id="oo-menu-link-launch-demo"
            className="oo-header-menu-mob-mb-8"
            href={getBaseUrl("/see-it-in-action?developer=edition")}
            icon="launch-demo"
            active={highlight?.linkId}
          >
            {t("LaunchDemo")}
          </MenuLink>
          <MenuLink
            id="oo-menu-link-developer-get-it-now"
            href={getBaseUrl("/download#for-developers")}
            icon="get-in-now"
            active={highlight?.linkId}
          >
            {t("GetItNow")}
          </MenuLink>
        </div>
      </div>
    </MenuItem>
  );
};

export { Developers };
