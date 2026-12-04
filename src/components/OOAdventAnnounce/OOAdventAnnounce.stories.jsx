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
import "../../styles.scss";
import { OOAdventAnnounce } from "./OOAdventAnnounce";

export default {
  title: "Advent announce",
  component: OOAdventAnnounce,
  argTypes: {
    locale: {
      options: [
        "ar",
        "cs",
        "de",
        "el",
        "en",
        "es",
        "fr",
        "hi",
        "hy",
        "it",
        "ja",
        "pt",
        "pt-br",
        "ru",
        "vi",
        "sr",
        "zh",
        "zh-hans",
        "nl",
      ],
      control: { type: "select" },
    },
    theme: {
      options: [
        "white",
        "dark",
      ],
      control: { type: "select" },
    },
    closable: {
      control: { type: "boolean" },
    },
  },
};

const Template = (args) => <OOAdventAnnounce {...args} />;

export const Default = Template.bind({});
Default.args = {
  locale: "en",
  theme: "white",
  closable: false,
};

// Clear localStorage["oo-advent-announce-closed"] to see it again after closing.
export const Closable = Template.bind({});
Closable.args = {
  locale: "en",
  theme: "white",
  closable: true,
};
