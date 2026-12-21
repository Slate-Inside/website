"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/locales";
import { publicTeamResponseSchema, type TeamDirectoryResult } from "@/lib/team/schema";
import { TeamDirectory, TeamDirectoryState } from "./team-directory";

// The Slate Team keeps the list in the account server's admin panel; the
// page reads it in the visitor's browser, so a change shows at once.
export const TEAM_URL = "https://account.slateinside.com/v1/team";
// a Slate account's picture, or the copy of a Discord one the server keeps
const AVATAR = /^https:\/\/account\.slateinside\.com\/(?:u\/[a-z0-9_-]{3,24}\/photo|v1\/team\/[0-9a-f-]{36}\/photo\?v=[0-9a-f]{1,16})$/;

export function parseTeam(data: unknown): TeamDirectoryResult {
  const parsed = publicTeamResponseSchema.safeParse(data);
  if (!parsed.success) return { status: "unavailable" };
  const groups = parsed.data.groups.map((group) => ({
    key: group.key,
    members: group.members.map(({ avatar, ...member }) => ({
      ...member,
      avatarUrl: avatar !== null && AVATAR.test(avatar) ? avatar : null,
    })),
  }));
  if (!groups.some((group) => group.members.length > 0)) return { status: "empty" };
  return { status: "ready", directory: { groups } };
}

export function TeamLive({ locale }: { locale: Locale }) {
  const [result, setResult] = useState<TeamDirectoryResult | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 8000);
    fetch(TEAM_URL, { headers: { Accept: "application/json" }, signal: controller.signal, credentials: "omit" })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("unavailable"))))
      .then((data) => setResult(parseTeam(data)))
      .catch(() => setResult({ status: "unavailable" }))
      .finally(() => window.clearTimeout(timer));
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  if (result === null) return <TeamDirectoryState locale={locale} status="loading" />;
  return <TeamDirectory locale={locale} result={result} />;
}
