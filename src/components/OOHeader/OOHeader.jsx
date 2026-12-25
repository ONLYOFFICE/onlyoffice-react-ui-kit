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

import React, { useRef, useState, useEffect } from "react";
import clsx from "clsx";
import "./OOHeader.scss";
import locales from "./locales/index.jsx";
import { useRouter } from "next/router";
import { Link } from "../../sub-components/Link/index.jsx";
import { Menu } from "./sub-components/Menu/index.jsx";
import { DownloadMenu } from "./sub-components/DownloadMenu/index.jsx";
import { LanguageSelector } from "./sub-components/LanguageSelector/index.jsx";
import { PhoneSelector } from "./sub-components/PhoneSelector/index.jsx";
import { getUrl } from "../../utils/getUrl.jsx";
import { SearchSelector } from "./sub-components/SearchSelector/index.jsx";

const OOHeader = ({
  locale,
  base,
  theme,
  borderColor,
  backgroundColor,
  search,
  phone,
  languages,
  highlight,
}) => {
  const t = (key) =>
    locales[locale === "zh-hans" ? "zh" : locale === "pt-br" ? "pt" : locale][
      key
    ] ||
    locales.en[key] ||
    key;

  const router = useRouter();
  const closeMenusRef = useRef([]);
  const [openMobileMenu, setOpenMobileMenu] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);
  const getBaseUrl = (path) =>
    getUrl(locale, path, base?.url, base?.withAspx, base?.localePathMap);
  const isHasPhone = phone?.show ? true : false;
  const isUSA = phone?.country === "US" ? true : false;

  useEffect(() => {
    const closeAllMenus = () => {
      setShowOverlay(false);
      setOpenMobileMenu(false);
      document.documentElement.style.overflow = "";
      document
        .querySelector(".oo-advent-announce")
        ?.classList.remove("oo-advent-announce--active");
    };

    const handleResize = () => {
      if (window.innerWidth < 592) {
        setIsMobile(true);
      } else {
        setIsMobile(false);
        closeAllMenus();
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    router.events.on("routeChangeComplete", closeAllMenus);
    router.events.on("hashChangeComplete", closeAllMenus);

    return () => {
      document.documentElement.style.overflow = "";
      document
        .querySelector(".oo-advent-announce")
        ?.classList.remove("oo-advent-announce--active");
      window.removeEventListener("resize", handleResize);
      router.events.off("routeChangeComplete", closeAllMenus);
      router.events.off("hashChangeComplete", closeAllMenus);
    };
  }, [router]);

  const onOverlayhHandleClick = () => {
    setShowOverlay(false);

    if (openMobileMenu) {
      setOpenMobileMenu(false);
      document.documentElement.style.overflow = "";
      document
        .querySelector(".oo-advent-announce")
        ?.classList.remove("oo-advent-announce--active");
      closeMenusRef.current.forEach((closeMenu) => closeMenu());
    }

    if (search?.show && showSearch && search?.variant === "main") {
      setShowSearch(false);
    }
  };

  const registerCloseMenu = (fn) => {
    closeMenusRef.current.push(fn);
  };

  const handleCloseAllMenus = () => {
    if (window.innerWidth > 1023) {
      closeMenusRef.current.forEach((closeMenu) => closeMenu());
      closeMenusRef.current = [];
    }
  };

  return (
    <header
      onMouseLeave={handleCloseAllMenus}
      className={clsx(
        "oo-header",
        locale,
        theme === "dark" && "oo-header--theme-dark",
        openMobileMenu && "oo-header--active",
        search?.show && isHasPhone && "oo-header--space-between",
      )}
      style={{ borderColor: borderColor, backgroundColor: backgroundColor }}
    >
      <div className="oo-header-container">
        <button
          onClick={() => {
            setOpenMobileMenu(true);
            setShowOverlay(true);
            document.documentElement.style.overflow = "hidden";
            document
              .querySelector(".oo-advent-announce")
              ?.classList.add("oo-advent-announce--active");
          }}
          className={clsx(
            "oo-header-hamburger",
            locale,
            theme === "dark" && "oo-header-hamburger--theme-dark",
            showSearch && "oo-header-hamburger--search-open",
          )}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="14"
            viewBox="0 0 20 14"
            fill="none"
          >
            <rect width="20" height="2" fill="#444444" />
            <rect y="6" width="20" height="2" fill="#444444" />
            <rect y="12" width="20" height="2" fill="#444444" />
          </svg>
        </button>

        <Link
          className={clsx(
            "oo-header-logo",
            locale,
            theme === "dark" ? "oo-header-logo--theme-dark" : undefined,
            !search?.show && "oo-header-logo--mobile-center",
            showSearch && "oo-header-logo--search-open",
          )}
          href={
            base?.url
              ? `${base.url}${
                  base.localePathMap
                    ? locale === "en" || base.localePathMap[locale] === ""
                      ? ""
                      : `/${base.localePathMap[locale] ?? locale}`
                    : locale === "en"
                      ? ""
                      : `/${locale}`
                }`
              : locale === "en"
                ? "/"
                : `/${locale}`
          }
          aria-label={t("GoToHomepage")}
        ></Link>

        {(!showSearch || search?.variant === "main") && (
          <div
            className={clsx(
              "oo-header-nav",
              locale,
              openMobileMenu && "oo-header-nav--active",
              isMobile && "oo-header-nav--is-mobile",
              showSearch && "oo-header-nav--search-open",
            )}
          >
            <Menu
              t={t}
              locale={locale}
              getBaseUrl={getBaseUrl}
              baseUrl={base?.url || ""}
              theme={theme}
              highlight={highlight}
              registerCloseMenu={registerCloseMenu}
              handleCloseAllMenus={handleCloseAllMenus}
            />

            <div className={clsx("oo-header-btns", locale)}>
              <Link
                onMouseEnter={handleCloseAllMenus}
                className={clsx(
                  "oo-header-btn",
                  locale,
                  theme === "dark" && "oo-header-btn--theme-dark",
                )}
                href={getBaseUrl("/signup")}
              >
                {t("Login")} <span>/</span> {t("SignUp")}
              </Link>
              <DownloadMenu
                t={t}
                locale={locale}
                getBaseUrl={getBaseUrl}
                hasSearch={search?.show}
                hasPhone={isHasPhone}
                highlight={highlight}
                registerCloseMenu={registerCloseMenu}
                handleCloseAllMenus={handleCloseAllMenus}
                idSuffix="-mobile"
              />
            </div>

            <a
              className={clsx("oo-header-menu-phone-mobile", locale)}
              href={!isUSA ? "tel:+37163399867" : "tel:+19723018440"}
            >
              <span dir="ltr">
                {!isUSA ? "+371 633 998 67" : "+1 (972) 301-8440"}
              </span>
            </a>
          </div>
        )}

        {!showSearch && (
          <div className={clsx("oo-header-actions", locale)}>
            <Link
              onMouseEnter={handleCloseAllMenus}
              className={clsx(
                "oo-header-btn",
                locale,
                theme === "dark" && "oo-header-btn--theme-dark",
              )}
              href={getBaseUrl("/signup")}
            >
              {t("Login")} <span>/</span> {t("SignUp")}
            </Link>
            <DownloadMenu
              t={t}
              locale={locale}
              getBaseUrl={getBaseUrl}
              hasSearch={search?.show}
              hasPhone={isHasPhone}
              highlight={highlight}
              registerCloseMenu={registerCloseMenu}
              handleCloseAllMenus={handleCloseAllMenus}
            />
          </div>
        )}

        <div
          className={clsx(
            "oo-header-icons",
            locale,
            showSearch && "oo-header-icons--full-width",
          )}
        >
          {search?.show && (
            <SearchSelector
              t={t}
              locale={locale}
              variant={search?.variant}
              value={search.value}
              showSearch={showSearch}
              setShowSearch={setShowSearch}
              theme={theme}
              setShowOverlay={setShowOverlay}
              onChange={search.onChange}
              onSubmit={search.onSubmit}
            />
          )}
          {isHasPhone && (
            <PhoneSelector
              t={t}
              locale={locale}
              getBaseUrl={getBaseUrl}
              theme={theme}
              registerCloseMenu={registerCloseMenu}
              handleCloseAllMenus={handleCloseAllMenus}
              isUSA={isUSA}
            />
          )}
          <LanguageSelector
            t={t}
            locale={locale}
            theme={theme}
            languages={languages}
            registerCloseMenu={registerCloseMenu}
            handleCloseAllMenus={handleCloseAllMenus}
          />
        </div>

        <div
          onClick={onOverlayhHandleClick}
          className={clsx(
            "oo-header-overlay",
            showOverlay && "oo-header-overlay--active",
          )}
        ></div>
      </div>
    </header>
  );
};

export { OOHeader };
