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

import React, { useEffect, useLayoutEffect, useState } from "react";
import parse from "html-react-parser";
import clsx from "clsx";
import locales from "./locales/index.jsx";
import "./OOAdventAnnounce.scss";

const STORAGE_KEY = "oo-advent-announce-closed";

// A campaign is its English text, so a closed announcement stays closed and the
// next one shows again, with nothing to bump by hand.
const hash = (text) => {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
};
const CAMPAIGN = hash(locales.en.AdventAnnounceDesktop);

const isClosed = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) === CAMPAIGN;
  } catch {
    return false;
  }
};

// Runs while server-rendered HTML is parsed, so a closed announcement is never
// painted; the layout effect below covers pages rendered in the browser.
const HIDE_IF_CLOSED = `try{if(localStorage.getItem("${STORAGE_KEY}")==="${CAMPAIGN}")document.currentScript.parentNode.style.display="none"}catch(e){}`;

// Before the browser paints, so a closed announcement rendered on the client never
// shows for a frame; on the server, where layout effects do not run, a plain effect.
const useBeforePaint =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

const OOAdventAnnounce = ({ locale, theme, closable = false, onClose }) => {
  const t = (key) =>
    locales[locale === "zh-hans" ? "zh" : locale === "pt-br" ? "pt" : locale][
      key
    ] ||
    locales.en[key] ||
    key;

  const [closed, setClosed] = useState(false);

  useBeforePaint(() => {
    if (closable && isClosed()) setClosed(true);
  }, [closable]);

  if (closed) return null;

  const close = () => {
    try {
      localStorage.setItem(STORAGE_KEY, CAMPAIGN);
    } catch {
      // Storage blocked: closed for this page view only.
    }
    setClosed(true);
    onClose?.();
  };

  return (
    <div
      className={clsx(
        "oo-advent-announce",
        locale,
        closable && "oo-advent-announce--closable",
      )}
    >
      <a
        className={clsx("oo-advent-announce-wrapper", locale, theme === "dark" && "oo-advent-announce-wrapper--theme-dark")}
        href={t("AdventAnnounceLink")}
      >
        <div className={clsx("oo-advent-announce-text", locale)}>
          <div className="oo-advent-announce-text-desktop">
            {parse(t("AdventAnnounceDesktop"))}
          </div>
          <div className="oo-advent-announce-text-mobile">
            {parse(t("AdventAnnounceMobile"))}
          </div>
        </div>
      </a>
      {closable && (
        <>
          {/* Outside the link: a button inside an <a> is invalid HTML. */}
          <button
            type="button"
            className="oo-advent-announce-close"
            aria-label={t("AdventAnnounceClose")}
            onClick={close}
          >
            <svg width="16" height="16" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.125" strokeLinecap="round" />
            </svg>
          </button>
          <script dangerouslySetInnerHTML={{ __html: HIDE_IF_CLOSED }} />
        </>
      )}
    </div>
  );
};

export { OOAdventAnnounce };
