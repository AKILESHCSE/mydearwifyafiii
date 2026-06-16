/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  icon: string; // lucide-react icon name candidate
  glowingColor: string;
}

export interface LoveReason {
  id: string;
  text: string;
  illustration: string;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  caption: string;
  date?: string;
  category?: string;
}

export interface FutureDream {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}
