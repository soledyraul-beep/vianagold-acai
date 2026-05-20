/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export interface GalleryItem {
  url: string;
  caption: string;
}

export interface Step {
  number: number;
  title: string;
  description: string;
}
