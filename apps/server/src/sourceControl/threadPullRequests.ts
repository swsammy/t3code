import type { OrchestrationV2ThreadShell } from "@t3tools/contracts";
import { makeThreadPullRequests } from "@t3tools/source-control-core/shared/threadPullRequests";

import { sourceControlDefinitions } from "./sourceControlDefinitions.ts";

export { visibleThreadPullRequests } from "@t3tools/shared/threadPullRequests";

export const {
  normalizeThreadPullRequestKey,
  legacyThreadPullRequestKey,
  threadPullRequestKeysEqual,
  threadPullRequestKeyOf,
  resolveThreadPullRequestChains,
  threadPullRequestsOf,
  applyThreadPullRequestLinkUpdate,
} = makeThreadPullRequests(sourceControlDefinitions);

// Status sync sets branchPullRequest later, so a PR this thread just opened counts too.
export const newlyOpenedBranchPullRequest = (thread: OrchestrationV2ThreadShell) =>
  thread.branchPullRequest == null
    ? threadPullRequestsOf(thread).findLast(
        (link) =>
          link.source === "created" &&
          (link.snapshot === null || link.snapshot.headBranch === thread.branch),
      )
    : undefined;
